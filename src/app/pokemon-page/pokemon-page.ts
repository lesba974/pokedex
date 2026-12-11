import { Component, computed, effect, inject, input, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatId, getPokemon, getSpecies, MAX_ID, PokemonNotFoundError } from '../pokemon-api';
import { TeamService } from '../team.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-pokemon-page',
  imports: [RouterLink],
  templateUrl: './pokemon-page.html',
  styleUrl: './pokemon-page.css',
})
export class PokemonPage {
  readonly name = input.required<string>();

  protected readonly pokemon = resource({
    params: () => this.name(),
    loader: ({ params, abortSignal }) => getPokemon(params, abortSignal),
  });

  protected readonly notFound = computed(
    () => this.pokemon.error() instanceof PokemonNotFoundError,
  );

  protected readonly formatId = formatId;

  protected readonly team = inject(TeamService);

  protected readonly species = resource({
    params: () => this.name(),
    loader: ({ params, abortSignal }) => getSpecies(params, abortSignal),
  });

  protected readonly maxId = MAX_ID;

  private readonly title = inject(Title);

  constructor() {
    // relancé à chaque fois que pokemon ou species change
    effect(() => {
      if (!this.pokemon.hasValue()) return;
      const raw = this.pokemon.value().name;
      const name = this.species.hasValue()
        ? this.species.value().frenchName
        : raw.charAt(0).toUpperCase() + raw.slice(1);
      this.title.setTitle(`${name} · Pokédex`);
    });
  }
}
