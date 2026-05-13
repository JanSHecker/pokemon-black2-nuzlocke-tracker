export type Player = {
  id: string;
  name: string;
  score: number;
};

export type PokemonEntry = {
  id: string;
  speciesName: string;
  nickname: string;
  imageUrl: string;
  encounterSlot: string;
  isDead: boolean;
};

export type SessionParticipant = {
  playerId: string;
  deaths: number;
  wastedEncounters: number;
  pokemon: PokemonEntry[];
  notes: string;
};

export type Session = {
  id: string;
  name: string;
  playerIds: string[];
  participants: SessionParticipant[];
  createdAt: string;
  notes: string;
};

export type TrackerState = {
  players: Player[];
  sessions: Session[];
};

export type PlayerSummary = {
  playerId: string;
  playerName: string;
  score: number;
  sessionCount: number;
  deaths: number;
  wastedEncounters: number;
  pokemonCount: number;
  deadPokemonCount: number;
};

export type GlobalSummary = {
  totalScore: number;
  totalDeaths: number;
  totalWastedEncounters: number;
  totalPokemon: number;
  totalDeadPokemon: number;
};

export type TrackerSummary = {
  players: PlayerSummary[];
  global: GlobalSummary;
};

export type PokemonLookupResult = {
  speciesName: string;
  imageUrl: string;
};
