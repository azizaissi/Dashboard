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
import { MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { NavigationBarComponent } from '../../../components/navigation-bar/navigation-bar.component';

@Component({
  selector: 'app-commission-invoice',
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
  providers: [{ provide: MAT_DATE_LOCALE, useValue: 'en-US' }],
  templateUrl: './commission-invoice.component.html',
  styleUrls: ['./commission-invoice.component.scss']
})
export class CommissionInvoiceComponent implements OnInit {
  invoiceForm: FormGroup;
  commissions: { service: string; commission: number }[] = [];
  error: string | null = null;
  displayedColumns: string[] = ['service', 'commission'];

  constructor(
    private fb: FormBuilder,
    private operationService: OperationService
  ) {
    this.invoiceForm = this.fb.group({
      dateFrom: [''],
      dateTo: [''],
      agency: [],
      user: [],
      service: ['']
    });
  }

  ngOnInit(): void {
    this.loadInvoice();
  }

  onSubmit(): void {
    this.loadInvoice();
  }

  loadInvoice(): void {
    const filters = {
      dateFrom: this.invoiceForm.value.dateFrom
        ? new Date(this.invoiceForm.value.dateFrom).toISOString()
        : undefined,
      dateTo: this.invoiceForm.value.dateTo
        ? new Date(new Date(this.invoiceForm.value.dateTo).setHours(23, 59, 59, 999)).toISOString()
        : undefined,
      agency: this.invoiceForm.value.agency ? Number(this.invoiceForm.value.agency) : undefined,
      user: this.invoiceForm.value.user ? Number(this.invoiceForm.value.user) : undefined,
      service: this.invoiceForm.value.service ? this.invoiceForm.value.service.trim() : undefined
    };
    console.log('Sending filters:', JSON.stringify(filters, null, 2));
    this.operationService.getCommissionInvoice(filters).subscribe({
      next: (response: { data: { [key: string]: number }; message: string }) => {
        console.log('Raw API Response:', JSON.stringify(response, null, 2));
        this.commissions = Object.keys(response.data).map(key => ({
          service: key,
          commission: response.data[key]
        }));
        console.log('Processed commissions:', JSON.stringify(this.commissions, null, 2));
        this.error = this.commissions.length === 0 ? response.message || 'No commissions found for the selected filters' : null;
      },
      error: (err: HttpErrorResponse) => {
        this.error = err.error.message || 'Failed to load invoice';
        this.commissions = [];
        console.error('Invoice Error:', JSON.stringify(err, null, 2));
      }
    });
  }
}