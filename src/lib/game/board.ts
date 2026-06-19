import type { CellValue } from "./types";

export function createBoard(size: number): CellValue[][] {
  return Array.from({ length: size }, () => Array(size).fill(null));
}

export function cloneBoard(board: CellValue[][]): CellValue[][] {
  return board.map((row) => [...row]);
}

export function getEmptyCells(
  board: CellValue[][],
): { r: number; c: number }[] {
  const spots: { r: number; c: number }[] = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c] === null) spots.push({ r, c });
    }
  }
  return spots;
}

export function isBoardFull(board: CellValue[][]): boolean {
  return board.every((row) => row.every((cell) => cell !== null));
}

export function rowLabel(r: number): string {
  return String.fromCharCode(97 + r);
}

export function colLabel(c: number): string {
  return String(c + 1);
}
