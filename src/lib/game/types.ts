export type PlayerRole = "Order" | "Chaos";
export type CellValue = "X" | "O" | null;
export type GameStatus = "PLAYING" | "ORDER_WINS" | "CHAOS_WINS";
export type GameMode = "human-vs-ai" | "local-2p";

export type TurnOwner = "human" | "ai" | "player1" | "player2";

export type WinningCell = { r: number; c: number };

export type WinResult = {
  winner: boolean;
  line: WinningCell[] | null;
};

export type MoveResult = {
  board: CellValue[][];
  status: GameStatus;
  winningLine: WinningCell[] | null;
  nextTurn: TurnOwner | null;
};

export type AIMove = {
  r: number;
  c: number;
  symbol: "X" | "O";
};

export type GameConfig = {
  mode: GameMode;
  boardSize: number;
  humanRole?: PlayerRole;
  aiRole?: PlayerRole;
  player1Role?: PlayerRole;
  player2Role?: PlayerRole;
  firstTurn?: TurnOwner;
};
