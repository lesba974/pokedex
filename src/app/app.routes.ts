import { Routes } from '@angular/router';
import { PokemonPage } from './pokemon-page/pokemon-page';
import { NotFound } from './not-found/not-found';
import { PokemonList } from './pokemon-list/pokemon-list';
import { TeamPage } from './team-page/team-page';

export const routes: Routes = [
  { path: '', component: PokemonList },
  { path: 'pokemon/:name', component: PokemonPage },
  { path: 'equipe', component: TeamPage },
  { path: '**', component: NotFound },
];
