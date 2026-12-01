param(
  # o corte a montar; sem argumento, o corte do repo (Hailuo)
  [string]$Corte = ''
)

# montar-film.ps1 — monta um filme do insert: N clipes de 6 s + locucao PT-BR.
#
# O que se monta vem do ficheiro de corte (JSON), que diz:
#   id, filme (nome base das saidas), fps, seg, largura, altura, fade
#   cortes[]: um por beat, na ordem do corte, com { clip, vo, fala }
#
# Cortes no repo:
#   corte-hailuo.json    o filme de 18 s com 3 clipes Hailuo-2.3 (o que esta no main)
#   corte-dreamina.json  o filme de 18 s com os 3 clipes Dreamina (DV-01 a DV-03)
#
# Entradas (todas em output/):
#   videos/<clip>.mp4   um por beat
#   <vo>.mp3            a locucao do beat
#
# Saidas (em output/):
#   <filme>.mp4            com som, sem legendas queimadas
#   <filme>-legendado.mp4  o mesmo com legendas PT-BR queimadas
#   <filme>.srt            as legendas (tempos medidos)
#
# O Hailuo-2.3 sai mudo: a locucao e o room tone entram aqui.
# Uso: pwsh -File docs/pitch/video-story/montar-film.ps1 [-Corte <ficheiro.json>]

$ErrorActionPreference = 'Stop'

# o ffmpeg le os numeros com ponto: fixar a cultura evita que o 0,6 do fade
# vire "0,6" no filtro (o filtro falha) e que o SRT mude de Bytes entre
# maquinas (a cultura do utilizador e do CI sao diferentes)
$inv = [System.Globalization.CultureInfo]::InvariantCulture
[System.Threading.Thread]::CurrentThread.CurrentCulture = $inv
[System.Threading.Thread]::CurrentThread.CurrentUICulture = $inv

function Bin([string]$nome) {
  $c = Get-Command $nome -ErrorAction SilentlyContinue
  if ($c) { return $c.Source }
  $s = Get-ChildItem "$env:USERPROFILE\scoop\apps\$nome*\current\bin\$nome.exe" -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($s) { return $s.FullName }
  throw "binario nao encontrado: $nome"
}

if (-not $Corte) { $Corte = Join-Path $PSScriptRoot 'corte-hailuo.json' }
if (-not (Test-Path -LiteralPath $Corte)) { throw "corte em falta: $Corte" }

$c = Get-Content -LiteralPath $Corte -Raw -Encoding utf8 | ConvertFrom-Json
$FPS = [int]$c.fps
$SEG = [double]$c.seg
$W = [int]$c.largura
$H = [int]$c.altura
$FADE = [double]$c.fade
$cortes = @($c.cortes)
if ($cortes.Count -lt 1) { throw "o corte nao tem beats: $Corte" }

$out = Join-Path $PSScriptRoot 'output'
$tmp = Join-Path ([System.IO.Path]::GetTempPath()) ('pauta-film-' + $c.id)

$ffmpeg = Bin 'ffmpeg'
$ffprobe = Bin 'ffprobe'
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
New-Item -ItemType Directory -Force -Path $out | Out-Null

Write-Output ('== 1/4  normalizar os clipes ({0} s, {1}x{2}, {3} fps) ==' -f $SEG, $W, $H, $FPS)
$argsVideo = @()
$k = 0
foreach ($beat in $cortes) {
  $src = Join-Path (Join-Path $out 'videos') $beat.clip
  if (-not (Test-Path $src)) { throw "clip em falta: $src" }
  $norm = Join-Path $tmp ("clip-{0}.mp4" -f $k)
  # o Hailuo devolve 1890x1080 ou 1924x1080 (consoante a ancora) e 5,875 s: normaliza e padra
  $filtro = 'scale={0}:{1}:force_original_aspect_ratio=increase,crop={0}:{1},setsar=1,fps={2},tpad=stop_mode=clone:stop_duration=2,format=yuv420p' -f $W, $H, $FPS
  & $ffmpeg -y -hide_banner -loglevel error -i $src -filter_complex $filtro -t $SEG -an -r $FPS -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p $norm
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg falhou a normalizar $($beat.clip)" }
  $argsVideo += @('-i', $norm)
  $k++
  Write-Output ("   {0}" -f $beat.clip)
}

