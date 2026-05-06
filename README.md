# Quatrix Global ERP - Playwright Test Suite

Automated tests for the Quatrix Global ERP sandbox application covering Dispatch Management, Fuel Management, Carrier Orders, Billing, and Invoicing modules.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
Copy the example file and add your credentials:
```bash
cp .env.example .env
```

Edit `.env` with your login credentials:
```
QUATRIX_EMAIL=your-email@example.com
QUATRIX_PASSWORD=your-password
BASE_URL=https://sandbox.erp.quatrixglobal.com
```

### 3. Run Tests
```bash
# Run all tests
npx playwright test tests/quatrix.spec.ts

# Run with browser visible (headed mode)
npx playwright test tests/quatrix.spec.ts --headed

# Run specific test group
npx playwright test tests/quatrix.spec.ts --grep "Dispatch Management"

# Run single test
npx playwright test tests/quatrix.spec.ts -g "login page is accessible"

# View test report
npx playwright show-report
```

## Test Structure

The test suite includes:

- **Authentication Tests** - Login page and successful login
- **Navigation Tests** - Access all 5 modules
- **Dispatch Management CRUD** - Create, Read workflows
- **Fuel Management CRUD** - Create, Read workflows
- **Carrier Orders CRUD** - Create, Read workflows
- **Billing CRUD** - Create, Read workflows, Tab navigation
- **Invoicing CRUD** - Read workflows, Dashboard navigation

## Test Plan

See [specs/quatrix-test-plan.md](specs/quatrix-test-plan.md) for detailed test coverage and planned enhancements.

## Files

- `tests/quatrix.spec.ts` - Main test suite
- `specs/quatrix-test-plan.md` - Test plan documentation
- `.env.example` - Environment variables template
- `.env` - Local credentials (gitignored)
- `playwright.config.ts` - Playwright configuration

## Notes

- Credentials are stored in `.env` (not committed to Git)
- Tests run with 10-20 second timeouts for page loads
- HTML reports are generated in `playwright-report/`
- Trace recordings are captured on first test failure
