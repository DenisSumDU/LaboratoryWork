import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhoneDetailsDialogComponent } from './phone-details-dialog.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

describe('PhoneDetailsDialogComponent', () => {
  let component: PhoneDetailsDialogComponent;
  let fixture: ComponentFixture<PhoneDetailsDialogComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<PhoneDetailsDialogComponent>>;

  const mockData = {
    id: 1,
    brand: 'Samsung',
    model: 'Galaxy S23',
    price: 30000,
    photo: 'data:image/png;base64,...',
    screenSize: '6.1"',
    battery: '3900mAh',
    ram: '8GB',
    storage: '128GB',
    description: 'Флагманський смартфон'
  };

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      declarations: [PhoneDetailsDialogComponent],
      imports: [BrowserAnimationsModule, MatButtonModule, MatCardModule],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: mockData },
        { provide: MatDialogRef, useValue: spy }
      ]
    }).compileComponents();

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<PhoneDetailsDialogComponent>>;
    fixture = TestBed.createComponent(PhoneDetailsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have the injected data', () => {
    expect(component.data).toEqual(mockData);
  });

  it('should close the dialog when close() is called', () => {
    component.close();
    expect(dialogRefSpy.close).toHaveBeenCalled();
  });
});
