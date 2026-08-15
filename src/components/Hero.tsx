'use client';

import React from 'react';
import Image from 'next/image';
import { doctorData } from '@/data/doctorData';
import { Calendar, User, ShieldCheck, Award, Star, ArrowRight, HeartPulse } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onOpenBookingModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBookingModal }) => {
  const handleScrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      const offsetTop = aboutSection.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-white">
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#11182708_1px,transparent_1px),linear-gradient(to_bottom,#11182708_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#0F766E]/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#0F766E]/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Hero Content Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#0F766E]/20 shadow-sm text-xs font-medium text-[#111827]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F766E]/60 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0F766E]"></span>
              </span>
              <span className="text-[#0F766E] font-semibold">{doctorData.availabilityStatus}</span>
              <span className="text-[#111827]/20">•</span>
              <span className="text-[#111827]/50">In-Person & Telehealth</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111827] tracking-tight leading-[1.12]">
                Advanced Cardiac & <br className="hidden sm:block" />
                <span className="text-[#0F766E]">
                  Internal Healthcare
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#111827] pt-1 flex items-center gap-2">
                <span>{doctorData.name}</span>
                <span className="text-[#111827]/20 font-normal">|</span>
                <span className="text-[#111827]/60 text-base font-normal">{doctorData.title}</span>
              </p>
            </div>

            {/* Intro Paragraph */}
            <p className="text-base sm:text-lg text-[#111827]/60 leading-relaxed max-w-2xl">
              {doctorData.shortBio}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenBookingModal}
                className="flex items-center justify-center gap-2.5 bg-[#0F766E] hover:bg-[#0d6b64] text-white px-7 py-3.5 rounded-xl text-base font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book an Appointment</span>
              </button>

              <a
                href="#about"
                onClick={handleScrollToAbout}
                className="flex items-center justify-center gap-2 bg-white hover:bg-[#111827]/[0.02] text-[#111827] border border-[#111827]/[0.12] hover:border-[#111827]/20 px-6 py-3.5 rounded-xl text-base font-semibold transition-all cursor-pointer"
              >
                <User className="w-4 h-4 text-[#0F766E]" />
                <span>View Profile</span>
                <ArrowRight className="w-4 h-4 text-[#111827]/30" />
              </a>
            </div>

            {/* Trust Markers */}
            <div className="pt-6 border-t border-[#111827]/[0.06] grid grid-cols-3 gap-4 max-w-xl">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1 text-[#111827] font-bold text-xl sm:text-2xl">
                  <span>{doctorData.experienceYears}+</span>
                  <span className="text-[#0F766E] text-sm">Yrs</span>
                </div>
                <p className="text-xs text-[#111827]/50 font-medium">Clinical Experience</p>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-1 text-[#111827] font-bold text-xl sm:text-2xl">
                  <span>{doctorData.totalPatientsCount}</span>
                </div>
                <p className="text-xs text-[#111827]/50 font-medium">Patients Treated</p>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-1 text-[#111827] font-bold text-xl sm:text-2xl">
                  <Star className="w-4 h-4 text-[#0F766E] fill-[#0F766E]" />
                  <span>{doctorData.satisfactionRate}</span>
                </div>
                <p className="text-xs text-[#111827]/50 font-medium">Patient Rating</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Image Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-2 bg-[#0F766E]/[0.08] rounded-3xl blur-xl" />

              <div className="relative bg-white p-3 rounded-3xl shadow-xl border border-[#111827]/[0.06] overflow-hidden">
                <div className="relative h-[420px] sm:h-[460px] w-full rounded-2xl overflow-hidden bg-[#F9FAFB]">
                  <Image
                    src={doctorData.avatarUrl}
                    alt={doctorData.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover object-top hover:scale-[1.03] transition-transform duration-500"
                  />

                  {/* Floating Doctor Certification Badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-[#111827]/[0.08] shadow-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#111827]">DMC & NICVD Trained MD</p>
                        <p className="text-[11px] text-[#111827]/50">Senior Consultant Cardiologist</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#0F766E] bg-[#0F766E]/[0.06] px-2.5 py-1 rounded-md border border-[#0F766E]/15">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stat Pill (Top Right) */}
              <div className="absolute -top-3 -right-3 bg-white p-3 rounded-2xl shadow-lg border border-[#111827]/[0.08] items-center gap-2.5 hidden sm:flex">
                <div className="w-8 h-8 rounded-full bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
                  <HeartPulse className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">99.2% Positive</p>
                  <p className="text-[10px] text-[#111827]/50">Patient Feedback</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
