# Generate the narrator voice for The Meter Man (short 04) with Kokoro TTS.
# Writes public/04_meter_man/script.txt (with [beat] markers for timeline.py) and voice.wav (24 kHz mono).
# Voice: am_michael, speed 1.12, 0.30 s pause between beats.
import os
os.environ.setdefault('HF_HUB_DISABLE_TELEMETRY', '1')
from kokoro import KPipeline
import soundfile as sf
import numpy as np

OUT = 'public/04_meter_man'
os.makedirs(OUT, exist_ok=True)

# one line per beat: (beat name, narration). No markers inside the spoken text.
BEATS = [
    ('hook', "An old man fed a parking meter every hour, and no car ever parked there."),
    ('street', "Arthur Bell walked two blocks to feed one meter. Tipped his cap. Walked back."),
    ('banker', "The banker laughed. \"He's paying our salaries, boys.\""),
    ('shop', "\"You're paying for other people's parking.\""),
    ('legal', "Then a cop wrote him a ticket. Meter feeding was illegal."),
    ('watch', "That winter, Arthur sold his pocket watch for a roll of nickels. The meter had a flag. That was enough."),
    ('worse', "Then the meter jammed. He fed it anyway, coin after coin, until the box would take no more."),
    ('city', "The city sent a tow truck. The chain came up under Pike's new car. They took the meters, and the car."),
    ('confront', "\"You did this!\" Pike shouted. \"You and your nickels!\""),
    ('turn', "\"You see,\" Arthur said, \"I wasn't paying for parking. I was paying for the funeral.\""),
    ('twist', "They buried the meters in the square. By Friday, parking was free."),
    ('last', "Pike paid for the headstone. Arthur got his watch back, and winked."),
]

with open(f'{OUT}/script.txt', 'w', encoding='utf-8') as f:
    f.write(''.join(f'[{beat}] {text}\n' for beat, text in BEATS))

pipeline = KPipeline(lang_code='a')
voice = 'am_michael'

chunks = []
pause = np.zeros(int(24000 * 0.30), dtype=np.float32)
for i, (beat, text) in enumerate(BEATS):
    gen = pipeline(text, voice=voice, speed=1.12)
    audio = np.concatenate([g.audio.detach().cpu().numpy() for g in gen])
    chunks.append(audio)
    if i < len(BEATS) - 1:
        chunks.append(pause)
    print(f'{beat}: {len(audio) / 24000:.2f}s')

full = np.concatenate(chunks)
sf.write(f'{OUT}/voice.wav', full, 24000)
print(f'TOTAL {len(full) / 24000:.2f}s -> {OUT}/voice.wav')
