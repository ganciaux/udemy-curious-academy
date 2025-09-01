import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { GetAllPersonApplicatif } from '../../services/get-all-person-applicatif';
import { Person } from '../../models/person';
import { filter, Observable, Subscription, tap } from 'rxjs';

@Component({
  selector: 'app-filters-video-games',
  imports: [AsyncPipe, JsonPipe],
  templateUrl: './filters-video-games.html',
  styleUrl: './filters-video-games.css'
})
export class FiltersVideoGames implements OnInit, OnDestroy{
  private readonly subscription = new Subscription();
  private readonly peopleService = inject(GetAllPersonApplicatif)
  people$:Observable<Person[]> = this.peopleService.getAll().pipe(filter((item) => item.length >= 10), tap((item) => console.log(item)));

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
  ngOnInit(): void {
    const currentSubscription = this.people$.subscribe({
      next: (item) => console.log("oninit: ", item),
      error: (error) => console.error(error),
      complete: () => console.log('complete')
    });

    this.subscription.add(currentSubscription);
  }
}

