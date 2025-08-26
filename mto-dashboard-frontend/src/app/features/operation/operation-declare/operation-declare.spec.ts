import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OperationDeclareComponent } from './operation-declare.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { NavigationBarComponent } from '../../../components/navigation-bar/navigation-bar.component';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from '../../../core/services/auth.service';

describe('OperationDeclareComponent', () => {
  let component: OperationDeclareComponent;
  let fixture: ComponentFixture<OperationDeclareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        OperationDeclareComponent,
        NavigationBarComponent,
        HttpClientTestingModule,
        RouterTestingModule,
        MatListModule,
        MatIconModule,
        CommonModule
      ],
      providers: [FormBuilder, AuthService]
    }).compileComponents();

    fixture = TestBed.createComponent(OperationDeclareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with required fields', () => {
    expect(component.operationForm.contains('amount')).toBeTrue();
    expect(component.operationForm.contains('label')).toBeTrue();
    expect(component.operationForm.contains('serviceType')).toBeTrue();
    expect(component.operationForm.contains('operationType')).toBeTrue();
    expect(component.operationForm.contains('services')).toBeTrue();
  });
});