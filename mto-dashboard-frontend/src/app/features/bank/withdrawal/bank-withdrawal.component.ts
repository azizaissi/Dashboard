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
  selector: 'app-bank-withdrawal',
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
  templateUrl: './bank-withdrawal.component.html',
  styleUrls: ['./bank-withdrawal.component.scss']
})
export class BankWithdrawalComponent {
  withdrawalForm: FormGroup;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private operationService: OperationService
  ) {
    this.withdrawalForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0.01)]],
      label: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.withdrawalForm.valid) {
      this.operationService.bankWithdrawal(this.withdrawalForm.value).subscribe({
        next: () => alert('Withdrawal successful'),
        error: (err: HttpErrorResponse) => this.error = err.error.message || 'Failed to process withdrawal'
      });
    }
  }
}