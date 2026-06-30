import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const FormSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  useEffect(() => {
    const initForm = () => {
      if (typeof window !== 'undefined' && window.fd) {
        window.fd('form', {
          formId: '69b0632898c417c177fd8462',
          containerEl: '#fd-form-69b0632898c417c177fd8462'
        })
      } else {
        setTimeout(initForm, 100)
      }
    }
    initForm()
  }, [isInView])

  return (
    <section
      id="signup-form"
      ref={ref}
      className="relative py-12 md:py-14 px-6 md:px-8 lg:px-12 bg-white"
      aria-labelledby="form-heading"
    >
      <div className="max-w-4xl mx-auto">

        {/* Header - warm and inviting */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <motion.h2
            id="form-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 md:mb-8 text-[#2B3210] leading-tight"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Let's start a conversation
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-[#505431] leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
          >
            We'd love to learn more about you and how we can support your work. No pressure, just genuine connection.
          </motion.p>
        </motion.div>

        {/* Form - Flodesk embed */}
        <motion.div
          className="relative rounded-xl overflow-hidden"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div id="fd-form-69b0632898c417c177fd8462" />
        </motion.div>

        {/* Trust note */}
        <motion.p
          className="text-center mt-10 text-base md:text-lg text-[#505431]/70"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
        >
          We respect your privacy. Your information stays with us.
        </motion.p>

      </div>
    </section>
  )
}

export default FormSection
