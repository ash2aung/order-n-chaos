import { cloneBoard } from "./board";
import { checkWinLine } from "./winDetection";
import { isValidMove } from "./validators";
import type { CellValue, MoveResult, TurnOwner } from "./types";

export function applyMove(
  board: CellValue[][],
  r: number,
  c: number,
  symbol: "X" | "O",
  currentTurn: TurnOwner,
): MoveResult | null {
  if (!isValidMove(board, r, c)) return null;

  const newBoard = cloneBoard(board);
  newBoard[r][c] = symbol;

  const xResult = checkWinLine(newBoard, "X");
  const oResult = checkWinLine(newBoard, "O");

  if (xResult.winner || oResult.winner) {
    return {
      board: newBoard,
      status: "ORDER_WINS",
      winningLine: xResult.line || oResult.line,
      nextTurn: null,
    };
  }

  const isFull = newBoard.every((row) => row.every((cell) => cell !== null));
  if (isFull) {
    return {
      board: newBoard,
      status: "CHAOS_WINS",
      winningLine: null,
      nextTurn: null,
    };
  }

  return {
    board: newBoard,
    status: "PLAYING",
    winningLine: null,
    nextTurn: nextTurn(currentTurn),
  };
}

function nextTurn(current: TurnOwner): TurnOwner {
  switch (current) {
    case "human":
      return "ai";
    case "ai":
      return "human";
    case "player1":
      return "player2";
    case "player2":
      return "player1";
    default:
      return current;
  }
}
