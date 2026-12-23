import { test, expect } from '@playwright/test';

test('Opportunity creation', async ({ page }) => {
  test.setTimeout(120000);

  await page.goto('https://orgd24160c4.crm8.dynamics.com/');
  const username = page.locator('input[name="loginfmt"]');
  await username.waitFor({ state: 'visible', timeout: 30000 }).catch(() => undefined);
  if (await username.isVisible().catch(() => false)) {
    await username.fill('sudhap@sudhadynamicstech.onmicrosoft.com');
    await page.getByRole('button', { name: 'Next' }).click();

    const pwd = page.locator('input[name="passwd"]');
    await expect(pwd).toBeVisible({ timeout: 30000 });
    await pwd.fill('sudhatrail@9$');
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  }

  const staySignedIn = page.getByRole('button', { name: 'Yes', exact: true });
  await staySignedIn.waitFor({ state: 'visible', timeout: 30000 }).catch(() => undefined);
  if (await staySignedIn.isVisible().catch(() => false)) {
    await staySignedIn.click();
  }

  await page.goto(
    'https://orgd24160c4.crm8.dynamics.com/main.aspx?appid=be084f74-f1d5-f111-84ea-002248d6232d&pagetype=entitylist&etn=opportunity'
  );

  const newOpportunity = page.getByRole('menuitem', { name: /New/, exact: false }).first();
  await expect(newOpportunity).toBeVisible({ timeout: 60000 });
  await newOpportunity.click();

  await page.waitForURL(/pagetype=entityrecord/, { timeout: 60000 }).catch(() => undefined);
  const topic = page.locator('input[aria-label="Topic"]');
  await expect(topic).toBeVisible({ timeout: 60000 });
  await topic.fill('Test OP dec 10');

  const budget = page.getByLabel('Budget amount', { exact: true });
  await budget.click();
  await budget.fill('22222');

  const saveButton = page.locator('[data-id="opportunity|NoRelationship|Form|Mscrm.Form.opportunity.Save"]');
  await expect(saveButton).toBeVisible({ timeout: 30000 });
  await saveButton.click();
  await expect(topic).not.toBeVisible({ timeout: 30000 });
  console.log('Opportunity created and saved successfully');






//await page.locator('img[data-type="app-icon"][alt="Sales trial"]').click();
//    await page.getByRole('link', { name: 'Sales trial Start working' }).click();
//  await page.locator('iframe[name="AppLandingPage"]').contentFrame().getByRole('link', { name: 'Sales trial Start working' }).click();

//await page.pause();
  
});