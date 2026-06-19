import { cloneBoard, getEmptyCells } from "./board";
import { hasAnyWin } from "./winDetection";
import type { AIMove, CellValue, PlayerRole } from "./types";

type Spot = { r: number; c: number };

function simulateMove(
  board: CellValue[][],
  r: number,
  c: number,
  symbol: "X" | "O",
): boolean {
  const copy = cloneBoard(board);
  copy[r][c] = symbol;
  return hasAnyWin(copy).winner;
}

function symbolCreatesWin(
  board: CellValue[][],
  r: number,
  c: number,
  symbol: "X" | "O",
): boolean {
  return simulateMove(board, r, c, symbol);
}

function isDualThreat(board: CellValue[][], r: number, c: number): boolean {
  return (
    symbolCreatesWin(board, r, c, "X") && symbolCreatesWin(board, r, c, "O")
  );
}

function isSafeChaosMove(
  board: CellValue[][],
  r: number,
  c: number,
  symbol: "X" | "O",
): boolean {
  return !symbolCreatesWin(board, r, c, symbol);
}

type LineThreat = {
  r: number;
  c: number;
  symbol: "X" | "O";
  blockR: number;
  blockC: number;
  blockSymbol: "X" | "O";
};

function scanFourInRowThreats(board: CellValue[][]): LineThreat[] {
  const size = board.length;
  const threats: LineThreat[] = [];
  const directions = [
    { dr: 0, dc: 1 },
    { dr: 1, dc: 0 },
    { dr: 1, dc: 1 },
    { dr: 1, dc: -1 },
  ];

  for (const { dr, dc } of directions) {
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        for (const symbol of ["X", "O"] as const) {
          const cells: { r: number; c: number; val: CellValue }[] = [];
          let emptyCount = 0;
          let emptySpot: Spot | null = null;

          for (let k = 0; k < 5; k++) {
            const nr = r + dr * k;
            const nc = c + dc * k;
            if (nr < 0 || nc < 0 || nr >= size || nc >= size) break;
            const val = board[nr][nc];
            cells.push({ r: nr, c: nc, val });
            if (val === null) {
              emptyCount++;
              emptySpot = { r: nr, c: nc };
            } else if (val !== symbol) {
              emptyCount = -1;
              break;
            }
          }

          if (cells.length === 5 && emptyCount === 1 && emptySpot) {
            const blockSymbol = symbol === "X" ? "O" : "X";
            threats.push({
              r,
              c,
              symbol,
              blockR: emptySpot.r,
              blockC: emptySpot.c,
              blockSymbol,
            });
          }
        }
      }
    }
  }

  return threats;
}

function pickCenterish(spots: Spot[], size: number): Spot {
  const center = (size - 1) / 2;
  const sorted = [...spots].sort((a, b) => {
    const distA = Math.abs(a.r - center) + Math.abs(a.c - center);
    const distB = Math.abs(b.r - center) + Math.abs(b.c - center);
    return distA - distB;
  });
  const pool = sorted.slice(0, Math.min(3, sorted.length));
  return pool[Math.floor(Math.random() * pool.length)];
}

function pickSafeChaosMove(
  board: CellValue[][],
  emptySpots: Spot[],
): AIMove | null {
  const safeMoves: AIMove[] = [];

  for (const { r, c } of emptySpots) {
    if (isDualThreat(board, r, c)) continue;

    for (const symbol of ["X", "O"] as const) {
      if (isSafeChaosMove(board, r, c, symbol)) {
        safeMoves.push({ r, c, symbol });
      }
    }
  }

  if (safeMoves.length > 0) {
    return safeMoves[Math.floor(Math.random() * safeMoves.length)];
  }

  const nonDual = emptySpots.filter(({ r, c }) => !isDualThreat(board, r, c));
  if (nonDual.length === 0) return null;

  const spot = pickCenterish(nonDual, board.length);
  const xSafe = isSafeChaosMove(board, spot.r, spot.c, "X");
  const oSafe = isSafeChaosMove(board, spot.r, spot.c, "O");
  if (xSafe) return { r: spot.r, c: spot.c, symbol: "X" };
  if (oSafe) return { r: spot.r, c: spot.c, symbol: "O" };

  const spot2 = nonDual[0];
  return {
    r: spot2.r,
    c: spot2.c,
    symbol: Math.random() > 0.5 ? "X" : "O",
  };
}

export function getAIMove(
  board: CellValue[][],
  aiRole: PlayerRole,
): AIMove | null {
  const emptySpots = getEmptyCells(board);
  if (emptySpots.length === 0) return null;

  if (aiRole === "Order") {
    const wins: AIMove[] = [];
    for (const { r, c } of emptySpots) {
      if (symbolCreatesWin(board, r, c, "X")) wins.push({ r, c, symbol: "X" });
      if (symbolCreatesWin(board, r, c, "O")) wins.push({ r, c, symbol: "O" });
    }
    if (wins.length > 0) return wins[0];
  }

  if (aiRole === "Chaos") {
    for (const { r, c } of emptySpots) {
      const xWin = symbolCreatesWin(board, r, c, "X");
      const oWin = symbolCreatesWin(board, r, c, "O");
      if (xWin && !oWin) return { r, c, symbol: "O" };
      if (oWin && !xWin) return { r, c, symbol: "X" };
    }

    const threats = scanFourInRowThreats(board);
    for (const threat of threats) {
      if (board[threat.blockR][threat.blockC] !== null) continue;
      if (
        isSafeChaosMove(
          board,
          threat.blockR,
          threat.blockC,
          threat.blockSymbol,
        )
      ) {
        return {
          r: threat.blockR,
          c: threat.blockC,
          symbol: threat.blockSymbol,
        };
      }
    }

    const safe = pickSafeChaosMove(board, emptySpots);
    if (safe) return safe;
  }

  const spot = pickCenterish(emptySpots, board.length);
  const symbol = Math.random() > 0.5 ? "X" : "O";
  return { r: spot.r, c: spot.c, symbol };
}

export function moveCompletesLine(
  board: CellValue[][],
  move: AIMove,
): boolean {
  return symbolCreatesWin(board, move.r, move.c, move.symbol);
}
