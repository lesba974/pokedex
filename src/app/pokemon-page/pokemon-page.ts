import { Component, computed, input, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getPokemon, PokemonNotFoundError } from '../pokemon-api';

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

  protected formatId(id: number): string {
    return '#' + String(id).padStart(3, '0');
  }
}
