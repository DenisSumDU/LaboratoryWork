import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-add-phone-dialog',
  templateUrl: './add-phone-dialog.component.html'
})
export class AddPhoneDialogComponent {

  brand = '';
  model = '';
  price = 0;
  screenSize = '';
  battery = '';
  ram = '';
  storage = '';
  description = '';
  photo: string = '';

  constructor(public dialogRef: MatDialogRef<AddPhoneDialogComponent>) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.photo = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  save() {
    if (!this.brand || !this.model || !this.price) return;

    this.dialogRef.close({
      id: Date.now(),
      brand: this.brand,
      model: this.model,
      price: this.price,
      screenSize: this.screenSize,
      battery: this.battery,
      ram: this.ram,
      storage: this.storage,
      description: this.description,
      photo: this.photo
    });
  }
}
