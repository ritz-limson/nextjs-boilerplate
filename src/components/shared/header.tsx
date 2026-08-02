import { HeaderSocialLinks } from '@/components/header-social-links'
import { ThemeToggle } from '@/components/theme/theme-toggle'

export const Header = () => {
  return (
    <header>
      <div className="mx-auto max-w-7xl p-4 sm:px-6 lg:px-8">
        <nav>
          <div className="flex items-center justify-end">
            <ThemeToggle />
            <div className="bg-border mx-2 h-6 w-px"></div>
            <HeaderSocialLinks />
          </div>
        </nav>
      </div>
    </header>
  )
}
