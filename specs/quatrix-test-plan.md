# Quatrix Global ERP Test Plan

## Overview

This test plan covers the authenticated sandbox at `https://sandbox.erp.quatrixglobal.com` and focuses on these modules:

- Dispatch Management
- Fuel Management
- Carrier Orders
- Billing
- Invoicing

The tests are designed to verify login, navigation, list-view rendering, and basic CRUD (Create, Read, Update, Delete) workflows.

---

## Environment Setup

### Prerequisites

1. **Install Node.js and dependencies:**
   ```bash
   cd /home/kkiarie/code/playwright_agents
   npm install
   ```

2. **Create a `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env` with your credentials:**
   ```
   QUATRIX_EMAIL=kiariekevin22@gmail.com
   QUATRIX_PASSWORD=kiarie1234
   BASE_URL=https://sandbox.erp.quatrixglobal.com
   ```

### Running Tests

```bash
# Run all tests
npx playwright test tests/quatrix.spec.ts

# Run specific test group
npx playwright test tests/quatrix.spec.ts --grep "Dispatch Management"

# Run in headed mode (see browser)
npx playwright test tests/quatrix.spec.ts --headed

# Generate HTML report
npx playwright show-report
```

---

## 1. Authentication Tests

### Objectives
- Verify the login page loads correctly.
- Confirm `Email`, `Password`, and `Log in` are present.
- Validate successful authentication using valid credentials.
- Confirm landing into the main ERP dashboard after login.

### Automated Test Cases
- ✅ `login page is accessible and shows login form`
- ✅ `user can login and land on the main dashboard`

---

## 2. Navigation Tests

### Objectives
- Confirm each module is accessible from the sidebar.
- Validate correct URL structure after navigation.
- Verify module pages load with expected headers.

### Automated Test Cases
- ✅ `navigate to Dispatch Management and validate core page elements`
- ✅ `navigate to Fuel Management and validate core page elements`
- ✅ `navigate to Carrier Orders and validate core page elements`
- ✅ `navigate to Billing and validate core page elements`
- ✅ `navigate to Invoicing and validate core page elements`

---

## 3. Dispatch Management CRUD

### Create (C)
- ✅ `Dispatch Management CRUD > open dispatch creation form`
  - Verify form loads when `Create` button is clicked
  - Verify `Save` and `Discard` buttons exist
  - Can fill text input fields
  - Can discard unsaved changes

- ✅ `Dispatch Management CRUD > fill dispatch form with minimal data`
  - Fill first text input with test data
  - Discard form without saving

### Read (R)
- ✅ `Dispatch Management CRUD > verify dispatch list view displays records`
  - List view loads with table
  - Existing records display in table rows

### Update (U) / Delete (D)
- *Planned for future enhancement*
  - Open existing dispatch record
  - Modify fields
  - Save changes
  - Delete record (if supported)

---

## 4. Fuel Management CRUD

### Create (C)
- ✅ `Fuel Management CRUD > open fuel creation form`
  - Verify form loads when `Create` button is clicked
  - Verify `Save` and `Discard` buttons exist
  - Can discard unsaved changes

- ✅ `Fuel Management CRUD > fill fuel form with minimal data`
  - Fill first text input with test data
  - Discard form without saving

### Read (R)
- ✅ `Fuel Management CRUD > verify fuel list view displays records`
  - List view loads with table
  - Existing records display in table rows

### Update (U) / Delete (D)
- *Planned for future enhancement*

---

## 5. Carrier Orders CRUD

### Create (C)
- ✅ `Carrier Orders CRUD > open carrier order creation form`
  - Verify form loads when `Create` button is clicked
  - Verify `Save` and `Discard` buttons exist
  - Can discard unsaved changes

- ✅ `Carrier Orders CRUD > fill carrier order form with minimal data`
  - Fill first text input with test data
  - Discard form without saving

### Read (R)
- ✅ `Carrier Orders CRUD > verify carrier orders list view displays records`
  - List view loads with table

### Update (U) / Delete (D)
- *Planned for future enhancement*

---

## 6. Billing CRUD

### Create (C)
- ✅ `Billing CRUD > open billing form`
  - Verify form loads when `Create` button is clicked
  - Verify `Save` and `Discard` buttons exist
  - Can discard unsaved changes

- ✅ `Billing CRUD > fill billing form with minimal data`
  - Fill first text input with test data
  - Discard form without saving

### Read (R)
- ✅ `Billing CRUD > verify billing list view is accessible`
  - Verify page shows `Bill Quotations`
  - Verify `Create` button exists

- ✅ `Billing CRUD > switch to Invoiced Bills tab`
  - Navigate to `Invoiced Bills` tab
  - Tab content loads

### Update (U) / Delete (D)
- *Planned for future enhancement*

---

## 7. Invoicing CRUD

### Create (C)
- *Planned for future enhancement*
  - Create invoice from scratch
  - Populate customer, line items, terms
  - Save invoice

### Read (R)
- ✅ `Invoicing CRUD > verify invoicing dashboard loads`
  - Dashboard page displays after navigation

- ✅ `Invoicing CRUD > verify invoicing dashboard cards display`
  - `CUSTOMER INVOICE` card visible
  - `Invoices to Validate` card visible

- ✅ `Invoicing CRUD > navigate to invoices list`
  - Navigate to invoices list from dashboard

- ✅ `Invoicing CRUD > navigate to credit notes`
  - Navigate to credit notes from dashboard

### Update (U) / Delete (D)
- *Planned for future enhancement*

---

## Test Summary

| Module | Create | Read | Update | Delete |
| --- | --- | --- | --- | --- |
| Dispatch Management | ✅ Partial | ✅ Full | ⏳ Planned | ⏳ Planned |
| Fuel Management | ✅ Partial | ✅ Full | ⏳ Planned | ⏳ Planned |
| Carrier Orders | ✅ Partial | ✅ Full | ⏳ Planned | ⏳ Planned |
| Billing | ✅ Partial | ✅ Full | ⏳ Planned | ⏳ Planned |
| Invoicing | ⏳ Planned | ✅ Full | ⏳ Planned | ⏳ Planned |

---

## Files

- `tests/quatrix.spec.ts` - Main test suite with all test cases
- `specs/quatrix-test-plan.md` - This document
- `.env` - Credentials (not in Git, local only)
- `.env.example` - Template for `.env` file
