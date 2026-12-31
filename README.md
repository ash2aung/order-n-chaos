# Order & Chaos

A web version of the Order and Chaos board game. Two players take turns placing X or O on a grid. Order wins with five in a row. Chaos wins if the board fills with no line of five.

Play it at [ash2aung.me/order-n-chaos](https://ash2aung.me/order-n-chaos/).

Built with Next.js, React, and Tailwind CSS.

## Play modes

- **Human vs AI** - Play against the computer with adjustable role and turn order
- **Local 2-player** - Pass-and-play on one device

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run build:pages` | Static build for GitHub Pages, in `out/` |
| `npm test` | Run game logic tests |
| `npm run lint` | ESLint |

## Rules

1. The board is 6x6 by default (7, 8, or 9 also available).
2. On each turn, the active player chooses X or O, then picks an empty cell.
3. **Order** wins if five X's or five O's appear in a row, column, or diagonal.
4. **Chaos** wins if the board fills with no line of five.

Rows are labeled a, b, c... and columns 1, 2, 3...

## Project structure

```
src/
  lib/game/          Pure game engine (board, win detection, AI)
  hooks/             useGame reducer
  components/game/   UI components
  app/               Next.js App Router pages
```

## License

MIT
