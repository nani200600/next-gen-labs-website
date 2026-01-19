"use client"

import { motion } from "framer-motion"

export function PhilosophyQuote() {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#2dd4bf]/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <p className="text-2xl md:text-4xl lg:text-5xl font-medium text-foreground leading-tight tracking-tight">
            <span className="text-muted-foreground">&quot;</span>
            Students are more than marks.
            <br />
            They are thinkers, builders, and problem-solvers.
            <span className="text-muted-foreground">&quot;</span>
          </p>
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 text-sm text-muted-foreground tracking-wide uppercase"
        >
          Next Gen Labs Philosophy
        </motion.p>
      </div>
    </section>
  )
}
