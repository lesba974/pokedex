import { Component, resource, signal, computed, inject } from '@angular/core';
import { formatId, getPokemonList } from '../pokemon-api';
import { TeamService } from '../team.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pokemon-list',
  imports: [RouterLink],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css',
})
export class PokemonList {
  protected readonly pokemons = resource({
    loader: ({ abortSignal }) => getPokemonList(abortSignal),
  });

  protected readonly formatId = formatId;

  protected readonly query = signal('');

  protected readonly filtered = computed(() => {
    if (!this.pokemons.hasValue()) return [];
    const q = this.query().trim().toLowerCase();
    return this.pokemons.value().filter((p) => p.name.includes(q));
  });

  protected readonly team = inject(TeamService);
}
