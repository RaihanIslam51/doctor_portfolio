'use client';

import React, { useState, useEffect } from 'react';
import { doctorData } from '@/data/doctorData';
import { HeartPulse, Menu, X, Calendar, Phone } from 'lucide-react';

interface NavbarProps {
  onOpenBookingModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBookingModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Specializations', href: '#specializations' },
    { name: 'Experience', href: '#experience' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['about', 'specializations', 'experience', 'services', 'testimonials', 'appointment', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-sm'
          : 'bg-white/95 backdrop-blur-md py-4 border-b border-[#111827]/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Doctor Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-3 group focus:outline-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-[#0F766E] flex items-center justify-center text-white group-hover:bg-[#0d6b64] transition-colors">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-lg font-bold text-[#111827] leading-snug tracking-tight group-hover:text-[#0F766E] transition-colors">
              {doctorData.name}
            </span>
            <span className="block text-xs font-medium text-[#0F766E]">
              {doctorData.title}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#111827]/[0.03] p-1.5 rounded-full border border-[#111827]/[0.06]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-[#0F766E] shadow-sm font-semibold'
                    : 'text-[#111827]/60 hover:text-[#111827] hover:bg-white/60'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons (Desktop) */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${doctorData.contact.phone.replace(/[^0-9+]/g, '')}`}
            className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#111827]/70 hover:text-[#0F766E] rounded-lg hover:bg-[#0F766E]/[0.05] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{doctorData.contact.phone}</span>
          </a>

          <button
            onClick={onOpenBookingModal}
            className="flex items-center gap-2 bg-[#0F766E] hover:bg-[#0d6b64] text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenBookingModal}
            className="bg-[#0F766E] text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm cursor-pointer"
          >
            Book
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="p-2 rounded-lg text-[#111827] hover:bg-[#111827]/[0.04] focus:outline-hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#111827]/[0.08] px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <div className="py-2 border-b border-[#111827]/[0.06] flex items-center justify-between text-xs text-[#111827]/50 font-medium">
            <span>{doctorData.availabilityStatus}</span>
            <span className="flex items-center gap-1 text-[#0F766E] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#0F766E] pulsing-dot"></span>
              Accepting Patients
            </span>
          </div>

          <div className="grid gap-1 pt-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-3 py-2.5 text-base font-medium text-[#111827] hover:text-[#0F766E] hover:bg-[#0F766E]/[0.04] rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#111827]/[0.06] space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookingModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#0F766E] text-white py-3 rounded-xl text-sm font-semibold shadow-sm cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Now</span>
            </button>

            <a
              href={`tel:${doctorData.contact.phone.replace(/[^0-9+]/g, '')}`}
              className="w-full flex items-center justify-center gap-2 border border-[#111827]/[0.1] text-[#111827] py-2.5 rounded-xl text-xs font-medium hover:bg-[#111827]/[0.02]"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>Call Clinic: {doctorData.contact.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
