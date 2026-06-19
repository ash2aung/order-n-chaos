"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, Info, GithubLogo } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

type Props = {
  children: React.ReactNode;
  onOpenRules: () => void;
};

function getInitialTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem("onc-theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function GameShell({ children, onOpenRules }: Props) {
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("onc-theme", theme);
  }, [theme]);

  return (
    <div className="relative min-h-[100dvh] flex flex-col">
      <div className="noise-overlay pointer-events-none fixed inset-0 z-0" aria-hidden />

      <header className="relative z-10 flex items-center justify-between px-4 py-4 max-w-6xl mx-auto w-full">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Order & Chaos
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5 hidden sm:block">
            Five in a row, or stop it from happening.
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenRules}
            aria-label="How to play"
          >
            <Info className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center px-4 pb-8 w-full max-w-6xl mx-auto">
        {children}
      </main>

      <footer className="relative z-10 py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Order & Chaos</p>
        <a
          href="https://github.com/ash2aung/order-n-chaos"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-2 hover:text-foreground transition-colors"
        >
          <GithubLogo className="h-4 w-4" />
          View source on GitHub
        </a>
      </footer>
    </div>
  );
}
