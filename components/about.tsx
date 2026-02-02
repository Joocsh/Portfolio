export function About() {
  const skills = {
    frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    backend: ['Node.js', 'PostgreSQL', 'REST APIs', 'Database Design'],
    tools: ['Git', 'Vercel', 'VS Code', 'Figma', 'SEO'],
  }

  return (
    <section id="about" className="py-20 sm:py-32 px-4 bg-background border-t border-border">
      <div className="container max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left side - About text */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
                About Me
              </h2>
              <div className="w-12 h-1 bg-foreground rounded-full"></div>
            </div>

            <p className="text-foreground/70 leading-relaxed text-lg">
              I'm Joshua Rodriguez, a passionate Full Stack Developer with a keen eye for creating beautiful, 
              functional applications. With expertise spanning frontend and backend technologies, 
              I transform ideas into elegant digital products.
            </p>

            <p className="text-foreground/70 leading-relaxed text-lg">
              My journey in development started with a curiosity about how things work. 
              Today, I focus on writing clean, maintainable code and building scalable solutions 
              that solve real-world problems.
            </p>

            <p className="text-foreground/70 leading-relaxed text-lg">
              When I'm not coding, you can find me exploring new technologies, contributing to 
              open source, or sharing knowledge with the community.
            </p>
          </div>

          {/* Right side - Skills */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Tools & Others</h3>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
