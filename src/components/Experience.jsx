import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './animations/FadeIn';

export default function Experience() {
  const experiences = [
    {
      company: 'ERNI',
      role: 'Senior Full-Stack Engineer',
      period: 'Now',
      year: '2023',
      description: 'Medical diagnostics platform for healthcare professionals.',
      impact: 'Leading architecture decisions and mentoring junior developers.',
      image: '/erni.png',
      url: 'https://erni.ch',
      stack: ['Java', 'React', 'Docker', 'K8s'],
    },
    {
      company: 'Azeti',
      role: 'Full-Stack MES Engineer',
      period: '2021 — 2023',
      year: '2021',
      description: 'Manufacturing execution system for industrial copper recycling.',
      impact: 'Built real-time IoT dashboards and REST APIs.',
      image: '/azeti.png',
      url: 'https://azeti.net',
      stack: ['Kotlin', 'TypeScript', 'Spring', 'PostgreSQL'],
    },
    {
      company: 'Netcetera',
      role: 'Java Engineer',
      period: '2019 — 2021',
      year: '2019',
      description: 'Secure payment processing for financial institutions.',
      impact: 'Payment gateway integrations with PCI DSS compliance.',
      image: '/netcetera.jpg',
      url: 'https://netcetera.com',
      stack: ['Java', 'Spring', 'AWS', 'Angular'],
    },
    {
      company: 'Propertybase',
      role: 'Salesforce Engineer',
      period: '2016 — 2019',
      year: '2016',
      description: 'Leading real estate extension for Salesforce platform.',
      impact: 'Custom components and CI/CD pipeline development.',
      image: '/propertybase.png',
      url: 'https://propertybase.com',
      stack: ['Salesforce', 'Apex', 'Java', 'React'],
    },
  ];

  return (
    <section id="work" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-[15%] w-[500px] h-[500px] orb-terracotta opacity-15" />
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
                Where I've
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
                built
              </motion.span>
            </div>
          </div>
        </FadeIn>

        {/* Experience timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-24 top-0 bottom-0 w-px bg-gradient-to-b from-cream-800/20 via-cream-800/10 to-transparent hidden md:block" />

          {experiences.map((exp, index) => (
            <FadeIn key={index} delay={index * 0.15}>
              <motion.a
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative mb-16 last:mb-0"
              >
                {/* Year marker */}
                <div className="hidden md:flex absolute left-0 top-0 items-center gap-4">
                  <span className="font-mono text-6xl lg:text-7xl font-light text-cream-900/50 group-hover:text-cream-800/50 transition-colors">
                    {exp.year}
                  </span>
                </div>

                {/* Content card */}
                <motion.div
                  whileHover={{ x: 12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="md:ml-32 lg:ml-40"
                >
                  <div className="relative p-6 md:p-8 rounded-lg bg-surface-elevated/30 border border-cream-800/5 group-hover:border-cream-800/10 group-hover:bg-surface-elevated/50 transition-all duration-500">
                    {/* Mobile year */}
                    <span className="md:hidden font-mono text-xs text-cream-700 mb-4 block">
                      {exp.period}
                    </span>

                    {/* Header row */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center overflow-hidden">
                          <img
                            src={exp.image}
                            alt={exp.company}
                            className="w-10 h-10 object-contain"
                          />
                        </div>
                        <div>
                          <h3 className="font-serif text-2xl md:text-3xl text-cream-200 group-hover:text-terracotta-400 transition-colors">
                            {exp.company}
                          </h3>
                          <p className="text-cream-600 text-sm">{exp.role}</p>
                        </div>
                      </div>
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ArrowUpRight className="w-5 h-5 text-cream-500" />
                      </motion.div>
                    </div>

                    {/* Description */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-cream-500 leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                      <div>
                        <p className="text-cream-600 text-sm leading-relaxed mb-4">
                          {exp.impact}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.stack.map((tech) => (
                            <span key={tech} className="text-cream-700 text-xs font-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Desktop period */}
                    <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 translate-x-full">
                      <span className="font-mono text-xs text-cream-800 whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.a>
            </FadeIn>
          ))}
        </div>

        {/* Stats row - Large numbers */}
        <FadeIn delay={0.6}>
          <div className="mt-32 pt-16 border-t border-cream-800/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '10+', label: 'Years Experience' },
                { value: '4', label: 'Industries' },
                { value: '50+', label: 'Projects Shipped' },
                { value: '∞', label: 'Curiosity' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + i * 0.1, duration: 0.8 }}
                  className="text-center md:text-left"
                >
                  <div className="font-serif text-5xl md:text-6xl lg:text-7xl text-cream-800/60 mb-2">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-cream-700">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
