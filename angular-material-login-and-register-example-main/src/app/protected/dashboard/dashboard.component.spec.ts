import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { MatDialog } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    // створюємо мок MatDialog
    matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    matDialogSpy.open.and.returnValue({
      afterClosed: () => of({ id: 1, brand: 'Test', model: 'X', price: 100, photo: '', screenSize: '', battery: '', ram: '', storage: '', description: '' })
    } as any);

    await TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      imports: [RouterTestingModule, FormsModule],
      providers: [{ provide: MatDialog, useValue: matDialogSpy }]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    localStorage.clear(); // чистимо localStorage перед кожним тестом
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load phones from localStorage', () => {
    const phones = [{ id: 1, brand: 'Apple', model: 'iPhone', price: 30000, photo: '', screenSize: '', battery: '', ram: '', storage: '', description: '' }];
    localStorage.setItem('phones_catalog', JSON.stringify(phones));
    component.loadPhones();
    expect(component.phones.length).toBe(1);
    expect(component.phones[0].brand).toBe('Apple');
  });

  it('should open AddPhoneDialog and add phone', () => {
    component.openAddDialog();
    expect(component.phones.length).toBe(1);
    expect(component.phones[0].brand).toBe('Test');
  });

  it('should filter phones correctly', () => {
    component.phones = [
      { id: 1, brand: 'Apple', model: 'iPhone', price: 30000, photo: '', screenSize: '', battery: '', ram: '', storage: '', description: '' },
      { id: 2, brand: 'Samsung', model: 'Galaxy', price: 25000, photo: '', screenSize: '', battery: '', ram: '', storage: '', description: '' }
    ];
    component.searchQuery = 'apple';
    component.filterPhones();
    expect(component.filteredPhones.length).toBe(1);
    expect(component.filteredPhones[0].brand).toBe('Apple');
  });

  it('should delete phone from list', () => {
    component.phones = [{ id: 1, brand: 'Apple', model: 'iPhone', price: 30000, photo: '', screenSize: '', battery: '', ram: '', storage: '', description: '' }];
    spyOn(window, 'confirm').and.returnValue(true);
    component.deletePhone(component.phones[0]);
    expect(component.phones.length).toBe(0);
  });
});
