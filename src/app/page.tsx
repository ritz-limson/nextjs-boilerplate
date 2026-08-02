import { ToolsList } from '@/components/tools-list'

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-center text-4xl font-semibold tracking-tight text-balance md:text-5xl">
          Kickstart Your App with Next.js Boilerplate
        </h1>
      </div>
      <div className="mx-auto mt-6 max-w-2xl">
        <p className="text-foreground text-center text-base text-balance sm:text-lg">
          A great starting point for your next project, packed with all the tools you need to build a scalable web
          application — skip the setup and start building.
        </p>
      </div>
      <div className="mt-12">
        <ToolsList />
      </div>
    </div>
  )
}
