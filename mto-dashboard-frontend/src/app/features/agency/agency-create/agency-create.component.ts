import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AgencyService } from '../../../core/services/agency.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { NavigationBarComponent } from '../../../components/navigation-bar/navigation-bar.component';

@Component({
  selector: 'app-agency-create',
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
  templateUrl: './agency-create.component.html',
  styleUrls: ['./agency-create.component.scss']
})
export class AgencyCreateComponent {
  agencyForm: FormGroup;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private agencyService: AgencyService
  ) {
    this.agencyForm = this.fb.group({
      name: ['', Validators.required],
      code: ['', [Validators.required, Validators.maxLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.agencyForm.valid) {
      this.agencyService.createAgency(this.agencyForm.value).subscribe({
        next: () => alert('Agency created successfully'),
        error: (err: HttpErrorResponse) => this.error = err.error.message || 'Failed to create agency'
      });
    }
  }
}