/**
 * Unit tests for Falcon GT Sports Car Website
 * Tests the main JavaScript functions: submitReserve() and calcEMI()
 */

const { submitReserve, calcEMI } = require('../falcon-gt.js');

describe('Falcon GT Website - Form Submission Tests', () => {
  beforeEach(() => {
    // Set up DOM elements before each test
    document.body.innerHTML = `
      <form id="reserveForm">
        <input type="text" id="name" />
        <input type="tel" id="phone" />
        <input type="email" id="email" />
        <input type="text" id="city" />
        <select id="proceed">
          <option>Contact me</option>
          <option>Book test drive</option>
          <option>Reserve with deposit</option>
        </select>
        <p id="formMessage"></p>
      </form>
    `;
  });

  describe('submitReserve()', () => {
    test('should display error message when name is missing', () => {
      document.getElementById('name').value = '';
      document.getElementById('phone').value = '+91 9876543210';
      document.getElementById('email').value = 'test@example.com';

      submitReserve();

      const message = document.getElementById('formMessage').innerText;
      expect(message).toBe('Please fill required fields.');
    });

    test('should display error message when phone is missing', () => {
      document.getElementById('name').value = 'John Doe';
      document.getElementById('phone').value = '';
      document.getElementById('email').value = 'test@example.com';

      submitReserve();

      const message = document.getElementById('formMessage').innerText;
      expect(message).toBe('Please fill required fields.');
    });

    test('should display error message when email is missing', () => {
      document.getElementById('name').value = 'John Doe';
      document.getElementById('phone').value = '+91 9876543210';
      document.getElementById('email').value = '';

      submitReserve();

      const message = document.getElementById('formMessage').innerText;
      expect(message).toBe('Please fill required fields.');
    });

    test('should display error message when all fields are empty', () => {
      document.getElementById('name').value = '';
      document.getElementById('phone').value = '';
      document.getElementById('email').value = '';

      submitReserve();

      const message = document.getElementById('formMessage').innerText;
      expect(message).toBe('Please fill required fields.');
    });

    test('should display success message when all required fields are filled', () => {
      document.getElementById('name').value = 'John Doe';
      document.getElementById('phone').value = '+91 9876543210';
      document.getElementById('email').value = 'john.doe@example.com';

      submitReserve();

      const message = document.getElementById('formMessage').innerText;
      expect(message).toBe('Thanks! We have received your request. A specialist will contact you within 1 business day.');
    });

    test('should accept valid form submission with all fields including optional ones', () => {
      document.getElementById('name').value = 'Jane Smith';
      document.getElementById('phone').value = '+91 9123456789';
      document.getElementById('email').value = 'jane.smith@example.com';
      document.getElementById('city').value = 'Mumbai';
      document.getElementById('proceed').value = 'Book test drive';

      submitReserve();

      const message = document.getElementById('formMessage').innerText;
      expect(message).toContain('Thanks!');
      expect(message).toContain('specialist will contact you');
    });
  });
});

