'use client';

import React from 'react';
import { doctorData } from '@/data/doctorData';
import { HeartPulse, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F9FAFB] text-[#111827] pt-16 pb-12 border-t border-[#111827]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#111827]/[0.06]">

          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0F766E] flex items-center justify-center text-white">
                <HeartPulse className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-lg font-bold text-[#111827] leading-snug">
                  {doctorData.name}
                </span>
                <span className="block text-xs font-medium text-[#0F766E]">
                  {doctorData.title}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#111827]/50 leading-relaxed max-w-md">
              {doctorData.shortBio}
            </p>

            <div className="pt-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0F766E] pulsing-dot"></span>
              <span className="text-xs text-[#111827]/60 font-medium">{doctorData.availabilityStatus}</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#111827] uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="text-[#111827]/55 hover:text-[#0F766E] transition-colors">About Dr. Wright</a></li>
              <li><a href="#specializations" className="text-[#111827]/55 hover:text-[#0F766E] transition-colors">Specializations</a></li>
              <li><a href="#experience" className="text-[#111827]/55 hover:text-[#0F766E] transition-colors">Experience & Degrees</a></li>
              <li><a href="#services" className="text-[#111827]/55 hover:text-[#0F766E] transition-colors">Consultation Services</a></li>
              <li><a href="#testimonials" className="text-[#111827]/55 hover:text-[#0F766E] transition-colors">Patient Reviews</a></li>
              <li><a href="#contact" className="text-[#111827]/55 hover:text-[#0F766E] transition-colors">Clinic Map & Contact</a></li>
            </ul>
          </div>

          {/* Specializations Quick List */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#111827] uppercase tracking-wider">Expertise</h4>
            <ul className="space-y-2 text-xs">
              {doctorData.specializations.map((spec) => (
                <li key={spec.id} className="text-[#111827]/50">
                  {spec.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#111827] uppercase tracking-wider">Clinic Address</h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2 text-[#111827]/55">
                <MapPin className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <span>{doctorData.contact.address.street}, {doctorData.contact.address.cityStateZip}</span>
              </p>
              <p className="flex items-center gap-2 text-[#111827]/55">
                <Phone className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span>{doctorData.contact.phone}</span>
              </p>
              <p className="flex items-center gap-2 text-[#111827]/55">
                <Mail className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span>{doctorData.contact.email}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Medical Disclaimer Banner */}
        <div className="py-6 border-b border-[#111827]/[0.06] text-[11px] text-[#111827]/40 leading-relaxed space-y-1">
          <p className="font-bold text-[#111827]/50">Medical Disclaimer Notice:</p>
          <p>
            The medical information presented on this portfolio site is provided for general educational purposes only. Transmission or receipt of information does not create a doctor-patient relationship. Patients should always seek the advice of a qualified physician for any specific medical condition or emergency.
          </p>
        </div>

        {/* Bottom Copyright & Scroll Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#111827]/45">
          <p>&copy; {new Date().getFullYear()} {doctorData.name}. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#111827]/50 hover:text-[#0F766E] transition-colors cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-[#111827]/[0.08]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
