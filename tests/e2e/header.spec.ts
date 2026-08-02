import { test, expect } from '@playwright/test'

test.describe('Theme Toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('theme', 'dark')
    })

    await page.goto('/')
  })

  test('should toggle from dark mode to light mode', async ({ page }) => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript(() => {
        localStorage.setItem('theme', 'dark')
      })

      await page.goto('/')
    })

    const toggle = page.getByRole('button', {
      name: 'Switch to light mode',
    })
    const html = page.locator('html')

    await expect(toggle).toBeVisible()

    // Initial theme state
    await expect(html).toHaveClass(/dark/)

    await toggle.click()

    await expect(
      page.getByRole('button', {
        name: 'Switch to dark mode',
      })
    ).toBeVisible()

    await expect(html).not.toHaveClass(/dark/)
  })
})

test.describe('Header Social Links', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should link to the GitHub repository', async ({ page }) => {
    const link = page.getByRole('link', {
      name: 'GitHub',
    })

    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('href', 'https://github.com/ritz-limson/nextjs-boilerplate')
    await expect(link).toHaveAttribute('target', '_blank')
  })
})
