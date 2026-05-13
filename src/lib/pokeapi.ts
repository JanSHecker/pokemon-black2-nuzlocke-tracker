import type { PokemonLookupResult } from "@/lib/domain/types";

const POKE_API_URL = "https://pokeapi.co/api/v2/pokemon";

export async function fetchPokemon(query: string): Promise<PokemonLookupResult> {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    throw new Error("Bitte einen Pokémon-Namen oder eine Pokédex-Nummer eingeben.");
  }

  const response = await fetch(`${POKE_API_URL}/${normalizedQuery}`);

  if (!response.ok) {
    throw new Error("Pokémon nicht gefunden.");
  }

  const data = (await response.json()) as {
    name: string;
    sprites: {
      other?: {
        [key: string]: {
          front_default?: string | null;
        };
      };
      front_default?: string | null;
    };
  };

  const imageUrl =
    data.sprites.other?.["official-artwork"]?.front_default ??
    data.sprites.front_default;

  if (!imageUrl) {
    throw new Error("Für dieses Pokémon ist kein Sprite verfügbar.");
  }

  return {
    speciesName: data.name,
    imageUrl,
  };
}
