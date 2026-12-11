import { computed, Injectable, signal, effect } from '@angular/core';
import { Pokemon, spriteUrl } from './pokemon-api';

export interface TeamMember {
  id: number;
  name: string;
  image: string;
}

export const TEAM_MAX = 6;

@Injectable({ providedIn: 'root' })
export class TeamService {
  private readonly _members = signal<TeamMember[]>(this.load());

  readonly members = this._members.asReadonly();
  readonly count = computed(() => this._members().length);
  readonly isFull = computed(() => this.count() >= TEAM_MAX);

  has(id: number): boolean {
    return this._members().some((m) => m.id === id);
  }

  add(pokemon: Pokemon): void {
    if (this.isFull() || this.has(pokemon.id)) return;
    this._members.update((members) => [
      ...members,
      { id: pokemon.id, name: pokemon.name, image: spriteUrl(pokemon.id) },
    ]);
  }

  remove(id: number): void {
    this._members.update((members) => members.filter((m) => m.id !== id));
  }

  constructor() {
    effect(() => localStorage.setItem('team', JSON.stringify(this._members())));
  }

  private load(): TeamMember[] {
    try {
      return JSON.parse(localStorage.getItem('team') ?? '[]');
    } catch {
      return [];
    }
  }
}
