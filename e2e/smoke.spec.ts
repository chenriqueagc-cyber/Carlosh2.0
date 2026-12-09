import { expect, test } from '@playwright/test';

test('navega, filtra e não estoura a largura', async ({ page }) => {
  await page.goto('/Carlosh/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Carlos Henrique');

  await page.locator('a[href="#projetos"]:visible').first().click();
  await expect(page.locator('#projetos')).toBeVisible();

  await page.getByRole('button', { name: 'Inteligência Artificial' }).click();
  await expect(page.locator('[data-testid="project-card"]')).toHaveCount(2);

  const width = page.viewportSize()?.width ?? 0;
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(scrollWidth).toBeLessThanOrEqual(width + 1);
});

test('abre por URL direta com âncora', async ({ page }) => {
  await page.goto('/Carlosh/#projetos');

  await expect(page.locator('#projetos')).toBeInViewport();
  await expect(page.locator('.nav__link[href="#projetos"]')).toHaveAttribute(
    'aria-current',
    'page',
  );
});
