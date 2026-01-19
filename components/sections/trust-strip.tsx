"use client"

import { motion } from "framer-motion"
import { Building2, GraduationCap, Users, Award } from "lucide-react"

export function TrustStrip() {
  return (
    <section className="relative py-16 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted-foreground text-sm tracking-wide uppercase mb-10">
            Trusted by forward-thinking schools and educators
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
            <div className="flex items-center gap-3 text-muted-foreground/60">
              <Building2 className="w-6 h-6" />
              <span className="text-sm font-medium">Partner Schools</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground/60">
              <GraduationCap className="w-6 h-6" />
              <span className="text-sm font-medium">Educators</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground/60">
              <Users className="w-6 h-6" />
              <span className="text-sm font-medium">Students</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground/60">
              <Award className="w-6 h-6" />
              <span className="text-sm font-medium">Programs</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
