// https://pokeapi.co/api/v2/pokemon/bulbasaur

import { PokemonDetails } from "../types/types";

export async function fetchPokemon(name: string): Promise<PokemonDetails> {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${name}`);
  }

  const result = await response.json();

  const pokemon = {
    name: result?.name,
    id: result?.id,
    imgSrc: result?.sprites.front_default,
    height: result?.height,
    weight: result?.weight,
    tipe: result?.types[0].type.name,
    tipe2: result?.types[1]?.type.name,
  };

  return pokemon;
}
