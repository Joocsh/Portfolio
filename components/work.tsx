import Link from 'next/link'

export function Work() {
  const projects = [
    {
      id: 1,
      title: 'RideShield',
      subtitle: 'E-Commerce Platform',
      description: 'A modern e-commerce platform for premium motorcycle helmets.',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-4AI2AsEKjeVYmVeHVodbbNLOYRyync.png',
      github: 'https://github.com/Joocsh/helmet-landing-page',
      demo: 'https://helmet-landing-page.vercel.app/',
    },
    {
      id: 2,
      title: 'Nomadas',
      subtitle: 'Adventure Tourism',
      description: 'A modern Next.js adventure travel booking website showcasing Nicaragua\'s top expeditions.',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-DkqjlIEWEZNz69om03jbrU6ocH9Evu.png',
      github: 'https://github.com/Joocsh/Tourism-Landing-page',
      demo: 'https://tourism-landing-page-seven.vercel.app/',
    },
    {
      id: 3,
      title: 'Aura Botánica',
      subtitle: 'Floral Shop',
      description: 'Floral shop landing page template. Clean, minimalist, and fully responsive',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0x3iG1gCrXkGco5N3OyJeStPW9idUb.png',
      github: 'https://github.com/Joocsh/flower-shop-landing',
      demo: 'https://flower-shop-landing-black.vercel.app/',
    },
  ]

  const featured = projects.filter(project => project.id <= 2);
  const others = projects.filter(project => project.id > 2);

  return (
    <section id="work" className="py-20 sm:py-32 px-4 bg-background border-t border-border">
      <div className="container max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-foreground/60 text-sm font-medium tracking-widest uppercase mb-4">
            Browse My Recent
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            Projects
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-background border-2 border-border rounded-3xl overflow-hidden hover:border-foreground/50 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative bg-foreground/5 overflow-hidden flex items-center justify-center" style={{ aspectRatio: '16/10' }}>
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content Container */}
              <div className="p-8 space-y-6">
                {/* Title */}
                <div>
                  <p className="text-xs font-medium text-foreground/50 uppercase tracking-widest mb-2">
                    {project.subtitle}
                  </p>
                  <h3 className="text-2xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 mt-2">
                    {project.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <Link
                    href={project.github}
                    className="flex-1 px-6 py-2 border-2 border-foreground/20 text-foreground font-medium rounded-full hover:border-foreground hover:bg-foreground/5 transition-all duration-300 text-center"
                  >
                    Github
                  </Link>
                  <Link
                    href={project.demo}
                    className="flex-1 px-6 py-2 border-2 border-foreground/20 text-foreground font-medium rounded-full hover:border-foreground hover:bg-foreground/5 transition-all duration-300 text-center"
                  >
                    Live Demo
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
