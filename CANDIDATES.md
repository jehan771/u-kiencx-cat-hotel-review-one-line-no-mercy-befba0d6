# Cat Hotel Review: One Line, No Mercy — candidate scoring (DEV, my own judgement vs judge brief)

Gate: 1-159 chars. Judge criteria in order: (1) real one-line cat hotel review,
human as the stay; (2) humour weighed hardest, setup + punch inside the line;
(3) freshness — NOT knocked-glass, 3am feeding or cardboard-box material;
(4) unmistakably feline voice, human as hotel/staff; (5) economy. Scale max 25.
DEV only. Leaderboard: blind, 0 entries visible — no top-10 pattern. Subs ~943.

## v1 (6 candidates)
| # | candidate | chars | total |
|---|-----------|-------|-------|
| a | The turndown service made the bed, then sat on it. The minibar is empty, the staff is asleep on my pillow. Two stars. | 117 | 22 (5,4,4,5,4) |
| b | Room service brought kibble again. I ordered the sunbeam, it arrived lukewarm, and the concierge is ignoring me from the sofa. | 126 | 19 (5,3,4,4,3) |
| c | Five stars for the windowsill, zero for the human who keeps moving my sunbeam by closing the curtains. Will return. Probably. | 125 | 18 (5,3,3,4,4) |
| d | The bed was warm until the staff got in it. Breakfast was late, the wifi is just staring at birds. Two stars. | 109 | 18 (5,3,3,4,4) |
| e | Checked in for a nap, woke up in a carrier at the vet. One star. The lobby smells of betrayal and disinfectant. | 111 | 24 (5,5,5,5,4) |
| f | The human refilled my bowl, then ate my seat. Service was prompt, the view was mine first. Three stars, grudgingly. | 115 | 20 (5,4,3,4,4) |

v1 best: e at 24. Vet-carrier twist is the freshest angle; hotel frame holds
throughout (checked in / lobby); "betrayal and disinfectant" is the punch.

## v2 — hypothesis: vet/carrier twist variants, tighter
| # | candidate | chars | total |
|---|-----------|-------|-------|
| v2-1 | Booked a sunny windowsill, woke up in a carrier at the vet. One star. The concierge is a traitor in scrubs. | 112 | 22 (5,4,4,5,4) |
| v2-2 | The spa treatment was a bath. I did not book a bath. One star, and the staff is still picking fur out of its teeth. | 117 | 22 (5,4,4,5,4) |

None beats 24. Keep v1 e.

## v3 — hypothesis: minibar/trust angle
| # | candidate | chars | total |
|---|-----------|-------|-------|
| v3-1 | Room service delivered me to the vet in a carrier. One star. The minibar was empty and so, now, is my trust. | 112 | 20 (5,4,4,4,3) |

Does not beat 24. Stop: 2 consecutive non-improving iterations.

## Final
v1 e. DEV score: v1 24/25 -> final 24/25 (no improvement found in v2/v3).
