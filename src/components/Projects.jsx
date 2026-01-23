import { Github, ArrowUpRight, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './animations/FadeIn';

export default function Projects() {
  const projects = [
    {
      name: 'padddel',
      description: 'Padel league manager for organizing tournaments and tracking player rankings.',
      stack: ['React', 'TypeScript', 'Node.js'],
      github: 'https://github.com/tomlord90',
      number: '01',
    },
    {
      name: 'cartographer',
      description: 'Location organizer overlay for Google Maps with list management.',
      stack: ['React', 'Google Maps API', 'TypeScript'],
      github: 'https://github.com/tomlord90',
      number: '02',
    },
    {
      name: 'tomlord.dev',
      description: 'This portfolio site built with a focus on typography and motion.',
      stack: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
      github: 'https://github.com/tomlord90',
      number: '03',
    },
  ];

  const hobbies = [
    'Padel', 'Guitar', 'Photography', 'Chess', 'Football', 'Cooking', 'Reading'
  ];

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/4 -right-[15%] w-[500px] h-[500px] orb-mustard opacity-15" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Large section title */}
        <FadeIn>
          <div className="mb-24">
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-tight text-cream-200"
              >
                Side
              </motion.h2>
            </div>
            <div className="overflow-hidden flex items-baseline gap-4">
              <motion.span
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-tight text-olive-400 italic"
              >
                projects
              </motion.span>
            </div>
          </div>
        </FadeIn>

        {/* Projects - Stacked cards with offset */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <FadeIn key={index} delay={index * 0.15}>
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <motion.div
                  whileHover={{ x: 16, scale: 1.01 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ marginLeft: `${index * 2}rem` }}
                  className="relative"
                >
                  {/* Large background number */}
                  <span className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 font-mono text-[8rem] md:text-[12rem] font-bold text-cream-900/30 leading-none pointer-events-none select-none">
                    {project.number}
                  </span>

                  <div className="relative p-8 md:p-12 border border-cream-800/10 rounded-lg bg-surface/50 backdrop-blur-sm group-hover:border-cream-800/20 group-hover:bg-surface-elevated/30 transition-all duration-500">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      {/* Left - Title and description */}
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <Code2 className="w-5 h-5 text-olive-400" />
                          <h3 className="font-serif text-3xl md:text-4xl text-cream-200 group-hover:text-olive-400 transition-colors">
                            {project.name}
                          </h3>
                        </div>
                        <p className="text-cream-600 leading-relaxed max-w-md">
                          {project.description}
                        </p>
                      </div>

                      {/* Right - Stack and link */}
                      <div className="flex items-center gap-8">
                        <div className="flex flex-wrap gap-3">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="text-cream-700 text-sm font-mono"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 text-cream-600 group-hover:text-cream-300 transition-colors">
                          <Github className="w-5 h-5" />
                          <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.a>
            </FadeIn>
          ))}
        </div>

        {/* Beyond code section */}
        <FadeIn delay={0.5}>
          <div className="mt-32 pt-16 border-t border-cream-800/10">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Left - Title */}
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider text-cream-700 mb-4">
                  Beyond the code
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-cream-300 leading-tight mb-4">
                  When I'm not
                  <br />
                  <span className="text-mustard-400 italic">building</span>
                </h3>
                <p className="text-cream-600 leading-relaxed">
                  I explore creative pursuits and stay active with sports and hobbies.
                </p>
              </div>

              {/* Right - Scattered hobbies */}
              <div className="lg:col-span-7 relative min-h-[200px]">
                {hobbies.map((hobby, i) => {
                  // Create scattered positions
                  const positions = [
                    { top: '0%', left: '5%' },
                    { top: '15%', left: '45%' },
                    { top: '5%', left: '75%' },
                    { top: '50%', left: '15%' },
                    { top: '45%', left: '55%' },
                    { top: '70%', left: '35%' },
                    { top: '65%', left: '70%' },
                  ];
                  const pos = positions[i] || { top: '50%', left: '50%' };

                  return (
                    <motion.span
                      key={hobby}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.1 }}
                      className="absolute font-mono text-sm text-cream-500 hover:text-cream-300 transition-colors cursor-default"
                      style={{
                        top: pos.top,
                        left: pos.left,
                      }}
                    >
                      {hobby}
                    </motion.span>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
