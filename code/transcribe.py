# Transcribe the generated voice with Whisper and write word timings (words.json) for timeline.py.
# usage: python transcribe.py <wav> <out.json>
import sys, json
import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel

src, out = sys.argv[1], sys.argv[2]
model = WhisperModel('base.en', device='cpu', compute_type='int8')
audio, sr = sf.read(src, dtype='float32')
if audio.ndim > 1:
    audio = audio.mean(axis=1)
segments, _ = model.transcribe(audio, word_timestamps=True, vad_filter=False)
words = []
for seg in segments:
    for w in seg.words or []:
        t = w.word.strip()
        if t:
            words.append({'w': t, 's': round(w.start, 3), 'e': round(w.end, 3)})
json.dump(words, open(out, 'w'), indent=1)
print(len(words), 'words ->', out)
print('last end', words[-1]['e'] if words else 0)
