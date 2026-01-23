import { Code, Server, Wrench, Globe, Mail, Linkedin, Github, MapPin, ArrowUpRight } from 'lucide-react';
import FadeIn from './animations/FadeIn';
import { motion } from 'framer-motion';

export default function Skills() {
  const skills = {
    frontend: ['TypeScript', 'React', 'Next.js', 'Redux', 'Tailwind', 'Jest'],
    backend: ['Java', 'Spring Boot', 'Kotlin', 'PostgreSQL', 'Kafka'],
    devops: ['Docker', 'Kubernetes', 'CI/CD', 'AWS'],
    practices: ['DDD', 'TDD', 'Agile', 'Hexagonal'],
  };

  const languages = [
    { flag: '🇬🇧', name: 'English', level: 'Native' },
    { flag: '🇩🇪', name: 'German', level: 'Fluent' },
    { flag: '🇪🇸', name: 'Spanish', level: 'Professional' },
    { flag: '🇫🇷', name: 'French', level: 'Professional' },
  ];

  return (
    <section className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cream-800/10 to-transparent" />
        <div className="absolute top-1/2 -right-[20%] w-[600px] h-[600px] orb-olive opacity-30" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Section header */}
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-label">01</span>
            <span className="hr-solid flex-1" />
            <h2 className="font-serif text-4xl md:text-5xl text-cream-200">
              Capabilities
            </h2>
          </div>
        </FadeIn>

        {/* Main grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left column - Skills */}
          <div className="lg:col-span-7 space-y-12">
            {/* Frontend & Backend row */}
            <div className="grid md:grid-cols-2 gap-8">
              <FadeIn delay={0.1}>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Code className="w-4 h-4 text-terracotta-400" />
                    <h3 className="font-display font-medium text-cream-300">Frontend</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.frontend.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Server className="w-4 h-4 text-olive-400" />
                    <h3 className="font-display font-medium text-cream-300">Backend</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.backend.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* DevOps & Practices row */}
            <div className="grid md:grid-cols-2 gap-8">
              <FadeIn delay={0.3}>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Wrench className="w-4 h-4 text-mustard-400" />
                    <h3 className="font-display font-medium text-cream-300">Infrastructure</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.devops.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.4}>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Globe className="w-4 h-4 text-cream-500" />
                    <h3 className="font-display font-medium text-cream-300">Methodology</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.practices.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Highlight text */}
            <FadeIn delay={0.5}>
              <div className="pt-8 border-t border-cream-800/10">
                <p className="text-cream-500 leading-relaxed max-w-lg">
                  Focus on <span className="text-cream-300">clean architecture</span> and{' '}
                  <span className="text-cream-300">maintainable code</span>. Strong believer in
                  test-driven development and domain-driven design principles.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right column - Info cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Languages card */}
            <FadeIn delay={0.3}>
              <div className="card p-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-cream-600 mb-4">
                  Languages
                </h3>
                <div className="space-y-3">
                  {languages.map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{lang.flag}</span>
                        <span className="text-cream-300">{lang.name}</span>
                      </div>
                      <span className="text-cream-600 text-sm">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Location card */}
            <FadeIn delay={0.4}>
              <div className="card p-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-cream-600 mb-4">
                  Location
                </h3>
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-4 h-4 text-terracotta-400 mt-1" />
                  <div>
                    <p className="text-cream-300">Valencia, Spain</p>
                    <p className="text-cream-600 text-sm">EU & British Citizenship</p>
                  </div>
                </div>
                <div className="tag tag-accent">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-olive-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-olive-500"></span>
                  </span>
                  Open to remote
                </div>
              </div>
            </FadeIn>

            {/* Connect card */}
            <FadeIn delay={0.5}>
              <div className="card p-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-cream-600 mb-4">
                  Connect
                </h3>
                <div className="space-y-3">
                  {[
                    { icon: Mail, label: 'hey@tomlord.dev', href: 'mailto:hey@tomlord.dev' },
                    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/tom-lord' },
                    { icon: Github, label: 'GitHub', href: 'https://github.com/tomlord90' },
                  ].map(({ icon: Icon, label, href }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                      whileHover={{ x: 4 }}
                      className="flex items-center justify-between text-cream-500 hover:text-cream-200 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4" />
                        <span>{label}</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
