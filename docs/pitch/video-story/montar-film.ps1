# montar-film.ps1 — monta o filme real do insert: 3 clipes Hailuo-2.3 (6 s cada) + naracao PT-BR.
#
# Entradas
#   output/videos/pauta-chao-azul.mp4             clip 1 (ancora BN-01)  - problema
#   output/videos/pauta-dado-vivo-no-montador.mp4  clip 2 (ancora BN-06)  - mecanismo
#   output/videos/pauta-skid-pronto.mp4            clip 3 (ancora BN-10)  - resultado
#   output/vo-01.mp3, output/vo-03.mp3, output/vo-04.mp3   a locucao (uma por clip)
# Saidas
#   output/pauta-film.mp4             18 s, com som, sem legendas queimadas
#   output/pauta-film-legendado.mp4   o mesmo com legendas PT-BR queimadas
#   output/pauta-film.srt              as legendas (tempos medidos)
#
# O Hailuo-2.3 sai mudo: a locucao e o room tone entram aqui.
# Uso: pwsh -File docs/pitch/video-story/montar-film.ps1

$ErrorActionPreference = 'Stop'

$FPS = 25
$SEG = 6
$W = 1920
$H = 1080

$out = Join-Path $PSScriptRoot 'output'
$tmp = Join-Path ([System.IO.Path]::GetTempPath()) 'pauta-film'

function Bin([string]$nome) {
  $c = Get-Command $nome -ErrorAction SilentlyContinue
  if ($c) { return $c.Source }
  $s = Get-ChildItem "$env:USERPROFILE\scoop\apps\$nome*\current\bin\$nome.exe" -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($s) { return $s.FullName }
  throw "binario nao encontrado: $nome"
}

# os 3 clipes e as 3 falas, na ordem do corte
$cortes = @(
  [ordered]@{ clip = 'pauta-chao-azul.mp4';            vo = 'vo-01.mp3'; fala = 'Cada skid começa do zero: nenhum roteiro, nenhuma data.' }
  [ordered]@{ clip = 'pauta-dado-vivo-no-montador.mp4'; vo = 'vo-03.mp3'; fala = 'O PAUTA escreve o método e mede o tempo de cada etapa, sem internet.' }
  [ordered]@{ clip = 'pauta-skid-pronto.mp4';           vo = 'vo-04.mp3'; fala = 'E o prazo deixa de ser chute: passa a ser uma data que a TW pode prometer.' }
)

$ffmpeg = Bin 'ffmpeg'
$ffprobe = Bin 'ffprobe'
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
New-Item -ItemType Directory -Force -Path $out | Out-Null

Write-Output '== 1/4  normalizar os clipes (6 s, 1920x1080, 25 fps) =='
$argsVideo = @()
$k = 0
foreach ($c in $cortes) {
  $src = Join-Path (Join-Path $out 'videos') $c.clip
  if (-not (Test-Path $src)) { throw "clip em falta: $src" }
  $norm = Join-Path $tmp ("clip-{0}.mp4" -f $k)
  # o Hailuo devolve 1890x1080 ou 1924x1080 (consoante a ancora) e 5,875 s: normaliza e padra
  $filtro = 'scale={0}:{1}:force_original_aspect_ratio=increase,crop={0}:{1},setsar=1,fps={2},tpad=stop_mode=clone:stop_duration=2,format=yuv420p' -f $W, $H, $FPS
  & $ffmpeg -y -hide_banner -loglevel error -i $src -filter_complex $filtro -t $SEG -an -r $FPS -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p $norm
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg falhou a normalizar $($c.clip)" }
  $argsVideo += @('-i', $norm)
  $k++
  Write-Output ("   {0}" -f $c.clip)
}

Write-Output '== 2/4  concat =='
$video = Join-Path $tmp 'video.mp4'
$cad = '[0:v][1:v][2:v]concat=n=3:v=1:a=0,fade=t=in:st=0:d=0.6,fade=t=out:st=17.4:d=0.6[v]'
& $ffmpeg -y -hide_banner -loglevel error @argsVideo -filter_complex $cad -map '[v]' -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p $video
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou no concat' }

Write-Output '== 3/4  audio (narracao + room tone) =='
$argsAudio = @(); $rotas = @(); $saidas = @(); $k = 0; $delay = 0
foreach ($c in $cortes) {
  $a = Join-Path $out $c.vo
  if (-not (Test-Path $a)) { throw "fala em falta: $a" }
  $argsAudio += @('-i', $a)
  $rotas += ('[' + $k + ':a]adelay=' + $delay + '|' + $delay + '[v' + $k + ']')
  $saidas += ('[v' + $k + ']')
  $k++
  $delay += ($SEG * 1000)
}
$mix = ($rotas -join ';') + ';' + ($saidas -join '') + "amix=inputs=$($k):duration=longest:normalize=0,aresample=48000,apad=pad_dur=2[voz];anoisesrc=c=brown:r=48000:a=0.05,lowpass=f=280,highpass=f=45,volume=0.55[tonto];[voz][tonto]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[aout]"
$audio = Join-Path $tmp 'audio.m4a'
$durTot = $SEG * $cortes.Count
& $ffmpeg -y -hide_banner -loglevel error @argsAudio -filter_complex $mix -map '[aout]' -t $durTot -ar 48000 -ac 2 -c:a aac -b:a 192k $audio
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou na mixagem' }

Write-Output '== 4/4  mux + legendas =='
$film = Join-Path $out 'pauta-film.mp4'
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
foreach ($c in $cortes) {
  $a = Join-Path $out $c.vo
  $dur = [double]((& $ffprobe -v error -show_entries format=duration -of csv=p=0 $a).Trim())
  $srt += "$($k + 1)"
  $srt += (Ts ($k * $SEG)) + ' --> ' + (Ts ($k * $SEG + $dur))
  $srt += $c.fala
  $srt += ''
  $k++
}
$srtPath = Join-Path $out 'pauta-film.srt'
Set-Content -LiteralPath $srtPath -Value ($srt -join "`n") -Encoding utf8

$srtFwd = ($srtPath -replace '\\', '/') -replace '^(.):', '$1\:'
$leg = "subtitles=filename='$srtFwd':force_style='FontName=Arial,FontSize=21,PrimaryColour=&H00FFFFFF,BackColour=&H64000000,BorderStyle=3,Outline=2,Shadow=0,Alignment=2,MarginV=54'"
$legendado = Join-Path $out 'pauta-film-legendado.mp4'
& $ffmpeg -y -hide_banner -loglevel error -i $film -vf $leg -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a copy $legendado
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou nas legendas' }

Write-Output ''
foreach ($f in @($film, $legendado, $srtPath)) {
  $info = (& $ffprobe -v error -show_entries format=duration,size -of default=nw=1 $f) -join ' '
  Write-Output ("{0,-28} {1}" -f (Split-Path -Leaf $f), $info)
}
