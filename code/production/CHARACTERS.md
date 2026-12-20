# Character Design Specifications

All characters are built from one articulated SVG rig (`src/sakuga/char.tsx`) with two-bone IK limbs,
a 34 px-radius head unit, cel shading and a warm rim light. Proportions are stylised: ~4.3 heads tall,
wide head, short legs, mitten hands, rounded shoes.

| | MIRA (lead) | BOY | GIRL | FATHER |
|---|---|---|---|---|
| Role | watch keeper | the slip | lost child | behind the glass |
| Scale | 1.0 | 0.9 | 0.66 | 0.98 |
| Detail | full | simple | simple | simple |
| Coat | `#e8a13a` / dark `#b96f24` | `#6fa0c9` / `#3f6e96` | `#c96f5a` / `#94463a` | `#4c5568` / `#2f3646` |
| Scarf | teal `#3f8f8a` | coral `#c96f5a` | gold `#e6c36a` | grey `#8a8f9c` |
| Skin | `#f2c9a0` | `#eec39a` | `#f2c9a0` | `#d9ae86` |
| Hair | dark brown `#3a2a26` | black-brown `#2c2420` | auburn `#4a2f24` | `#2c2420` |
| Trousers / shoes | `#2f3a4a` / `#241f26` | `#3a3448` / `#241f26` | `#3d3a52` / `#241f26` | `#2f3440` / `#1e1c22` |
| Accent (watch / prop) | brass `#e6c36a` | `#d9d2c0` | `#f0e2c0` | `#c9c2b0` |
| Ink | `#1a1620` | `#1a1620` | `#1a1620` | `#14121a` |
| Signature prop | brass watch (closed / open / glowing) | flying cap | paper boat | waiting-room glass |
| Movement personality | measured, deliberate, weight on the back foot | frantic dash, big arcs, tumbles | quick pattering run, arms up | still, heavy, slow reach |
| Acting style | eyes first, then head, then body; long holds | whole-body reactions, instant | head leads, body follows | minimal, restrained |

## Rig anatomy (per figure)
head · neck · shoulders · torso (coat) · hem · pelvis · thighs · knees · shins · ankles · feet (shoes) ·
upper arms · elbows · forearms · hands (mitten + thumb) · hair · scarf ribbon · watch.

Pivots: head at the neck base (y −298), shoulders at y −248, hips at y −142, feet on the ground line y = 0.
Limb lengths: thigh 72, shin 74, upper arm 54, forearm 52. IK clamps to the reachable range, so no limb
ever stretches or detaches.

## Expression set (9)
`neutral`, `sad`, `shock`, `determined`, `smile`, `empty`, `warm`, `gasp`, `strain` — each drives brows,
mouth curve and eye shape from one table, so the same face works in every shot.

## Views
This production is a 2.5D side-on stage: characters are drawn front-on and read through rotation,
scale, squash and camera angle. Three-quarter and profile views are approximated by head rotation and
body rotation, not by separate artwork (no image-generation tool is available in this environment).
