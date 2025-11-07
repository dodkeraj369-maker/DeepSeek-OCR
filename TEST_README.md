# Falcon GT Website - Unit Tests

Comprehensive unit test suite for the Falcon GT sports car website JavaScript functionality.

## Overview

This test suite validates the core JavaScript functions of the Falcon GT website:
- **Form submission and validation** (`submitReserve()`)
- **EMI (loan payment) calculator** (`calcEMI()`)
- **Integration tests** for complete user workflows

## Test Framework

- **Jest** - JavaScript testing framework
- **jsdom** - DOM implementation for Node.js testing
- **@testing-library/jest-dom** - Custom Jest matchers for DOM assertions

## Test Coverage

### 1. Form Submission Tests (6 tests)
Tests for the `submitReserve()` function that handles reservation form submissions:

- ✅ Validates error message when name is missing
- ✅ Validates error message when phone is missing
- ✅ Validates error message when email is missing
- ✅ Validates error message when all fields are empty
- ✅ Validates success message when all required fields are filled
- ✅ Validates form submission with all fields including optional ones

### 2. EMI Calculator Tests (11 tests)
Tests for the `calcEMI()` function that calculates loan EMI:

- ✅ Calculates EMI correctly for standard loan parameters (₹2.4 crore @ 9.5% for 60 months)
- ✅ Displays error when loan amount is missing
- ✅ Displays error when interest rate is missing
- ✅ Displays error when tenure is missing
- ✅ Displays error when loan amount is zero
- ✅ Calculates EMI for different loan amounts
- ✅ Calculates EMI for shorter tenure (36 months)
- ✅ Calculates EMI for longer tenure (84 months)
- ✅ Formats EMI result with Indian number formatting (lakhs/crores)
- ✅ Handles decimal interest rates correctly
- ✅ Validates EMI calculation using the standard formula: `P*r*(1+r)^n / ((1+r)^n - 1)`

### 3. Integration Tests (3 tests)
End-to-end workflow tests:

- ✅ Handles multiple form submissions (incomplete → complete)
- ✅ Handles multiple EMI calculations with different values
- ✅ Maintains form state after EMI calculation

## Running Tests

### Install Dependencies
```bash
npm install
```

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Generate Coverage Report
```bash
npm run test:coverage
```

## Test Results

```
Test Suites: 1 passed, 1 total
Tests:       20 passed, 20 total
Snapshots:   0 total
Time:        ~0.7s
```

## File Structure

```
/vercel/sandbox/
├── __tests__/
│   └── falcon-gt.test.js       # Main test suite
├── falcon-gt.js                # Extracted JavaScript functions
├── package.json                # Dependencies and test scripts
├── jest.setup.js               # Jest configuration
└── TEST_README.md              # This file
```

## Key Test Scenarios

### Form Validation
- Tests ensure all required fields (name, phone, email) are validated
- Error messages are displayed appropriately
- Success messages appear only when form is complete

### EMI Calculation
- Tests verify accurate EMI calculations using the compound interest formula
- Edge cases like zero values and missing inputs are handled
- Number formatting follows Indian conventions (₹5,04,045)

### Integration
- Tests verify that multiple operations don't interfere with each other
- Form state is preserved across different operations
- User can perform multiple calculations and submissions

## EMI Formula

The calculator uses the standard EMI formula:

```
EMI = [P × r × (1+r)^n] / [(1+r)^n - 1]

Where:
P = Principal loan amount
r = Monthly interest rate (annual rate / 12 / 100)
n = Loan tenure in months
```

### Example Calculation
For a loan of ₹2,40,00,000 at 9.5% annual interest for 60 months:
- Monthly rate (r) = 9.5 / 100 / 12 = 0.00791667
- EMI = ₹5,04,045 per month

## Notes

- All tests use jsdom to simulate browser DOM environment
- Tests are isolated - each test has its own fresh DOM setup
- Number formatting uses `toLocaleString()` for Indian number system
- Tests validate both positive and negative scenarios

## Future Enhancements

Potential areas for additional testing:
- Browser compatibility tests
- Performance tests for large calculations
- Accessibility (a11y) tests
- Visual regression tests
- API integration tests (when backend is implemented)
- E2E tests using Playwright or Cypress
