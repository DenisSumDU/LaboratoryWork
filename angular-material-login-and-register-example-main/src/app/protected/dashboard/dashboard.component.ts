import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { LOCALSTORAGE_TOKEN_KEY } from 'src/app/app.module';
import { MatDialog } from '@angular/material/dialog';
import { AddPhoneDialogComponent } from './dialogs/add-phone-dialog/add-phone-dialog.component';
import { PhoneDetailsDialogComponent } from './dialogs/phone-details-dialog/phone-details-dialog.component';
import { EditPhoneDialogComponent } from './dialogs/edit-phone-dialog/edit-phone-dialog.component';


interface Phone {
  id: number;
  brand: string;
  model: string;
  price: number;
  photo: string;         // base64 image
  screenSize: string;
  battery: string;
  ram: string;
  storage: string;
  description: string;
}


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  phones: Phone[] = [];
  filteredPhones: Phone[] = [];
  searchQuery: string = '';

  constructor(
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadPhones();
  }

  loadPhones() {
    const data = localStorage.getItem('phones_catalog');
    this.phones = data ? JSON.parse(data) : [];
    this.filteredPhones = [...this.phones];
  }

  filterPhones() {
    const q = this.searchQuery.toLowerCase();
    this.filteredPhones = this.phones.filter(phone =>
      phone.brand.toLowerCase().includes(q) ||
      phone.model.toLowerCase().includes(q)
    );
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(AddPhoneDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.phones.push(result);
        localStorage.setItem('phones_catalog', JSON.stringify(this.phones));
        this.filterPhones();
      }
    });
  }


  openDetailsDialog(phone: Phone) {
    this.dialog.open(PhoneDetailsDialogComponent, {
      width: '500px',
      data: phone
    });
  }
  
  openEditDialog(phone: Phone) {
    const dialogRef = this.dialog.open(EditPhoneDialogComponent, {
      width: '400px',
      data: { ...phone }
    });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const index = this.phones.findIndex(p => p.id === result.id);
        this.phones[index] = result;
  
        localStorage.setItem('phones_catalog', JSON.stringify(this.phones));
        this.filterPhones();
      }
    });
  }
  
  deletePhone(phone: Phone) {
    if (confirm(`Видалити ${phone.brand} ${phone.model}?`)) {
      this.phones = this.phones.filter(p => p.id !== phone.id);
      localStorage.setItem('phones_catalog', JSON.stringify(this.phones));
      this.filterPhones();
    }
  }
  



  logout() {
    localStorage.removeItem(LOCALSTORAGE_TOKEN_KEY);
    this.router.navigate(['../../']);
  }
}
