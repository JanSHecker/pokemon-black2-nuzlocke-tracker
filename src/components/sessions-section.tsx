"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { BLACK2_ENCOUNTER_SLOTS } from "@/lib/constants/encounter-slots";
import { fetchPokemon } from "@/lib/pokeapi";
import type { Player, Session, SessionParticipant } from "@/lib/domain/types";

export function SessionsSection({
  players,
  sessions,
  onCreateSession,
  onUpdateSessionNotes,
  onUpdateParticipantNumbers,
  onUpdateParticipantNotes,
  onAddPokemon,
  onTogglePokemonDead,
}: {
  players: Player[];
  sessions: Session[];
  onCreateSession: (name: string, playerIds: string[]) => void;
  onUpdateSessionNotes: (sessionId: string, notes: string) => void;
  onUpdateParticipantNumbers: (
    sessionId: string,
    playerId: string,
    patch: Pick<SessionParticipant, "deaths" | "wastedEncounters">,
  ) => void;
  onUpdateParticipantNotes: (
    sessionId: string,
    playerId: string,
    notes: string,
  ) => void;
  onAddPokemon: (
    sessionId: string,
    playerId: string,
    pokemon: {
      speciesName: string;
      nickname: string;
      imageUrl: string;
      encounterSlot: string;
      isDead: boolean;
    },
  ) => void;
  onTogglePokemonDead: (
    sessionId: string,
    playerId: string,
    pokemonId: string,
  ) => void;
}) {
  const [sessionName, setSessionName] = useState("");
  const [selectedPlayerIds, setSelectedPlayerIds] = useState<string[]>([]);

  function togglePlayerSelection(playerId: string) {
    setSelectedPlayerIds((current) =>
      current.includes(playerId)
        ? current.filter((id) => id !== playerId)
        : [...current, playerId],
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onCreateSession(sessionName, selectedPlayerIds);
    setSessionName("");
    setSelectedPlayerIds([]);
  }

  return (
    <section className="space-y-5 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-panel)] p-5">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Sessions</h2>
        <p className="text-sm text-[var(--color-muted)]">
          Jede Session nutzt eine Teilmenge deiner Spieler und speichert
          Todesfälle, verschenkte Encounters und Pokémon pro Teilnehmer.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block space-y-2">
          <span className="text-sm text-[var(--color-muted)]">Session-Name</span>
          <input
            required
            value={sessionName}
            onChange={(event) => setSessionName(event.target.value)}
            className="field"
            placeholder="z. B. Virbank bis Castelia"
          />
        </label>

        <div className="space-y-2">
          <p className="text-sm text-[var(--color-muted)]">Spieler auswählen</p>
          <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
            {players.map((player) => {
              const checked = selectedPlayerIds.includes(player.id);

              return (
                <label
                  key={player.id}
                  className={`flex items-center justify-between rounded-[8px] border px-3 py-2 ${
                    checked
                      ? "border-[var(--color-accent)] bg-[var(--color-bg)]"
                      : "border-[var(--color-border)] bg-[var(--color-bg)]"
                  }`}
                >
                  <span>{player.name}</span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => togglePlayerSelection(player.id)}
                  />
                </label>
              );
            })}
          </div>
        </div>

        <button className="button-primary" type="submit">
          Session erstellen
        </button>
      </form>

      <div className="space-y-4">
        {sessions.length === 0 ? (
          <EmptyState text="Noch keine Sessions angelegt." />
        ) : (
          sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              players={players}
              onUpdateSessionNotes={onUpdateSessionNotes}
              onUpdateParticipantNumbers={onUpdateParticipantNumbers}
              onUpdateParticipantNotes={onUpdateParticipantNotes}
              onAddPokemon={onAddPokemon}
              onTogglePokemonDead={onTogglePokemonDead}
            />
          ))
        )}
      </div>
    </section>
  );
}

