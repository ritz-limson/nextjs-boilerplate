import { test, expect } from '@playwright/test'

const TOOLS = [
  {
    title: 'Next.js',
    href: 'https://nextjs.org/',
  },
  {
    title: 'React',
    href: 'https://reactjs.org/',
  },
  {
    title: 'TypeScript',
    href: 'https://www.typescriptlang.org/',
  },
  {
    title: 'Tailwind CSS',
    href: 'https://tailwindcss.com/',
  },
  {
    title: 'shadcn/ui',
    href: 'https://ui.shadcn.com/',
  },
]

test.describe('Tools List', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should render all tool links', async ({ page }) => {
    for (const tool of TOOLS) {
      const link = page.getByRole('link', {
        name: `Go to ${tool.title} website`,
      })

      await expect(link).toBeVisible()
      await expect(link).toHaveAttribute('href', tool.href)
      await expect(link).toHaveAttribute('target', '_blank')
    }
  })

  test('should display tooltip on hover', async ({ page }) => {
    for (const tool of TOOLS) {
      const link = page.getByRole('link', {
        name: `Go to ${tool.title} website`,
      })

      await link.hover()

      const tooltip = page.getByRole('tooltip', {
        name: tool.title,
      })

      await expect(tooltip).toHaveText(tool.title)

      await page.mouse.move(0, 0)
    }
  })
})
