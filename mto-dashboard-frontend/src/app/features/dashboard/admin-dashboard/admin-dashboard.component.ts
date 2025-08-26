import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DashboardService } from '../../../core/services/dashboard.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { NavigationBarComponent } from '../../../components/navigation-bar/navigation-bar.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatTableModule,
    NavigationBarComponent
  ],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  dashboardForm: FormGroup;
  dashboardData: any = {
    globalBalance: 0,
    bankBalance: 0,
    cashExpenses: [],
    bankExpenses: [],
    profit: 0,
    capital: 0,
    cashBalance: { global: 0, perAgency: [] }
  };
  error: string | null = null;
  displayedColumns: string[] = ['agencyId', 'name', 'cashBalance'];
  expenseColumns: string[] = ['date', 'agencyId', 'amount', 'description'];

  constructor(
    private fb: FormBuilder,
    private dashboardService: DashboardService
  ) {
    this.dashboardForm = this.fb.group({
      dateFrom: [''],
      dateTo: [''],
      agencyId: [''],
      userId: ['']
    });
  }

  ngOnInit(): void {
    this.loadDashboard();
  }

  onSubmit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    const filters = {
      ...this.dashboardForm.value,
      dateFrom: this.dashboardForm.value.dateFrom ? new Date(this.dashboardForm.value.dateFrom).toISOString() : null,
      dateTo: this.dashboardForm.value.dateTo ? new Date(this.dashboardForm.value.dateTo).toISOString() : null
    };

    this.dashboardService.getAdminDashboard(filters).subscribe({
      next: (data) => {
        console.log('Dashboard data loaded', data);
        this.dashboardData = {
          globalBalance: data.data.globalBalance || 0,
          bankBalance: data.data.bankBalance || 0,
          cashExpenses: data.data.cashExpenses || [],
          bankExpenses: data.data.bankExpenses || [],
          profit: data.data.profit || 0,
          capital: data.data.capital || 0,
          cashBalance: data.data.cashBalance || { global: 0, perAgency: [] }
        };
        console.log('Dashboard data loaded', this.dashboardData);
      },
      error: (err: HttpErrorResponse) => {
        this.error = err.error.message || 'Failed to load dashboard';
        console.error(err);
      }
    });
  }
}