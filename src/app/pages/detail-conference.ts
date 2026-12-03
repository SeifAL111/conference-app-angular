import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../services/conference.service';

@Component({
  selector: 'app-detail-conference',
  imports: [RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConferenceComponent {
  private readonly conferenceService = inject(ConferenceService);

  readonly id = input.required<string>();

  readonly conference = computed(() =>
    this.conferenceService.getById(Number(this.id()))
  );

  onParticipate(): void {
    const conf = this.conference();
    if (conf) {
      this.conferenceService.participate(conf.id);
    }
  }
}