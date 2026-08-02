import { test, expect } from '@playwright/test'

test.describe('GitHub Link', () => {
  test('should link to the GitHub profile', async ({ page }) => {
    await page.goto('/')

    const githubLink = page.getByRole('link', {
      name: 'Ritz Limson',
    })

    await expect(githubLink).toHaveAttribute('href', 'https://github.com/ritz-limson')
    await expect(githubLink).toHaveAttribute('target', '_blank')
  })
})
