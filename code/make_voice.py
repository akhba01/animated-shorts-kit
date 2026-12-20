# Generate the narrator voice for The Clock That Ran Five Minutes Fast with Kokoro TTS.
# Reads the narration (no shot markers), writes public/03_clock/voice.wav at 24 kHz mono.
import os, re
os.environ.setdefault('HF_HUB_DISABLE_TELEMETRY', '1')
from kokoro import KPipeline
import soundfile as sf
import numpy as np

OUT = 'public/03_clock'
os.makedirs(OUT, exist_ok=True)

NARRATION = """The town clock was always five minutes fast, and one old man knew why.
Every morning at six, Elias climbed the tower stairs and wound it by hand. Forty-one steps. Nine years.
The banker, Mr. Crane, watched him do it.
"Five minutes fast? That's not a clock, that's a lie with hands."
"Everyone in town is late," Crane told the council. "Fire him."
They did. Word got around the old man was mad.
The tailor charged by the true hour. A customer waited, and waited, and missed her train.
One dropped schedule. Then another. Then every train crew stopped trusting the clock.
On a cold October morning, the 7:15 ran five minutes early. Nobody knew.
The tower clock said 7:12. Nobody hurried. The train didn't wait.
Forty passengers left on the platform, and half were the town council.
Elias climbed the stairs the next morning and wound the clock again.
"You see," he said, "I never kept the clock right. I kept the town right."
"Trains don't run on your watches. They run five minutes ahead."
That day, the council ordered the clock set forward. Permanently.
Crane checked it himself, twice. It was six minutes fast.
He never found the extra minute. But nobody in that town was late again."""

# split into paragraphs so each is generated then joined with a short pause
paras = [p.strip() for p in NARRATION.split('\n') if p.strip()]
pipeline = KPipeline(lang_code='a')  # American English
voice = 'am_michael'  # warm male narrator

chunks = []
pause = np.zeros(int(24000 * 0.42), dtype=np.float32)
for i, p in enumerate(paras):
    gen = pipeline(p, voice=voice, speed=1.12)
    audio = np.concatenate([g.audio.detach().cpu().numpy() for g in gen])
    chunks.append(audio)
    if i < len(paras) - 1:
        chunks.append(pause)
    print(f'para {i + 1}/{len(paras)}: {len(audio) / 24000:.1f}s')

full = np.concatenate(chunks)
sf.write(f'{OUT}/voice.wav', full, 24000)
print(f'TOTAL {len(full) / 24000:.2f}s -> {OUT}/voice.wav')
