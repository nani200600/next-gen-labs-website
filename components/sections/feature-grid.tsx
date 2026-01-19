"use client"

import { motion } from "framer-motion"
import { Cpu, Wrench, Heart, Users, Building, Lightbulb } from "lucide-react"

const features = [
  {
    icon: Cpu,
    title: "AI & Future Technologies",
    description: "Expose students to artificial intelligence, automation, and emerging tech trends."
  },
  {
    icon: Wrench,
    title: "Hands-On Learning",
    description: "Learning by doing — students build projects, not just consume content."
  },
  {
    icon: Heart,
    title: "No Exam Pressure",
    description: "Focus on exploration and creativity, not grades or test scores."
  },
  {
    icon: Users,
    title: "Teacher-Guided Programs",
    description: "Educators lead and mentor, ensuring alignment with school values."
  },
  {
    icon: Building,
    title: "School-Friendly Integration",
    description: "Programs designed to fit seamlessly into existing school schedules."
  },
  {
    icon: Lightbulb,
    title: "Real-World Projects",
    description: "Students work on practical applications that matter beyond the classroom."
  }
]

export function FeatureGrid() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            What makes us different
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our approach is designed to complement traditional education, not compete with it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="group relative h-full p-6 rounded-2xl bg-card backdrop-blur-sm border border-border/50 transition-all duration-300 hover:border-accent/30 hover:shadow-[0_0_40px_rgba(45,212,191,0.08)]">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
