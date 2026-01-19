"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#2dd4bf]/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6 text-balance"
        >
          Let&apos;s make your school future-ready.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Partner with Next Gen Labs to give your students meaningful exposure to AI and emerging technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button
            size="lg"
            className="bg-foreground text-background hover:bg-foreground/90 px-8 py-6 text-base font-medium rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(45,212,191,0.3)]"
            asChild
          >
            <a href="#contact">Contact Next Gen Labs</a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
