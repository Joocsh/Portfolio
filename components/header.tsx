import Link from 'next/link'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-foreground">
          Dev.
        </Link>
        
        <div className="flex items-center gap-8">
          <Link 
            href="#about" 
            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            About
          </Link>
          <Link 
            href="#work" 
            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            Work
          </Link>
          <Link 
            href="#contact" 
            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  )
}
