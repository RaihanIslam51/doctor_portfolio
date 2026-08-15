'use client';

import React from 'react';
import { Calendar } from 'lucide-react';

interface FloatingMobileCTAProps {
  onOpenBookingModal: () => void;
}

export const FloatingMobileCTA: React.FC<FloatingMobileCTAProps> = ({ onOpenBookingModal }) => {
  return (
    <div className="fixed bottom-5 right-5 z-40 lg:hidden">
      <button
        onClick={onOpenBookingModal}
        className="flex items-center gap-2 bg-[#0F766E] hover:bg-[#0d6b64] text-white px-5 py-3.5 rounded-full shadow-2xl font-bold text-sm border border-[#0F766E]/50 backdrop-blur-md active:scale-95 transition-all cursor-pointer"
        aria-label="Book Appointment Floating CTA"
      >
        <Calendar className="w-5 h-5" />
        <span>Book Appointment</span>
      </button>
    </div>
  );
};
