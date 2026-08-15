'use client';

import React, { useState } from 'react';
import { doctorData, ServiceItem } from '@/data/doctorData';
import { Clock, Video, UserCheck, CalendarCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServicesProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Diagnostic & Clinical', 'Prevention', 'Consultation', 'Virtual Care'];

  const filteredServices = selectedCategory === 'All'
    ? doctorData.services
    : doctorData.services.filter(s => s.category.includes(selectedCategory) || selectedCategory.includes(s.category));

  return (
    <section id="services" className="py-20 bg-[#F9FAFB] border-t border-[#111827]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/[0.06] px-3 py-1 rounded-full border border-[#0F766E]/15">
            Consultation Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
            Specialized Medical Services
          </h2>
          <p className="text-[#111827]/60 text-base sm:text-lg">
            Clear, transparent care options tailored for diagnostic evaluation, ongoing management, or preventative wellness.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0F766E] text-white shadow-sm'
                  : 'bg-white text-[#111827]/60 hover:text-[#111827] border border-[#111827]/[0.08] hover:bg-[#111827]/[0.02]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service: ServiceItem, idx: number) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="medical-card rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden"
            >
              {service.popular && (
                <div className="absolute top-0 right-0 bg-[#0F766E] text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                  Popular
                </div>
              )}

              <div className="space-y-4">
                {/* Header Meta */}
                <div className="flex items-center gap-2 text-xs font-medium text-[#111827]/50">
                  <span className="flex items-center gap-1 bg-[#111827]/[0.03] px-2.5 py-1 rounded-md text-[#111827]/70">
                    <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                    {service.duration}
                  </span>

                  <span className={`flex items-center gap-1 px-2.5 py-1 rounded-md ${
                    service.format.includes('Telehealth')
                      ? 'bg-[#0F766E]/[0.05] text-[#0F766E] border border-[#0F766E]/10'
                      : 'bg-[#0F766E]/[0.05] text-[#0F766E] border border-[#0F766E]/10'
                  }`}>
                    {service.format.includes('Telehealth') ? <Video className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                    {service.format}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold text-[#111827] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#111827]/60 leading-relaxed">
                    {service.fullDescription}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-8 pt-4 border-t border-[#111827]/[0.06] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#111827]/40 block font-medium">Estimated Fee</span>
                  <span className="text-xl font-bold text-[#111827]">{service.fee}</span>
                </div>

                <button
                  onClick={() => onSelectServiceForBooking(service.title)}
                  className="flex items-center gap-1.5 bg-[#0F766E]/[0.06] hover:bg-[#0F766E] text-[#0F766E] hover:text-white px-4 py-2 rounded-xl text-xs font-semibold border border-[#0F766E]/15 hover:border-[#0F766E] transition-all cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book Service</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
