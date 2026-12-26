# Mantle · The Masquerade

You see the rival’s masks. Only the rival sees yours.

**Design review** · [Read the brief and six sample pieces](DESIGN.md) · [Inspect the vocabulary and first experiments](RESEARCH.md)

This branch starts a new solo phone game. Running the app shows the original installation and screen checks. There is no game engine or opponent on this branch yet.

## What carries forward

The [phone framework](src/frame/README.md) supports installation, safe areas, offline play and updates. The original scaffold comes from [`0fe2873`](https://github.com/hamorjoshua/Mantle/tree/0fe287318a5cbf7ed522bdf9238cf22e8547c1e4). The [previous game at the branch point](https://github.com/hamorjoshua/Mantle/tree/af7be70d5f748b4791e0d3e756fcd6ca0f543c53) keeps its own rules, artwork, cases, tests and progress format. Give the new game a fresh storage key and leave previous saves alone.

This branch is for design review. Merging it by itself would publish the framework check in place of the live game.

## Running the frame

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |
