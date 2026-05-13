# Pokémon Black 2 Nuzlocke Tracker

Next.js tracker for managing a shared Pokémon Black 2 Nuzlocke run.

Live deployment:
- https://bronze-brawl.de/pokemon-black2-nuzlocke-tracker/

## Features

- create multiple global players with individual scores
- see the combined global score across all players
- create sessions with any subset of players
- add Pokémon to session participants via PokeAPI lookup
- store species image, species name, nickname, and encounter slot
- use encounter slots named after Pokémon Black 2 encounter areas
- track deaths and wasted encounters per player per session
- aggregate deaths, wasted encounters, and Pokémon totals across all sessions
- separate stats route at `/stats`

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm test
npm run lint
npm run build
```
