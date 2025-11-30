import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-phone-details-dialog',
  templateUrl: './phone-details-dialog.component.html',
  styleUrls: ['./phone-details-dialog.component.scss']
})
export class PhoneDetailsDialogComponent {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<PhoneDetailsDialogComponent>
  ) {}

  close() {
    this.dialogRef.close();
  }
}
