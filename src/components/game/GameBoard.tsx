"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { colLabel, rowLabel } from "@/lib/game";
import type { CellValue, WinningCell } from "@/lib/game";

type Props = {
  board: CellValue[][];
  boardSize: number;
  winningLine: WinningCell[] | null;
  isGameOver: boolean;
  canInteract: boolean;
  onCellClick: (r: number, c: number) => void;
};

export function GameBoard({
  board,
  boardSize,
  winningLine,
  isGameOver,
  canInteract,
  onCellClick,
}: Props) {
  const reduceMotion = useReducedMotion();

  const isWinningCell = (r: number, c: number) =>
    winningLine?.some((cell) => cell.r === r && cell.c === c) ?? false;

  return (
    <div className="w-full">
      <div
        className="grid gap-px mb-1 pl-7"
        style={{ gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: boardSize }, (_, c) => (
          <span
            key={`col-${c}`}
            className="text-center text-[10px] font-mono text-muted-foreground"
          >
            {colLabel(c)}
          </span>
        ))}
      </div>

      <div className="flex gap-1">
        <div
          className="grid gap-px pr-1"
          style={{ gridTemplateRows: `repeat(${boardSize}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: boardSize }, (_, r) => (
            <span
              key={`row-${r}`}
              className="flex h-11 sm:h-14 items-center text-[10px] font-mono text-muted-foreground sm:text-xs"
            >
              {rowLabel(r)}
            </span>
          ))}
        </div>

        <div
          className="grid flex-1 gap-px rounded-lg border border-border bg-card p-2"
          style={{
            gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))`,
          }}
        >
          {board.map((row, rIndex) =>
            row.map((cell, cIndex) => {
              const isWinning = isWinningCell(rIndex, cIndex);
              const isEmpty = cell === null;

              return (
                <motion.button
                  key={`${rIndex}-${cIndex}`}
                  type="button"
                  onClick={() => onCellClick(rIndex, cIndex)}
                  disabled={isGameOver || !canInteract || !isEmpty}
                  initial={false}
                  whileTap={
                    reduceMotion || !isEmpty || !canInteract
                      ? {}
                      : { scale: 0.97 }
                  }
                  className={cn(
                    "flex h-11 w-full min-w-11 items-center justify-center rounded-md border text-xl transition-colors sm:h-14 sm:min-w-14 sm:text-3xl",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    isEmpty &&
                      canInteract &&
                      !isGameOver &&
                      "cursor-pointer border-border bg-background hover:bg-muted",
                    isEmpty &&
                      (!canInteract || isGameOver) &&
                      "cursor-default border-transparent bg-muted/40",
                    cell === "X" &&
                      !isWinning &&
                      "border-border bg-background font-bold text-piece-x",
                    cell === "O" &&
                      !isWinning &&
                      "border-border bg-background font-normal text-piece-o",
                    isWinning &&
                      "border-border bg-win-bg font-bold text-win-foreground",
                  )}
                  aria-label={
                    isEmpty
                      ? `Empty cell ${rowLabel(rIndex)}${colLabel(cIndex)}`
                      : `${cell} at ${rowLabel(rIndex)}${colLabel(cIndex)}`
                  }
                >
                  {cell && (
                    <motion.span
                      initial={
                        reduceMotion ? false : { scale: 0.92, opacity: 0 }
                      }
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {cell}
                    </motion.span>
                  )}
                </motion.button>
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}
