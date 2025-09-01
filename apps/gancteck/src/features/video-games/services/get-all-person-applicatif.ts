import { inject, Injectable } from '@angular/core';
import { GetAllPeople } from './get-all-people';
import { map, Observable } from 'rxjs';
import { Person } from '../models/person';

@Injectable({
  providedIn: 'root'
})
export class GetAllPersonApplicatif {
  private readonly infra = inject(GetAllPeople);
  getAll():Observable<Person[]> {
    return this.infra.getAll().pipe(map((result) => result.results.map(item => ({id: item.uid, name: item.name}))));
  }
}
