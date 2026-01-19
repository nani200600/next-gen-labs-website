"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is this part of the syllabus?",
    answer: "No, our programs are designed to complement the existing curriculum without adding to the academic workload. They focus on practical skills and real-world applications that enhance learning."
  },
  {
    question: "Does this add exam pressure?",
    answer: "Not at all. Our approach is completely free from grades and examinations. We focus on exploration, creativity, and hands-on learning experiences."
  },
  {
    question: "Is it suitable for all schools?",
    answer: "Yes, our programs are designed to be flexible and adaptable to different school environments, sizes, and philosophies. We work closely with each school to customize the implementation."
  },
  {
    question: "How do teachers participate?",
    answer: "Teachers play a central role as guides and mentors. We provide training and resources to help educators facilitate the programs effectively while integrating their expertise."
  }
]

export function FAQ() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Common questions
          </h2>
          <p className="text-muted-foreground">
            Answers to help you understand our approach better.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl bg-card border border-border/50 px-6 data-[state=open]:border-accent/20"
              >
                <AccordionTrigger className="text-left text-foreground hover:no-underline py-5 text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
