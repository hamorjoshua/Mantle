# Mantle · First experiments

[Read the design brief](DESIGN.md)

## Vocabulary

These are proposed jobs across the pool, including roles beyond the six samples. A dash marks an open slot. The table distinguishes effects that merely remove something from those that spend it to get something else.

| Noun | Enters | Leaves | While present | Quantity matters | Spent on |
| --- | --- | --- | --- | --- | --- |
| Mask | Deal | Presentation | Unknown face | Possible identities | Present |
| House | Mask and guest deal | Swap guest houses | Two favor | Remaining matches | Present |
| Crest | Mask and guest deal | Swap crests | One favor | Calling Card | Present |
| Guest | Court opens | Court closes | Available match | Open guests | — |
| Favor | Match | — | Public lead | Race to 14 | — |
| Candle | Court opens | Action | Time to learn | Remaining questions | Whisper |
| Whisper | Candle action | Reveal | Public evidence | Consistent faces | — |
| Seal | Once per court | Expires | Blocks a guest | Turns left | One intervention |

The first draft called access an invitation. The seal already does that work, so the extra noun was cut. A masked slot must never glow because it secretly matches.

## Six ways to mix factions

| Pair | Plan to try |
| --- | --- |
| Heralds + Tailors | Learn the crest, then arrange the house. |
| Heralds + Ushers | Eliminate one candidate and force a revealing seal. |
| Heralds + Revelers | Whisper once and use a double entrance to exploit the result. |
| Tailors + Ushers | Move a seal to a guest whose traits just changed. |
| Tailors + Revelers | Arrange two useful guesses before the opponent blocks either. |
| Ushers + Revelers | Reopen two guests long enough to use both. |

## Questions before writing the engine

Can a player infer hidden masks from the legal move list or a bot score? What does a seal reveal against a rival who bluffs? Is the best first move always a whisper?

## Test the defining restriction

Turn both trays face up to their owners, leaving costs, seals and guests unchanged. Report redundant inspections separately. Then replace inspections with equal-cost guest moves to test whether inference still beats an equivalent open game.

Make sure legal targets, previews and rival search never expose an unknown trait. Permute compatible hidden faces and require identical observations. Compare a trait counter with a player who also reads seals, against both habitual and bluffing rivals.

## Trial protocol

**First deal** — Write down setup, ties, costs, exhaustion and all legal targets. Start with about twenty simple pieces, drawing from all four factions. Give the human and rival the same legal moves and observation rules. Keep unknown facts out of legal highlights and search inputs.

**Rivals** — Compare random play, immediate gain and two increasing search budgets. Sample hidden information consistent with the public history. Run an equal-budget match with the rival’s habit switched off. Measure latency separately on a phone.

**Matched trials** — For each version, pair all six faction combinations against each other and themselves. Start with ten independent seeds per pairing and swap seats for each seed. That gives 21 pairings × 10 seeds × 2 seats = 420 games per version. Replay identical deals across one-rule changes. Keep a fresh seed block for the final check.

**Decision quality** — Record the options offered, the chosen use, the best immediate alternative, lead changes, repeated actions, time to finish and recoveries from a deficit halfway through. Count each piece’s uses and nonuse. Record fuel use only where fuel exists. Compare longer searches within this game, including uncertainty across deals.

**Failure signals** — Investigate a pair outside 40–60% overall, a single use above 80%, or fuel use at 60% or more. Look for a piece in over half the winning sets, compare its base inclusion rate and rerun without it. Treat these as prompts to inspect matches. Report ties separately.

**Review** — Read at least one whole match and record where the decisions stopped changing. Log one change, reason, before and after, and whether it stayed. Keep failed changes. On a plain phone screen ask the player what was fun, what dragged and which missing fact would have changed a hard choice.

## Design log

| Version | Change | Reason | Evidence | Next |
| --- | --- | --- | --- | --- |
| 0 | Propose the rule “You see the rival’s masks. Only the rival sees yours.” | Test whether the same piece changes value with the rival’s options. | Desk review only. No game trials yet. | What did Vesper’s seal tell you that the crest alone did not? |
