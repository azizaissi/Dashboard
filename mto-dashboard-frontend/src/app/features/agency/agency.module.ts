import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgencyCreateComponent } from './agency-create/agency-create.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    FormsModule,
    ReactiveFormsModule,
    AgencyCreateComponent
  ],
  exports: [AgencyCreateComponent]
})
export class AgencyModule {}