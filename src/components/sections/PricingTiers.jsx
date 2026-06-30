import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const PricingTiers = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const scrollToForm = () => {
    const form = document.getElementById('signup-form')
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const memberFeatures = [
    'Welcome, onboarding & community orientation',
    'Community feed + open conversations',
    'Events Calendar (public events & CEU invitations)',
    'Consultation opportunities + community updates',
    'Resource Room (public compliance resources)'
  ]

  const advisorFeatures = [
    'Open Bed Alerts (placement opportunities as they happen)',
    'Full community feed + direct communication with AFH providers',
    'Access to all Open Bed events',
    'Early visibility into available beds before broad outreach',
    'Network with vetted providers and healthcare partners'
  ]

  const fullFeatures = [
    'Placement Readiness Toolkit (checklist, positioning & tour prep)',
    'Real-time placement alerts with care needs + timelines',
    'Early bed visibility before broad outreach',
    'Strategic growth conversations (staffing, capacity & systems)',
    'Power Partners Network (live sessions, replays & referral alignment)'
  ]

  const checkIcon = (color = 'text-[#c66b4d]') => (
    <svg className={`w-5 h-5 ${color} mt-0.5 flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
    </svg>
  )

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 px-6 md:px-8 lg:px-12 bg-white"
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 }}
          }}
        >
          <motion.h2
            id="pricing-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 md:mb-8 text-[#2B3210]"
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" }}
            }}
          >
            Choose Your Access
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-[#505431] font-light"
            variants={{
              hidden: { opacity: 0, y: 6 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" }}
            }}
          >
            Join Oregon's most connected AFH community
          </motion.p>
        </motion.div>

        {/* Three-column pricing grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 }}
          }}
        >

          {/* CORE ACCESS — Card 1 */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
            whileHover={{ y: -2, transition: { duration: 0.25 } }}
            className="relative group"
          >
            <div className="relative bg-[#f7faf8] rounded-3xl p-6 md:p-8 shadow-md border-2 border-[#5a7969]/30 hover:border-[#5a7969]/60 transition-all duration-300 h-full flex flex-col">

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5a7969]/20 mb-5 self-start">
                <div className="w-2 h-2 rounded-full bg-[#5a7969]" />
                <span className="text-xs font-semibold tracking-wider uppercase text-[#5a7969]">Member</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-serif mb-1 text-[#2B3210]">Core Access</h3>
              <p className="text-xs font-semibold tracking-widest text-[#5a7969] uppercase mb-3">Start Here. Stay Informed. Stay Connected.</p>
              <p className="text-sm text-[#505431]/75 leading-relaxed mb-5">Foundational community access for AFH providers. Stay informed, connected, and resourced from day one.</p>

              <div className="flex items-baseline gap-1.5 mb-6">
                <span className="text-5xl md:text-6xl font-bold text-[#5a7969]">$47</span>
                <span className="text-base text-[#505431]/50 font-light">/mo</span>
              </div>

              <ul className="space-y-3">
                {memberFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#505431]">
                    {checkIcon('text-[#5a7969]')}
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <p className="text-xs italic text-[#505431]/60 mb-5 leading-relaxed">Core is informational. Foundation first.</p>
                <motion.button
                  className="w-full py-3.5 bg-[#5a7969] text-white rounded-2xl font-medium text-base hover:bg-[#4a6858] transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-[#5a7969]/30"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={scrollToForm}
                >
                  Get Started
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* ADVISOR ACCESS — Card 2 */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
            whileHover={{ y: -2, transition: { duration: 0.25 } }}
            className="relative group"
          >
            <div className="relative bg-white rounded-3xl p-6 md:p-8 shadow-lg border-2 border-[#5a7969]/30 hover:border-[#c66b4d]/50 transition-all duration-300 h-full flex flex-col">

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5a7969]/20 mb-5 self-start">
                <div className="w-2 h-2 rounded-full bg-[#505431]" />
                <span className="text-xs font-semibold tracking-wider uppercase text-[#505431]">Senior Advisor</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-serif mb-1 text-[#2B3210]">Advisor Access</h3>
              <p className="text-xs font-semibold tracking-widest text-[#c66b4d] uppercase mb-3">Stay Connected. Stay Visible. Stay Placing.</p>
              <p className="text-sm text-[#505431]/75 leading-relaxed mb-5">Built for Senior Advisors who need real-time access, real opportunities, and real connection inside the network.</p>

              <div className="flex items-baseline gap-1.5 mb-6">
                <span className="text-5xl md:text-6xl font-bold text-[#c66b4d]">$47</span>
                <span className="text-base text-[#505431]/50 font-light">/mo</span>
              </div>

              <ul className="space-y-3">
                {advisorFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#505431]">
                    {checkIcon('text-[#c66b4d]')}
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <p className="text-xs italic text-[#505431]/60 mb-5 leading-relaxed">This is where advisors stop chasing… and start placing with partnership and precision.</p>
                <motion.button
                  className="w-full py-3.5 bg-[#2B3210] text-white rounded-2xl font-medium text-base hover:bg-[#1a1d0a] transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-[#2B3210]/30"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={scrollToForm}
                >
                  Get Started
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* FULL ACCESS — Card 3 (Featured) */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
            whileHover={{ y: -2, transition: { duration: 0.25 } }}
            className="relative group"
          >
            <div className="relative bg-gradient-to-br from-[#c66b4d] to-[#b55a3d] rounded-3xl p-6 md:p-8 text-white shadow-xl h-full flex flex-col">

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm mb-5 self-start">
                <div className="w-2 h-2 rounded-full bg-white" />
                <span className="text-xs font-semibold tracking-wider uppercase">Priority</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-serif mb-1">Full Access</h3>
              <p className="text-xs font-semibold tracking-widest uppercase text-white/70 mb-3">Get seen first. Fill beds faster. Stay ahead.</p>
              <p className="text-sm text-white/80 leading-relaxed mb-5">Built for providers who want priority exposure, placements, business growth and a competitive edge inside a high-performing network.</p>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl md:text-6xl font-bold">$147</span>
                <span className="text-base text-white/60 font-light">/mo</span>
              </div>

              <ul className="space-y-3">
                {fullFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    {checkIcon('opacity-90')}
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <p className="text-xs italic text-white/60 mb-5 leading-relaxed">This is where top providers get seen first, operate at elevated standards, and gain priority access to growth.</p>
                <motion.button
                  className="w-full py-3.5 bg-white text-[#c66b4d] rounded-2xl font-semibold text-base hover:bg-white/90 transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-white/30"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={scrollToForm}
                >
                  Get Started
                </motion.button>
              </div>
            </div>
          </motion.div>

        </motion.div>

        {/* Disclaimer */}
        <motion.p
          className="text-center mt-12 text-base text-[#505431]/70 italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.5, ease: "easeOut" }}
        >
          *Proximity &amp; readiness, not pay-to-play
        </motion.p>

      </div>
    </section>
  )
}

export default PricingTiers
