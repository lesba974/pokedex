import { environment } from '../environments/environment';

export interface PokemonListItem {
  id: number;
  name: string;
  image: string;
}

interface PokemonListResponse {
  results: { name: string; url: string }[];
}

export async function getPokemonList(signal?: AbortSignal): Promise<PokemonListItem[]> {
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
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    };
  });
}