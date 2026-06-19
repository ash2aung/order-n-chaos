"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { GameMode, GameStatus, PlayerRole } from "@/lib/game";
import { CircleNotch } from "@phosphor-icons/react";

type Props = {
  mode: GameMode;
  status: GameStatus;
  turnLabel: string;
  isActiveTurn: boolean;
  humanRole: PlayerRole;
  aiRole: PlayerRole;
  player1Role: PlayerRole;
  player2Role: PlayerRole;
  selectedSymbol: "X" | "O";
  onSelectSymbol: (s: "X" | "O") => void;
  onRestart: () => void;
  onNewGame: () => void;
};

export function GamePanel({
  mode,
  status,
  turnLabel,
  isActiveTurn,
  humanRole,
  aiRole,
  player1Role,
  player2Role,
  selectedSymbol,
  onSelectSymbol,
  onRestart,
  onNewGame,
}: Props) {
  const isGameOver = status !== "PLAYING";

  const statusMessage = (): { text: string; tone: "win" | "lose" | "neutral" } => {
    if (status === "ORDER_WINS") {
      if (mode === "human-vs-ai") {
        return humanRole === "Order"
          ? { text: "You win. Five in a row.", tone: "win" }
          : { text: "You lose. Order got five in a row.", tone: "lose" };
      }
      return { text: "Order wins. Five in a row.", tone: "neutral" };
    }
    if (status === "CHAOS_WINS") {
      if (mode === "human-vs-ai") {
        return humanRole === "Chaos"
          ? { text: "You win. The board filled with no line.", tone: "win" }
          : { text: "You lose. The board filled with no line.", tone: "lose" };
      }
      return { text: "Chaos wins. Board full, no line of five.", tone: "neutral" };
    }
    return { text: turnLabel, tone: "neutral" };
  };

  const msg = statusMessage();

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-3">
        <RoleBadges
          mode={mode}
          humanRole={humanRole}
          aiRole={aiRole}
          player1Role={player1Role}
          player2Role={player2Role}
        />

        <div
          className={cn(
            "rounded-lg border px-4 py-3 text-sm font-medium",
            msg.tone === "win" &&
              "border-border bg-win-bg text-win-foreground",
            msg.tone === "lose" &&
              "border-border bg-muted text-muted-foreground",
            msg.tone === "neutral" &&
              "border-border bg-muted/60 text-foreground",
          )}
        >
          <div className="flex items-center gap-2">
            {!isGameOver && !isActiveTurn && mode === "human-vs-ai" && (
              <CircleNotch className="h-4 w-4 animate-spin text-muted-foreground" />
            )}
            {msg.text}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "space-y-2 transition-opacity",
          !isActiveTurn || isGameOver ? "opacity-40 pointer-events-none" : "",
        )}
      >
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Place this symbol
        </p>
        <div className="flex gap-2">
          <SymbolButton
            symbol="X"
            selected={selectedSymbol === "X"}
            onClick={() => onSelectSymbol("X")}
          />
          <SymbolButton
            symbol="O"
            selected={selectedSymbol === "O"}
            onClick={() => onSelectSymbol("O")}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 mt-auto">
        <Button
          onClick={onRestart}
          variant={isGameOver ? "default" : "secondary"}
          className="w-full font-medium"
        >
          {isGameOver ? "Play again" : "Restart"}
        </Button>
        <Button variant="outline" onClick={onNewGame} className="w-full">
          New game
        </Button>
      </div>
    </div>
  );
}

function RoleBadges({
  mode,
  humanRole,
  aiRole,
  player1Role,
  player2Role,
}: {
  mode: GameMode;
  humanRole: PlayerRole;
  aiRole: PlayerRole;
  player1Role: PlayerRole;
  player2Role: PlayerRole;
}) {
  if (mode === "human-vs-ai") {
    return (
      <div className="flex flex-wrap gap-2">
        <RoleBadge label="You" role={humanRole} />
        <RoleBadge label="AI" role={aiRole} />
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      <RoleBadge label="Player 1" role={player1Role} />
      <RoleBadge label="Player 2" role={player2Role} />
    </div>
  );
}

function RoleBadge({ label, role }: { label: string; role: PlayerRole }) {
  const isOrder = role === "Order";
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-xs border-transparent",
        isOrder
          ? "bg-badge-order-bg text-badge-order-text"
          : "bg-badge-chaos-bg text-badge-chaos-text",
      )}
    >
      {label}: {role}
    </Badge>
  );
}

function SymbolButton({
  symbol,
  selected,
  onClick,
}: {
  symbol: "X" | "O";
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant={selected ? "default" : "outline"}
      onClick={onClick}
      className={cn(
        "h-12 flex-1 text-xl",
        symbol === "X" ? "font-bold" : "font-normal",
        selected && "bg-primary text-primary-foreground hover:bg-primary/90",
      )}
    >
      {symbol}
    </Button>
  );
}
