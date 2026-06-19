import type { CellValue, WinResult } from "./types";

export function checkWinLine(
  board: CellValue[][],
  piece: CellValue,
): WinResult {
  if (!piece) return { winner: false, line: null };
  const size = board.length;

  for (let r = 0; r < size; r++) {
    for (let c = 0; c <= size - 5; c++) {
      if (board[r].slice(c, c + 5).every((cell) => cell === piece)) {
        return {
          winner: true,
          line: Array.from({ length: 5 }, (_, k) => ({ r, c: c + k })),
        };
      }
    }
  }

  for (let c = 0; c < size; c++) {
    for (let r = 0; r <= size - 5; r++) {
      let match = true;
      const line = [];
      for (let k = 0; k < 5; k++) {
        if (board[r + k][c] !== piece) {
          match = false;
          break;
        }
        line.push({ r: r + k, c });
      }
      if (match) return { winner: true, line };
    }
  }

  for (let r = 0; r <= size - 5; r++) {
    for (let c = 0; c <= size - 5; c++) {
      let match = true;
      const line = [];
      for (let k = 0; k < 5; k++) {
        if (board[r + k][c + k] !== piece) {
          match = false;
          break;
        }
        line.push({ r: r + k, c: c + k });
      }
      if (match) return { winner: true, line };
    }
  }

  for (let r = 4; r < size; r++) {
    for (let c = 0; c <= size - 5; c++) {
      let match = true;
      const line = [];
      for (let k = 0; k < 5; k++) {
        if (board[r - k][c + k] !== piece) {
          match = false;
          break;
        }
        line.push({ r: r - k, c: c + k });
      }
      if (match) return { winner: true, line };
    }
  }

  return { winner: false, line: null };
}

export function checkFiveInARow(
  board: CellValue[][],
  piece: CellValue,
): boolean {
  return checkWinLine(board, piece).winner;
}

export function hasAnyWin(board: CellValue[][]): WinResult {
  const x = checkWinLine(board, "X");
  if (x.winner) return x;
  return checkWinLine(board, "O");
}
