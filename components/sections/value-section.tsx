"use client"

import { motion } from "framer-motion"

export function ValueSection() {
  return (
    <section className="relative py-32 md:py-40">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-8 text-balance"
        >
          Preparing students for the future — the right way
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-4 text-muted-foreground text-lg md:text-xl leading-relaxed"
        >
          <p>Skills over marks.</p>
          <p>Real-world exposure.</p>
          <p>Confidence and clarity.</p>
        </motion.div>
      </div>
    </section>
  )
}
