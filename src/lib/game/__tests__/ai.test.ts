import { describe, it, expect } from "vitest";
import { createBoard } from "../board";
import { getAIMove, moveCompletesLine } from "../ai";

describe("getAIMove as Order", () => {
  it("takes an immediate winning move", () => {
    const board = createBoard(6);
    for (let c = 0; c < 4; c++) board[3][c] = "X";
    const move = getAIMove(board, "Order");
    expect(move).not.toBeNull();
    expect(move?.r).toBe(3);
    expect(move?.c).toBe(4);
    expect(move?.symbol).toBe("X");
  });
});

describe("getAIMove as Chaos", () => {
  it("blocks opponent one-move win", () => {
    const board = createBoard(6);
    for (let c = 0; c < 4; c++) board[2][c] = "X";
    const move = getAIMove(board, "Chaos");
    expect(move).not.toBeNull();
    expect(move?.r).toBe(2);
    expect(move?.c).toBe(4);
    expect(move?.symbol).toBe("O");
  });

  it("does not return a move that completes a line on random fallback", () => {
    for (let trial = 0; trial < 20; trial++) {
      const board = createBoard(6);
      board[0][0] = "X";
      board[0][1] = "X";
      board[0][2] = "X";
      board[0][3] = "X";
      board[1][0] = "O";
      board[2][0] = "O";
      board[3][0] = "O";
      board[4][0] = "O";
      const move = getAIMove(board, "Chaos");
      if (move) {
        expect(moveCompletesLine(board, move)).toBe(false);
      }
    }
  });

  it("returns null on full board", () => {
    const board = createBoard(6);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        board[r][c] = (r + c) % 2 === 0 ? "X" : "O";
      }
    }
    expect(getAIMove(board, "Chaos")).toBeNull();
  });
});
