import { Routes } from '@angular/router';
import { PokemonPage } from './pokemon-page/pokemon-page';
import { NotFound } from './not-found/not-found';
import { PokemonList } from './pokemon-list/pokemon-list';

export const routes: Routes = [
  { path: '', component: PokemonList },
  { path: 'pokemon/:name', component: PokemonPage },
  { path: '**', component: NotFound },
];
