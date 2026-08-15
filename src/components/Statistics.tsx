'use client';

import React from 'react';
import { doctorData } from '@/data/doctorData';
import { Users, Award, Star, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const Statistics: React.FC = () => {
  const stats = [
    {
      value: `${doctorData.experienceYears}+`,
      label: 'Years of Clinical Experience',
      icon: <Clock className="w-7 h-7" />,
    },
    {
      value: doctorData.totalPatientsCount,
      label: 'Patients Successfully Treated',
      icon: <Users className="w-7 h-7" />,
    },
    {
      value: doctorData.satisfactionRate,
      label: 'Patient Satisfaction Rate',
      icon: <Star className="w-7 h-7" />,
    },
    {
      value: '14+',
      label: 'Peer-Reviewed Publications',
      icon: <Award className="w-7 h-7" />,
    },
  ];

  return (
    <section className="py-16 bg-white border-t border-[#111827]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="text-center p-6 rounded-2xl border border-[#111827]/[0.06] bg-white hover:border-[#0F766E]/20 transition-colors group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#0F766E]/[0.06] text-[#0F766E] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#0F766E]/10 transition-colors">
                {stat.icon}
              </div>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-[#111827]/50 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
