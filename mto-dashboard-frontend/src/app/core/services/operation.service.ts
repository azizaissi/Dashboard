import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class OperationService {
  private apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  bankWithdrawal(data: { amount: number; label: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/bank/withdrawal`, data, { headers: this.getHeaders() });
  }

  bankDeposit(data: { amount: number; label: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/bank/deposit`, data, { headers: this.getHeaders() });
  }

  bankExpense(data: { amount: number; label: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/bank/expense`, data, { headers: this.getHeaders() });
  }

  getCommissionInvoice(filters: { dateFrom?: string; dateTo?: string; agency?: number; user?: number }): Observable<any> {
    let params = new HttpParams();
    (Object.keys(filters) as Array<keyof typeof filters>).forEach(key => {
      if (filters[key] !== undefined) {
        params = params.set(key, filters[key]!.toString());
      }
    });
    return this.http.get(`${this.apiUrl}/commission-invoice`, { params, headers: this.getHeaders() });
  }

  declareOperation(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/declare`, data, { headers: this.getHeaders() });
  }

  getDeclarations(filters: { dateFrom?: string; dateTo?: string; agency?: number; user?: number; type?: string; service?: string }): Observable<any> {
    let params = new HttpParams();
    (Object.keys(filters) as Array<keyof typeof filters>).forEach(key => {
      if (filters[key] !== undefined) {
        params = params.set(key, filters[key]!.toString());
      }
    });
    return this.http.get(`${this.apiUrl}/report`, { params, headers: this.getHeaders() });
  }

  getAgentDeclarations(filters: { dateFrom?: string; dateTo?: string; type?: string; service?: string }): Observable<any> {
    let params = new HttpParams();
    (Object.keys(filters) as Array<keyof typeof filters>).forEach(key => {
      if (filters[key] !== undefined) {
        params = params.set(key, filters[key]!.toString());
      }
    });
    return this.http.get(`${this.apiUrl}/list-agent`, { params, headers: this.getHeaders() });
  }
}