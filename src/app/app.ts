import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { TeamService } from './team.service';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('pokedex');

  protected readonly team = inject(TeamService);

  protected readonly version = import.meta.env.NG_APP_VERSION
    ? `Version ${import.meta.env.NG_APP_VERSION}`
    : 'Version de développement';
}
