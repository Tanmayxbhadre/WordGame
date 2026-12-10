import { expect, test } from '@playwright/test';

test.describe('Practice Mode', () => {
  test('allows generating a new puzzle and resetting draft letters', async ({ page }) => {
    await page.goto('/practice');
    await page.getByRole('button', { name: /New Puzzle/i }).click();
    await page.getByRole('button', { name: 'A', exact: true }).click();
    const resetBtn = page.getByRole('button', { name: /Reset/i });
    await expect(resetBtn).toBeEnabled();
    await resetBtn.click();
    await expect(resetBtn).toBeDisabled();
  });
});
