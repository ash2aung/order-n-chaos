"use client";

import { useReducer, useCallback, useEffect, useRef } from "react";
import {
  createBoard,
  applyMove,
  getAIMove,
  isBoardFull,
  type GameConfig,
  type GameMode,
  type GameStatus,
  type PlayerRole,
  type TurnOwner,
  type WinningCell,
  type CellValue,
} from "@/lib/game";

export type GamePhase = "setup" | "playing";

export type GameState = {
  phase: GamePhase;
  mode: GameMode;
  board: CellValue[][];
  boardSize: number;
  turn: TurnOwner;
  status: GameStatus;
  winningLine: WinningCell[] | null;
  selectedSymbol: "X" | "O";
  humanRole: PlayerRole;
  aiRole: PlayerRole;
  player1Role: PlayerRole;
  player2Role: PlayerRole;
};

type Action =
  | { type: "START_GAME"; config: GameConfig }
  | { type: "PLACE"; r: number; c: number; symbol: "X" | "O" }
  | { type: "SET_SYMBOL"; symbol: "X" | "O" }
  | { type: "RESET" }
  | { type: "GO_SETUP" }
  | { type: "CHAOS_WINS" };

function resolveRoles(config: GameConfig): {
  humanRole: PlayerRole;
  aiRole: PlayerRole;
  player1Role: PlayerRole;
  player2Role: PlayerRole;
} {
  if (config.mode === "human-vs-ai") {
    const humanRole =
      config.humanRole ?? (Math.random() > 0.5 ? "Order" : "Chaos");
    return {
      humanRole,
      aiRole: humanRole === "Order" ? "Chaos" : "Order",
      player1Role: "Order",
      player2Role: "Chaos",
    };
  }
  const p1 = config.player1Role ?? "Order";
  return {
    humanRole: "Order",
    aiRole: "Chaos",
    player1Role: p1,
    player2Role: p1 === "Order" ? "Chaos" : "Order",
  };
}

function resolveFirstTurn(
  config: GameConfig,
  mode: GameMode,
): TurnOwner {
  if (config.firstTurn) return config.firstTurn;
  if (mode === "human-vs-ai") {
    return Math.random() > 0.5 ? "human" : "ai";
  }
  return "player1";
}

function initialState(): GameState {
  return {
    phase: "setup",
    mode: "human-vs-ai",
    board: createBoard(6),
    boardSize: 6,
    turn: "human",
    status: "PLAYING",
    winningLine: null,
    selectedSymbol: "X",
    humanRole: "Order",
    aiRole: "Chaos",
    player1Role: "Order",
    player2Role: "Chaos",
  };
}

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "GO_SETUP":
      return { ...initialState(), phase: "setup" };

    case "RESET": {
      const config: GameConfig = {
        mode: state.mode,
        boardSize: state.boardSize,
        humanRole: state.humanRole,
        aiRole: state.aiRole,
        player1Role: state.player1Role,
        player2Role: state.player2Role,
        firstTurn:
          state.mode === "human-vs-ai"
            ? state.turn === "human"
              ? "human"
              : "ai"
            : state.turn === "player1"
              ? "player1"
              : "player2",
      };
      return reducer(state, { type: "START_GAME", config });
    }

    case "START_GAME": {
      const { config } = action;
      const roles = resolveRoles(config);
      const turn = resolveFirstTurn(config, config.mode);
      return {
        phase: "playing",
        mode: config.mode,
        board: createBoard(config.boardSize),
        boardSize: config.boardSize,
        turn,
        status: "PLAYING",
        winningLine: null,
        selectedSymbol: "X",
        ...roles,
      };
    }

    case "SET_SYMBOL":
      return { ...state, selectedSymbol: action.symbol };

    case "CHAOS_WINS":
      return {
        ...state,
        status: "CHAOS_WINS",
        winningLine: null,
      };

    case "PLACE": {
      if (state.status !== "PLAYING") return state;
      const result = applyMove(
        state.board,
        action.r,
        action.c,
        action.symbol,
        state.turn,
      );
      if (!result) return state;
      return {
        ...state,
        board: result.board,
        status: result.status,
        winningLine: result.winningLine,
        turn: result.nextTurn ?? state.turn,
      };
    }

    default:
      return state;
  }
}

export function useGame() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const aiPending = useRef(false);

  const startGame = useCallback((config: GameConfig) => {
    dispatch({ type: "START_GAME", config });
  }, []);

  const placeMove = useCallback(
    (r: number, c: number, symbol: "X" | "O") => {
      dispatch({ type: "PLACE", r, c, symbol });
    },
    [],
  );

  const setSymbol = useCallback((symbol: "X" | "O") => {
    dispatch({ type: "SET_SYMBOL", symbol });
  }, []);

  const resetGame = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  const goToSetup = useCallback(() => {
    dispatch({ type: "GO_SETUP" });
  }, []);

  useEffect(() => {
    if (
      state.mode !== "human-vs-ai" ||
      state.status !== "PLAYING" ||
      state.turn !== "ai" ||
      aiPending.current
    ) {
      return;
    }

    aiPending.current = true;
    const timer = setTimeout(() => {
      const move = getAIMove(state.board, state.aiRole);
      if (move) {
        dispatch({
          type: "PLACE",
          r: move.r,
          c: move.c,
          symbol: move.symbol,
        });
      } else if (isBoardFull(state.board)) {
        dispatch({ type: "CHAOS_WINS" });
      }
      aiPending.current = false;
    }, 700);

    return () => {
      clearTimeout(timer);
      aiPending.current = false;
    };
  }, [state.board, state.turn, state.status, state.mode, state.aiRole]);

  const isHumanTurn =
    state.mode === "human-vs-ai"
      ? state.turn === "human"
      : state.turn === "player1" || state.turn === "player2";

  const currentPlayerLabel = (): string => {
    if (state.mode === "human-vs-ai") {
      return state.turn === "human" ? "Your turn" : "AI is thinking";
    }
    if (state.turn === "player1") {
      return `Player 1 (${state.player1Role})`;
    }
    return `Player 2 (${state.player2Role})`;
  };

  const activeRole = (): PlayerRole => {
    if (state.mode === "human-vs-ai") {
      return state.turn === "human" ? state.humanRole : state.aiRole;
    }
    return state.turn === "player1" ? state.player1Role : state.player2Role;
  };

  return {
    state,
    startGame,
    placeMove,
    setSymbol,
    resetGame,
    goToSetup,
    isHumanTurn,
    currentPlayerLabel,
    activeRole,
  };
}
