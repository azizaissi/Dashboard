import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpRequest } from '@angular/common/http'; // Add this import
import { AuthInterceptor } from './auth.interceptor';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

describe('AuthInterceptor', () => {
  let authService: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule],
      providers: [
        AuthInterceptor,
        AuthService,
        { provide: Router, useClass: Router }
      ]
    });
    authService = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should add Authorization header with token', () => {
    spyOn(authService, 'getToken').and.returnValue('test-token');
    const interceptor = TestBed.inject(AuthInterceptor);
    const request = new HttpRequest('GET', '/test');
    const next: any = {
      handle: jasmine.createSpy('handle').and.returnValue({ pipe: () => {} })
    };
    interceptor.intercept(request, next);
    expect(next.handle).toHaveBeenCalledWith(
      jasmine.objectContaining({
        headers: jasmine.objectContaining({
          Authorization: 'Bearer test-token'
        })
      })
    );
  });

  it('should not add Authorization header if no token', () => {
    spyOn(authService, 'getToken').and.returnValue(null);
    const interceptor = TestBed.inject(AuthInterceptor);
    const request = new HttpRequest('GET', '/test');
    const next: any = {
      handle: jasmine.createSpy('handle').and.returnValue({ pipe: () => {} })
    };
    interceptor.intercept(request, next);
    expect(next.handle).toHaveBeenCalledWith(request);
  });
});