Write-Output '== 2/4  concat =='
$video = Join-Path $tmp 'video.mp4'
$entradas = ''
$i = 0
foreach ($beat in $cortes) { $entradas += ('[' + $i + ':v]'); $i++ }
$total = $SEG * $cortes.Count
$cad = $entradas + ('concat=n={0}:v=1:a=0,fade=t=in:st=0:d={1},fade=t=out:st={2}:d={1}[v]' -f $cortes.Count, $FADE, ($total - $FADE))
& $ffmpeg -y -hide_banner -loglevel error @argsVideo -filter_complex $cad -map '[v]' -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p $video
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou no concat' }

Write-Output '== 3/4  audio (narracao + room tone) =='
$argsAudio = @(); $rotas = @(); $saidas = @(); $k = 0; $delay = 0
foreach ($beat in $cortes) {
  $a = Join-Path $out $beat.vo
  if (-not (Test-Path $a)) { throw "fala em falta: $a" }
  $argsAudio += @('-i', $a)
  $rotas += ('[' + $k + ':a]adelay=' + $delay + '|' + $delay + '[v' + $k + ']')
  $saidas += ('[v' + $k + ']')
  $k++
  $delay += [int]($SEG * 1000)
}
$mix = ($rotas -join ';') + ';' + ($saidas -join '') + "amix=inputs=$($k):duration=longest:normalize=0,aresample=48000,apad=pad_dur=2[voz];anoisesrc=c=brown:r=48000:a=0.05,lowpass=f=280,highpass=f=45,volume=0.55[tonto];[voz][tonto]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[aout]"
$audio = Join-Path $tmp 'audio.m4a'
$durTot = $SEG * $cortes.Count
& $ffmpeg -y -hide_banner -loglevel error @argsAudio -filter_complex $mix -map '[aout]' -t $durTot -ar 48000 -ac 2 -c:a aac -b:a 192k $audio
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou na mixagem' }

Write-Output '== 4/4  mux + legendas =='
$film = Join-Path $out ($c.filme + '.mp4')
& $ffmpeg -y -hide_banner -loglevel error -i $video -i $audio -map 0:v -map 1:a -c copy -movflags +faststart $film
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou no mux' }

function Ts([double]$t) {
  $ms = [int][Math]::Round($t * 1000)
  $h = [int][Math]::Floor($ms / 3600000); $ms = $ms % 3600000
  $m = [int][Math]::Floor($ms / 60000);   $ms = $ms % 60000
  $s = [int][Math]::Floor($ms / 1000);    $ms = $ms % 1000
  return ('{0:00}:{1:00}:{2:00},{3:000}' -f $h, $m, $s, $ms)
}

$srt = @(); $k = 0
foreach ($beat in $cortes) {
  $a = Join-Path $out $beat.vo
  $dur = [double]((& $ffprobe -v error -show_entries format=duration -of csv=p=0 $a).Trim())
  $srt += "$($k + 1)"
  $srt += (Ts ($k * $SEG)) + ' --> ' + (Ts ($k * $SEG + $dur))
  $srt += $beat.fala
  $srt += ''
  $k++
}
$srtPath = Join-Path $out ($c.filme + '.srt')
Set-Content -LiteralPath $srtPath -Value ($srt -join "`r`n") -Encoding utf8

$srtFwd = ($srtPath -replace '\\', '/') -replace '^(.):', '$1\:'
$leg = "subtitles=filename='$srtFwd':force_style='FontName=Arial,FontSize=21,PrimaryColour=&H00FFFFFF,BackColour=&H64000000,BorderStyle=3,Outline=2,Shadow=0,Alignment=2,MarginV=54'"
$legendado = Join-Path $out ($c.filme + '-legendado.mp4')
& $ffmpeg -y -hide_banner -loglevel error -i $film -vf $leg -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a copy $legendado
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou nas legendas' }

Write-Output ''
foreach ($f in @($film, $legendado, $srtPath)) {
  if ($f -like '*.srt') {
    Write-Output ("{0,-28} {1} bytes" -f (Split-Path -Leaf $f), (Get-Item $f).Length)
  } else {
    $info = (& $ffprobe -v error -show_entries format=duration,size -of default=nw=1 $f) -join ' '
    Write-Output ("{0,-28} {1}" -f (Split-Path -Leaf $f), $info)
  }
}
