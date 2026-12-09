import { expect, test } from '@playwright/test';

test.describe('Rules Page', () => {
  test('renders WordShift game rules', async ({ page }) => {
    await page.goto('/rules');
    await expect(page.getByRole('heading', { name: /How to Play WordShift/i })).toBeVisible();
    await expect(page.getByText(/30 seconds/i)).toBeVisible();
  });
});
