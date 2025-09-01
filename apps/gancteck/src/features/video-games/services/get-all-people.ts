import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { PeopleApiResult } from './models';
import { environment } from 'apps/gancteck/src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GetAllPeople {
  httpClient = inject(HttpClient);  

  getAll( ): Observable<PeopleApiResult> {
    return this.httpClient.get<PeopleApiResult>(environment.apis.person.url);
  }
}
