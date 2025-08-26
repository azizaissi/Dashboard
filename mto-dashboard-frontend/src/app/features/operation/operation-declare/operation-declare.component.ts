import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { OperationService } from '../../../core/services/operation.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { NavigationBarComponent } from '../../../components/navigation-bar/navigation-bar.component';

@Component({
  selector: 'app-operation-declare',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSelectModule,
    MatIconModule,
    NavigationBarComponent
  ],
  templateUrl: './operation-declare.component.html',
  styleUrls: ['./operation-declare.component.scss']
})
export class OperationDeclareComponent {
  operationForm: FormGroup;
  error: string | null = null;
  servicesList = [
    'cash_express', 'cash_express_return', 'cash_express_cancel', 'ram', 'western_union', 'moneygram', 'ria',
    'wafacash_account', 'steg', 'sonede', 'recharge', 'topnet', 'paytop', 'sendwave', 'taptap', 'wafacash', 'advans', 'other'
  ];
  operationTypes = ['encashment', 'disbursement'];

  constructor(
    private fb: FormBuilder,
    private operationService: OperationService
  ) {
    this.operationForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0)]],
      label: ['', Validators.required],
      serviceType: ['', Validators.required],
      operationType: ['', Validators.required],
      startingBalance: ['', [Validators.required, Validators.min(0)]],
      bankFunding: [0, Validators.min(0)],
      associateFunding: [0, Validators.min(0)],
      otherFunding: [0, Validators.min(0)],
      fundCollection: [0, Validators.min(0)],
      secondaryCashPickup: [0, Validators.min(0)],
      cashExpense: [0, Validators.min(0)],
      commission: [0, Validators.min(0)],
      services: this.fb.array([])
    });
    this.addService();

    this.services.valueChanges.subscribe(services => {
      const totalCommission = services.reduce((sum: number, s: any) => sum + (Number(s.commission) || 0), 0);
      const totalAmount = services.reduce((sum: number, s: any) => sum + (Number(s.encashment) || 0), 0);
      this.operationForm.patchValue({
        commission: totalCommission,
        amount: totalAmount
      });
    });
  }

  get services(): FormArray {
    return this.operationForm.get('services') as FormArray;
  }

  addService(): void {
    this.services.push(this.fb.group({
      service: ['', Validators.required],
      encashment: [0, Validators.min(0)],
      disbursement: [0, Validators.min(0)],
      commission: [0, Validators.min(0)]
    }));
  }

  removeService(index: number): void {
    this.services.removeAt(index);
  }

  onSubmit(): void {
    console.log('Form Data:', this.operationForm.value);
    if (this.operationForm.valid) {
      this.operationService.declareOperation(this.operationForm.value).subscribe({
        next: () => alert('Operation declared successfully'),
        error: (err: HttpErrorResponse) => this.error = err.error.message || 'Failed to declare operation'
      });
    } else {
      this.error = 'Please fill all required fields';
      console.log('Form invalid:', this.operationForm.errors);
    }
  }
}