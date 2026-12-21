import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://www.epam.com';

/** Dismisses the OneTrust cookie banner if it appears, since it can cover page links. */
async function acceptCookiesIfPresent(page: Page): Promise<void> {
  const acceptAll = page.getByRole('button', { name: 'Accept All' });
  try {
    await acceptAll.waitFor({ state: 'visible', timeout: 10_000 });
    await acceptAll.click();
    await expect(acceptAll).toBeHidden();
  } catch {
    // Banner not shown (e.g. consent already stored); continue.
  }
}

test.describe('EPAM website navigation', () => {
  test('Verify Client Work navigation', async ({ page }) => {
    await test.step('Navigate to the EPAM home page', async () => {
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveTitle(
        /EPAM \| Software Engineering & Product Development Services/
      );
      await acceptCookiesIfPresent(page);
    });

    await test.step('Click Services in the header', async () => {
      const servicesLink = page
        .getByRole('navigation', { name: 'Main navigation' })
        .getByRole('link', { name: 'Services', exact: true })
        .first();

      await expect(servicesLink).toBeVisible();
      await Promise.all([
        page.waitForURL(/\/services\/?$/),
        servicesLink.click(),
      ]);
      await expect(page).toHaveTitle(/Services \| EPAM/);
    });

    await test.step('Click "Explore Our Client Work"', async () => {
      const clientWorkLink = page
        .getByRole('main')
        .getByRole('link', { name: 'Explore Our Client Work' });

      await expect(clientWorkLink).toBeVisible();
      await Promise.all([
        page.waitForURL(/\/services\/client-work/),
        clientWorkLink.click(),
      ]);
    });

    await test.step('Verify the Client Work page is displayed', async () => {
      await expect(page).toHaveURL(/\/services\/client-work/);
      await expect(
        page.getByRole('heading', { name: 'Client Work', level: 1 })
      ).toBeVisible();
    });
  });
});