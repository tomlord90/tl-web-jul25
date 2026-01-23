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
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 -left-[20%] w-[600px] h-[600px] orb-olive opacity-15" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Large section title */}
        <FadeIn>
          <div className="mb-16 md:mb-24">
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-tight text-cream-200"
              >
                Let's
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.span
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-tight text-cream-200 italic block"
              >
                connect
              </motion.span>
            </div>
          </div>
        </FadeIn>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column - Message and contact links */}
          <FadeIn delay={0.2}>
            <div>
              <p className="text-cream-500 text-lg md:text-xl leading-relaxed mb-12">
                I'm always interested in hearing about new projects,
                creative ideas, or opportunities to be part of something
                <span className="text-terracotta-400 italic"> meaningful</span>.
              </p>

              {/* Contact methods - Large format */}
              <div className="space-y-4">
                <motion.a
                  href="mailto:hey@tomlord.dev"
                  whileHover={{ x: 8 }}
                  className="group flex items-center justify-between py-4 border-b border-cream-800/10"
                >
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-terracotta-400 flex-shrink-0" />
                    <span className="font-serif text-xl md:text-2xl lg:text-3xl text-cream-300 group-hover:text-cream-100 transition-colors">
                      hey@tomlord.dev
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-cream-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </motion.a>

                <motion.a
                  href="https://linkedin.com/in/tom-lord"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 8 }}
                  className="group flex items-center justify-between py-4 border-b border-cream-800/10"
                >
                  <div className="flex items-center gap-4">
                    <Linkedin className="w-5 h-5 text-olive-400 flex-shrink-0" />
                    <span className="font-serif text-xl md:text-2xl lg:text-3xl text-cream-300 group-hover:text-cream-100 transition-colors">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-cream-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </motion.a>

                <motion.a
                  href="https://github.com/tomlord90"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 8 }}
                  className="group flex items-center justify-between py-4 border-b border-cream-800/10"
                >
                  <div className="flex items-center gap-4">
                    <Github className="w-5 h-5 text-mustard-400 flex-shrink-0" />
                    <span className="font-serif text-xl md:text-2xl lg:text-3xl text-cream-300 group-hover:text-cream-100 transition-colors">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-cream-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </motion.a>
              </div>
            </div>
          </FadeIn>

          {/* Right column - Form */}
          <FadeIn delay={0.3}>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-cream-700 mb-8">
                Or send a message
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-cream-600 text-sm mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-cream-800/20 focus:border-terracotta-400 focus:outline-none transition-colors text-cream-200 text-lg placeholder-cream-800"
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
                    <label htmlFor="email" className="block text-cream-600 text-sm mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-cream-800/20 focus:border-terracotta-400 focus:outline-none transition-colors text-cream-200 text-lg placeholder-cream-800"
                      placeholder="your@email.com"
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                      className="text-terracotta-400 text-xs mt-1"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-cream-600 text-sm mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-cream-800/20 focus:border-terracotta-400 focus:outline-none transition-colors text-cream-200 text-lg placeholder-cream-800 resize-none"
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
                  className="inline-flex items-center gap-3 px-8 py-4 bg-terracotta-500 hover:bg-terracotta-400 text-white rounded-full transition-colors mt-4"
                >
                  {state.submitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      <span className="font-medium">Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span className="font-medium">Send message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </FadeIn>
        </div>

        {/* Footer */}
        <FadeIn delay={0.5}>
          <div className="mt-32 pt-12 border-t border-cream-800/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                <p className="text-cream-700 text-sm">
                  Designed & built in Valencia, Spain
                </p>
                <span className="hidden md:block text-cream-800">·</span>
                <p className="font-mono text-xs text-cream-800">
                  1990 — Present
                </p>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="font-serif text-lg text-cream-800 italic"
              >
                Thanks for scrolling
              </motion.p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
