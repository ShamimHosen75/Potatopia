import { expect, test } from '@playwright/test';

// Runs without WebGL (?nowebgl) to prove commerce works when 3D is unavailable.
test.beforeEach(async ({ page }) => {
  await page.goto('/?nowebgl');
  await expect(page.locator('.preloader.done')).toBeAttached({ timeout: 15_000 });
});

test('hero carousel switches flavor via arrows, keyboard and dots', async ({ page }) => {
  const title = page.locator('.hero-title');
  await expect(title).toHaveText('Classic Salted');
  await page.getByRole('button', { name: 'Next flavor' }).click();
  await expect(title).toHaveText('Sour Cream & Onion');
  await page.locator('.hero-stage').focus();
  await page.keyboard.press('ArrowLeft');
  await expect(title).toHaveText('Classic Salted');
  await page.getByRole('tab', { name: /05 Inferno Crunch/ }).click();
  await expect(title).toHaveText('Fiery Chilli');
  const bg = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--flavor-bg').trim(),
  );
  expect(bg.toLowerCase()).toBe('#d71926');
});

test('build a 3-pack, add to basket, persist and prepare COD order', async ({ page }) => {
  const build = page.locator('#build');
  await build.scrollIntoViewIfNeeded();
  await expect(build.locator('.builder-cta')).toBeDisabled();
  for (const n of ['Golden Classic', 'Golden Classic', 'Ocean Tang'])
    await build.getByRole('button', { name: new RegExp(`^Add ${n} to 3-pack`) }).click();
  await expect(build.locator('.status')).toContainText('3/3');
  await expect(build.locator('.price')).toHaveText('৳150');
  await build.locator('.builder-cta').click();

  await page.reload();
  await page.getByRole('button', { name: /Open basket, 3 items/ }).click();
  await expect(page.getByRole('dialog', { name: 'Your basket' })).toContainText('Custom 3-Pack');
  await page.getByRole('button', { name: 'Checkout · Cash on Delivery' }).click();
  await page.getByRole('button', { name: 'Prepare WhatsApp order' }).click();
  await expect(page.getByText('Please enter your full name')).toBeVisible();

  await page.getByLabel('Full name').fill('Test Customer');
  await page.getByLabel('Phone number').fill('01700000000');
  await page.getByLabel('District / city').fill('Dhaka');
  await page.getByLabel('Delivery area').fill('Dhanmondi');
  await page.getByLabel('Complete delivery address').fill('House 1, Road 2, Dhanmondi');
  await page.getByRole('button', { name: 'Prepare WhatsApp order' }).click();
  await expect(page.getByText('Your order details are ready.')).toBeVisible();
  await expect(page.locator('.msg-preview')).toContainText('Packet 3: Ocean Tang (Salt & Vinegar, 50g)');
  await expect(page.getByRole('button', { name: /Copy order details/ })).toBeVisible();
  const stored = await page.evaluate(() => localStorage.getItem('potatopia-basket-v1') ?? '');
  expect(stored).not.toContain('Test Customer');
});

test('quick view: size change updates price and adds the right variant', async ({ page }) => {
  await page.getByRole('button', { name: 'Quick view Ocean Tang' }).first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.locator('.price-big')).toHaveText('৳95');
  await dialog.getByRole('button', { name: '250g' }).click();
  await expect(dialog.locator('.price-big')).toHaveText('৳220');
  await dialog.getByRole('button', { name: 'Increase quantity' }).click();
  await expect(dialog.locator('.price-big')).toHaveText('৳440');
  await dialog.getByRole('button', { name: 'Add to basket' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /Open basket, 2 items/ }).click();
  await expect(page.getByRole('dialog', { name: 'Your basket' })).toContainText('250g');
});

test('search finds flavors', async ({ page }) => {
  await page.getByRole('button', { name: 'Search products' }).click();
  await page.getByLabel('Search flavors').fill('cheese');
  await expect(page.locator('.search-results li button')).toHaveCount(2);
});

test('no horizontal overflow', async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
