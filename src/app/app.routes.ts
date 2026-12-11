import { Routes } from '@angular/router';
import { PokemonPage } from './pokemon-page/pokemon-page';
import { NotFound } from './not-found/not-found';
import { PokemonList } from './pokemon-list/pokemon-list';
import { TeamPage } from './team-page/team-page';

export const routes: Routes = [
  { path: '', component: PokemonList, title: 'Pokédex' },
  { path: 'pokemon/:name', component: PokemonPage },
  { path: 'equipe', component: TeamPage, title: 'Mon équipe · Pokédex' },
  { path: '**', component: NotFound, title: 'Page introuvable · Pokédex' },
];
