import { expect, test } from '@playwright/test';

test.describe('Play vs Computer', () => {
  test('renders vs Computer board and enables submit after changing one letter', async ({ page }) => {
    await page.goto('/vs-computer');
    await expect(page.getByText(/Your Turn/i)).toBeVisible();
    const submitBtn = page.getByRole('button', { name: /Submit/i });
    await expect(submitBtn).toBeDisabled();
    await page.getByRole('button', { name: 'B', exact: true }).click();
    await expect(submitBtn).toBeEnabled();
  });
});
