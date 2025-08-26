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
  selector: 'app-bank-deposit',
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
  templateUrl: './bank-deposit.component.html',
  styleUrls: ['./bank-deposit.component.scss']
})
export class BankDepositComponent {
  depositForm: FormGroup;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private operationService: OperationService
  ) {
    this.depositForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0.01)]],
      label: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.depositForm.valid) {
      this.operationService.bankDeposit(this.depositForm.value).subscribe({
        next: () => alert('Deposit successful'),
        error: (err: HttpErrorResponse) => this.error = err.error.message || 'Failed to process deposit'
      });
    }
  }
}