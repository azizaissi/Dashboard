import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { AgencyCreateComponent } from './features/agency/agency-create/agency-create.component';
import { OperationDeclareComponent } from './features/operation/operation-declare/operation-declare.component';
import { AdminDashboardComponent } from './features/dashboard/admin-dashboard/admin-dashboard.component';
import { AgentDashboardComponent } from './features/dashboard/agent-dashboard/agent-dashboard.component';
import { DeclarationsListComponent } from './features/declarations/declarations-list/declarations-list.component';
import { BankWithdrawalComponent } from './features/bank/withdrawal/bank-withdrawal.component';
import { BankDepositComponent } from './features/bank/deposit/bank-deposit.component';
import { BankExpenseComponent } from './features/bank/expense/bank-expense.component';
import { CommissionInvoiceComponent } from './features/commission/commission-invoice/commission-invoice.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'agency/create', component: AgencyCreateComponent, canActivate: [AuthGuard], data: { roles: ['ROLE_ADMIN'] } },
  { path: 'operation/declare', component: OperationDeclareComponent, canActivate: [AuthGuard], data: { roles: ['ROLE_AGENT'] } },
  { path: 'dashboard/admin', component: AdminDashboardComponent, canActivate: [AuthGuard], data: { roles: ['ROLE_ADMIN'] } },
  { path: 'dashboard/agent', component: AgentDashboardComponent, canActivate: [AuthGuard], data: { roles: ['ROLE_AGENT'] } },
  { path: 'declarations/list', component: DeclarationsListComponent, canActivate: [AuthGuard], data: { roles: ['ROLE_ADMIN', 'ROLE_AGENT'] } },
  { path: 'bank/withdrawal', component: BankWithdrawalComponent, canActivate: [AuthGuard], data: { roles: ['ROLE_ADMIN'] } },
  { path: 'bank/deposit', component: BankDepositComponent, canActivate: [AuthGuard], data: { roles: ['ROLE_ADMIN'] } },
  { path: 'bank/expense', component: BankExpenseComponent, canActivate: [AuthGuard], data: { roles: ['ROLE_ADMIN'] } },
  { path: 'commission/invoice', component: CommissionInvoiceComponent, canActivate: [AuthGuard], data: { roles: ['ROLE_ADMIN'] } },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}