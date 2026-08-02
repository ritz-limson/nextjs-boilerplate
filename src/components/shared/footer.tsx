export const Footer = () => {
  return (
    <footer>
      <div className="mx-auto max-w-7xl p-4 sm:px-6 lg:px-8">
        <p className="text-muted-foreground text-center text-xs sm:text-sm">
          © {new Date().getFullYear()} Made with ♥ by{' '}
          <a
            href="https://github.com/ritz-limson"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4">
            Ritz Limson
          </a>
          . All rights reserved.
        </p>
      </div>
    </footer>
  )
}
