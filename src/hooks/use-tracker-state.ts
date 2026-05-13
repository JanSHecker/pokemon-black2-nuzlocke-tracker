"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

import { buildEmptySessionParticipants, buildPlayerSummaries } from "@/lib/domain/stats";
import type {
  Player,
  PokemonEntry,
  Session,
  SessionParticipant,
  TrackerState,
} from "@/lib/domain/types";
import { loadTrackerState, saveTrackerState } from "@/lib/storage";

function createId(prefix: string) {
  return `${prefix}-${crypto.randomUUID()}`;
}

const emptySubscribe = () => () => {};

function updateParticipant(
  participants: SessionParticipant[],
  playerId: string,
  updater: (participant: SessionParticipant) => SessionParticipant,
) {
  return participants.map((participant) =>
    participant.playerId === playerId ? updater(participant) : participant,
  );
}

export function useTrackerState() {
  const [state, setState] = useState<TrackerState>(() => loadTrackerState());
  const hydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    saveTrackerState(state);
  }, [hydrated, state]);

  const summary = useMemo(
    () => buildPlayerSummaries(state.players, state.sessions),
    [state.players, state.sessions],
  );

  function addPlayer(name: string) {
    const trimmedName = name.trim();

    if (!trimmedName) {
      throw new Error("Spielername darf nicht leer sein.");
    }

    const newPlayer: Player = {
      id: createId("player"),
      name: trimmedName,
      score: 0,
    };

    setState((current) => ({
      ...current,
      players: [...current.players, newPlayer],
    }));
  }

  function updatePlayer(playerId: string, patch: Partial<Player>) {
    setState((current) => ({
      ...current,
      players: current.players.map((player) =>
        player.id === playerId ? { ...player, ...patch } : player,
      ),
    }));
  }

  function createSession(name: string, playerIds: string[]) {
    const trimmedName = name.trim();

    if (!trimmedName) {
      throw new Error("Session-Name darf nicht leer sein.");
    }

    if (playerIds.length === 0) {
      throw new Error("Mindestens ein Spieler muss der Session zugeordnet werden.");
    }

    const participants = buildEmptySessionParticipants(
      state.players.filter((player) => playerIds.includes(player.id)),
    );

    const session: Session = {
      id: createId("session"),
      name: trimmedName,
      playerIds,
      participants,
      notes: "",
      createdAt: new Date().toISOString(),
    };

    setState((current) => ({
      ...current,
      sessions: [session, ...current.sessions],
    }));
  }

  function updateSessionNotes(sessionId: string, notes: string) {
    setState((current) => ({
      ...current,
      sessions: current.sessions.map((session) =>
        session.id === sessionId ? { ...session, notes } : session,
      ),
    }));
  }

  function updateParticipantNumbers(
    sessionId: string,
    playerId: string,
    patch: Pick<SessionParticipant, "deaths" | "wastedEncounters">,
  ) {
    setState((current) => ({
      ...current,
      sessions: current.sessions.map((session) => {
        if (session.id !== sessionId) {
          return session;
        }

        return {
          ...session,
          participants: updateParticipant(session.participants, playerId, (participant) => ({
            ...participant,
            ...patch,
          })),
        };
      }),
    }));
  }

  function updateParticipantNotes(sessionId: string, playerId: string, notes: string) {
    setState((current) => ({
      ...current,
      sessions: current.sessions.map((session) => {
        if (session.id !== sessionId) {
          return session;
        }

        return {
          ...session,
          participants: updateParticipant(session.participants, playerId, (participant) => ({
            ...participant,
            notes,
          })),
        };
      }),
    }));
  }

  function addPokemon(
    sessionId: string,
    playerId: string,
    pokemon: Omit<PokemonEntry, "id">,
  ) {
    setState((current) => ({
      ...current,
      sessions: current.sessions.map((session) => {
        if (session.id !== sessionId) {
          return session;
        }

        return {
          ...session,
          participants: updateParticipant(session.participants, playerId, (participant) => ({
            ...participant,
            pokemon: [
              ...participant.pokemon,
              {
                id: createId("pokemon"),
                ...pokemon,
              },
            ],
          })),
        };
      }),
    }));
  }

  function togglePokemonDead(sessionId: string, playerId: string, pokemonId: string) {
    setState((current) => ({
      ...current,
      sessions: current.sessions.map((session) => {
        if (session.id !== sessionId) {
          return session;
        }

        return {
          ...session,
          participants: updateParticipant(session.participants, playerId, (participant) => ({
            ...participant,
            pokemon: participant.pokemon.map((pokemon) =>
              pokemon.id === pokemonId
                ? { ...pokemon, isDead: !pokemon.isDead }
                : pokemon,
            ),
          })),
        };
      }),
    }));
  }

  return {
    hydrated,
    state,
    summary,
    addPlayer,
    updatePlayer,
    createSession,
    updateSessionNotes,
    updateParticipantNumbers,
    updateParticipantNotes,
    addPokemon,
    togglePokemonDead,
  };
}
