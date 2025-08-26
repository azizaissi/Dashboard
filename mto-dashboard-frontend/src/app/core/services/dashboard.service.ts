import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Admin dashboard
  getAdminDashboard(filters: { dateFrom?: string; dateTo?: string; agencyId?: number; userId?: number }): Observable<any> {
    let params = new HttpParams();
    (Object.keys(filters) as Array<keyof typeof filters>).forEach(key => {
      if (filters[key] !== undefined) {
        params = params.set(key, filters[key]!.toString());
      }
    });
    return this.http.get(`${this.apiUrl}/dashboard`, { params });
  }

  // Agent dashboard
  getAgentDashboard(filters: { dateFrom?: string; dateTo?: string }): Observable<any> {
    let params = new HttpParams();
    (Object.keys(filters) as Array<keyof typeof filters>).forEach(key => {
      if (filters[key] !== undefined) {
        params = params.set(key, filters[key]!.toString());
      }
    });
    return this.http.get(`${this.apiUrl}/dashboard/agent`, { params });
  }
}