"use client";

import { AppShell } from "@/components/app-shell";
import { StatsSection } from "@/components/stats-section";
import { SummaryCards } from "@/components/summary-cards";
import { useTrackerState } from "@/hooks/use-tracker-state";

export function TrackerStatsPage() {
  const tracker = useTrackerState();

  if (!tracker.hydrated) {
    return <LoadingState />;
  }

  return (
    <AppShell activeRoute="stats">
      <div className="space-y-6">
        <SummaryCards
          metrics={[
            { label: "Global Score", value: tracker.summary.global.totalScore },
            { label: "Total Deaths", value: tracker.summary.global.totalDeaths },
            {
              label: "Wasted Encounters",
              value: tracker.summary.global.totalWastedEncounters,
            },
            {
              label: "Dead Pokémon",
              value: tracker.summary.global.totalDeadPokemon,
            },
          ]}
        />

        <StatsSection
          summary={tracker.summary}
          sessions={tracker.state.sessions}
        />
      </div>
    </AppShell>
  );
}

function LoadingState() {
  return (
    <AppShell activeRoute="stats">
      <div className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-panel)] p-6 text-sm text-[var(--color-muted)]">
        Lade gespeicherte Nuzlocke-Daten…
      </div>
    </AppShell>
  );
}
