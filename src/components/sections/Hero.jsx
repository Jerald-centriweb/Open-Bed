import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import RotatingLogo from '../ui/RotatingLogo'

const Hero = () => {
  const containerRef = useRef(null)

  // Use window scroll for parallax
  const { scrollY } = useScroll()

  // Layered parallax — top elements move faster & fade earlier, creating depth
  const logoY = useTransform(scrollY, [0, 600], [0, -80])
  const logoScale = useTransform(scrollY, [0, 400], [1, 0.85])
  const logoOpacity = useTransform(scrollY, [0, 500], [1, 0])

  const taglineY = useTransform(scrollY, [0, 400], [0, -40])
  const taglineOpacity = useTransform(scrollY, [100, 400], [1, 0])

  const yText = useTransform(scrollY, [0, 500], [0, -100], { clamp: false })
  const headingScale = useTransform(scrollY, [0, 500], [1, 0.95])

  const descY = useTransform(scrollY, [0, 500], [0, -30])
  const descOpacity = useTransform(scrollY, [150, 450], [1, 0])

  const badgeOpacity = useTransform(scrollY, [200, 500], [1, 0])

  const hintOpacity = useTransform(scrollY, [0, 100], [1, 0])

  const scrollToForm = () => {
    const form = document.getElementById('signup-form')
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-8 lg:px-12 overflow-hidden"
      style={{ backgroundColor: '#FBF8EF' }}
      aria-label="Hero section"
    >
      {/* Minimal background - very subtle */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(175, 191, 190, 0.02) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Main content container - Centered, clean hierarchy */}
      <div className="relative z-20 w-full max-w-4xl mx-auto text-center px-4">

        {/* Logo — entrance wrapper + scroll transforms */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          aria-hidden="true"
        >
          <motion.div
            className="flex justify-center mb-6 md:mb-8"
            style={{ y: logoY, scale: logoScale, opacity: logoOpacity }}
          >
            <RotatingLogo size="medium" className="max-w-[200px] md:max-w-[220px]" />
          </motion.div>
        </motion.div>

        {/* Tagline — entrance + scroll fade/slide */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
        >
          <motion.div
            className="mb-6 md:mb-8"
            style={{ y: taglineY, opacity: taglineOpacity }}
          >
            <p className="text-sm md:text-base lg:text-lg text-[#505431] font-medium tracking-[0.25em] uppercase">
              Connect. Collaborate. Grow.
            </p>
          </motion.div>
        </motion.div>

        {/* Main heading — entrance + enhanced parallax + subtle scale */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <motion.div
            className="mb-8 md:mb-10"
            style={{ y: yText, scale: headingScale }}
          >
            <h1
              className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-serif leading-[0.95] tracking-tight font-bold"
              style={{ color: '#283210', fontFeatureSettings: '"liga" 1', textRendering: 'optimizeLegibility' }}
            >
              Open Bed
            </h1>
          </motion.div>
        </motion.div>

        {/* Description — entrance + gentle parallax + fade */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          <motion.div
            className="mb-10 md:mb-12 max-w-3xl mx-auto"
            style={{ y: descY, opacity: descOpacity }}
          >
            <p className="text-lg md:text-xl lg:text-2xl text-[#505431] font-normal leading-relaxed">
              A welcoming community for Adult Family Home providers across Oregon.
            </p>
          </motion.div>
        </motion.div>

        {/* Trust line — entrance + fade on scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.4, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#5a7969]/20 text-[#505431] text-sm shadow-sm"
            style={{ opacity: badgeOpacity }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c66b4d]" aria-hidden="true" />
            <span>Built with care and experience</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle scroll hint — fades out first on scroll */}
      <motion.div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.4, ease: "easeOut" }}
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ opacity: hintOpacity }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-[#5a7969]" aria-hidden="true">
            <path d="M12 5 v10 M8 11 l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </motion.div>
      </motion.div>

    </section>
  )
}

export default Hero
