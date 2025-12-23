import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  standalone:true,
  selector: 'app-team-member',
  imports: [RouterLink],
  templateUrl: './team-member.html',
  styleUrl: './team-member.css',
})
export class TeamMember {

}
