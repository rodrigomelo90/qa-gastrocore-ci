import { test, expect } from '@playwright/test';

test.describe('GastroCore Lab - Smoke & E2E', () => {
  test('01 - Deve carregar a aplicacao publica sem erros criticos', async ({ page }) => {
    const pageErrors: Error[] = [];
    page.on('pageerror', (err) => pageErrors.push(err));

    const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBeLessThan(500);
    await expect(page.locator('body')).toBeVisible();

    const bodyText = (await page.locator('body').innerText()).trim();
    expect(bodyText.length).toBeGreaterThan(0);
    expect(pageErrors).toEqual([]);
  });

  test('02 - Deve exibir titulo valido e elementos interativos no desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Falha proposital para validar evidencias (relatorio e screenshot) no CI
    await expect(page).toHaveTitle('Titulo Inexistente Para Teste CI');

    const interactiveElements = page.locator(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled])'
    );
    expect(await interactiveElements.count()).toBeGreaterThan(0);
  });

  test('03 - Deve navegar por link ou rota interna quando disponivel', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const internalLinks = page.locator('a[href^="/"], a[href*="gastrocore"]');
    if ((await internalLinks.count()) > 0) {
      const target = internalLinks.first();
      await expect(target).toBeVisible();
      await Promise.all([
        page.waitForLoadState('domcontentloaded'),
        target.click(),
      ]);
      await expect(page.locator('body')).toBeVisible();
    } else {
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(page.locator('body')).toBeVisible();
    }
  });
});