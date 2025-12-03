describe('Full user flow: registration → login → dashboard → add phone', () => {

    // ---------- КРОК 1: Реєстрація ----------
    it('should register a new user', () => {
      cy.visit('/public/register');
  
      cy.get('input[formcontrolname="email"]').type('test@example.com');
      cy.get('input[formcontrolname="username"]').type('tester');
      cy.get('input[formcontrolname="firstname"]').type('Test');
      cy.get('input[formcontrolname="lastname"]').type('User');
      cy.get('input[formcontrolname="password"]').type('123456');
      cy.get('input[formcontrolname="passwordConfirm"]').type('123456');
  
      cy.contains('button', 'Register').click();
  
      // Перевірка, що після реєстрації відбулося перенаправлення на логін
      cy.url({ timeout: 10000 }).should('include', '/public/login');
    });
  
    // ---------- КРОК 2: Логін ----------
    it('should login successfully', () => {
        cy.visit('/public/login');
      
        cy.get('input[formcontrolname="email"]').type('test@example.com');
        cy.get('input[formcontrolname="password"]').type('123456');
        cy.contains('button', 'Login').click();
      
        // Дочекатися редіректу
        cy.url({ timeout: 10000 }).should('include', '/protected/dashboard');
      
        // Або перевірка, що кнопка "Додати телефон" видима
        cy.contains('button', 'Додати телефон', { timeout: 10000 }).should('be.visible');
      });
      
  

 
      
  
  });
  