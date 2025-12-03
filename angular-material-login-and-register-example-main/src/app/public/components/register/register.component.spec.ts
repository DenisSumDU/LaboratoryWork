import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register.component';
import { AuthService } from '../../services/auth-service/auth.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let authServiceSpy: any;
  let routerSpy: any;

  beforeEach(() => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['register']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      declarations: [RegisterComponent],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    });

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
  });

  it('should not register with mismatched passwords', () => {
    component.registerForm.setValue({
      email: 'test@mail.com',
      username: 'user',
      firstname: 'Test',
      lastname: 'User',
      password: '123456',
      passwordConfirm: '654321'
    });

    component.register();
    expect(authServiceSpy.register).not.toHaveBeenCalled();
  });

  it('should register and navigate to login', () => {
    authServiceSpy.register.and.returnValue(of(true));

    component.registerForm.setValue({
      email: 'test@mail.com',
      username: 'user',
      firstname: 'Test',
      lastname: 'User',
      password: '123456',
      passwordConfirm: '123456'
    });

    component.register();

    expect(authServiceSpy.register).toHaveBeenCalled();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['../login']);
  });
});
