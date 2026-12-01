# animatic.ps1 — monta o animatic do insert PAUTA (4 segmentos x 6 s = 24 s).
#
# Entradas
#   docs/pitch/frames/*.jpg          os 10 quadros do b-roll (BN-01…BN-10)
#   output/vo-0*.mp3                  narração PT-BR (voz sintética Matrix, Portuguese_Narrator)
# Saídas
#   output/final_video.mp4            imagem + áudio, sem legendas queimadas
#   output/final_video-legendado.mp4  o mesmo com legendas PT-BR queimadas
#   output/final_video.srt            legendas
#
# Uso:  pwsh -File docs/pitch/video-story/animatic.ps1
#
# Isto é um animatic (stills com Ken Burns), não vídeo gerado por IA: serve para fixar
# o corte e a locução. Os clipes reais substituem os stills no mesmo sítio quando a cota repor.

$ErrorActionPreference = 'Stop'

$FPS = 25
$SEG = 6
$W   = 1920
$H   = 1080
$NFRAMES = $FPS * $SEG

$raiz    = Split-Path -Parent $PSScriptRoot
$quadros = Join-Path $raiz 'frames'
$out     = Join-Path $PSScriptRoot 'output'
$tmp     = Join-Path ([System.IO.Path]::GetTempPath()) 'pauta-animatic'

function Bin([string]$nome) {
  $c = Get-Command $nome -ErrorAction SilentlyContinue
  if ($c) { return $c.Source }
  $s = Get-ChildItem "$env:USERPROFILE\scoop\apps\$nome*\current\bin\$nome.exe" -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($s) { return $s.FullName }
  throw "binário não encontrado: $nome"
}

function Ts([double]$t) {
  $ms = [int][Math]::Round($t * 1000)
  $h = [int][Math]::Floor($ms / 3600000); $ms = $ms % 3600000
  $m = [int][Math]::Floor($ms / 60000);   $ms = $ms % 60000
  $s = [int][Math]::Floor($ms / 1000);    $ms = $ms % 1000
  return ('{0:00}:{1:00}:{2:00},{3:000}' -f $h, $m, $s, $ms)
}

# O corte: 4 beats, 6 s cada. O quadro é a âncora; z/x/y são o movimento de câmara.
$segmentos = @(
  [ordered]@{
    id = '01'; quadro = 'broll-01-chao-azul.jpg'
    z = 'min(zoom+0.00085,1.12)'; x = 'iw/2-(iw/zoom/2)'; y = 'ih/2-(ih/zoom/2)'
    movimento = 'push in lento, centrado'
    beat = 'problema: o chão sem padrão'
    vo = 'vo-01.mp3'
    fala = 'Cada skid começa do zero: nenhum roteiro, nenhuma data.'
  },
  [ordered]@{
    id = '02'; quadro = 'broll-03-espera-peca.jpg'
    z = 'min(zoom+0.00110,1.16)'; x = 'iw/2-(iw/zoom/2)'; y = 'ih/2-(ih/zoom/2)+on*0.5'
    movimento = 'push in macro com deriva vertical'
    beat = 'problema: a hora que ninguém mede'
    vo = 'vo-02.mp3'
    fala = 'Quando a peça falta a meio, a hora que se perde é a que ninguém mede.'
  },
  [ordered]@{
    id = '03'; quadro = 'broll-06-cronometro-dedo.jpg'
    z = 'min(zoom+0.00095,1.14)'; x = 'iw/2-(iw/zoom/2)-on*0.45'; y = 'ih/2-(ih/zoom/2)'
    movimento = 'push in com deriva lateral'
    beat = 'mecanismo: o método escrito e medido'
    vo = 'vo-03.mp3'
    fala = 'O PAUTA escreve o método e mede o tempo de cada etapa, sem internet.'
  },
  [ordered]@{
    id = '04'; quadro = 'broll-10-skid-heroi.jpg'
    z = 'if(eq(on,0),1.16,max(zoom-0.00075,1.0))'; x = 'iw/2-(iw/zoom/2)'; y = 'ih/2-(ih/zoom/2)-on*0.3'
    movimento = 'pull out a partir do skid, leve subida'
    beat = 'resultado: a data que a TW pode prometer'
    vo = 'vo-04.mp3'
    fala = 'E o prazo deixa de ser chute: passa a ser uma data que a TW pode prometer.'
  }
)

$ffmpeg  = Bin 'ffmpeg'
$ffprobe = Bin 'ffprobe'
$durTot  = $SEG * $segmentos.Count

New-Item -ItemType Directory -Force -Path $tmp | Out-Null
New-Item -ItemType Directory -Force -Path $out | Out-Null

