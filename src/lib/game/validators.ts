import type { CellValue } from "./types";

export function isInBounds(board: CellValue[][], r: number, c: number): boolean {
  return r >= 0 && c >= 0 && r < board.length && c < board[r].length;
}

export function isValidMove(
  board: CellValue[][],
  r: number,
  c: number,
): boolean {
  return isInBounds(board, r, c) && board[r][c] === null;
}
