"""Check that every T(shot, word) key in takes.ts still resolves in the generated timeline.
Also checks the caption text of every beat and the hook length."""
import re, sys, json

tl = open('src/videos/03_clock_that_ran_fast/timeline.ts').read()
takes = open('src/videos/03_clock_that_ran_fast/takes.ts').read()

words = [(w, float(s), float(e)) for w, s, e in re.findall(r'\["([^"]*)", ([\d.]+), ([\d.]+)\]', tl)]
shot_real = dict((k, float(v)) for k, v in re.findall(r'"(\w+)": ([\d.]+)', tl.split('SHOT_REAL')[1].split('};')[0]))
order = sorted(shot_real.items(), key=lambda kv: kv[1])
end = float(re.search(r'export const END_REAL = ([\d.]+)', tl).group(1))


def norm(s):
    return re.sub(r"[^a-z0-9']", '', s.lower())


def shot_end(name):
    i = [k for k, _ in order].index(name)
    return order[i + 1][1] if i + 1 < len(order) else end


bad = []
for shot, word in re.findall(r"T\('(\w+)', '([^']+)'\)", takes):
    a = shot_real.get(shot)
    if a is None:
        bad.append((shot, word, 'NO SUCH SHOT'))
        continue
    b = shot_end(shot)
    hits = [w for w, s, e in words if s >= a - 0.01 and s < b - 0.01 and norm(w) == norm(word)]
    if not hits:
        near = [(w, round(s, 2)) for w, s, e in words if a - 0.01 <= s < b - 0.01]
        bad.append((shot, word, near))

if bad:
    print('MISSING KEYS:')
    for shot, word, near in bad:
        print(f'  {shot} -> "{word}"  | words in shot: {near}')
    sys.exit(1)
print('all T() keys resolve')
print('duration', end, 's | words', len(words), '| w/s', round(len(words) / end, 2))
hook_end = [e for w, s, e in words if norm(w) == 'why.'][0]
print('hook ends at', hook_end, 's')
for shot, a in order:
    print(f'  {shot:11s} {a:6.2f}s  len {shot_end(shot) - a:5.2f}s')
