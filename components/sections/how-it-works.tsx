"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    text: "Introduce future tech programs in schools"
  },
  {
    number: "02",
    text: "Students learn by building"
  },
  {
    number: "03",
    text: "Teachers guide and mentor"
  },
  {
    number: "04",
    text: "Schools become future-ready"
  }
]

export function HowItWorks() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            How it works
          </h2>
          <p className="text-muted-foreground">
            A simple, collaborative approach to future-ready education.
          </p>
        </motion.div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="flex items-center gap-6"
            >
              <span className="flex-shrink-0 text-3xl md:text-4xl font-semibold text-accent/40">
                {step.number}
              </span>
              <span className="text-lg md:text-xl text-foreground">
                {step.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
