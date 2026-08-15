'use client';

import React from 'react';
import { doctorData, TestimonialItem } from '@/data/doctorData';
import { Star, ShieldCheck, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#F9FAFB] border-t border-[#111827]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/[0.06] px-3 py-1 rounded-full border border-[#0F766E]/15">
            Patient Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
            Trusted by Thousands of Patients
          </h2>
          <p className="text-[#111827]/60 text-base sm:text-lg">
            Read verified reviews and experiences from individuals who have entrusted their cardiovascular health to Dr. Wright.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {doctorData.testimonials.map((item: TestimonialItem, idx: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="medical-card rounded-2xl p-7 flex flex-col justify-between space-y-6 relative"
            >
              <div className="space-y-4">
                {/* Rating Stars & Verification */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, sIdx) => (
                      <Star key={sIdx} className="w-4 h-4 text-[#0F766E] fill-[#0F766E]" />
                    ))}
                  </div>

                  {item.verified && (
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[#0F766E] bg-[#0F766E]/[0.06] px-2.5 py-0.5 rounded-full border border-[#0F766E]/15">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified Patient</span>
                    </div>
                  )}
                </div>

                {/* Quote Content */}
                <div className="relative">
                  <Quote className="w-8 h-8 text-[#0F766E]/10 absolute -top-3 -left-2 -z-0" />
                  <p className="text-[#111827]/70 leading-relaxed text-base italic relative z-10">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Patient Identity Footer */}
              <div className="pt-4 border-t border-[#111827]/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0F766E]/[0.08] border border-[#0F766E]/15 flex items-center justify-center text-[#0F766E] font-bold text-sm">
                    {item.patientName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111827]">{item.patientName}</h4>
                    <p className="text-xs text-[#111827]/50">{item.patientRole}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block text-[11px] font-medium text-[#0F766E] bg-[#0F766E]/[0.06] px-2.5 py-0.5 rounded-md border border-[#0F766E]/10">
                    {item.treatment}
                  </span>
                  <span className="block text-[10px] text-[#111827]/40 mt-0.5">{item.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating Summary Callout */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-white border border-[#111827]/[0.06] max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex text-[#0F766E]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#0F766E]" />
              ))}
            </div>
            <span className="text-xl font-bold text-[#111827]">{doctorData.satisfactionRate}</span>
          </div>
          <span className="hidden sm:inline text-[#111827]/15">|</span>
          <p className="text-xs text-[#111827]/60">
            Based on over <span className="font-semibold text-[#111827]">{doctorData.totalPatientsCount}</span> patient satisfaction surveys and verified peer evaluations.
          </p>
        </div>

      </div>
    </section>
  );
};
