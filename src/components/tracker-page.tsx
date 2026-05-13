"use client";

import { AppShell } from "@/components/app-shell";
import { PlayersSection } from "@/components/players-section";
import { SessionsSection } from "@/components/sessions-section";
import { SummaryCards } from "@/components/summary-cards";
import { useTrackerState } from "@/hooks/use-tracker-state";

export function TrackerPage() {
  const tracker = useTrackerState();

  if (!tracker.hydrated) {
    return <LoadingState />;
  }

  return (
    <AppShell activeRoute="sessions">
      <div className="space-y-6">
        <SummaryCards
          metrics={[
            { label: "Global Score", value: tracker.summary.global.totalScore },
            { label: "Total Deaths", value: tracker.summary.global.totalDeaths },
            {
              label: "Wasted Encounters",
              value: tracker.summary.global.totalWastedEncounters,
            },
            { label: "Tracked Pokémon", value: tracker.summary.global.totalPokemon },
          ]}
        />

        <div className="grid gap-6 xl:grid-cols-[minmax(320px,420px)_minmax(0,1fr)]">
          <PlayersSection
            players={tracker.state.players}
            onAddPlayer={tracker.addPlayer}
            onUpdatePlayer={tracker.updatePlayer}
          />
          <SessionsSection
            players={tracker.state.players}
            sessions={tracker.state.sessions}
            onCreateSession={tracker.createSession}
            onUpdateSessionNotes={tracker.updateSessionNotes}
            onUpdateParticipantNumbers={tracker.updateParticipantNumbers}
            onUpdateParticipantNotes={tracker.updateParticipantNotes}
            onAddPokemon={tracker.addPokemon}
            onTogglePokemonDead={tracker.togglePokemonDead}
          />
        </div>
      </div>
    </AppShell>
  );
}

function LoadingState() {
  return (
    <AppShell activeRoute="sessions">
      <div className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-panel)] p-6 text-sm text-[var(--color-muted)]">
        Lade gespeicherte Nuzlocke-Daten…
      </div>
    </AppShell>
  );
}
