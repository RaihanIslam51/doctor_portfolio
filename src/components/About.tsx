'use client';

import React from 'react';
import Image from 'next/image';
import { doctorData } from '@/data/doctorData';
import { ShieldCheck, HeartPulse, Stethoscope, GraduationCap, CheckCircle2, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const getPhilosophyIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#0F766E]" />;
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6 text-[#0F766E]" />;
      case 'Stethoscope':
        return <Stethoscope className="w-6 h-6 text-[#0F766E]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#0F766E]" />;
    }
  };

  return (
    <section id="about" className="py-20 bg-white border-t border-[#111827]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/[0.06] px-3 py-1 rounded-full border border-[#0F766E]/15">
            About the Doctor
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
            Compassionate Medical Excellence Rooted in Science
          </h2>
          <p className="text-[#111827]/60 text-base sm:text-lg">
            Dedicated to empowering patients through thorough diagnostics, empathetic listening, and personalized cardiac care plans.
          </p>
        </div>

        {/* Bio & Philosophy Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Bio Text Column (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#111827] flex items-center gap-2">
                <span>{doctorData.name}</span>
                <span className="text-sm font-normal text-[#111827]/50">({doctorData.qualifications})</span>
              </h3>

              {doctorData.fullBio.map((paragraph, idx) => (
                <p key={idx} className="text-[#111827]/65 leading-relaxed text-base">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Qualifications Summary Box */}
            <div className="p-5 rounded-2xl bg-[#F9FAFB] border border-[#111827]/[0.06] space-y-3">
              <h4 className="text-sm font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#0F766E]" />
                <span>Academic & Professional Credentials</span>
              </h4>

              <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#111827]/75">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <span>MBBS - Dhaka Medical College</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <span>MD & FCPS - NICVD / BCPS</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <span>Fellow, Amer. College Cardiology</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <span>Certified Non-Invasive Cardiac Imaging</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Clinic Photo & Philosophy Pillars (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Clinic Ambiance Image */}
            <div className="relative h-64 rounded-2xl overflow-hidden border border-[#111827]/[0.06] shadow-sm group">
              <Image
                src={doctorData.clinicImage}
                alt="Clinic Interior Consultation Room"
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/60 via-[#111827]/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-white/80" />
                  <span className="text-xs font-semibold">{doctorData.contact.clinicName}</span>
                </div>
                <span className="text-[11px] bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-md">Dhaka, Bangladesh</span>
              </div>
            </div>

            {/* Philosophy Title */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#111827]">
                {doctorData.philosophy.title}
              </h3>

              <div className="space-y-3">
                {doctorData.philosophy.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-[#111827]/[0.06] bg-white hover:border-[#0F766E]/30 transition-colors flex gap-4 items-start"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0F766E]/[0.06] flex items-center justify-center shrink-0">
                      {getPhilosophyIcon(pillar.icon)}
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-sm font-bold text-[#111827]">{pillar.title}</h4>
                      <p className="text-xs text-[#111827]/55 leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
