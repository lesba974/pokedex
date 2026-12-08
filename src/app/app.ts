import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment';
import { PokemonList } from './pokemon-list/pokemon-list';

@Component({
  imports: [RouterOutlet, PokemonList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('pokedex');

  constructor() {
    console.log(environment.apiUrl);
  }
  
}
