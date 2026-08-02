'use client'

import { NextjsLogo } from '@/components/icons/nextjs-logo'
import { ReactLogo } from '@/components/icons/react-logo'
import { TypeScriptLogo } from '@/components/icons/typescript-logo'
import { TailwindCSSLogo } from '@/components/icons/tailwindcss-logo'
import { ShadcnLogo } from '@/components/icons/shadcn-logo'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

const TOOLS = [
  {
    title: 'Next.js',
    href: 'https://nextjs.org/',
    logo: <NextjsLogo className="h-10" />,
  },
  {
    title: 'React',
    href: 'https://reactjs.org/',
    logo: <ReactLogo className="h-10" />,
  },
  {
    title: 'TypeScript',
    href: 'https://www.typescriptlang.org/',
    logo: <TypeScriptLogo className="h-10" />,
  },
  {
    title: 'Tailwind CSS',
    href: 'https://tailwindcss.com/',
    logo: <TailwindCSSLogo className="h-10" />,
  },
  {
    title: 'shadcn/ui',
    href: 'https://ui.shadcn.com/',
    logo: <ShadcnLogo className="h-10" />,
  },
]

export const ToolsList = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      {TOOLS.map(({ title, href, logo }) => (
        <TooltipProvider key={title}>
          <Tooltip>
            <TooltipTrigger asChild>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Go to ${title} website`}>
                <div className="transition-opacity duration-150 hover:opacity-80">{logo}</div>
              </a>
            </TooltipTrigger>
            <TooltipContent>
              <p>{title}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ))}
    </div>
  )
}
