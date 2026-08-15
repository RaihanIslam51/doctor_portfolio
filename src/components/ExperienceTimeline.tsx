'use client';

import React, { useState } from 'react';
import { doctorData, ExperienceItem } from '@/data/doctorData';
import { GraduationCap, Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const ExperienceTimeline: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'experience' | 'education'>('all');

  const filteredTimeline = doctorData.timeline.filter(item => {
    if (activeTab === 'all') return true;
    return item.type === activeTab;
  });

  return (
    <section id="experience" className="py-20 bg-white border-t border-[#111827]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/[0.06] px-3 py-1 rounded-full border border-[#0F766E]/15">
            Qualifications & Career
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
            Experience & Education Timeline
          </h2>
          <p className="text-[#111827]/60 text-base sm:text-lg">
            A track record of continuous clinical leadership, fellowship training, and academic achievement at leading medical institutions.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-[#111827]/[0.03] p-1.5 rounded-xl border border-[#111827]/[0.06] inline-flex gap-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-[#111827]/60 hover:text-[#111827]'
              }`}
            >
              All Records ({doctorData.timeline.length})
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'experience'
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-[#111827]/60 hover:text-[#111827]'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Medical Appointments</span>
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'education'
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-[#111827]/60 hover:text-[#111827]'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Degrees & Fellowships</span>
            </button>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-[#0F766E]/20 space-y-10">
          {filteredTimeline.map((item: ExperienceItem, idx: number) => {
            const isEdu = item.type === 'education';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative group"
              >
                {/* Timeline Connector Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-[#0F766E] bg-white flex items-center justify-center shadow-sm text-[#0F766E] transition-colors">
                  {isEdu ? <GraduationCap className="w-3.5 h-3.5" /> : <Briefcase className="w-3.5 h-3.5" />}
                </div>

                {/* Timeline Card */}
                <div className="medical-card p-6 rounded-2xl space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]/50 bg-[#111827]/[0.03] px-3 py-1 rounded-full">
                      <Calendar className="w-3.5 h-3.5 text-[#0F766E]" />
                      <span>{item.period}</span>
                    </div>

                    {item.badge && (
                      <span className="text-xs font-bold text-[#0F766E] bg-[#0F766E]/[0.06] px-3 py-1 rounded-full border border-[#0F766E]/15">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#111827] group-hover:text-[#0F766E] transition-colors">
                      {item.role}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#111827]/60 mt-1">
                      <span className="text-[#0F766E] font-semibold">{item.institution}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-[#111827]/50 text-xs">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#111827]/60 leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <div className="pt-2 space-y-1.5 border-t border-[#111827]/[0.06]">
                      {item.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2 text-xs font-medium text-[#111827]/70">
                          <CheckCircle className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
