import { Component, Input } from '@angular/core';
import { Profile } from '../../date/interfaces/profile.interface';

@Component({
  selector: 'app-profile-card',
  imports: [],
  templateUrl: './profile-card.component.html',
  styleUrl: './profile-card.component.css',
})
export class ProfileCardComponent {
  @Input() profile!: Profile;
}
