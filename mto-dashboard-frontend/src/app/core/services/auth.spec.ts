import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login and store token', () => {
    const mockResponse = { token: 'test-token', refresh_token: 'refresh-token' };
    service.login('admin@example.com', 'admin123').subscribe(() => {
      expect(service.getToken()).toBe('test-token');
      expect(localStorage.getItem('token')).toBe('test-token');
    });

    const req = httpMock.expectOne('http://127.0.0.1:8000/api/login_check');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ email: 'admin@example.com', password: 'admin123' });
    req.flush(mockResponse);
  });

  it('should refresh token', () => {
    const mockResponse = { token: 'new-token', refresh_token: 'new-refresh-token' };
    service.refreshToken().subscribe(() => {
      expect(service.getToken()).toBe('new-token');
      expect(localStorage.getItem('token')).toBe('new-token');
    });

    const req = httpMock.expectOne('http://127.0.0.1:8000/api/token/refresh');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should logout', () => {
    localStorage.setItem('token', 'test-token');
    service.logout();
    expect(service.getToken()).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('should check authentication', () => {
    localStorage.setItem('token', 'test-token');
    expect(service.isAuthenticated()).toBeTrue();
    service.logout();
    expect(service.isAuthenticated()).toBeFalse();
  });
});