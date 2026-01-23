import { Github, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './animations/FadeIn';

export default function Projects() {
  const projects = [
    {
      name: 'padddel',
      description: 'Padel league manager for organizing tournaments and tracking player rankings.',
      stack: ['React', 'TypeScript', 'Node.js'],
      github: 'https://github.com/tomlord90',
    },
    {
      name: 'cartographer',
      description: 'Location organizer overlay for Google Maps with list management.',
      stack: ['React', 'Google Maps API', 'TypeScript'],
      github: 'https://github.com/tomlord90',
    },
    {
      name: 'tomlord.dev',
      description: 'This portfolio site built with a focus on typography and motion.',
      stack: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
      github: 'https://github.com/tomlord90',
    },
  ];

  const hobbies = [
    'Padel', 'Guitar', 'Photography', 'Chess', 'Football', 'Cooking', 'Reading'
  ];

  return (
    <section id="projects" className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cream-800/10 to-transparent" />
        <div className="absolute bottom-1/4 -right-[15%] w-[500px] h-[500px] orb-mustard opacity-20" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Section header */}
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-label">03</span>
            <span className="hr-solid flex-1" />
            <h2 className="font-serif text-4xl md:text-5xl text-cream-200">
              Projects
            </h2>
          </div>
        </FadeIn>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {projects.map((project, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group card p-6 h-full flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display font-medium text-cream-200 group-hover:text-terracotta-400 transition-colors">
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                    <Github className="w-4 h-4 text-cream-500" />
                    <ArrowUpRight className="w-4 h-4 text-cream-500" />
                  </div>
                </div>

                <p className="text-cream-600 text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag text-[10px]">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.a>
            </FadeIn>
          ))}
        </div>

        {/* Beyond code section */}
        <FadeIn delay={0.4}>
          <div className="border-t border-cream-800/10 pt-16">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4">
                <h3 className="font-serif text-2xl md:text-3xl text-cream-300 mb-4">
                  Beyond the code
                </h3>
                <p className="text-cream-600 text-sm leading-relaxed">
                  When not building software, I explore other creative pursuits and stay active.
                </p>
              </div>

              <div className="lg:col-span-8">
                {/* Marquee effect */}
                <div className="marquee-container py-4">
                  <motion.div
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="flex gap-4 marquee-content"
                  >
                    {[...hobbies, ...hobbies].map((hobby, i) => (
                      <span
                        key={i}
                        className="tag whitespace-nowrap"
                      >
                        {hobby}
                      </span>
                    ))}
                  </motion.div>
                </div>

                {/* Reverse marquee */}
                <div className="marquee-container py-4">
                  <motion.div
                    animate={{ x: ['-50%', '0%'] }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    className="flex gap-4 marquee-content"
                  >
                    {[...hobbies.reverse(), ...hobbies].map((hobby, i) => (
                      <span
                        key={i}
                        className="tag whitespace-nowrap"
                      >
                        {hobby}
                      </span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
