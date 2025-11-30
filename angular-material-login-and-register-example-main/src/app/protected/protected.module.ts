import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProtectedRoutingModule } from './protected-routing.module';

import { DashboardComponent } from './dashboard/dashboard.component';
import { AddPhoneDialogComponent } from './dashboard/dialogs/add-phone-dialog/add-phone-dialog.component';
import { EditPhoneDialogComponent } from './dashboard/dialogs/edit-phone-dialog/edit-phone-dialog.component';
import { PhoneDetailsDialogComponent } from './dashboard/dialogs/phone-details-dialog/phone-details-dialog.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Angular Material
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [
    DashboardComponent,
    AddPhoneDialogComponent,
    EditPhoneDialogComponent,
    PhoneDetailsDialogComponent
  ],
  imports: [
    CommonModule,
    ProtectedRoutingModule,

    FormsModule,
    ReactiveFormsModule,     // ← ОБОВ'ЯЗКОВО

    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule           // ← ДЛЯ edit/delete іконок
  ]
})
export class ProtectedModule {}
