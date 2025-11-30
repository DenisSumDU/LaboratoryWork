import { Injectable } from '@angular/core';
import { DataService } from './data.service';
import { AnalyticsService } from './analytics.service';

@Injectable({
  providedIn: 'root'
})
export class AppLogicService {

  constructor(
    private dataService: DataService,
    private analytics: AnalyticsService
  ) {}

  getDataAndLog(): string[] {
    const data = this.dataService.getData();
    this.analytics.logEvent('Дані були успішно отримані!');
    return data;
  }
}
