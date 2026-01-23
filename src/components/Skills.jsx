import { Mail, Linkedin, Github, MapPin } from 'lucide-react';
import FadeIn from './animations/FadeIn';
import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      number: '01',
      skills: ['TypeScript', 'React', 'Angular', 'Redux Toolkit', 'MUI', 'AG Grid', 'i18n', 'Tailwind', 'OpenAPI Codegen', 'VisualForce'],
      accent: 'terracotta',
    },
    {
      title: 'Backend',
      number: '02',
      skills: ['Java', 'Kotlin', 'Spring Boot', 'Liquibase', 'Keycloak', 'API Gateway', 'Salesforce', 'Apex', 'Swagger', 'Lombok', 'Bugsnag'],
      accent: 'olive',
    },
    {
      title: 'Testing',
      number: '03',
      skills: ['Jest', 'Playwright', 'React Testing Library', 'MSW', 'Selenium', 'Jasmine', 'JUnit', 'Mockito'],
      accent: 'mustard',
    },
    {
      title: 'DevOps',
      number: '04',
      skills: ['Docker', 'K8s', 'Jenkins', 'Git', 'Heroku', 'Travis CI', 'GitLab CI', 'Logstash', 'Kibana', 'Rundeck'],
      accent: 'cream',
    },
    {
      title: 'Method',
      number: '05',
      skills: ['DDD', 'TDD', 'OOP', 'Agile', 'N-layer', 'Functional', 'Hexagonal'],
      accent: 'terracotta',
    },
  ];

  const languages = [
    { flag: '🇬🇧', name: 'English', level: 'Native' },
    { flag: '🇩🇪', name: 'German', level: 'Fluent' },
    { flag: '🇪🇸', name: 'Spanish', level: 'Professional' },
    { flag: '🇫🇷', name: 'French', level: 'Professional' },
  ];

  const accentGradients = {
    terracotta: 'from-terracotta-400/20 to-transparent',
    olive: 'from-olive-400/20 to-transparent',
    mustard: 'from-mustard-400/20 to-transparent',
    cream: 'from-cream-400/20 to-transparent',
  };

  const accentText = {
    terracotta: 'text-terracotta-400',
    olive: 'text-olive-400',
    mustard: 'text-mustard-400',
    cream: 'text-cream-400',
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 -right-[20%] w-[600px] h-[600px] orb-olive opacity-20" />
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
                Tech
              </motion.h2>
            </div>
            <div className="overflow-hidden flex items-baseline gap-4">
              <motion.span
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-tight text-terracotta-400 italic"
              >
                stack
              </motion.span>
            </div>
          </div>
        </FadeIn>

        {/* Skills in horizontal blocks */}
        <div className="space-y-1">
          {skillCategories.map((category, index) => (
            <FadeIn key={category.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ x: 8 }}
                transition={{ duration: 0.3 }}
                className={`group relative py-8 border-b border-cream-800/10 ${index === 0 ? 'border-t' : ''}`}
              >
                {/* Hover gradient */}
                <div className={`absolute inset-0 bg-gradient-to-r ${accentGradients[category.accent]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative flex items-center gap-6 md:gap-12">
                  {/* Number */}
                  <span className="font-mono text-xs text-cream-700 w-8">
                    {category.number}
                  </span>

                  {/* Category name - large */}
                  <h3 className={`font-serif text-2xl md:text-4xl lg:text-5xl text-cream-300 w-40 md:w-56 transition-colors ${accentText[category.accent]} group-hover:${accentText[category.accent]}`}>
                    {category.title}
                  </h3>

                  {/* Skills list */}
                  <div className="flex-1 flex flex-wrap gap-3 md:gap-4">
                    {category.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0.5 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        className="text-cream-500 text-sm md:text-base group-hover:text-cream-300 transition-colors"
                      >
                        {skill}
                        {i < category.skills.length - 1 && (
                          <span className="ml-3 md:ml-4 text-cream-800">·</span>
                        )}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Bottom section with two columns */}
        <div className="mt-24 grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Philosophy */}
          <FadeIn delay={0.5}>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-cream-700 mb-6">
                Philosophy
              </p>
              <p className="font-serif text-2xl md:text-3xl text-cream-400 leading-relaxed">
                Clean architecture.
                <br />
                <span className="text-cream-600">Maintainable code.</span>
                <br />
                <span className="text-terracotta-400 italic">Tested thoroughly.</span>
              </p>
            </div>
          </FadeIn>

          {/* Right - Languages & Info */}
          <FadeIn delay={0.6}>
            <div className="space-y-10">
              {/* Languages */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-cream-700 mb-4">
                  Languages
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center gap-3 text-cream-400"
                    >
                      <span className="text-xl">{lang.flag}</span>
                      <div>
                        <span className="text-sm block">{lang.name}</span>
                        <span className="text-cream-700 text-xs">{lang.level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-cream-700 mb-4">
                  Based in
                </p>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-terracotta-400" />
                  <div>
                    <span className="text-cream-300 block">Valencia, Spain</span>
                    <span className="text-cream-700 text-xs">EU & British Citizenship</span>
                  </div>
                </div>
              </div>

              {/* Connect & Status */}
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-cream-700 mb-4">
                    Connect
                  </p>
                  <div className="flex gap-4">
                    {[
                      { icon: Mail, href: 'mailto:hey@tomlord.dev' },
                      { icon: Linkedin, href: 'https://linkedin.com/in/tom-lord' },
                      { icon: Github, href: 'https://github.com/tomlord90' },
                    ].map(({ icon: Icon, href }) => (
                      <motion.a
                        key={href}
                        href={href}
                        target={href.startsWith('mailto') ? undefined : '_blank'}
                        rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                        whileHover={{ y: -2 }}
                        className="text-cream-500 hover:text-cream-200 transition-colors"
                      >
                        <Icon className="w-5 h-5" />
                      </motion.a>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-cream-700 mb-4">
                    Status
                  </p>
                  <span className="inline-flex items-center gap-2 text-olive-400 text-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-olive-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-olive-500"></span>
                    </span>
                    Open to remote
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
