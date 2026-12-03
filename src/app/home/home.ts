import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../models/conference';
import { OrganizerList } from '../components/organizer-list/organizer-list';
import { ConferenceService } from '../services/conference.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, RouterLink, OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly conferenceService = inject(ConferenceService);

  title = 'Home 4DAS 9';
  listConferences = this.conferenceService.conferences;
  searchTitle: string = '';

  participate(conference: Conference): void {
    this.conferenceService.participate(conference.id);
  }
}