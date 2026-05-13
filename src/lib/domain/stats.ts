import {
  type Player,
  type Session,
  type SessionParticipant,
  type TrackerSummary,
} from "@/lib/domain/types";

export function buildEmptySessionParticipants(
  players: Pick<Player, "id">[],
): SessionParticipant[] {
  return players.map((player) => ({
    playerId: player.id,
    deaths: 0,
    wastedEncounters: 0,
    pokemon: [],
    notes: "",
  }));
}

export function buildPlayerSummaries(
  players: Player[],
  sessions: Session[],
): TrackerSummary {
  const summaryByPlayerId = new Map(
    players.map((player) => [
      player.id,
      {
        playerId: player.id,
        playerName: player.name,
        score: player.score,
        sessionCount: 0,
        deaths: 0,
        wastedEncounters: 0,
        pokemonCount: 0,
        deadPokemonCount: 0,
      },
    ]),
  );

  for (const session of sessions) {
    for (const participant of session.participants) {
      const summary = summaryByPlayerId.get(participant.playerId);

      if (!summary) {
        continue;
      }

      summary.sessionCount += 1;
      summary.deaths += participant.deaths;
      summary.wastedEncounters += participant.wastedEncounters;
      summary.pokemonCount += participant.pokemon.length;
      summary.deadPokemonCount += participant.pokemon.filter(
        (pokemon) => pokemon.isDead,
      ).length;
    }
  }

  const playerSummaries = players.map((player) => summaryByPlayerId.get(player.id)!);

  return {
    players: playerSummaries,
    global: {
      totalScore: playerSummaries.reduce((sum, player) => sum + player.score, 0),
      totalDeaths: playerSummaries.reduce((sum, player) => sum + player.deaths, 0),
      totalWastedEncounters: playerSummaries.reduce(
        (sum, player) => sum + player.wastedEncounters,
        0,
      ),
      totalPokemon: playerSummaries.reduce(
        (sum, player) => sum + player.pokemonCount,
        0,
      ),
      totalDeadPokemon: playerSummaries.reduce(
        (sum, player) => sum + player.deadPokemonCount,
        0,
      ),
    },
  };
}
