# Generate narrator WAV + word-level timings for the sakuga short.
# SAPI SpeakProgress gives AudioPosition per word -> exact word alignment.
param([string]$OutDir = "public/05_last_minute")
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$dir = Join-Path (Get-Location) $OutDir
New-Item -ItemType Directory -Force -Path $dir | Out-Null

$lines = @(
  'Mira could rewind one minute of regret.',
  'All it took was one turn of the brass watch.',
  'At dusk, a boy ran for the last train and slipped.',
  'She turned the crown. The rain jumped backwards, and he caught the door.',
  'But the photograph inside her watch went pale.',
  'Every minute she took back, she paid with a memory.',
  'The station clock struck seven. A little girl stood alone, a paper boat in her hands.',
  'Her father was still on the platform, behind the glass.',
  'Mira opened the watch. One turn left. One face left to lose.',
  'She turned it.',
  'The train waited. The girl ran into her father''s arms.',
  'Mira stood in the rain, remembering nothing.',
  'She smiled anyway.'
)
$narration = $lines -join ' '
$words = [regex]::Matches($narration, "[A-Za-z']+") | ForEach-Object { $_.Value }
Write-Output ("SCRIPT words=" + $words.Count + " chars=" + $narration.Length)

foreach ($voice in @('Microsoft Zira Desktop', 'Microsoft David Desktop')) {
  foreach ($rate in @(0, 2)) {
    $tag = ($voice.Split(' ')[1].ToLower()) + "_r$rate"
    $wav = Join-Path $dir "voice_$tag.wav"
    $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
    $synth.SelectVoice($voice)
    $synth.Rate = $rate
    $ev = New-Object System.Collections.ArrayList
    $handler = {
      param($src, $e)
      [void]$ev.Add([pscustomobject]@{w = $e.Text; pos = $e.CharacterPosition; len = $e.CharacterCount; t = [math]::Round($e.AudioPosition.TotalSeconds, 3)})
    }
    $synth.add_SpeakProgress($handler)
    $synth.SetOutputToWaveFile($wav)
    $synth.Speak($narration)
    $synth.Dispose()
    $dur = ([System.IO.FileInfo]$wav).Length
    $list = @($ev)
    $last = $list[$list.Count - 1].t
    Write-Output ("$tag events=$($list.Count) lastWordStart=$last fileBytes=$dur")
    $obj = [pscustomobject]@{voice = $voice; rate = $rate; narration = $narration; words = $list}
    $obj | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $dir "words_$tag.json") -Encoding UTF8
  }
}
