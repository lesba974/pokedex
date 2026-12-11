import { environment } from '../environments/environment';

export const MAX_ID = 151;

export class PokemonNotFoundError extends Error {}

export interface Species {
  frenchName: string;
  description: string;
}

export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
  stats: { name: string; value: number }[];
}

interface PokemonListResponse {
  results: { name: string; url: string }[];
}

export async function getPokemonList(signal?: AbortSignal): Promise<Pokemon[]> {
  const response = await fetch(`${environment.apiUrl}/pokemon?limit=151`, { signal });

  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`);
  }

  const data: PokemonListResponse = await response.json();

  return data.results.map((p) => {
    const id = Number(p.url.split('/').filter(Boolean).pop());
    return {
      id,
      name: p.name,
      image: spriteUrl(id),
      types: [],
      height: 0,
      weight: 0,
      stats: [],
    };
  });
}

export async function getPokemon(name: string, signal?: AbortSignal): Promise<Pokemon> {
  const response = await fetch(`${environment.apiUrl}/pokemon/${name.toLowerCase()}`, { signal });

  if (response.status === 404) {
    throw new PokemonNotFoundError(name);
  }
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`);
  }

  const data = await response.json();
  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other['official-artwork'].front_default,
    types: data.types.map((t: any) => t.type.name),
    height: data.height / 10,
    weight: data.weight / 10,
    stats: data.stats.map((s: any) => ({ name: s.stat.name, value: s.base_stat })),
  };
}

export function formatId(id: number): string {
  return '#' + String(id).padStart(3, '0');
}

export function spriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export async function getSpecies(name: string, signal?: AbortSignal): Promise<Species> {
  const response = await fetch(`${environment.apiUrl}/pokemon-species/${name.toLowerCase()}`, {
    signal,
  });
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`);
  }

  const data = await response.json();
  const frenchName = data.names.find((n: any) => n.language.name === 'fr')?.name ?? data.name;
  const entry = data.flavor_text_entries.find((e: any) => e.language.name === 'fr');
  const description = entry ? entry.flavor_text.replace(/[\n\f]/g, ' ') : '';

  return { frenchName, description };
}
