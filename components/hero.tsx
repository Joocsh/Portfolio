'use client'

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[calc(100vh-64px)] flex items-center justify-center px-4 bg-background">
      <div className="container max-w-4xl mx-auto py-20 sm:py-32">
        <div className="space-y-8 text-center">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-foreground/5 border-2 border-foreground/10 flex items-center justify-center overflow-hidden">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/joshuarodriguez.png-8MOWVefGB6stRZhZljKcEKHP4CWs9Z.jpeg" 
                alt="Joshua Rodriguez"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
              Full Stack<br />
              <span className="text-foreground/70">Developer</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              Crafting elegant digital solutions that bridge design and functionality. 
              Building products that users love.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button
              onClick={() => scrollToSection('work')}
              className="px-8 py-3 bg-foreground text-background font-semibold rounded-sm hover:opacity-90 transition-opacity"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border border-foreground text-foreground font-semibold rounded-sm hover:bg-foreground/5 transition-colors"
            >
              Get In Touch
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-12 animate-bounce">
            <svg
              className="w-6 h-6 mx-auto text-foreground/40"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
