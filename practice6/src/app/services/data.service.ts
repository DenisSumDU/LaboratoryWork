import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private data = ['Apple', 'Banana', 'Orange'];

  getData(): string[] {
    return this.data;
  }
}
