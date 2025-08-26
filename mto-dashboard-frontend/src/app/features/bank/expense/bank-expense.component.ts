import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OperationService } from '../../../core/services/operation.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { NavigationBarComponent } from '../../../components/navigation-bar/navigation-bar.component';

@Component({
  selector: 'app-bank-expense',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    NavigationBarComponent
  ],
  templateUrl: './bank-expense.component.html',
  styleUrls: ['./bank-expense.component.scss']
})
export class BankExpenseComponent {
  expenseForm: FormGroup;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private operationService: OperationService
  ) {
    this.expenseForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0.01)]],
      label: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.expenseForm.valid) {
      this.operationService.bankExpense(this.expenseForm.value).subscribe({
        next: () => alert('Expense recorded successfully'),
        error: (err: HttpErrorResponse) => this.error = err.error.message || 'Failed to process expense'
      });
    }
  }
}