import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AgencyService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  createAgency(data: { name: string; code: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/agency/create`, data);
  }
}