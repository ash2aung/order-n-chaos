"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { X } from "@phosphor-icons/react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function RulesDialog({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-title"
    >
      <Card className="w-full max-w-md border-border bg-card shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle id="rules-title" className="text-xl font-semibold">
            How to play
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
            aria-label="Close rules"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <Separator />
        <CardContent className="pt-4 space-y-4 text-sm text-muted-foreground">
          <section>
            <h3 className="font-semibold text-foreground mb-1">Goal</h3>
            <p>
              <strong className="text-foreground">Order</strong> wins by making
              five X&apos;s or O&apos;s in a row.{" "}
              <strong className="text-foreground">Chaos</strong> wins if the
              board fills with no line of five.
            </p>
          </section>
          <section>
            <h3 className="font-semibold text-foreground mb-1">The twist</h3>
            <p>
              On your turn you pick X or O, then tap an empty cell. Either
              symbol can finish a line for Order.
            </p>
          </section>
          <section>
            <h3 className="font-semibold text-foreground mb-1">Moves</h3>
            <p>
              Rows use letters (a, b, c...) and columns use numbers (1, 2,
              3...). Cell b3 is row b, column 3.
            </p>
          </section>
          <div className="rounded-lg border border-border bg-muted/60 p-3">
            <p className="text-xs font-semibold text-foreground mb-2">
              Order win example
            </p>
            <div className="flex gap-1">
              {["X", "X", "X", "X", "X"].map((x, i) => (
                <span
                  key={i}
                  className="flex h-6 w-6 items-center justify-center rounded border border-border bg-win-bg text-xs font-bold text-win-foreground"
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
          <Button className="w-full" onClick={onClose}>
            Got it
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