Write-Output '== 1/4  segmentos (zoompan, Ken Burns) =='
foreach ($s in $segmentos) {
  $origem = Join-Path $quadros $s.quadro
  if (-not (Test-Path $origem)) { throw "quadro em falta: $origem" }
  $destino = Join-Path $tmp ("seg-{0}.mp4" -f $s.id)
  $filtro = "scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,zoompan=z='{0}':x='{1}':y='{2}':d={3}:s={4}x{5}:fps={6},setsar=1,format=yuv420p" -f $s.z, $s.x, $s.y, $NFRAMES, $W, $H, $FPS
  & $ffmpeg -y -hide_banner -loglevel error -loop 1 -i $origem -filter_complex $filtro -t $SEG -r $FPS -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p $destino
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg falhou no segmento $($s.id)" }
  Write-Output ("   seg {0}  {1}" -f $s.id, $s.quadro)
}

Write-Output '== 2/4  concat + fades =='
$argsVideo = @()
foreach ($s in $segmentos) { $argsVideo += @('-i', (Join-Path $tmp ("seg-{0}.mp4" -f $s.id))) }
$cad = "[0:v][1:v][2:v][3:v]concat=n=$($segmentos.Count):v=1:a=0,fade=t=in:st=0:d=0.7,fade=t=out:st=$($durTot - 0.7):d=0.7[v]"
$video = Join-Path $tmp 'video.mp4'
& $ffmpeg -y -hide_banner -loglevel error @argsVideo -filter_complex $cad -map '[v]' -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p $video
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou no concat' }

Write-Output '== 3/4  áudio (narração + room tone) =='
$argsAudio = @(); $rotas = @(); $saidas = @(); $k = 0; $delay = 0
foreach ($s in $segmentos) {
  $a = Join-Path $out $s.vo
  if (-not (Test-Path $a)) { throw "fala em falta: $a" }
  $argsAudio += @('-i', $a)
  $rotas  += ('[' + $k + ':a]adelay=' + $delay + '|' + $delay + '[v' + $k + ']')
  $saidas += ('[v' + $k + ']')
  $k++
  $delay += ($SEG * 1000)
}
$mix = ($rotas -join ';') + ';' + ($saidas -join '') + "amix=inputs=$($k):duration=longest:normalize=0,aresample=48000,apad=pad_dur=2[voz];anoisesrc=c=brown:r=48000:a=0.05,lowpass=f=280,highpass=f=45,volume=0.55[tonto];[voz][tonto]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[aout]"
$audio = Join-Path $tmp 'audio.m4a'
& $ffmpeg -y -hide_banner -loglevel error @argsAudio -filter_complex $mix -map '[aout]' -t $durTot -ar 48000 -ac 2 -c:a aac -b:a 192k $audio
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou na mixagem' }

Write-Output '== 4/4  mux + legendas =='
$final = Join-Path $out 'final_video.mp4'
& $ffmpeg -y -hide_banner -loglevel error -i $video -i $audio -map 0:v -map 1:a -c copy -movflags +faststart $final
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou no mux' }

$srt = @(); $k = 0
foreach ($s in $segmentos) {
  $a = Join-Path $out $s.vo
  $dur = [double]((& $ffprobe -v error -show_entries format=duration -of csv=p=0 $a).Trim())
  $srt += "$($k + 1)"
  $srt += (Ts ($k * $SEG)) + ' --> ' + (Ts ($k * $SEG + $dur))
  $srt += $s.fala
  $srt += ''
  $k++
}
$srtPath = Join-Path $out 'final_video.srt'
Set-Content -LiteralPath $srtPath -Value ($srt -join "`n") -Encoding utf8

# o parser do ffmpeg parte no ':' do drive: tem de ficar escapado
$srtFwd = ($srtPath -replace '\\', '/') -replace '^(.):', '$1\:'
$leg = "subtitles=filename='$srtFwd':force_style='FontName=Arial,FontSize=21,PrimaryColour=&H00FFFFFF,BackColour=&H64000000,BorderStyle=3,Outline=2,Shadow=0,Alignment=2,MarginV=54'"
$legendado = Join-Path $out 'final_video-legendado.mp4'
& $ffmpeg -y -hide_banner -loglevel error -i $final -vf $leg -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a copy $legendado
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg falhou nas legendas' }

Write-Output ''
foreach ($f in @($final, $legendado, $srtPath)) {
  $info = (& $ffprobe -v error -show_entries format=duration,size -of default=nw=1 $f) -join ' '
  Write-Output ("{0,-30} {1}" -f (Split-Path -Leaf $f), $info)
}
