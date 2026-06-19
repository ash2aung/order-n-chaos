"use client";

import { useState, useCallback } from "react";
import { GameShell } from "@/components/game/GameShell";
import { SetupScreen } from "@/components/game/SetupScreen";
import { GameBoard } from "@/components/game/GameBoard";
import { GamePanel } from "@/components/game/GamePanel";
import { RulesDialog } from "@/components/game/RulesDialog";
import { useGame } from "@/hooks/useGame";
import type { GameConfig } from "@/lib/game";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [showRules, setShowRules] = useState(false);

  const {
    state,
    startGame,
    placeMove,
    setSymbol,
    resetGame,
    goToSetup,
    isHumanTurn,
    currentPlayerLabel,
  } = useGame();

  const handleStart = useCallback(
    (config: GameConfig) => {
      startGame(config);
    },
    [startGame],
  );

  return (
    <GameShell onOpenRules={() => setShowRules(true)}>
      {state.phase === "setup" && (
        <SetupScreen onStart={handleStart} />
      )}

      {state.phase === "playing" && (
        <div className="w-full grid gap-8 lg:grid-cols-5 lg:gap-10 items-start">
          <Card className="lg:col-span-3 border-border bg-card shadow-sm">
            <CardContent className="p-4 sm:p-6">
              <GameBoard
                board={state.board}
                boardSize={state.boardSize}
                winningLine={state.winningLine}
                isGameOver={state.status !== "PLAYING"}
                canInteract={isHumanTurn}
                onCellClick={(r, c) =>
                  placeMove(r, c, state.selectedSymbol)
                }
              />
            </CardContent>
          </Card>
          <div className="lg:col-span-2">
            <Card className="border-border bg-card shadow-sm h-full">
              <CardContent className="p-4 sm:p-6">
                <GamePanel
                  mode={state.mode}
                  status={state.status}
                  turnLabel={currentPlayerLabel()}
                  isActiveTurn={isHumanTurn}
                  humanRole={state.humanRole}
                  aiRole={state.aiRole}
                  player1Role={state.player1Role}
                  player2Role={state.player2Role}
                  selectedSymbol={state.selectedSymbol}
                  onSelectSymbol={setSymbol}
                  onRestart={resetGame}
                  onNewGame={goToSetup}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      <RulesDialog open={showRules} onClose={() => setShowRules(false)} />
    </GameShell>
  );
}
