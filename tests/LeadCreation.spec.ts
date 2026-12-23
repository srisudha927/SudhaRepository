import { test, expect, Locator, Page } from '@playwright/test';

async function findLocator(page: Page, selector: string, timeout = 120000): Promise<Locator> {
  const deadline = Date.now() + timeout;

  while (Date.now() < deadline) {
    const candidates = [page.locator(selector), ...page.frames().map((frame) => frame.locator(selector))];
    for (const candidate of candidates) {
      if (await candidate.count()) {
        return candidate.first();
      }
    }
    await page.waitForTimeout(1000);
  }

  return page.locator(selector);
}

test('Lead creation', async ({ page }) => {
  test.setTimeout(180000);

  await page.goto('https://orgd24160c4.crm8.dynamics.com/');

  const username = page.locator('input[name="loginfmt"]');
  await username.waitFor({ state: 'visible', timeout: 30000 }).catch(() => undefined);
  if (await username.isVisible().catch(() => false)) {
    await username.fill('sudhap@sudhadynamicstech.onmicrosoft.com');
    await page.getByRole('button', { name: 'Next' }).click();

    const password = page.locator('input[name="passwd"]');
    await expect(password).toBeVisible({ timeout: 30000 });
    await password.fill('sudhatrail@9$');
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  }

  const staySignedIn = page.getByRole('button', { name: 'Yes', exact: true });
  await staySignedIn.waitFor({ state: 'visible', timeout: 30000 }).catch(() => undefined);
  if (await staySignedIn.isVisible().catch(() => false)) {
    await staySignedIn.click();
  }

  const appSearch = page.locator('iframe[title="AppLandingPage"]').contentFrame().getByRole('textbox', { name: 'Search my apps' });
  await expect(appSearch).toBeVisible({ timeout: 60000 });
  await appSearch.fill('Sales Hub');
  await page.keyboard.press('Enter');

  const salesHub = page.frameLocator('iframe[title="AppLandingPage"]').locator('img[data-type="app-icon"][alt="Sales Hub"]');
  await expect(salesHub).toBeVisible({ timeout: 60000 });
  await salesHub.click();

  await page.waitForURL(/main\.aspx/, { timeout: 60000 }).catch(() => undefined);
  const leads = page.getByRole('treeitem', { name: 'Leads', exact: true });
  await expect(leads).toBeVisible({ timeout: 60000 });
  await leads.click();

  const newLead = page.getByRole('menuitem', { name: /New/, exact: false }).first();
  await expect(newLead).toBeVisible({ timeout: 60000 });
  await newLead.click();

  const topic = await findLocator(page, 'input[aria-label="Topic"]');
  await expect(topic).toBeVisible({ timeout: 120000 });
  await topic.fill('Automation Lead');

  const firstName = await findLocator(page, 'input[aria-label="First Name"]', 30000);
  if (await firstName.isVisible().catch(() => false)) {
    await firstName.fill('Automation');
  }

  const lastName = await findLocator(page, 'input[aria-label="Last Name"]', 30000);
  if (await lastName.isVisible().catch(() => false)) {
    await lastName.fill('Lead');
  }

  const jobTitle = await findLocator(page, 'input[aria-label="Job Title"]', 30000);
  if (await jobTitle.isVisible().catch(() => false)) {
    await jobTitle.fill('Test Manager');
  }

  const email = await findLocator(page, 'input[aria-label="Email"]', 30000);
  if (await email.isVisible().catch(() => false)) {
    await email.fill('automation.lead@example.com');
  }

  const saveButton = await findLocator(page, '[data-id="lead|NoRelationship|Form|Mscrm.Form.lead.Save"]');
  await expect(saveButton).toBeVisible({ timeout: 30000 });
  await saveButton.click();

  await expect(page.getByText('Saved', { exact: false }).first()).toBeVisible({ timeout: 30000 });
  console.log('Lead created and saved successfully');
});