describe('Falcon GT Website - EMI Calculator Tests', () => {
  beforeEach(() => {
    // Set up DOM elements for EMI calculator
    document.body.innerHTML = `
      <input id="loanAmount" type="number" value="24000000" />
      <input id="interest" type="number" value="9.5" step="0.1" />
      <input id="tenure" type="number" value="60" />
      <div id="emiResult"></div>
    `;
  });

  describe('calcEMI()', () => {
    test('should calculate EMI correctly for standard loan parameters', () => {
      document.getElementById('loanAmount').value = '24000000';
      document.getElementById('interest').value = '9.5';
      document.getElementById('tenure').value = '60';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      expect(result).toContain('Approx. EMI: ₹');
      expect(result).toContain('504'); // Should be around ₹5,04,045
    });

    test('should display error when loan amount is missing', () => {
      document.getElementById('loanAmount').value = '';
      document.getElementById('interest').value = '9.5';
      document.getElementById('tenure').value = '60';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      expect(result).toBe('Enter valid loan details');
    });

    test('should display error when interest rate is missing', () => {
      document.getElementById('loanAmount').value = '24000000';
      document.getElementById('interest').value = '';
      document.getElementById('tenure').value = '60';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      expect(result).toBe('Enter valid loan details');
    });

    test('should display error when tenure is missing', () => {
      document.getElementById('loanAmount').value = '24000000';
      document.getElementById('interest').value = '9.5';
      document.getElementById('tenure').value = '';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      expect(result).toBe('Enter valid loan details');
    });

    test('should display error when loan amount is zero', () => {
      document.getElementById('loanAmount').value = '0';
      document.getElementById('interest').value = '9.5';
      document.getElementById('tenure').value = '60';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      expect(result).toBe('Enter valid loan details');
    });

    test('should calculate EMI for different loan amounts', () => {
      document.getElementById('loanAmount').value = '10000000';
      document.getElementById('interest').value = '8.5';
      document.getElementById('tenure').value = '48';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      expect(result).toContain('Approx. EMI: ₹');
      // EMI should be calculated and displayed
      expect(result).toMatch(/₹[\d,]+/);
    });

    test('should calculate EMI for shorter tenure', () => {
      document.getElementById('loanAmount').value = '24000000';
      document.getElementById('interest').value = '9.5';
      document.getElementById('tenure').value = '36';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      expect(result).toContain('Approx. EMI: ₹');
      expect(result).toContain('768'); // Should be around ₹7,68,791 for shorter tenure
    });

    test('should calculate EMI for longer tenure', () => {
      document.getElementById('loanAmount').value = '24000000';
      document.getElementById('interest').value = '9.5';
      document.getElementById('tenure').value = '84';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      expect(result).toContain('Approx. EMI: ₹');
      expect(result).toContain('392'); // Should be around ₹3,92,256 for longer tenure
    });

    test('should format EMI result with Indian number formatting', () => {
      document.getElementById('loanAmount').value = '24000000';
      document.getElementById('interest').value = '9.5';
      document.getElementById('tenure').value = '60';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      // Check that the result contains comma-separated numbers (Indian formatting)
      expect(result).toMatch(/₹[\d,]+/);
    });

    test('should handle decimal interest rates correctly', () => {
      document.getElementById('loanAmount').value = '24000000';
      document.getElementById('interest').value = '9.75';
      document.getElementById('tenure').value = '60';

      calcEMI();

      const result = document.getElementById('emiResult').innerText;
      expect(result).toContain('Approx. EMI: ₹');
      expect(result).toMatch(/₹[\d,]+/);
    });

    test('should calculate EMI correctly using the formula P*r*(1+r)^n / ((1+r)^n - 1)', () => {
      const P = 24000000;
      const annualRate = 9.5;
      const r = annualRate / 100 / 12;
      const n = 60;

      document.getElementById('loanAmount').value = P.toString();
      document.getElementById('interest').value = annualRate.toString();
      document.getElementById('tenure').value = n.toString();

      calcEMI();

      // Calculate expected EMI manually
      const expectedEMI = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const roundedExpectedEMI = Math.round(expectedEMI);

      const result = document.getElementById('emiResult').innerText;
      const displayedEMI = result.replace(/[^\d]/g, ''); // Extract only numbers

      expect(parseInt(displayedEMI)).toBe(roundedExpectedEMI);
    });
  });
});

describe('Falcon GT Website - Integration Tests', () => {
  beforeEach(() => {
    // Set up complete DOM for integration testing
    document.body.innerHTML = `
      <form id="reserveForm">
        <input type="text" id="name" />
        <input type="tel" id="phone" />
        <input type="email" id="email" />
        <input type="text" id="city" />
        <select id="proceed">
          <option>Contact me</option>
          <option>Book test drive</option>
          <option>Reserve with deposit</option>
        </select>
        <p id="formMessage"></p>
      </form>
      
      <div>
        <input id="loanAmount" type="number" value="24000000" />
        <input id="interest" type="number" value="9.5" step="0.1" />
        <input id="tenure" type="number" value="60" />
        <div id="emiResult"></div>
      </div>
    `;
  });

  test('should handle multiple form submissions', () => {
    // First submission - incomplete
    document.getElementById('name').value = 'John';
    document.getElementById('phone').value = '';
    document.getElementById('email').value = 'john@example.com';
    submitReserve();
    expect(document.getElementById('formMessage').innerText).toBe('Please fill required fields.');

    // Second submission - complete
    document.getElementById('phone').value = '+91 9876543210';
    submitReserve();
    expect(document.getElementById('formMessage').innerText).toContain('Thanks!');
  });

  test('should handle multiple EMI calculations', () => {
    // First calculation
    document.getElementById('loanAmount').value = '10000000';
    document.getElementById('interest').value = '8.5';
    document.getElementById('tenure').value = '48';
    calcEMI();
    const firstResult = document.getElementById('emiResult').innerText;
    expect(firstResult).toContain('Approx. EMI: ₹');

    // Second calculation with different values
    document.getElementById('loanAmount').value = '24000000';
    document.getElementById('interest').value = '9.5';
    document.getElementById('tenure').value = '60';
    calcEMI();
    const secondResult = document.getElementById('emiResult').innerText;
    expect(secondResult).toContain('Approx. EMI: ₹');
    expect(secondResult).not.toBe(firstResult);
  });

  test('should maintain form state after EMI calculation', () => {
    // Fill form
    document.getElementById('name').value = 'Test User';
    document.getElementById('phone').value = '+91 9999999999';
    document.getElementById('email').value = 'test@example.com';

    // Calculate EMI
    calcEMI();

    // Form values should remain unchanged
    expect(document.getElementById('name').value).toBe('Test User');
    expect(document.getElementById('phone').value).toBe('+91 9999999999');
    expect(document.getElementById('email').value).toBe('test@example.com');
  });
});
