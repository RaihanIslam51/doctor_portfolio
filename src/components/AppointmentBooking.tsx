'use client';

import React, { useState, useEffect } from 'react';
import { doctorData } from '@/data/doctorData';
import { Calendar, Clock, User, Mail, Phone, ShieldCheck, Video, MapPin, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface AppointmentBookingProps {
  initialService?: string;
  onSuccessClose?: () => void;
}

export const AppointmentBooking: React.FC<AppointmentBookingProps> = ({ initialService, onSuccessClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: initialService || doctorData.services[0].title,
    consultationType: 'In-Person',
    preferredDate: '',
    preferredTime: '09:00 AM',
    reason: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a valid contact phone number';
    }
    if (!formData.preferredDate) newErrors.preferredDate = 'Please select a preferred date';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const randomCode = 'WRIGHT-APT-' + Math.floor(100000 + Math.random() * 900000);
      setConfirmationCode(randomCode);
      setBookingConfirmed(true);
    }, 800);
  };

  const handleReset = () => {
    setBookingConfirmed(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      service: doctorData.services[0].title,
      consultationType: 'In-Person',
      preferredDate: '',
      preferredTime: '09:00 AM',
      reason: '',
    });
    setErrors({});
    if (onSuccessClose) onSuccessClose();
  };

  return (
    <section id="appointment" className="py-20 bg-[#0F766E] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* Information Column (Left) */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-white/80 bg-white/10 px-3 py-1 rounded-full border border-white/15">
              Online Booking
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-snug">
              Schedule Your Consultation With Dr. Wright
            </h2>

            <p className="text-white/70 text-base leading-relaxed">
              Book a comprehensive cardiac evaluation or virtual consultation. Our clinical patient coordinator will confirm your appointment within 2 business hours.
            </p>

            {/* Quick Highlights */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.08] border border-white/[0.1]">
                <ShieldCheck className="w-5 h-5 text-white/80 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Guaranteed Privacy</h4>
                  <p className="text-xs text-white/60">All medical communications are strictly confidential and HIPAA compliant.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.08] border border-white/[0.1]">
                <Clock className="w-5 h-5 text-white/80 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Flexible Scheduling</h4>
                  <p className="text-xs text-white/60">In-person hospital visits or high-definition telehealth from home.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.08] border border-white/[0.1]">
                <Phone className="w-5 h-5 text-white/80 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Direct Line</h4>
                  <p className="text-xs text-white/60">Prefer booking by phone? Call <span className="text-white font-bold">{doctorData.contact.phone}</span>.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form Box (Right) */}
          <div className="lg:col-span-7">
            <div className="bg-white text-[#111827] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#111827]/[0.06]">

              {!bookingConfirmed ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-[#111827]/[0.06] pb-4">
                    <h3 className="text-xl font-bold text-[#111827]">Patient Details & Time Slot</h3>
                    <p className="text-xs text-[#111827]/50">Please complete all required fields below.</p>
                  </div>

                  {/* Consultation Format Selector */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, consultationType: 'In-Person' })}
                      className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        formData.consultationType === 'In-Person'
                          ? 'bg-[#0F766E] text-white border-[#0F766E] shadow-sm'
                          : 'bg-[#F9FAFB] text-[#111827]/70 border-[#111827]/[0.08] hover:bg-[#111827]/[0.03]'
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                      <span>In-Person Clinic Visit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, consultationType: 'Telehealth' })}
                      className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        formData.consultationType === 'Telehealth'
                          ? 'bg-[#0F766E] text-white border-[#0F766E] shadow-sm'
                          : 'bg-[#F9FAFB] text-[#111827]/70 border-[#111827]/[0.08] hover:bg-[#111827]/[0.03]'
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      <span>Virtual Telehealth</span>
                    </button>
                  </div>

                  {/* Full Name & Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111827]/80 mb-1">
                        Full Name <span className="text-[#0F766E]">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#111827]/30 absolute left-3 top-3" />
                        <input
                          type="text"
                          placeholder="e.g. Sarah Jenkins"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className={`w-full pl-9 pr-3 py-2.5 bg-[#F9FAFB] border text-sm rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] focus:outline-hidden transition-all ${
                            errors.fullName ? 'border-red-400 bg-red-50/30' : 'border-[#111827]/[0.08]'
                          }`}
                        />
                      </div>
                      {errors.fullName && <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3"/>{errors.fullName}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#111827]/80 mb-1">
                        Phone Number <span className="text-[#0F766E]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#111827]/30 absolute left-3 top-3" />
                        <input
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full pl-9 pr-3 py-2.5 bg-[#F9FAFB] border text-sm rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] focus:outline-hidden transition-all ${
                            errors.phone ? 'border-red-400 bg-red-50/30' : 'border-[#111827]/[0.08]'
                          }`}
                        />
                      </div>
                      {errors.phone && <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3"/>{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Email & Service */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111827]/80 mb-1">
                        Email Address <span className="text-[#0F766E]">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#111827]/30 absolute left-3 top-3" />
                        <input
                          type="email"
                          placeholder="sarah@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full pl-9 pr-3 py-2.5 bg-[#F9FAFB] border text-sm rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] focus:outline-hidden transition-all ${
                            errors.email ? 'border-red-400 bg-red-50/30' : 'border-[#111827]/[0.08]'
                          }`}
                        />
                      </div>
                      {errors.email && <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3"/>{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#111827]/80 mb-1">
                        Consultation Service
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3 py-2.5 bg-[#F9FAFB] border border-[#111827]/[0.08] text-sm rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] focus:outline-hidden transition-all text-[#111827]"
                      >
                        {doctorData.services.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title} ({s.fee})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date & Time Slot */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111827]/80 mb-1">
                        Preferred Date <span className="text-[#0F766E]">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-[#111827]/30 absolute left-3 top-3" />
                        <input
                          type="date"
                          min={new Date().toISOString().split('T')[0]}
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className={`w-full pl-9 pr-3 py-2.5 bg-[#F9FAFB] border text-sm rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] focus:outline-hidden transition-all ${
                            errors.preferredDate ? 'border-red-400 bg-red-50/30' : 'border-[#111827]/[0.08]'
                          }`}
                        />
                      </div>
                      {errors.preferredDate && <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3"/>{errors.preferredDate}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#111827]/80 mb-1">
                        Preferred Time Slot
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-3 py-2.5 bg-[#F9FAFB] border border-[#111827]/[0.08] text-sm rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] focus:outline-hidden transition-all text-[#111827]"
                      >
                        <option value="09:00 AM">09:00 AM - Morning Slot</option>
                        <option value="11:00 AM">11:00 AM - Morning Slot</option>
                        <option value="02:00 PM">02:00 PM - Afternoon Slot</option>
                        <option value="04:00 PM">04:00 PM - Afternoon Slot</option>
                      </select>
                    </div>
                  </div>

                  {/* Reason for consultation */}
                  <div>
                    <label className="block text-xs font-bold text-[#111827]/80 mb-1">
                      Reason for Consultation / Medical Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Briefly describe your symptoms or reason for visit..."
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="w-full px-3 py-2 bg-[#F9FAFB] border border-[#111827]/[0.08] text-sm rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] focus:outline-hidden transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#0F766E] hover:bg-[#0d6b64] text-white font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2 text-sm">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Processing Booking Request...
                      </span>
                    ) : (
                      <>
                        <span>Confirm Booking Request</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Success Confirmation State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#0F766E] bg-[#0F766E]/[0.06] px-3 py-1 rounded-full border border-[#0F766E]/15 uppercase tracking-wider">
                      Appointment Requested
                    </span>
                    <h3 className="text-2xl font-bold text-[#111827]">Thank You, {formData.fullName}!</h3>
                    <p className="text-sm text-[#111827]/60 max-w-md mx-auto">
                      Your appointment request has been submitted successfully. Our clinic team will reach out to confirm your slot shortly.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-[#F9FAFB] p-4 rounded-2xl border border-[#111827]/[0.06] text-left space-y-2 max-w-md mx-auto text-xs text-[#111827]/70">
                    <div className="flex justify-between border-b border-[#111827]/[0.06] pb-2">
                      <span className="text-[#111827]/50 font-medium">Reference Code:</span>
                      <span className="font-mono font-bold text-[#0F766E]">{confirmationCode}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#111827]/[0.06] pb-2">
                      <span className="text-[#111827]/50 font-medium">Service:</span>
                      <span className="font-semibold text-[#111827]">{formData.service}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#111827]/[0.06] pb-2">
                      <span className="text-[#111827]/50 font-medium">Type & Date:</span>
                      <span className="font-semibold text-[#111827]">{formData.consultationType} • {formData.preferredDate} ({formData.preferredTime})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#111827]/50 font-medium">Contact:</span>
                      <span className="font-semibold text-[#111827]">{formData.phone}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={handleReset}
                      className="bg-[#0F766E] hover:bg-[#0d6b64] text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-all shadow-sm cursor-pointer"
                    >
                      Book Another Appointment
                    </button>
                  </div>
                </motion.div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
