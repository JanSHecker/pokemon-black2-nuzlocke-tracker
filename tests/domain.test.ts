import { describe, expect, it } from "vitest";

import {
  buildEmptySessionParticipants,
  buildPlayerSummaries,
} from "../src/lib/domain/stats";

describe("buildEmptySessionParticipants", () => {
  it("creates one empty participant record per selected player", () => {
    const participants = buildEmptySessionParticipants([
      { id: "rosa", name: "Rosa", score: 9 },
      { id: "hugh", name: "Hugh", score: 12 },
    ]);

    expect(participants).toEqual([
      {
        playerId: "rosa",
        deaths: 0,
        wastedEncounters: 0,
        pokemon: [],
        notes: "",
      },
      {
        playerId: "hugh",
        deaths: 0,
        wastedEncounters: 0,
        pokemon: [],
        notes: "",
      },
    ]);
  });
});

describe("buildPlayerSummaries", () => {
  it("aggregates score, deaths, wasted encounters, and pokemon totals across sessions", () => {
    const result = buildPlayerSummaries(
      [
        { id: "rosa", name: "Rosa", score: 9 },
        { id: "hugh", name: "Hugh", score: 12 },
      ],
      [
        {
          id: "session-1",
          name: "Floccesy Start",
          playerIds: ["rosa", "hugh"],
          participants: [
            {
              playerId: "rosa",
              deaths: 1,
              wastedEncounters: 0,
              notes: "Lost first route pivot.",
              pokemon: [
                {
                  id: "p-1",
                  speciesName: "riolu",
                  nickname: "Pulse",
                  imageUrl: "https://img.test/riolu.png",
                  encounterSlot: "Floccesy Ranch",
                  isDead: false,
                },
              ],
            },
            {
              playerId: "hugh",
              deaths: 0,
              wastedEncounters: 1,
              notes: "Static gift skipped.",
              pokemon: [],
            },
          ],
        },
        {
          id: "session-2",
          name: "Desert Route",
          playerIds: ["rosa"],
          participants: [
            {
              playerId: "rosa",
              deaths: 0,
              wastedEncounters: 2,
              notes: "Double repel mistake.",
              pokemon: [
                {
                  id: "p-2",
                  speciesName: "sandile",
                  nickname: "Dune",
                  imageUrl: "https://img.test/sandile.png",
                  encounterSlot: "Desert Resort",
                  isDead: true,
                },
              ],
            },
          ],
        },
      ],
    );

    expect(result.global.totalScore).toBe(21);
    expect(result.global.totalDeaths).toBe(1);
    expect(result.global.totalWastedEncounters).toBe(3);
    expect(result.global.totalPokemon).toBe(2);
    expect(result.global.totalDeadPokemon).toBe(1);

    expect(result.players).toEqual([
      {
        playerId: "rosa",
        playerName: "Rosa",
        score: 9,
        sessionCount: 2,
        deaths: 1,
        wastedEncounters: 2,
        pokemonCount: 2,
        deadPokemonCount: 1,
      },
      {
        playerId: "hugh",
        playerName: "Hugh",
        score: 12,
        sessionCount: 1,
        deaths: 0,
        wastedEncounters: 1,
        pokemonCount: 0,
        deadPokemonCount: 0,
      },
    ]);
  });
});
