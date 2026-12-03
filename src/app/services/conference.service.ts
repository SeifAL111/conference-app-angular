import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../models/conference';
import { Organizer } from '../models/organizer';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  private readonly organizers: Organizer[] = [
    {
      id: 1,
      name: 'Camille Laurent',
      email: 'camille.laurent@exemple.fr',
      picture: '/images/organizers/o1.svg',
      university: 'Université Paris-Saclay',
    },
    {
      id: 2,
      name: 'Lucas Moreau',
      email: 'lucas.moreau@exemple.fr',
      picture: '/images/organizers/o2.svg',
      university: 'Sorbonne Université',
    },
    {
      id: 3,
      name: 'Élodie Bernard',
      email: 'elodie.bernard@exemple.fr',
      picture: '/images/organizers/o3.svg',
      university: 'Université de Lyon',
    },
  ];

  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular Conference',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 48,
      date: '10-12-2026',
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv8Q9Y17iP9yV07pJQIuBtfKqoy5nKcP_GiIamFG9udg&s=10',
      organizers: [this.organizers[0], this.organizers[1]],
    },
    {
      id: 2,
      title: 'Angular React',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 50,
      date: '10-11-2026',
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10',
      organizers: [],
    },
  ]);

  readonly conferences = this._conferences.asReadonly();
  readonly totalConferences = computed(() => this._conferences().length);

  getById(id: number): Conference | undefined {
    return this._conferences().find((c) => c.id === id);
  }

  participate(conferenceId: number): void {
    this._conferences.update((list) =>
      list.map((c) =>
        c.id === conferenceId && c.nbr_Participation < c.nbr_Max
          ? { ...c, nbr_Participation: c.nbr_Participation + 1 }
          : c
      )
    );
  }
}