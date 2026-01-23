import { ArrowRight, Mail } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

export default function Hero({ scrollToSection }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Smooth spring physics for parallax
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };

  // Parallax layers
  const y1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]), springConfig);
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -200]), springConfig);
  const y3 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -50]), springConfig);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  // Text reveal animation
  const revealVariants = {
    hidden: { y: '100%' },
    visible: (i) => ({
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern */}
        <motion.div
          style={{ y: y3 }}
          className="absolute inset-0 grid-pattern opacity-60"
        />

        {/* Gradient orbs */}
        <motion.div
          style={{ y: y1 }}
          className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] orb-terracotta opacity-60"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] orb-olive opacity-50"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute -bottom-[10%] right-[20%] w-[400px] h-[400px] orb-mustard opacity-40"
        />

        {/* Decorative lines */}
        <motion.div
          style={{ y: y3 }}
          className="absolute top-[20%] left-0 w-full h-px bg-gradient-to-r from-transparent via-cream-800/10 to-transparent"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute top-[60%] left-0 w-full h-px bg-gradient-to-r from-transparent via-terracotta-500/10 to-transparent"
        />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto w-full"
      >
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-olive-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-olive-500"></span>
            </span>
            <span className="text-label">Available for Work</span>
            <span className="hr-solid flex-1 max-w-[100px]" />
          </div>
        </motion.div>

        {/* Main headline - Mixed typography */}
        <div className="mb-8">
          {/* First line - Sans serif */}
          <div className="overflow-hidden">
            <motion.div
              custom={0}
              variants={revealVariants}
              initial="hidden"
              animate="visible"
              className="flex items-baseline gap-4 flex-wrap"
            >
              <span className="font-display text-[clamp(3rem,10vw,8rem)] font-semibold text-cream-200 leading-none tracking-tightest">
                Tom
              </span>
              <span className="font-serif italic text-[clamp(3rem,10vw,8rem)] text-terracotta-400 leading-none tracking-tight">
                Lord
              </span>
            </motion.div>
          </div>

          {/* Second line - Descriptor */}
          <div className="overflow-hidden mt-2">
            <motion.div
              custom={1}
              variants={revealVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-4"
            >
              <span className="font-mono text-sm text-cream-600 tracking-wide">
                Full-Stack Engineer
              </span>
              <span className="w-8 h-px bg-cream-700" />
              <span className="font-mono text-sm text-cream-700">
                10+ years
              </span>
            </motion.div>
          </div>
        </div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="max-w-xl mb-12"
        >
          <p className="text-lg md:text-xl text-cream-400 leading-relaxed">
            Building <span className="text-cream-200">thoughtful systems</span> at the intersection of
            design and engineering. Specializing in Java, TypeScript, and modern web architecture.
          </p>
        </motion.div>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-wrap items-center gap-4"
        >
          <motion.button
            onClick={() => scrollToSection('work')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary group"
          >
            <span>View Work</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            onClick={() => scrollToSection('contact')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary"
          >
            <Mail className="w-4 h-4" />
            <span>Contact</span>
          </motion.button>

          <span className="hidden md:block w-px h-8 bg-cream-800/20 mx-2" />

          <motion.a
            href="https://linkedin.com/in/tom-lord"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream-600 hover:text-cream-300 transition-colors text-sm link-underline"
          >
            LinkedIn
          </motion.a>
          <motion.a
            href="https://github.com/tomlord90"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream-600 hover:text-cream-300 transition-colors text-sm link-underline"
          >
            GitHub
          </motion.a>
        </motion.div>

        {/* Stats - Vercel style */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-20 pt-8 border-t border-cream-800/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: 'MedTech', label: 'Healthcare Systems' },
              { value: 'FinTech', label: 'Payment Solutions' },
              { value: 'IoT', label: 'Industrial Systems' },
              { value: 'SaaS', label: 'Enterprise Apps' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + i * 0.1, duration: 0.6 }}
                className="group"
              >
                <div className="font-serif text-2xl md:text-3xl text-cream-300 group-hover:text-terracotta-400 transition-colors">
                  {item.value}
                </div>
                <div className="font-mono text-xs text-cream-700 mt-1 uppercase tracking-wider">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-cream-600 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