function SessionCard({
  session,
  players,
  onUpdateSessionNotes,
  onUpdateParticipantNumbers,
  onUpdateParticipantNotes,
  onAddPokemon,
  onTogglePokemonDead,
}: {
  session: Session;
  players: Player[];
  onUpdateSessionNotes: (sessionId: string, notes: string) => void;
  onUpdateParticipantNumbers: (
    sessionId: string,
    playerId: string,
    patch: Pick<SessionParticipant, "deaths" | "wastedEncounters">,
  ) => void;
  onUpdateParticipantNotes: (
    sessionId: string,
    playerId: string,
    notes: string,
  ) => void;
  onAddPokemon: (
    sessionId: string,
    playerId: string,
    pokemon: {
      speciesName: string;
      nickname: string;
      imageUrl: string;
      encounterSlot: string;
      isDead: boolean;
    },
  ) => void;
  onTogglePokemonDead: (
    sessionId: string,
    playerId: string,
    pokemonId: string,
  ) => void;
}) {
  const playerMap = useMemo(
    () => new Map(players.map((player) => [player.id, player.name])),
    [players],
  );

  return (
    <article className="space-y-5 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,280px)]">
        <div>
          <h3 className="text-lg font-semibold">{session.name}</h3>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Erstellt am {new Date(session.createdAt).toLocaleString("de-DE")}
          </p>
        </div>
        <label className="space-y-2">
          <span className="text-sm text-[var(--color-muted)]">Session-Notizen</span>
          <textarea
            className="field min-h-24"
            value={session.notes}
            onChange={(event) => onUpdateSessionNotes(session.id, event.target.value)}
            placeholder="Optionaler Kontext für diese Runde"
          />
        </label>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {session.participants.map((participant) => (
          <section
            key={participant.playerId}
            className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-panel)] p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h4 className="text-base font-semibold">
                {playerMap.get(participant.playerId) ?? participant.playerId}
              </h4>
              <div className="text-sm text-[var(--color-muted)]">
                {participant.pokemon.length} Pokémon
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm text-[var(--color-muted)]">Deaths</span>
                <input
                  type="number"
                  min={0}
                  value={participant.deaths}
                  onChange={(event) =>
                    onUpdateParticipantNumbers(session.id, participant.playerId, {
                      deaths: Number(event.target.value) || 0,
                      wastedEncounters: participant.wastedEncounters,
                    })
                  }
                  className="field"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm text-[var(--color-muted)]">Wasted Encounters</span>
                <input
                  type="number"
                  min={0}
                  value={participant.wastedEncounters}
                  onChange={(event) =>
                    onUpdateParticipantNumbers(session.id, participant.playerId, {
                      deaths: participant.deaths,
                      wastedEncounters: Number(event.target.value) || 0,
                    })
                  }
                  className="field"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-sm text-[var(--color-muted)]">Teilnehmer-Notizen</span>
              <textarea
                className="field min-h-24"
                value={participant.notes}
                onChange={(event) =>
                  onUpdateParticipantNotes(
                    session.id,
                    participant.playerId,
                    event.target.value,
                  )
                }
                placeholder="z. B. verlorener Pivot oder verschenkter Slot"
              />
            </label>

            <PokemonCaptureForm
              sessionId={session.id}
              participant={participant}
              onAddPokemon={onAddPokemon}
            />

            <div className="space-y-3">
              {participant.pokemon.length === 0 ? (
                <EmptyState text="Noch keine Pokémon für diesen Spieler in der Session." />
              ) : (
                participant.pokemon.map((pokemon) => (
                  <div
                    key={pokemon.id}
                    className="flex gap-3 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-3"
                  >
                    <Image
                      src={pokemon.imageUrl}
                      alt={pokemon.speciesName}
                      width={80}
                      height={80}
                      unoptimized
                      className="h-20 w-20 rounded-[8px] border border-[var(--color-border)] bg-white object-contain p-2"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium">{pokemon.nickname}</p>
                          <p className="text-sm capitalize text-[var(--color-muted)]">
                            {pokemon.speciesName}
                          </p>
                        </div>
                        <button
                          className={`button-secondary ${
                            pokemon.isDead
                              ? "border-[var(--color-danger)] text-[var(--color-danger)]"
                              : ""
                          }`}
                          type="button"
                          onClick={() =>
                            onTogglePokemonDead(
                              session.id,
                              participant.playerId,
                              pokemon.id,
                            )
                          }
                        >
                          {pokemon.isDead ? "Als lebend markieren" : "Als tot markieren"}
                        </button>
                      </div>
                      <p className="mt-2 text-sm text-[var(--color-muted)]">
                        Encounter Slot: {pokemon.encounterSlot}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

function PokemonCaptureForm({
  sessionId,
  participant,
  onAddPokemon,
}: {
  sessionId: string;
  participant: SessionParticipant;
  onAddPokemon: (
    sessionId: string,
    playerId: string,
    pokemon: {
      speciesName: string;
      nickname: string;
      imageUrl: string;
      encounterSlot: string;
      isDead: boolean;
    },
  ) => void;
}) {
  const [query, setQuery] = useState("");
  const [nickname, setNickname] = useState("");
  const [encounterSlot, setEncounterSlot] = useState(BLACK2_ENCOUNTER_SLOTS[0] ?? "");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const pokemon = await fetchPokemon(query);

      onAddPokemon(sessionId, participant.playerId, {
        speciesName: pokemon.speciesName,
        imageUrl: pokemon.imageUrl,
        nickname: nickname.trim() || pokemon.speciesName,
        encounterSlot,
        isDead: false,
      });

      setQuery("");
      setNickname("");
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Pokémon konnte nicht geladen werden.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-3 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4" onSubmit={handleSubmit}>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm text-[var(--color-muted)]">Pokémon (PokeAPI)</span>
          <input
            required
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="field"
            placeholder="z. B. riolu oder 447"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-[var(--color-muted)]">Nickname</span>
          <input
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            className="field"
            placeholder="Optional"
          />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-sm text-[var(--color-muted)]">Encounter Slot</span>
        <select
          value={encounterSlot}
          onChange={(event) => setEncounterSlot(event.target.value)}
          className="field"
        >
          {BLACK2_ENCOUNTER_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </label>

      {error ? <p className="text-sm text-[var(--color-danger)]">{error}</p> : null}

      <button className="button-secondary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Lade Pokémon…" : "Pokémon zur Session hinzufügen"}
      </button>
    </form>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-[8px] border border-dashed border-[var(--color-border)] p-4 text-sm text-[var(--color-muted)]">
      {text}
    </div>
  );
}
