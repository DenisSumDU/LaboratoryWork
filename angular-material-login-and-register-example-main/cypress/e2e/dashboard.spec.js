// cypress/e2e/dashboard.spec.js

describe('DashboardComponent E2E', () => {

    const LOCALSTORAGE_TOKEN_KEY = 'token'; // або точний ключ із DashboardComponent
  
    beforeEach(() => {
      // Відкриваємо сторінку та очищуємо localStorage
      cy.visit('/dashboard', {
        onBeforeLoad: (win) => {
          win.localStorage.clear();
        }
      });
    });
  
    it('Should load empty catalog', () => {
      cy.contains('Каталог порожній. Додайте перший телефон!').should('exist');
    });
  
    it('Should add a new phone', () => {
      cy.get('button').contains('Додати телефон').click();
  
      // Переконуємося, що діалог відкрився
      cy.get('app-add-phone-dialog').should('exist');
  
      // Заповнюємо форму
      cy.get('input[formControlName="brand"]').type('Apple');
      cy.get('input[formControlName="model"]').type('iPhone 15');
      cy.get('input[formControlName="price"]').type('50000');
  
      // Підтверджуємо додавання
      cy.get('button').contains('Додати').click();
  
      // Перевіряємо, що телефон додано
      cy.contains('Apple iPhone 15').should('exist');
      cy.contains('50,000 грн').should('exist');
    });
  
    it('Should edit a phone', () => {
      // Додаємо телефон у localStorage
      cy.window().then((win) => {
        win.localStorage.setItem('phones_catalog', JSON.stringify([
          { id: 1, brand: 'Samsung', model: 'Galaxy S21', price: 30000, photo: '', screenSize: '', battery: '', ram: '', storage: '', description: '' }
        ]));
      });
  
      cy.reload();
  
      // Відкриваємо редагування
      cy.get('button[mat-icon-button]').contains('edit').click();
  
      cy.get('app-edit-phone-dialog').should('exist');
  
      // Змінюємо дані
      cy.get('input[formControlName="price"]').clear().type('28000');
      cy.get('button').contains('Зберегти').click();
  
      // Перевіряємо, що зміни збережені
      cy.contains('28,000 грн').should('exist');
    });
  
    it('Should delete a phone', () => {
      cy.window().then((win) => {
        win.localStorage.setItem('phones_catalog', JSON.stringify([
          { id: 1, brand: 'Apple', model: 'iPhone', price: 30000, photo: '', screenSize: '', battery: '', ram: '', storage: '', description: '' }
        ]));
      });
  
      cy.reload();
  
      // Підтверджуємо видалення
      cy.on('window:confirm', () => true);
  
      cy.get('button[mat-icon-button]').contains('delete').click();
  
      cy.contains('Каталог порожній. Додайте перший телефон!').should('exist');
    });
  
    it('Should filter phones by search', () => {
      cy.window().then((win) => {
        win.localStorage.setItem('phones_catalog', JSON.stringify([
          { id: 1, brand: 'Apple', model: 'iPhone', price: 30000, photo: '', screenSize: '', battery: '', ram: '', storage: '', description: '' },
          { id: 2, brand: 'Samsung', model: 'Galaxy', price: 25000, photo: '', screenSize: '', battery: '', ram: '', storage: '', description: '' }
        ]));
      });
  
      cy.reload();
  
      cy.get('input[placeholder="Пошук за брендом або моделлю..."]').type('Apple');
  
      cy.contains('Apple iPhone').should('exist');
      cy.contains('Samsung Galaxy').should('not.exist');
    });
  
    it('Should logout', () => {
      cy.window().then((win) => {
        win.localStorage.setItem(LOCALSTORAGE_TOKEN_KEY, '12345');
      });
  
      cy.get('button').contains('Logout').click();
  
      cy.url().should('not.include', '/dashboard');
      cy.window().its(`localStorage.${LOCALSTORAGE_TOKEN_KEY}`).should('be.undefined');
    });
  
  });
  