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
import { NavigationBarComponent } from '../../../components/navigation-bar/navigation-bar.component';

@Component({
  selector: 'app-agent-dashboard',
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
    NavigationBarComponent
  ],
  templateUrl: './agent-dashboard.component.html',
  styleUrls: ['./agent-dashboard.component.scss']
})
export class AgentDashboardComponent implements OnInit {
  dashboardForm: FormGroup;
  dashboardData: any = {
    finalBalance: 0,
    realCashBalance: 0,
    difference: 0
  };
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private dashboardService: DashboardService
  ) {
    this.dashboardForm = this.fb.group({
      dateFrom: [''],
      dateTo: ['']
    });
  }

  ngOnInit(): void {
    this.loadDashboard();
  }

  onSubmit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    const filters: { dateFrom?: string; dateTo?: string } = {
      dateFrom: this.dashboardForm.value.dateFrom ? new Date(this.dashboardForm.value.dateFrom).toISOString() : undefined,
      dateTo: this.dashboardForm.value.dateTo ? new Date(this.dashboardForm.value.dateTo).toISOString() : undefined
    };

    this.dashboardService.getAgentDashboard(filters).subscribe({
      next: (data) => {
        this.dashboardData = {
          finalBalance: data.data.finalBalance || 0,
          realCashBalance: data.data.realCashBalance || 0,
          difference: data.data.difference || 0
        };
      },
      error: (err: HttpErrorResponse) => {
        this.error = err.error.message || 'Failed to load agent dashboard';
        console.error(err);
      }
    });
  }
}