# Seslendirme: satırları Windows'un Türkçe sesiyle (Microsoft Tolga, OneCore)
# WAV dosyalarına yazar. Kullanım:
#   powershell -File scripts/seslendir.ps1 -Lines <satirlar.txt> -Out <klasor> [-Rate 1.1]
# satirlar.txt: her satır "ad|metin"
param([string]$Lines, [string]$Out, [double]$Rate = 1.1)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.DataReader, Windows.Storage.Streams, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Wait-Op($op, [Type]$t) { $task = $asTask.MakeGenericMethod($t).Invoke($null, @($op)); $task.Wait(-1) | Out-Null; $task.Result }
$s = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$v = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.Language -eq 'tr-TR' } | Select-Object -First 1
if (-not $v) { throw "Türkçe ses bulunamadı" }
$s.Voice = $v
$s.Options.SpeakingRate = $Rate
New-Item -ItemType Directory -Force $Out | Out-Null
foreach ($line in Get-Content -Encoding UTF8 $Lines) {
  if (-not $line.Trim()) { continue }
  $name, $txt = $line.Split('|', 2)
  $stream = Wait-Op ($s.SynthesizeTextToStreamAsync($txt)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
  $reader = New-Object Windows.Storage.Streams.DataReader($stream.GetInputStreamAt(0))
  $n = [uint32]$stream.Size
  Wait-Op ($reader.LoadAsync($n)) ([uint32]) | Out-Null
  $bytes = New-Object byte[] $n
  $reader.ReadBytes($bytes)
  [IO.File]::WriteAllBytes((Join-Path $Out "$name.wav"), $bytes)
  Write-Output "$name.wav $n"
}
