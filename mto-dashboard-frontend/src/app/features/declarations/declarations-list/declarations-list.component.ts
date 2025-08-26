import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { OperationService } from '../../../core/services/operation.service';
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
import { AuthService } from '../../../core/services/auth.service';
import { NavigationBarComponent } from '../../../components/navigation-bar/navigation-bar.component';

@Component({
  selector: 'app-declarations-list',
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
  templateUrl: '../declarations-list.component.html',
  styleUrls: ['./declarations-list.component.scss']
})
export class DeclarationsListComponent implements OnInit {
  listForm: FormGroup;
  declarations: any[] = [];
  error: string | null = null;
  displayedColumns: string[] = ['id', 'createdAt', 'startingBalance', 'cashExpense', 'type', 'serviceType'];
  isAdmin = false;

  constructor(
    private fb: FormBuilder,
    private operationService: OperationService,
    private authService: AuthService
  ) {
    this.listForm = this.fb.group({
      dateFrom: [''],
      dateTo: [''],
      agency: [''],
      user: [''],
      type: [''],
      service: ['']
    });
    this.isAdmin = this.authService.getRole() === 'ROLE_ADMIN';
  }

  ngOnInit(): void {
    this.loadDeclarations();
  }

  onSubmit(): void {
    this.loadDeclarations();
  }

  loadDeclarations(): void {
    const filters = {
      dateFrom: this.listForm.value.dateFrom ? new Date(this.listForm.value.dateFrom).toISOString() : undefined,
      dateTo: this.listForm.value.dateTo ? new Date(this.listForm.value.dateTo).toISOString() : undefined,
      agency: this.listForm.value.agency || undefined,
      user: this.listForm.value.user || undefined,
      type: this.listForm.value.type || undefined,
      service: this.listForm.value.service || undefined
    };
    console.log('Sending filters:', JSON.stringify(filters, null, 2));
    const apiCall = this.isAdmin
      ? this.operationService.getDeclarations(filters)
      : this.operationService.getAgentDeclarations(filters);
    apiCall.subscribe({
      next: (data) => {
        console.log('Raw API Response:', JSON.stringify(data, null, 2));
        this.declarations = data.data || [];
        console.log('Processed declarations:', JSON.stringify(this.declarations, null, 2));
      },
      error: (err: HttpErrorResponse) => {
        this.error = err.error.message || 'Failed to load declarations';
        console.error('Declarations Error:', JSON.stringify(err, null, 2));
      }
    });
  }
}