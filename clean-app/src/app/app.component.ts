import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div style="font-family: Arial, sans-serif; color: #222; background: #f5f7fa; min-height: 100vh; display: flex; flex-direction: column;">

      <!-- Header -->
      <header style="background: #1565c0; color: white; padding: 20px; text-align: center; font-size: 24px; font-weight: bold;">
        Картка профілю користувача — Частина 2
      </header>

      <!-- Main content -->
      <main style="flex: 1; display: flex; justify-content: center; align-items: center; padding: 40px;">
        <div style="
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          max-width: 420px;
          width: 100%;
          padding: 25px;
          text-align: left;
        ">
          <h2 style="color: #1976d2; text-align:center;">Денис</h2>
          <p><strong>ID:</strong> 101</p>
          <p><strong>Статус:</strong> Активний</p>

          <h3 style="margin-top: 20px;">Адреса:</h3>
          <p>Київ, Хрещатик</p>

          <h3 style="margin-top: 20px;">Хобі:</h3>
          <ul style="padding-left: 20px;">
            <li>Програмування</li>
            <li>Подорожі</li>
            <li>Футбол</li>
          </ul>

          <p style="margin-top: 15px;"><strong>Кількість хобі:</strong> 3</p>
        </div>
      </main>

      <!-- Footer -->
      <footer style="background: #1565c0; color: white; text-align: center; padding: 10px;">
        © 2025 Профіль користувача. Усі права захищено.
      </footer>

    </div>
  `,
  styles: []
})
export class AppComponent {}
