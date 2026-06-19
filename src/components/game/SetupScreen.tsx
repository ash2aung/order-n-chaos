"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { GameConfig, GameMode, PlayerRole } from "@/lib/game";
import { Cpu, Users } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

type Props = {
  onStart: (config: GameConfig) => void;
};

export function SetupScreen({ onStart }: Props) {
  const [mode, setMode] = useState<GameMode>("human-vs-ai");
  const [boardSize, setBoardSize] = useState(6);
  const [humanRole, setHumanRole] = useState<"random" | PlayerRole>("random");
  const [firstPlayer, setFirstPlayer] = useState<
    "random" | "human" | "ai" | "player1" | "player2"
  >("random");

  const handleStart = () => {
    const config: GameConfig = {
      mode,
      boardSize,
    };

    if (mode === "human-vs-ai") {
      if (humanRole !== "random") config.humanRole = humanRole;
      if (firstPlayer === "human") config.firstTurn = "human";
      else if (firstPlayer === "ai") config.firstTurn = "ai";
    } else if (mode === "local-2p") {
      if (firstPlayer === "player1") config.firstTurn = "player1";
      else if (firstPlayer === "player2") config.firstTurn = "player2";
    }

    onStart(config);
  };

  return (
    <Card className="w-full max-w-lg border-border bg-card shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-semibold tracking-tight text-foreground">
          New game
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Pick a mode, set the board, and start playing.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <fieldset className="space-y-3">
          <legend className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Mode
          </legend>
          <div className="grid gap-2">
            <ModeOption
              active={mode === "human-vs-ai"}
              onClick={() => setMode("human-vs-ai")}
              icon={<Cpu weight="bold" className="h-5 w-5" />}
              label="Human vs AI"
              hint="Play against the computer"
            />
            <ModeOption
              active={mode === "local-2p"}
              onClick={() => setMode("local-2p")}
              icon={<Users weight="bold" className="h-5 w-5" />}
              label="Local 2-player"
              hint="Pass the device back and forth"
            />
          </div>
        </fieldset>

        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Board size
          </label>
          <Select
            value={boardSize.toString()}
            onValueChange={(v) => setBoardSize(Number(v))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[6, 7, 8, 9].map((s) => (
                <SelectItem key={s} value={s.toString()}>
                  {s} x {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {mode === "human-vs-ai" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Your role
              </label>
              <Select
                value={humanRole}
                onValueChange={(v) =>
                  setHumanRole(v as "random" | PlayerRole)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="random">Random</SelectItem>
                  <SelectItem value="Order">Order</SelectItem>
                  <SelectItem value="Chaos">Chaos</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                First player
              </label>
              <Select
                value={firstPlayer}
                onValueChange={(v) =>
                  setFirstPlayer(v as typeof firstPlayer)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="random">Random</SelectItem>
                  <SelectItem value="human">You</SelectItem>
                  <SelectItem value="ai">AI</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {mode === "local-2p" && (
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              First player
            </label>
            <Select
              value={firstPlayer}
              onValueChange={(v) =>
                setFirstPlayer(v as typeof firstPlayer)
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="random">Random</SelectItem>
                <SelectItem value="player1">Player 1</SelectItem>
                <SelectItem value="player2">Player 2</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        <Button className="w-full h-11 font-medium" onClick={handleStart}>
          Start game
        </Button>
      </CardContent>
    </Card>
  );
}

function ModeOption({
  active,
  onClick,
  icon,
  label,
  hint,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  hint: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer",
        active
          ? "border-foreground/20 bg-muted"
          : "border-border hover:bg-muted/60",
      )}
    >
      <span className={active ? "text-foreground" : "text-muted-foreground"}>
        {icon}
      </span>
      <span className="flex-1">
        <span className="font-medium text-foreground">{label}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          {hint}
        </span>
      </span>
    </button>
  );
}
