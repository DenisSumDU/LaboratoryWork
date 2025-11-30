import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterByFieldPipe } from './filter-by-field.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterByFieldPipe],
  template: `
    <h1>Практична 6 — Частина 2</h1>

    <input 
      [(ngModel)]="searchText"
      placeholder="Пошук..."
      style="padding: 5px; margin-bottom: 10px"
    />

    <button (click)="addItem()">Додати елемент</button>

    <ul>
      <li *ngFor="let user of users | filterByField:'name':searchText">
        {{ user.name }} — {{ user.age }} років
      </li>
    </ul>
  `
})
export class AppComponent {

  searchText: string = '';

  users = [
    { name: 'Anna', age: 21 },
    { name: 'Bohdan', age: 25 },
    { name: 'Olena', age: 31 }
  ];

  addItem() {
    this.users.push({ name: 'New User ' + (this.users.length + 1), age: 18 });
  }
}
