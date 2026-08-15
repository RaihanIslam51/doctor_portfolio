'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Specializations } from '@/components/Specializations';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { Services } from '@/components/Services';
import { Statistics } from '@/components/Statistics';
import { Testimonials } from '@/components/Testimonials';
import { AppointmentBooking } from '@/components/AppointmentBooking';
import { AppointmentModal } from '@/components/AppointmentModal';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingMobileCTA } from '@/components/FloatingMobileCTA';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenBookingModal = (serviceTitle?: string) => {
    setSelectedService(serviceTitle);
    setIsModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsModalOpen(false);
    setSelectedService(undefined);
  };

  return (
    <main className="min-h-screen bg-white text-[#111827]">
      {/* Sticky Header */}
      <Navbar onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* Hero Section */}
      <Hero onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* About the Doctor */}
      <About />

      {/* Core Specializations */}
      <Specializations onSelectSpecialization={(title) => handleOpenBookingModal(title)} />

      {/* Experience & Education Vertical Timeline */}
      <ExperienceTimeline />

      {/* Services & Fees */}
      <Services onSelectServiceForBooking={(serviceTitle) => handleOpenBookingModal(serviceTitle)} />

      {/* Statistics Section */}
      <Statistics />

      {/* Patient Testimonials */}
      <Testimonials />

      {/* Inline Appointment Booking Section */}
      <AppointmentBooking initialService={selectedService} />

      {/* Contact & Map */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Floating CTA (Mobile Only) */}
      <FloatingMobileCTA onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* Pop-up Booking Modal */}
      <AppointmentModal
        isOpen={isModalOpen}
        onClose={handleCloseBookingModal}
        selectedService={selectedService}
      />
    </main>
  );
}
