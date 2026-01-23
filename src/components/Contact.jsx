import { useForm, ValidationError } from '@formspree/react';
import { Mail, CheckCircle, Send, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from './animations/FadeIn';

export default function Contact() {
  const [state, handleSubmit] = useForm("mpwlapag");

  if (state.succeeded) {
    return (
      <section id="contact" className="min-h-[80vh] flex flex-col items-center justify-center p-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-16 h-16 mb-6"
          >
            <CheckCircle className="w-16 h-16 text-olive-400" />
          </motion.div>
          <h2 className="font-serif text-4xl text-cream-200 mb-4">Message sent</h2>
          <p className="text-cream-600">
            Thank you for reaching out. I'll get back to you soon.
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cream-800/10 to-transparent" />
        <div className="absolute top-1/2 -left-[20%] w-[600px] h-[600px] orb-olive opacity-20" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Section header */}
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-label">04</span>
            <span className="hr-solid flex-1" />
            <h2 className="font-serif text-4xl md:text-5xl text-cream-200">
              Contact
            </h2>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left column - Message */}
          <FadeIn delay={0.1}>
            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-cream-300 mb-6 leading-tight">
                Let's build something
                <span className="text-terracotta-400 italic"> meaningful </span>
                together
              </h3>
              <p className="text-cream-600 leading-relaxed mb-8">
                I'm always interested in hearing about new projects,
                creative ideas, or opportunities to be part of something special.
              </p>

              {/* Quick links */}
              <div className="space-y-4">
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
                    className="flex items-center justify-between text-cream-500 hover:text-cream-200 transition-colors group py-2"
                  >
                    <div className="flex items-center gap-4">
                      <Icon className="w-5 h-5" />
                      <span>{label}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.a>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right column - Form */}
          <FadeIn delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="text-label block mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-cream-800/20 focus:border-cream-600 focus:outline-none transition-colors text-cream-200 placeholder-cream-800"
                  placeholder="Your name"
                />
                <ValidationError
                  prefix="Name"
                  field="name"
                  errors={state.errors}
                  className="text-terracotta-400 text-xs mt-1"
                />
              </div>

              <div>
                <label htmlFor="email" className="text-label block mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-cream-800/20 focus:border-cream-600 focus:outline-none transition-colors text-cream-200 placeholder-cream-800"
                  placeholder="your@email.com"
                />
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                  className="text-terracotta-400 text-xs mt-1"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-label block mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-cream-800/20 focus:border-cream-600 focus:outline-none transition-colors text-cream-200 placeholder-cream-800 resize-none"
                  placeholder="What would you like to discuss?"
                />
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                  className="text-terracotta-400 text-xs mt-1"
                />
              </div>

              <AnimatePresence>
                {state.errors && state.errors.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-terracotta-400 text-sm"
                  >
                    Something went wrong. Please try again.
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={state.submitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full mt-8"
              >
                {state.submitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-surface/30 border-t-surface rounded-full"
                    />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send message</span>
                  </>
                )}
              </motion.button>
            </form>
          </FadeIn>
        </div>

        {/* Footer */}
        <FadeIn delay={0.4}>
          <div className="mt-32 pt-8 border-t border-cream-800/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-cream-700 text-sm">
              <p>Designed & built in Valencia, Spain</p>
              <p className="font-mono text-xs">2024 — Present</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
