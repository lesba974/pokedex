import { Component, computed, input, resource, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatId, getPokemon, PokemonNotFoundError } from '../pokemon-api';
import { TeamService } from '../team.service';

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
}
