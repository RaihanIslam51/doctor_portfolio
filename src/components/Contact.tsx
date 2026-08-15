'use client';

import React from 'react';
import { doctorData } from '@/data/doctorData';
import { MapPin, Phone, Mail, Clock, ExternalLink, ShieldAlert, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white border-t border-[#111827]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/[0.06] px-3 py-1 rounded-full border border-[#0F766E]/15">
            Clinic Location & Hours
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
            Get in Touch & Visit the Clinic
          </h2>
          <p className="text-[#111827]/60 text-base sm:text-lg">
            Located in the heart of Dhanmondi, Dhaka&apos;s medical hub with accessible patient parking and telehealth support.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Clinic Information Cards (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Main Contact Card */}
            <div className="medical-card p-6 rounded-2xl space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-[#111827]">{doctorData.contact.clinicName}</h3>
                <p className="text-xs text-[#0F766E] font-medium">Department of Cardiovascular & Internal Medicine</p>
              </div>

              <div className="space-y-4 text-sm text-[#111827]/60">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#0F766E]/[0.06] text-[#0F766E] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#111827] block">Address:</span>
                    <span>{doctorData.contact.address.street}</span>
                    <span className="block text-xs text-[#111827]/45">{doctorData.contact.address.building}</span>
                    <span className="block text-xs font-medium text-[#111827]/70">{doctorData.contact.address.cityStateZip}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#0F766E]/[0.06] text-[#0F766E] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#111827] block">Phone & Appointments:</span>
                    <a href={`tel:${doctorData.contact.phone}`} className="text-[#0F766E] hover:underline font-bold">
                      {doctorData.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#0F766E]/[0.06] text-[#0F766E] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#111827] block">Email Inquiries:</span>
                    <a href={`mailto:${doctorData.contact.email}`} className="text-[#0F766E] hover:underline">
                      {doctorData.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Emergency Hotline */}
              <div className="p-4 rounded-xl bg-[#111827]/[0.03] border border-[#111827]/[0.08] flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 text-[#111827]/60 shrink-0" />
                <div className="text-xs">
                  <span className="font-bold text-[#111827] block">Cardiac Emergency Hotline:</span>
                  <span className="text-[#0F766E] font-mono font-bold">{doctorData.contact.emergencyPhone}</span>
                </div>
              </div>
            </div>

            {/* Visiting Hours Table */}
            <div className="medical-card p-6 rounded-2xl space-y-4">
              <h4 className="text-base font-bold text-[#111827] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0F766E]" />
                <span>Weekly Consultation Schedule</span>
              </h4>

              <div className="divide-y divide-[#111827]/[0.06] text-xs">
                {doctorData.contact.hours.map((h, hIdx) => (
                  <div key={hIdx} className="py-2.5 flex items-center justify-between">
                    <span className="font-medium text-[#111827]/70">{h.day}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#111827]/55">{h.hours}</span>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        h.status === 'Open' ? 'bg-[#0F766E]/[0.06] text-[#0F766E] border border-[#0F766E]/15' :
                        h.status === 'Limited' ? 'bg-[#111827]/[0.04] text-[#111827]/60 border border-[#111827]/[0.08]' :
                        'bg-[#111827]/[0.03] text-[#111827]/40'
                      }`}>
                        {h.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Map Area (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="medical-card rounded-2xl p-4 overflow-hidden space-y-3">
              <div className="flex items-center justify-between px-2 pt-1">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-[#0F766E]" />
                  <span className="text-sm font-bold text-[#111827]">Clinic Map & Directions</span>
                </div>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(doctorData.contact.clinicName + ' ' + doctorData.contact.address.cityStateZip)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:text-[#0d6b64]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Map Embed */}
              <div className="relative w-full h-[380px] rounded-xl overflow-hidden bg-[#F9FAFB] border border-[#111827]/[0.06]">
                <iframe
                  title="Clinic Google Maps Location"
                  src={doctorData.contact.address.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Social Links */}
            <div className="p-5 rounded-2xl bg-[#F9FAFB] border border-[#111827]/[0.06] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider">Professional Profiles</h4>
                <p className="text-xs text-[#111827]/50">View medical publications & research profiles.</p>
              </div>

              <div className="flex items-center gap-2">
                {doctorData.contact.socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-white border border-[#111827]/[0.08] rounded-lg text-xs font-semibold text-[#111827]/70 hover:text-[#0F766E] hover:border-[#0F766E]/30 transition-colors"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
