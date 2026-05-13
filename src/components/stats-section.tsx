import type { Session, TrackerSummary } from "@/lib/domain/types";

export function StatsSection({
  summary,
  sessions,
}: {
  summary: TrackerSummary;
  sessions: Session[];
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <section className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-panel)] p-5">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold">Player totals</h2>
          <p className="text-sm text-[var(--color-muted)]">
            Konsolidierte Werte über alle Sessions hinweg.
          </p>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-[var(--color-muted)]">
                <th className="py-3 pr-4 font-medium">Player</th>
                <th className="py-3 pr-4 font-medium">Score</th>
                <th className="py-3 pr-4 font-medium">Sessions</th>
                <th className="py-3 pr-4 font-medium">Deaths</th>
                <th className="py-3 pr-4 font-medium">Wasted</th>
                <th className="py-3 pr-4 font-medium">Pokémon</th>
                <th className="py-3 font-medium">Dead Pokémon</th>
              </tr>
            </thead>
            <tbody>
              {summary.players.map((player) => (
                <tr key={player.playerId} className="border-b border-[var(--color-border)] last:border-b-0">
                  <td className="py-3 pr-4 font-medium">{player.playerName}</td>
                  <td className="py-3 pr-4">{player.score}</td>
                  <td className="py-3 pr-4">{player.sessionCount}</td>
                  <td className="py-3 pr-4">{player.deaths}</td>
                  <td className="py-3 pr-4">{player.wastedEncounters}</td>
                  <td className="py-3 pr-4">{player.pokemonCount}</td>
                  <td className="py-3">{player.deadPokemonCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-panel)] p-5">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold">Session overview</h2>
          <p className="text-sm text-[var(--color-muted)]">
            Kompakter Blick auf alle angelegten Sessions.
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {sessions.length === 0 ? (
            <EmptyState text="Noch keine Sessions vorhanden." />
          ) : (
            sessions.map((session) => {
              const totalDeaths = session.participants.reduce(
                (sum, participant) => sum + participant.deaths,
                0,
              );
              const totalWasted = session.participants.reduce(
                (sum, participant) => sum + participant.wastedEncounters,
                0,
              );
              const totalPokemon = session.participants.reduce(
                (sum, participant) => sum + participant.pokemon.length,
                0,
              );

              return (
                <article
                  key={session.id}
                  className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-medium">{session.name}</h3>
                      <p className="mt-1 text-sm text-[var(--color-muted)]">
                        {new Date(session.createdAt).toLocaleString("de-DE")}
                      </p>
                    </div>
                    <div className="text-right text-sm text-[var(--color-muted)]">
                      <div>{session.playerIds.length} Spieler</div>
                      <div>{totalPokemon} Pokémon</div>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-[8px] border border-[var(--color-border)] p-3">
                      <div className="text-[var(--color-muted)]">Deaths</div>
                      <div className="mt-1 text-xl font-semibold">{totalDeaths}</div>
                    </div>
                    <div className="rounded-[8px] border border-[var(--color-border)] p-3">
                      <div className="text-[var(--color-muted)]">Wasted Encounters</div>
                      <div className="mt-1 text-xl font-semibold">{totalWasted}</div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-[8px] border border-dashed border-[var(--color-border)] p-4 text-sm text-[var(--color-muted)]">
      {text}
    </div>
  );
}
