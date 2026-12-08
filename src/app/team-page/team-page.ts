import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatId } from '../pokemon-api';
import { TEAM_MAX, TeamService } from '../team.service';

@Component({
  selector: 'app-team-page',
  imports: [RouterLink],
  templateUrl: './team-page.html',
  styleUrl: './team-page.css',
})
export class TeamPage {
  protected readonly team = inject(TeamService);
  protected readonly max = TEAM_MAX;
  protected readonly formatId = formatId;
}
