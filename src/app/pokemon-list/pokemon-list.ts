import { Component, resource } from '@angular/core';
import { getPokemonList } from '../pokemon-api';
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

  protected formatId(id: number): string {
    return '#' + String(id).padStart(3, '0');
  }
}
