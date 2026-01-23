import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

export default function Hero({ scrollToSection }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const springConfig = { stiffness: 100, damping: 30 };
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, -150]), springConfig);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="min-h-screen relative overflow-hidden pt-16"
    >
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/vlc-red.mp4" type="video/mp4" />
        </video>
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-surface/70" />
      </div>

      {/* Background grid */}
      <div className="absolute inset-0 grid-pattern opacity-40 z-[1]" />

      {/* Floating orbs */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -200]) }}
        className="absolute top-[10%] right-[5%] w-[200px] h-[200px] md:w-[400px] md:h-[400px] orb-terracotta opacity-50 z-[1]"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
        className="absolute bottom-[20%] left-[5%] md:left-[10%] w-[150px] h-[150px] md:w-[300px] md:h-[300px] orb-olive opacity-40 z-[1]"
      />

      {/* Main content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 min-h-screen flex flex-col"
      >
        {/* Top bar - Available status only (profile is in navbar) */}
        <div className="px-4 sm:px-6 md:px-12 lg:px-24 py-6 md:py-8">
          <div className="flex items-center justify-end">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex items-center gap-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-olive-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-olive-500"></span>
              </span>
              <span className="font-mono text-xs text-cream-600">Available for work</span>
            </motion.div>
          </div>
        </div>

        {/* Giant typography section */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 md:px-12 lg:px-24">
          {/* Large display name */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3rem,15vw,16rem)] leading-[0.85] tracking-tighter text-cream-100"
            >
              Full
            </motion.h1>
          </div>

          <div className="overflow-hidden flex flex-wrap items-baseline gap-2 md:gap-4 lg:gap-8">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3rem,15vw,16rem)] leading-[0.85] tracking-tighter text-cream-100"
            >
              Stack
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="font-mono text-xs sm:text-sm md:text-base text-terracotta-400 uppercase tracking-wider"
            >
              Developer
            </motion.span>
          </div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-8 md:mt-12 max-w-md"
          >
            <p className="text-cream-500 leading-relaxed text-sm sm:text-base">
              Building web applications with
              <span className="text-cream-200"> Java</span>,
              <span className="text-cream-200"> TypeScript</span>, and a decade of
              creativity across MedTech, FinTech & IoT.
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-6 md:mt-8 flex flex-wrap items-center gap-4 md:gap-6"
          >
            <motion.button
              onClick={() => scrollToSection('work')}
              whileHover={{ x: 4 }}
              className="group flex items-center gap-3 text-cream-300 hover:text-cream-100 transition-colors"
            >
              <span className="font-medium text-sm sm:text-base">See my work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <span className="w-px h-6 bg-cream-800 hidden sm:block" />
            <motion.button
              onClick={() => scrollToSection('contact')}
              whileHover={{ x: 4 }}
              className="text-cream-600 hover:text-cream-400 transition-colors text-sm"
            >
              Get in touch
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom section with large stats */}
        <div className="px-4 sm:px-6 md:px-12 lg:px-24 py-8 md:py-12">
          <div className="flex items-end justify-between">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="font-mono text-[clamp(2rem,8vw,8rem)] text-cream-900 leading-none"
            >
              10+
              <span className="block text-[10px] sm:text-xs text-cream-700 mt-2 uppercase tracking-wider">Years</span>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 1 }}
              onClick={() => scrollToSection('work')}
              className="flex flex-col items-center gap-2 text-cream-600 hover:text-cream-400 transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider">Scroll</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowDown className="w-4 h-4" />
              </motion.div>
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="text-right font-mono text-[clamp(2rem,8vw,8rem)] text-cream-900 leading-none"
            >
              4
              <span className="block text-[10px] sm:text-xs text-cream-700 mt-2 uppercase tracking-wider">Industries</span>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Vertical text on side - hidden on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2"
      >
        <span
          className="font-mono text-[10px] text-cream-800 uppercase tracking-[0.3em] writing-vertical"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          Valencia, Spain — 2025
        </span>
      </motion.div>
    </section>
  );
}
