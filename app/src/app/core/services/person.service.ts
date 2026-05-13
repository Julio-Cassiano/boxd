// app/core/services/person.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { PersonListResponse, Person, ContentDetails, PersonDetails } from '../models/tmdb.models';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  private readonly baseUrl = environment.tmdbBaseUrl;
  private readonly apiKey = environment.tmdbApiKey;
  private readonly lang = 'pt-BR';

  constructor(private http: HttpClient) {}

  private get<T>(endpoint: string, extraParams: Record<string, any> = {}): Observable<T> {
    let params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', this.lang);

    Object.entries(extraParams).forEach(([key, value]) => {
      params = params.set(key, String(value));
    });

    return this.http.get<T>(`${this.baseUrl}${endpoint}`, { params });
  }

  getPersonDetails(id: number): Observable<PersonDetails> {
    return this.get<PersonDetails>(`/person/${id}`, { append_to_response: 'combined_credits' });
  }

}
