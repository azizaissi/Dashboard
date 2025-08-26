import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OperationDeclareComponent } from './operation-declare/operation-declare.component';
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
    OperationDeclareComponent
  ],
  exports: [OperationDeclareComponent]
})
export class OperationModule {}