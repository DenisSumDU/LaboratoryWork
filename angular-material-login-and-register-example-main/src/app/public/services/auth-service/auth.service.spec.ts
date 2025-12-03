import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule], // додаємо модуль для тестування HttpClient
      providers: [AuthService]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // перевіряємо, що всі запити завершені
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // приклад тесту для методу login
  it('should call login API', () => {
    const mockResponse = { token: '123' };
    const loginData = { email: 'test@test.com', password: '123456' };

    service.login(loginData.email, loginData.password).subscribe(res => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}/login`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });
});
