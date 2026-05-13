"use client";

import { useState } from "react";

import type { Player } from "@/lib/domain/types";

export function PlayersSection({
  players,
  onAddPlayer,
  onUpdatePlayer,
}: {
  players: Player[];
  onAddPlayer: (name: string) => void;
  onUpdatePlayer: (playerId: string, patch: Partial<Player>) => void;
}) {
  const [playerName, setPlayerName] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onAddPlayer(playerName);
    setPlayerName("");
  }

  return (
    <section className="space-y-5 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-panel)] p-5">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Players</h2>
        <p className="text-sm text-[var(--color-muted)]">
          Globale Spielerbasis mit individuellem Score.
        </p>
      </div>

      <form className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_160px]" onSubmit={handleSubmit}>
        <label className="space-y-2">
          <span className="text-sm text-[var(--color-muted)]">Neuen Spieler anlegen</span>
          <input
            required
            value={playerName}
            onChange={(event) => setPlayerName(event.target.value)}
            className="field"
            placeholder="z. B. Jan"
          />
        </label>
        <button className="button-primary mt-auto" type="submit">
          Spieler speichern
        </button>
      </form>

      <div className="space-y-3">
        {players.length === 0 ? (
          <EmptyState text="Noch keine Spieler angelegt." />
        ) : (
          players.map((player) => (
            <article
              key={player.id}
              className="grid gap-3 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 sm:grid-cols-[minmax(0,1fr)_120px]"
            >
              <label className="space-y-2">
                <span className="text-sm text-[var(--color-muted)]">Name</span>
                <input
                  value={player.name}
                  onChange={(event) =>
                    onUpdatePlayer(player.id, { name: event.target.value })
                  }
                  className="field"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm text-[var(--color-muted)]">Score</span>
                <input
                  type="number"
                  value={player.score}
                  onChange={(event) =>
                    onUpdatePlayer(player.id, {
                      score: Number(event.target.value) || 0,
                    })
                  }
                  className="field"
                />
              </label>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-[8px] border border-dashed border-[var(--color-border)] p-4 text-sm text-[var(--color-muted)]">
      {text}
    </div>
  );
}
