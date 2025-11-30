import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-edit-phone-dialog',
  templateUrl: './edit-phone-dialog.component.html'
})
export class EditPhoneDialogComponent {

  brand: string = '';
  model: string = '';
  price: number = 0;
  screenSize: string = '';
  battery: string = '';
  ram: string = '';
  storage: string = '';
  description: string = '';
  photo: string = '';

  constructor(
    public dialogRef: MatDialogRef<EditPhoneDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    // Load initial data
    this.brand = data.brand;
    this.model = data.model;
    this.price = data.price;
    this.screenSize = data.screenSize;
    this.battery = data.battery;
    this.ram = data.ram;
    this.storage = data.storage;
    this.description = data.description;
    this.photo = data.photo;
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = (e: any) => {
      this.photo = e.target.result;
    };

    reader.readAsDataURL(file);
  }

  save() {
    this.dialogRef.close({
      id: this.data.id,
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
