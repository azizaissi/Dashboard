import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BankWithdrawalComponent } from './withdrawal/bank-withdrawal.component';
import { BankDepositComponent } from './deposit/bank-deposit.component';
import { BankExpenseComponent } from './expense/bank-expense.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    BankWithdrawalComponent,
    BankDepositComponent,
    BankExpenseComponent
  ],
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    BankWithdrawalComponent,
    BankDepositComponent,
    BankExpenseComponent
  ]
})
export class BankModule {}