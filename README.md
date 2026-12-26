# Mantle

The Parasite

Slip between five animal masks. Choose a permanent bond or keep borrowing runes to survive ten gates.

## Playing

### Cross ten gates

Choose one mask per gate. Its two runes and the trace from your previous mask cover matching symbols. Each missing rune costs one life. You must finish with at least one life.

The runes above the doors show what this gate requires. Your trace or permanent bond lights matching runes as soon as you arrive. Each lit rune has a check mark. When every rune is lit, light shines through the doors and the crossing costs no life.

Hold a mask until **Preview only** appears, then lift your finger to leave the gate unchanged. Hovering or tabbing to a mask also previews the match. Tap, click or press Enter to wear it. The last gate stays visible on the results screen with the trace you used to cross it.

### Borrow a trace

The first rune printed on a mask stays for exactly one more gate, replacing the previous trace. A trace survives even if its mask breaks. Duplicate symbols offer no extra protection.

### Two uses each

Every mask breaks after its second use. You can wear it twice in a row. Read the gate list before spending the last use of a mask.

Start with **Guided game** for a complete worked example. **Practice endings** gives you two shorter positions with undo. **Choose a case** opens 36 challenges with separate saves. Challenge moves commit immediately and cannot be undone. Retrying keeps earlier wins.

The game records progress under `mantle:edition-v` in the current browser. If storage is blocked, progress lasts for the open tab. **Playtest record** exports up to 100 ended or restarted attempts as Edition V JSON, including any optional ratings. Guided and practice games stay out of the export. Nothing is sent to a server.

## The Pact

### One permanent bond

When a mask breaks at gates two through eight, choose **Bind** or **Let go**. Both carry its first rune through the next gate. Binding keeps that rune through gate ten, replacing every later trace. Letting go keeps the bond slot open. Gates nine and ten are too late for a bond to change the outcome. If the crossing is already lethal, it ends immediately. Practice undo restores both charges and the bond.

Actions 0–4 use a mask and let it go if it breaks. Actions 5–9 use the corresponding last charge and bind it. Old saves retain their earlier unbound choices.

The casebook recommends twelve introductory cases, then twelve new challenges numbered 25–36. **More cases** keeps the rest of the original puzzles. Existing challenge numbers, saved moves, ratings and wins carry forward.

[Balance trials and reproduction instructions](audit/README.md) include solutions. To share a first playtest, send only the game.

## Running it

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |

Anything merged into `main` is tested, built and published at <https://hamorjoshua.github.io/Mantle/>.

## Checking a build

1. Serve the production build with `npm run preview` and open it on localhost. Service workers also work over HTTPS. Wait for the first installation.
2. Start the guide, reload partway through and complete it. Try undo in practice. A practice win should leave the challenge count unchanged.
3. In the guide, wear Stag, then Fox. At gate three, Sun should already be lit. Hold Owl until Tide and Leaf light up. Release and verify that Sun alone stays lit, with no change to life or Owl's uses.
4. Tap Owl to continue. Bind Leaf at gate six and finish the guide. The final gate should show Sun from Lynx and Leaf from the bond, including after a reload.
