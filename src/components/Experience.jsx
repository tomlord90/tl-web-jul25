import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './animations/FadeIn';

export default function Experience() {
  const experiences = [
    {
      company: 'ERNI',
      role: 'Senior Full-Stack Engineer',
      period: 'Current',
      description: 'Medical diagnostics platform for healthcare professionals.',
      impact: 'Leading architecture decisions and mentoring junior developers.',
      image: '/erni.png',
      url: 'https://erni.ch',
      stack: ['Java', 'React', 'Docker', 'K8s'],
      accent: 'terracotta',
    },
    {
      company: 'Azeti',
      role: 'Full-Stack MES Engineer',
      period: '2021 — 2023',
      description: 'Manufacturing execution system for industrial copper recycling.',
      impact: 'Built real-time IoT dashboards and REST APIs.',
      image: '/azeti.png',
      url: 'https://azeti.net',
      stack: ['Kotlin', 'TypeScript', 'Spring', 'PostgreSQL'],
      accent: 'olive',
    },
    {
      company: 'Netcetera',
      role: 'Java Engineer',
      period: '2019 — 2021',
      description: 'Secure payment processing for financial institutions.',
      impact: 'Payment gateway integrations with PCI DSS compliance.',
      image: '/netcetera.jpg',
      url: 'https://netcetera.com',
      stack: ['Java', 'Spring', 'AWS', 'Angular'],
      accent: 'mustard',
    },
    {
      company: 'Propertybase',
      role: 'Salesforce Engineer',
      period: '2016 — 2019',
      description: 'Leading real estate extension for Salesforce platform.',
      impact: 'Custom components and CI/CD pipeline development.',
      image: '/propertybase.png',
      url: 'https://propertybase.com',
      stack: ['Salesforce', 'Apex', 'Java', 'React'],
      accent: 'cream',
    },
  ];

  const accentColors = {
    terracotta: 'group-hover:text-terracotta-400',
    olive: 'group-hover:text-olive-400',
    mustard: 'group-hover:text-mustard-400',
    cream: 'group-hover:text-cream-400',
  };

  return (
    <section id="work" className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cream-800/10 to-transparent" />
        <div className="absolute top-1/3 -left-[15%] w-[500px] h-[500px] orb-terracotta opacity-20" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Section header */}
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-label">02</span>
            <span className="hr-solid flex-1" />
            <h2 className="font-serif text-4xl md:text-5xl text-cream-200">
              Experience
            </h2>
          </div>
        </FadeIn>

        {/* Experience list */}
        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <motion.a
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block py-8 border-b border-cream-800/10 first:border-t"
              >
                <div className="grid md:grid-cols-12 gap-6 md:gap-8 items-start">
                  {/* Company info */}
                  <div className="md:col-span-3">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center overflow-hidden">
                        <img
                          src={exp.image}
                          alt={exp.company}
                          className="w-10 h-10 object-contain"
                        />
                      </div>
                      <div>
                        <h3 className={`font-display font-medium text-cream-200 transition-colors ${accentColors[exp.accent]}`}>
                          {exp.company}
                        </h3>
                        <p className="text-cream-700 text-sm font-mono">{exp.period}</p>
                      </div>
                    </div>
                  </div>

                  {/* Role & Description */}
                  <div className="md:col-span-6">
                    <p className="text-cream-400 font-medium mb-2">{exp.role}</p>
                    <p className="text-cream-600 text-sm leading-relaxed mb-3">
                      {exp.description}
                    </p>
                    <p className="text-cream-700 text-sm">
                      {exp.impact}
                    </p>
                  </div>

                  {/* Stack & Arrow */}
                  <div className="md:col-span-3 flex items-start justify-between">
                    <div className="flex flex-wrap gap-2">
                      {exp.stack.slice(0, 3).map((tech) => (
                        <span key={tech} className="tag text-[10px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ArrowUpRight className="w-5 h-5 text-cream-500" />
                    </motion.div>
                  </div>
                </div>
              </motion.a>
            </FadeIn>
          ))}
        </div>

        {/* Summary */}
        <FadeIn delay={0.5}>
          <div className="mt-16 pt-8 border-t border-cream-800/10">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { value: '10+', label: 'Years' },
                { value: '4', label: 'Industries' },
                { value: '50+', label: 'Projects' },
                { value: '∞', label: 'Curiosity' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className="font-serif text-4xl text-cream-300 mb-1">{stat.value}</div>
                  <div className="font-mono text-xs uppercase tracking-wider text-cream-700">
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
