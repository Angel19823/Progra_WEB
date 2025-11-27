import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GestionSimpsons {
  private base = 'https://thesimpsonsapi.com/api';

  constructor(private http: HttpClient) {}

  getPersonajes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/characters`);
  }
}
