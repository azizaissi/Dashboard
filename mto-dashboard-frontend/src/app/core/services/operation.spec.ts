import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OperationDeclareComponent } from '../../features/operation/operation-declare/operation-declare.component'; // Fix path
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('OperationDeclareComponent', () => {
  let component: OperationDeclareComponent;
  let fixture: ComponentFixture<OperationDeclareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatCardModule,
        MatSelectModule,
        BrowserAnimationsModule
      ],
      declarations: [OperationDeclareComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(OperationDeclareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with one service', () => {
    expect(component.services.length).toBe(1);
  });

  it('should add a service', () => {
    component.addService();
    expect(component.services.length).toBe(2);
  });

  it('should remove a service', () => {
    component.addService();
    component.removeService(0);
    expect(component.services.length).toBe(1);
  });
});