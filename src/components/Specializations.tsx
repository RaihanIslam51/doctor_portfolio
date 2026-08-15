'use client';

import React from 'react';
import { doctorData, Specialization } from '@/data/doctorData';
import { HeartPulse, Stethoscope, Activity, ShieldCheck, ClipboardCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface SpecializationsProps {
  onSelectSpecialization?: (title: string) => void;
}

export const Specializations: React.FC<SpecializationsProps> = ({ onSelectSpecialization }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6 text-[#0F766E]" />;
      case 'Stethoscope':
        return <Stethoscope className="w-6 h-6 text-[#0F766E]" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-[#0F766E]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#0F766E]" />;
      case 'ClipboardCheck':
        return <ClipboardCheck className="w-6 h-6 text-[#0F766E]" />;
      default:
        return <HeartPulse className="w-6 h-6 text-[#0F766E]" />;
    }
  };

  return (
    <section id="specializations" className="py-20 bg-[#F9FAFB] border-t border-[#111827]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/[0.06] px-3 py-1 rounded-full border border-[#0F766E]/15">
            Medical Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
            Core Clinical Specializations
          </h2>
          <p className="text-[#111827]/60 text-base sm:text-lg">
            Providing evidence-based assessment, precision diagnostics, and targeted therapies across key cardiac and internal medicine fields.
          </p>
        </div>

        {/* Specialization Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctorData.specializations.map((spec: Specialization, index: number) => (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="medical-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#0F766E]/[0.06] border border-[#0F766E]/10 flex items-center justify-center">
                    {getIcon(spec.iconName)}
                  </div>
                  <span className="text-[11px] font-semibold text-[#111827]/50 bg-[#111827]/[0.04] px-2.5 py-1 rounded-md">
                    {spec.category}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold text-[#111827] mb-2">
                    {spec.title}
                  </h3>
                  <p className="text-sm text-[#111827]/60 leading-relaxed">
                    {spec.description}
                  </p>
                </div>

                {/* Key Points */}
                <div className="pt-2 space-y-2 border-t border-[#111827]/[0.06]">
                  <p className="text-xs font-bold text-[#111827]/70 uppercase tracking-wider">Key Focus Areas:</p>
                  <ul className="space-y-1.5">
                    {spec.detailedPoints.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs text-[#111827]/60">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-[#111827]/[0.06] flex items-center justify-between text-xs">
                <div className="text-[#111827]/50 italic pr-2">
                  <span className="font-semibold text-[#111827]/70 not-italic">Ideal for: </span>
                  {spec.patientFocus.replace('Patients with ', '').replace('Proactive adults ', 'Adults ')}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
