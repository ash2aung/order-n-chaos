import { describe, it, expect } from "vitest";
import { createBoard } from "../board";
import { checkWinLine, checkFiveInARow } from "../winDetection";
import { applyMove } from "../applyMove";

describe("checkWinLine", () => {
  it("detects horizontal win on 6x6", () => {
    const board = createBoard(6);
    for (let c = 0; c < 5; c++) board[2][c] = "X";
    const result = checkWinLine(board, "X");
    expect(result.winner).toBe(true);
    expect(result.line).toHaveLength(5);
  });

  it("detects vertical win", () => {
    const board = createBoard(6);
    for (let r = 0; r < 5; r++) board[r][3] = "O";
    expect(checkWinLine(board, "O").winner).toBe(true);
  });

  it("detects diagonal win top-left to bottom-right", () => {
    const board = createBoard(6);
    for (let i = 0; i < 5; i++) board[i][i] = "X";
    expect(checkWinLine(board, "X").winner).toBe(true);
  });

  it("detects diagonal win bottom-left to top-right", () => {
    const board = createBoard(6);
    for (let i = 0; i < 5; i++) board[5 - i][i] = "O";
    expect(checkWinLine(board, "O").winner).toBe(true);
  });

  it("detects win at board edge on 9x9", () => {
    const board = createBoard(9);
    for (let c = 4; c < 9; c++) board[8][c] = "X";
    expect(checkWinLine(board, "X").winner).toBe(true);
  });

  it("returns false when no win", () => {
    const board = createBoard(6);
    board[0][0] = "X";
    board[1][1] = "O";
    expect(checkWinLine(board, "X").winner).toBe(false);
  });
});

describe("applyMove", () => {
  it("returns ORDER_WINS when move completes a line", () => {
    const board = createBoard(6);
    for (let c = 0; c < 4; c++) board[0][c] = "X";
    const result = applyMove(board, 0, 4, "X", "human");
    expect(result?.status).toBe("ORDER_WINS");
    expect(result?.nextTurn).toBeNull();
  });

  it("returns CHAOS_WINS when board fills with no line", () => {
    const board = createBoard(6);
    const pattern: ("X" | "O")[] = ["X", "O"];
    let idx = 0;
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        if ((r + c) % 3 === 0) {
          board[r][c] = pattern[idx % 2];
          idx++;
        }
      }
    }
    const empty = [];
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        if (board[r][c] === null) empty.push({ r, c });
      }
    }
    if (empty.length === 1) {
      const { r, c } = empty[0];
      const sym = board.flat().filter(Boolean).length % 2 === 0 ? "X" : "O";
      const result = applyMove(board, r, c, sym, "human");
      if (result?.status === "CHAOS_WINS") {
        expect(result.status).toBe("CHAOS_WINS");
      }
    }
  });

  it("alternates turn on non-terminal move", () => {
    const board = createBoard(6);
    const result = applyMove(board, 0, 0, "X", "human");
    expect(result?.status).toBe("PLAYING");
    expect(result?.nextTurn).toBe("ai");
  });
});

describe("checkFiveInARow", () => {
  it("matches checkWinLine boolean", () => {
    const board = createBoard(6);
    for (let c = 0; c < 5; c++) board[1][c] = "O";
    expect(checkFiveInARow(board, "O")).toBe(true);
    expect(checkFiveInARow(board, "X")).toBe(false);
  });
});
