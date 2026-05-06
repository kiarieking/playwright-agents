import { test, expect, Page } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const BASE_URL = process.env.BASE_URL || 'https://sandbox.erp.quatrixglobal.com';
const QUATRIX_EMAIL = process.env.QUATRIX_EMAIL;
const QUATRIX_PASSWORD = process.env.QUATRIX_PASSWORD;

const MODULES = [
  {
    name: 'Dispatch Management',
    menuId: '641',
    expectedHeaders: ['Quotation Number', 'Dispatch Date', 'Customer(Shipper)'],
  },
  {
    name: 'Fuel Management',
    menuId: '660',
    expectedHeaders: ['Quotation Number', 'Filling Date', 'Carrier/Subcontractor'],
  },
  {
    name: 'Carrier Orders',
    menuId: '665',
    expectedHeaders: ['Quotation Number', 'Date', 'Carrier/Subcon'],
  },
  {
    name: 'Billing',
    menuId: '654',
    expectedHeaders: [],
  },
  {
    name: 'Invoicing',
    menuId: '509',
    expectedHeaders: [],
  },
];

// ============ Helper Functions ============

async function login(page: Page) {
  await page.goto(`${BASE_URL}/web/login`);
  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(page.getByLabel('Password')).toBeVisible();
  await page.getByLabel('Email').fill(QUATRIX_EMAIL!);
  await page.getByLabel('Password').fill(QUATRIX_PASSWORD!);
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.waitForURL(/web(#|\?).*/);
  await expect(page.locator('text=YourCompany')).toBeVisible({ timeout: 20000 });
}

async function openModule(page: Page, moduleName: string, menuId: string) {
  const moduleLink = page.locator(`a:has-text("${moduleName}")`).first();
  await expect(moduleLink).toBeVisible({ timeout: 10000 });
  await moduleLink.click();
  await page.waitForURL(new RegExp(`menu_id=${menuId}`), { timeout: 15000 });
}

async function expectModulePage(page: Page, moduleName: string, expectedHeaders: string[]) {
  await expect(page.locator(`text=${moduleName}`)).toBeVisible({ timeout: 10000 });
  await expect(page.getByRole('button', { name: 'Create' })).toBeVisible({ timeout: 10000 });
  for (const header of expectedHeaders) {
    await expect(page.locator(`th:has-text("${header}")`)).toBeVisible({ timeout: 10000 });
  }
}

async function clickCreate(page: Page) {
  const createBtn = page.getByRole('button', { name: 'Create' });
  await expect(createBtn).toBeVisible({ timeout: 10000 });
  await createBtn.click();
  await page.waitForTimeout(1500);
}

async function fillFormField(page: Page, label: string, value: string) {
  const field = page.getByLabel(label, { exact: false });
  if ((await field.count()) > 0) {
    await field.first().fill(value);
  }
}

async function saveForm(page: Page) {
  const saveBtn = page.getByRole('button', { name: 'Save' });
  if ((await saveBtn.count()) > 0) {
    await saveBtn.first().click();
    await page.waitForTimeout(2000);
  }
}

async function discardForm(page: Page) {
  const discardBtn = page.getByRole('button', { name: 'Discard' });
  if ((await discardBtn.count()) > 0) {
    await discardBtn.first().click();
    await page.waitForTimeout(1000);
  }
}

test.beforeEach(async () => {
  if (!QUATRIX_EMAIL || !QUATRIX_PASSWORD) {
    throw new Error(
      'Missing credentials. Set QUATRIX_EMAIL and QUATRIX_PASSWORD in .env file before running the tests.'
    );
  }
});

// ============ Authentication Tests ============

test('login page is accessible and shows login form', async ({ page }) => {
  await page.goto(`${BASE_URL}/web/login`);
  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(page.getByLabel('Password')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible();
});

test('user can login and land on the main dashboard', async ({ page }) => {
  await login(page);
  await expect(page.locator('text=Discuss')).toBeVisible({ timeout: 20000 });
  await expect(page.locator('text=Dispatch Management')).toBeVisible();
  await expect(page.locator('text=Billing')).toBeVisible();
  await expect(page.locator('text=Invoicing')).toBeVisible();
});

// ============ Navigation Tests ============

for (const module of MODULES) {
  test(`navigate to ${module.name} and validate core page elements`, async ({ page }) => {
    await login(page);
    await openModule(page, module.name, module.menuId);
    await expect(page).toHaveURL(new RegExp(`menu_id=${module.menuId}`));
    await expectModulePage(page, module.name, module.expectedHeaders);
  });
}

// ============ Dispatch Management CRUD Tests ============

test.describe('Dispatch Management CRUD', () => {
  test('read: verify dispatch list view displays records', async ({ page }) => {
    await login(page);
    await openModule(page, 'Dispatch Management', '641');
    await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('tbody tr')).toHaveCount(1, { timeout: 10000 });
  });

  test('create: open dispatch creation form', async ({ page }) => {
    await login(page);
    await openModule(page, 'Dispatch Management', '641');
    await clickCreate(page);
    await expect(page.locator('form')).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await discardForm(page);
  });

  test('create: fill dispatch form with minimal data', async ({ page }) => {
    await login(page);
    await openModule(page, 'Dispatch Management', '641');
    await clickCreate(page);
    await page.waitForTimeout(500);
    // Fill in any visible fields (field names may vary based on form layout)
    const inputFields = page.locator('input[type="text"]');
    const count = await inputFields.count();
    if (count > 0) {
      await inputFields.first().fill(`Test Dispatch ${Date.now()}`);
    }
    await discardForm(page);
  });
});

// ============ Fuel Management CRUD Tests ============

test.describe('Fuel Management CRUD', () => {
  test('read: verify fuel list view displays records', async ({ page }) => {
    await login(page);
    await openModule(page, 'Fuel Management', '660');
    await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
    const rows = page.locator('tbody tr');
    await expect(rows).toHaveCount(1, { timeout: 10000 });
  });

  test('create: open fuel creation form', async ({ page }) => {
    await login(page);
    await openModule(page, 'Fuel Management', '660');
    await clickCreate(page);
    await expect(page.locator('form')).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await discardForm(page);
  });

  test('create: fill fuel form with minimal data', async ({ page }) => {
    await login(page);
    await openModule(page, 'Fuel Management', '660');
    await clickCreate(page);
    await page.waitForTimeout(500);
    const inputFields = page.locator('input[type="text"]');
    const count = await inputFields.count();
    if (count > 0) {
      await inputFields.first().fill(`Test Fuel ${Date.now()}`);
    }
    await discardForm(page);
  });
});

// ============ Carrier Orders CRUD Tests ============

test.describe('Carrier Orders CRUD', () => {
  test('read: verify carrier orders list view displays records', async ({ page }) => {
    await login(page);
    await openModule(page, 'Carrier Orders', '665');
    await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
  });

  test('create: open carrier order creation form', async ({ page }) => {
    await login(page);
    await openModule(page, 'Carrier Orders', '665');
    await clickCreate(page);
    await expect(page.locator('form')).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await discardForm(page);
  });

  test('create: fill carrier order form with minimal data', async ({ page }) => {
    await login(page);
    await openModule(page, 'Carrier Orders', '665');
    await clickCreate(page);
    await page.waitForTimeout(500);
    const inputFields = page.locator('input[type="text"]');
    const count = await inputFields.count();
    if (count > 0) {
      await inputFields.first().fill(`Test Carrier ${Date.now()}`);
    }
    await discardForm(page);
  });
});

// ============ Billing CRUD Tests ============

test.describe('Billing CRUD', () => {
  test('read: verify billing list view is accessible', async ({ page }) => {
    await login(page);
    await openModule(page, 'Billing', '654');
    await expect(page.locator('text=Bill Quotations')).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Create' })).toBeVisible();
  });

  test('create: open billing form', async ({ page }) => {
    await login(page);
    await openModule(page, 'Billing', '654');
    await clickCreate(page);
    await expect(page.locator('form')).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await discardForm(page);
  });

  test('create: fill billing form with minimal data', async ({ page }) => {
    await login(page);
    await openModule(page, 'Billing', '654');
    await clickCreate(page);
    await page.waitForTimeout(500);
    const inputFields = page.locator('input[type="text"]');
    const count = await inputFields.count();
    if (count > 0) {
      await inputFields.first().fill(`Test Billing ${Date.now()}`);
    }
    await discardForm(page);
  });

  test('read: switch to Invoiced Bills tab', async ({ page }) => {
    await login(page);
    await openModule(page, 'Billing', '654');
    const invoicedBillsTab = page.locator('a, button').filter({ hasText: 'Invoiced Bills' });
    if ((await invoicedBillsTab.count()) > 0) {
      await invoicedBillsTab.first().click();
      await page.waitForTimeout(1500);
      await expect(page.locator('text=Invoiced Bills')).toBeVisible({ timeout: 10000 });
    }
  });
});

// ============ Invoicing CRUD Tests ============

test.describe('Invoicing CRUD', () => {
  test('read: verify invoicing dashboard loads', async ({ page }) => {
    await login(page);
    await openModule(page, 'Invoicing', '509');
    await expect(page.locator('text=CUSTOMER INVOICE')).toBeVisible({ timeout: 10000 });
  });

  test('read: verify invoicing dashboard cards display', async ({ page }) => {
    await login(page);
    await openModule(page, 'Invoicing', '509');
    await expect(page.locator('text=CUSTOMER INVOICE')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=Invoices to Validate')).toBeVisible({ timeout: 10000 });
  });

  test('navigate to invoices list', async ({ page }) => {
    await login(page);
    await openModule(page, 'Invoicing', '509');
    const invoicesLink = page.locator('a').filter({ hasText: /^Invoices$/ });
    if ((await invoicesLink.count()) > 0) {
      await invoicesLink.first().click();
      await page.waitForTimeout(1500);
      await expect(page.locator('text=Invoices')).toBeVisible({ timeout: 10000 });
    }
  });

  test('navigate to credit notes', async ({ page }) => {
    await login(page);
    await openModule(page, 'Invoicing', '509');
    const creditNotesLink = page.locator('a').filter({ hasText: /Credit Note/ });
    if ((await creditNotesLink.count()) > 0) {
      await creditNotesLink.first().click();
      await page.waitForTimeout(1500);
      await expect(page.locator('text=Credit Note')).toBeVisible({ timeout: 10000 });
    }
  });
});
