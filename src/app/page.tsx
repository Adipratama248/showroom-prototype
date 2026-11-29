'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CatalogSection from '@/components/CatalogSection';
import MotorDetailModal from '@/components/MotorDetailModal';
import CreditCalculatorSection from '@/components/CreditCalculatorSection';
import PromoSection from '@/components/PromoSection';
import PricelistSection from '@/components/PricelistSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import LeadFormSection from '@/components/LeadFormSection';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StickyMobileBar from '@/components/StickyMobileBar';
import MultiUserModal from '@/components/MultiUserModal';
import { MOTORCYCLES, Motorcycle } from '@/data/motorcycles';

export default function Home() {
  const [selectedDetailMotor, setSelectedDetailMotor] = useState<Motorcycle | null>(null);
  const [activeCalculatorMotorId, setActiveCalculatorMotorId] = useState<string>(MOTORCYCLES[0].id);
  const [leadFormMotor, setLeadFormMotor] = useState<string>(MOTORCYCLES[0].name);
  const [leadFormNote, setLeadFormNote] = useState<string>('');
  const [isMultiUserModalOpen, setIsMultiUserModalOpen] = useState<boolean>(false);

  const handleSelectCredit = (motor: Motorcycle) => {
    setActiveCalculatorMotorId(motor.id);
    setTimeout(() => {
      const element = document.getElementById('simulasi-kredit');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleSelectTestDrive = (motor: Motorcycle) => {
    setLeadFormMotor(motor.name);
    setLeadFormNote(`Permintaan Booking Test Drive untuk ${motor.name} di Showroom Blitar.`);
    setTimeout(() => {
      const element = document.getElementById('kontak');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleApplyFromCalculator = (motorName: string, notes: string) => {
    setLeadFormMotor(motorName);
    setLeadFormNote(notes);
    setTimeout(() => {
      const element = document.getElementById('kontak');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-neutral-100 flex flex-col font-sans selection:bg-red-600 selection:text-white pb-28 sm:pb-32 lg:pb-0 transition-colors duration-300 overflow-x-hidden">
      {/* 1. Navigasi & Header (Light/Dark + Multi-User Ready) */}
      <Navbar onOpenMultiUser={() => setIsMultiUserModalOpen(true)} />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Section Katalog / Featured Products (Mobile-First Cards) */}
        <CatalogSection
          onSelectDetail={(motor) => setSelectedDetailMotor(motor)}
          onSelectCredit={handleSelectCredit}
        />

        {/* 4. Hot Promotion & Banner Diskon */}
        <PromoSection />

        {/* Tabel Pricelist Lengkap OTR (Mobile Compact Cards + Desktop Table) */}
        <PricelistSection onSelectCredit={handleSelectCredit} />

        {/* 5. Simulasi Kredit Interaktif */}
        <CreditCalculatorSection
          selectedMotorId={activeCalculatorMotorId}
          onSelectMotorId={setActiveCalculatorMotorId}
          onApplyLeadForm={handleApplyFromCalculator}
        />

        {/* Social Proof & Testimoni Pelanggan */}
        <TestimonialsSection />

        {/* 6. Formulir Lead Generation (Quick 1-Click WhatsApp + Full Form) */}
        <LeadFormSection
          selectedMotor={leadFormMotor}
          onMotorChange={setLeadFormMotor}
          message={leadFormNote}
          onMessageChange={setLeadFormNote}
        />
      </main>

      {/* 7. Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button (Desktop Only) */}
      <FloatingWhatsApp />

      {/* Sticky Bottom Action Bar (Mobile Only: Chat WA + Simulasi Kredit) */}
      <StickyMobileBar />

      {/* Interactive Motor Detail Modal */}
      <MotorDetailModal
        key={selectedDetailMotor?.id || 'empty'}
        motor={selectedDetailMotor}
        onClose={() => setSelectedDetailMotor(null)}
        onSelectCredit={handleSelectCredit}
        onSelectTestDrive={handleSelectTestDrive}
      />

      {/* Interactive Multi-User Concept Modal (Customer / Sales / Manager) */}
      <MultiUserModal
        isOpen={isMultiUserModalOpen}
        onClose={() => setIsMultiUserModalOpen(false)}
      />
    </div>
  );
}
