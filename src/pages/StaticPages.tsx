/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, ChefHat, Heart, Clock, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';

interface StaticPageProps {
  page: string;
  setCurrentPage: (page: string) => void;
}

export const StaticPages: React.FC<StaticPageProps> = ({ page, setCurrentPage }) => {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [chefSubmitted, setChefSubmitted] = useState(false);

  // About Us
  if (page === 'about') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 space-y-12">
        <div className="text-center space-y-4">
          <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">About BachelorBite</span>
          <h1 className="text-4xl font-black text-stone-900 tracking-tight">"Ghar Jaisa Khana, Har Din."</h1>
          <p className="text-stone-600 text-base max-w-2xl mx-auto leading-relaxed">
            Founded by alumni and food lovers who lived away from home and missed home-cooked meals. We empower local home chefs to share authentic family recipes with students and working professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-stone-200 text-center space-y-3">
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-stone-900">100% Hygienic</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Every kitchen is FSSAI verified with stringent quality & cleanliness audits.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-stone-200 text-center space-y-3">
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-stone-900">Pure Ghee & Love</h3>
            <p className="text-xs text-stone-500 leading-relaxed">No artificial colors or preservatives. Just pure mom-style cooking.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-stone-200 text-center space-y-3">
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-stone-900">Punctual Tiffins</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Hot lunch & dinner delivered right before your meal times.</p>
          </div>
        </div>
      </div>
    );
  }

  // Contact Us
  if (page === 'contact') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 space-y-12">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-black text-stone-900 tracking-tight">Contact BachelorBite Support</h1>
          <p className="text-stone-600 text-sm">Have questions about tiffin plans or deliveries? Reach out to us anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-400">Call Us</p>
                <p className="text-sm font-extrabold text-stone-900">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-400">Email Us</p>
                <p className="text-sm font-extrabold text-stone-900">support@bachelorbite.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-400">Headquarters</p>
                <p className="text-sm font-extrabold text-stone-900">IIT Campus & Tech Hubs, India</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
            <h3 className="text-xl font-extrabold text-stone-900">Send a Message</h3>
            {contactSubmitted && (
              <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-2xl font-bold text-sm flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Message sent successfully! We will get back to you within 2 hours.
              </div>
            )}
            <form onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true); }} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Your Name</label>
                <input type="text" required className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm" placeholder="Rahul Sharma" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Email Address</label>
                <input type="email" required className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm" placeholder="rahul@example.com" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Message</label>
                <textarea rows={4} required className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm" placeholder="How can we help you?" />
              </div>
              <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-extrabold text-sm shadow-lg transition">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Become a Chef
  if (page === 'become-chef') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">Join BachelorBite</span>
          <h1 className="text-4xl font-black text-stone-900 tracking-tight">Turn Your Cooking Passion Into Income</h1>
          <p className="text-stone-600 text-sm leading-relaxed">
            Are you a passionate home chef? Join BachelorBite to cook delicious tiffins and thalis from your home kitchen and earn up to ₹50,000+ monthly.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6 max-w-2xl mx-auto">
          <h3 className="text-xl font-extrabold text-stone-900">Home Chef Registration Form</h3>
          {chefSubmitted && (
            <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-2xl font-bold text-sm flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              Application submitted successfully! Our quality team will contact you for FSSAI verification.
            </div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); setChefSubmitted(true); }} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Chef Full Name</label>
              <input type="text" required className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm" placeholder="Aunty Sharma" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Kitchen Name</label>
              <input type="text" required className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm" placeholder="Sharma's Homestyle Kitchen" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">FSSAI License Number</label>
              <input type="text" required className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm" placeholder="22721145000189" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Specialties & Signature Dishes</label>
              <input type="text" required className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm" placeholder="North Indian Thali, Rajma Chawal" />
            </div>
            <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-extrabold text-sm shadow-lg transition">
              Submit Chef Application
            </button>
          </form>
        </div>
      </div>
    );
  }

  // FAQs
  if (page === 'faqs') {
    const faqs = [
      { q: 'How does BachelorBite ensure food hygiene?', a: 'All home chefs go through strict FSSAI license verification, kitchen hygiene audits, and regular quality checks by our food safety team.' },
      { q: 'Can I pause my tiffin subscription when traveling?', a: 'Yes! You can pause or skip your tiffin delivery directly from your Customer Dashboard with 24 hours notice.' },
      { q: 'What are the delivery timings?', a: 'Lunch is delivered between 12:30 PM - 01:30 PM, and Dinner is delivered between 07:30 PM - 08:30 PM.' },
      { q: 'How do I become a home chef on BachelorBite?', a: 'Click on "Become a Chef", fill out your kitchen details and FSSAI license, and our onboarding team will verify your kitchen.' }
    ];
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-black text-stone-900 tracking-tight">Frequently Asked Questions</h1>
          <p className="text-stone-600 text-sm">Everything you need to know about BachelorBite tiffins and subscriptions.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
              <h3 className="font-extrabold text-stone-900">{faq.q}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Legal Policies (Privacy, Terms, Refund)
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 space-y-6">
      <h1 className="text-3xl font-black text-stone-900 tracking-tight capitalize">{page.replace('-', ' ')}</h1>
      <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4 text-sm text-stone-600 leading-relaxed">
        <p>
          Welcome to BachelorBite. This document outlines our legal policies, terms and conditions, privacy commitments, and refund guidelines.
        </p>
        <h3 className="font-extrabold text-stone-900 pt-4">1. Acceptance of Terms</h3>
        <p>By using BachelorBite and ordering homemade tiffins or subscribing to meal plans, you agree to abide by our community guidelines and FSSAI safety standards.</p>
        <h3 className="font-extrabold text-stone-900 pt-4">2. Privacy & Data Security</h3>
        <p>We respect your personal privacy. Data such as your delivery address and phone number is strictly used for tiffin delivery coordination.</p>
        <h3 className="font-extrabold text-stone-900 pt-4">3. Refunds & Cancellations</h3>
        <p>Tiffin orders can be cancelled or rescheduled up to 4 hours before the designated delivery slot. Subscription refunds are processed on a pro-rata basis.</p>
      </div>
    </div>
  );
};
