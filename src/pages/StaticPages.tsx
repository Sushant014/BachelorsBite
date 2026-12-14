/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Heart, Clock, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui';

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
      <div className="px-4 py-6 space-y-6">
        <div className="space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D9531E]">
            About BachelorBite
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#1C1917] leading-tight">
            “Ghar Jaisa Khana, Har Din.”
          </h1>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Built for students, bachelors, and working professionals missing clean home-cooked food. We partner with verified neighborhood home chefs to deliver honest everyday tiffins.
          </p>
        </div>

        <div className="space-y-3">
          <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] flex items-start gap-3.5">
            <div className="w-10 h-10 bg-[#FDF3EE] text-[#D9531E] rounded-xl flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-[#1C1917]">100% Hygienic Kitchens</h2>
              <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                Every partner home kitchen undergoes FSSAI verification and cleanliness checks.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] flex items-start gap-3.5">
            <div className="w-10 h-10 bg-[#FDF3EE] text-[#D9531E] rounded-xl flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-[#1C1917]">Pure Ingredients</h2>
              <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                Low-oil, freshly ground spices with zero artificial colors or commercial gravies.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] flex items-start gap-3.5">
            <div className="w-10 h-10 bg-[#FDF3EE] text-[#D9531E] rounded-xl flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-[#1C1917]">Punctual Daily Slots</h2>
              <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                Warm lunch and dinner slots delivered right on time to your hostel or apartment.
              </p>
            </div>
          </div>
        </div>

        <Button
          fullWidth
          className="min-h-[46px] rounded-xl"
          onClick={() => setCurrentPage('explore')}
        >
          Explore Homemade Meals
        </Button>
      </div>
    );
  }

  // Contact Us
  if (page === 'contact') {
    return (
      <div className="px-4 py-6 space-y-5">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-semibold text-[#1C1917]">
            Contact Support
          </h1>
          <p className="text-xs text-[#57534E]">
            Questions about tiffin subscriptions or daily slots? Reach out anytime.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#E7E3DC]">
            <div className="w-10 h-10 bg-[#FDF3EE] text-[#D9531E] rounded-xl flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#78716C]">Call Us</p>
              <p className="text-xs font-semibold text-[#1C1917]">+91 98765 43210</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#E7E3DC]">
            <div className="w-10 h-10 bg-[#FDF3EE] text-[#D9531E] rounded-xl flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#78716C]">Email Support</p>
              <p className="text-xs font-semibold text-[#1C1917]">support@bachelorbite.com</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#E7E3DC]">
            <div className="w-10 h-10 bg-[#FDF3EE] text-[#D9531E] rounded-xl flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#78716C]">Service Areas</p>
              <p className="text-xs font-semibold text-[#1C1917]">Campus & Tech Hubs, India</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Send a Message</h2>
          {contactSubmitted && (
            <div className="bg-[#EBF5EE] border border-[#C6E5CF] text-[#1F6E43] p-3 rounded-xl font-semibold text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              Message received! Our support desk will respond shortly.
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setContactSubmitted(true);
            }}
            className="space-y-3"
          >
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm"
                placeholder="Rahul Sharma"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm"
                placeholder="rahul@example.com"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Message
              </label>
              <textarea
                rows={3}
                required
                className="w-full px-3.5 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm"
                placeholder="How can we help you?"
              />
            </div>
            <Button type="submit" fullWidth className="min-h-[46px] rounded-xl">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    );
  }

  // Become a Chef
  if (page === 'become-chef') {
    return (
      <div className="px-4 py-6 space-y-5">
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D9531E]">
            Join BachelorBite
          </p>
          <h1 className="font-display text-2xl font-semibold text-[#1C1917] leading-tight">
            Turn Your Cooking Into Income
          </h1>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Register your home kitchen to serve freshly cooked tiffins and thalis to local students and working professionals.
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">
            Home Chef Registration
          </h2>
          {chefSubmitted && (
            <div className="bg-[#EBF5EE] border border-[#C6E5CF] text-[#1F6E43] p-3 rounded-xl font-semibold text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              Application submitted! Our quality team will contact you for FSSAI verification.
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setChefSubmitted(true);
            }}
            className="space-y-3"
          >
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Chef Full Name
              </label>
              <input
                type="text"
                required
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm"
                placeholder="Aunty Sharma"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Kitchen Name
              </label>
              <input
                type="text"
                required
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm"
                placeholder="Sharma's Homestyle Kitchen"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                FSSAI License Number
              </label>
              <input
                type="text"
                required
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm"
                placeholder="22721145000189"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Specialties & Signature Dishes
              </label>
              <input
                type="text"
                required
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm"
                placeholder="North Indian Thali, Rajma Chawal"
              />
            </div>
            <Button type="submit" fullWidth className="min-h-[46px] rounded-xl">
              Submit Chef Application
            </Button>
          </form>
        </div>
      </div>
    );
  }

  // FAQs
  if (page === 'faqs') {
    const faqs = [
      {
        q: 'How does BachelorBite ensure food hygiene?',
        a: 'All home chefs go through FSSAI license verification, kitchen hygiene checks, and regular quality audits.',
      },
      {
        q: 'Can I pause my tiffin subscription when traveling?',
        a: 'Yes. You can pause or skip deliveries directly from your Customer Dashboard with 24 hours notice.',
      },
      {
        q: 'What are the daily delivery timings?',
        a: 'Lunch is delivered between 12:30 PM – 01:30 PM, and Dinner between 07:30 PM – 08:30 PM.',
      },
      {
        q: 'How do I become a home chef on BachelorBite?',
        a: 'Open Become a Chef, submit your kitchen details and FSSAI license, and our onboarding team will verify your kitchen.',
      },
    ];
    return (
      <div className="px-4 py-6 space-y-5">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-semibold text-[#1C1917]">
            Frequently Asked Questions
          </h1>
          <p className="text-xs text-[#57534E]">
            Everything you need to know about BachelorBite tiffins and plans.
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-1.5"
            >
              <h2 className="font-semibold text-sm text-[#1C1917]">{faq.q}</h2>
              <p className="text-xs text-[#57534E] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Legal Policies (Privacy, Terms, Refund)
  const titleMap: Record<string, string> = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    refund: 'Refund & Cancellation Policy',
  };

  return (
    <div className="px-4 py-6 space-y-4">
      <h1 className="font-display text-2xl font-semibold text-[#1C1917]">
        {titleMap[page] || page.replace('-', ' ')}
      </h1>
      <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-3 text-xs text-[#57534E] leading-relaxed">
        <p>
          Welcome to BachelorBite. This document outlines our platform terms, privacy commitments, and tiffin cancellation guidelines.
        </p>
        <h2 className="font-semibold text-sm text-[#1C1917] pt-2">1. Acceptance of Terms</h2>
        <p>
          By ordering homemade meals or subscribing to tiffin plans on BachelorBite, you agree to our community guidelines and FSSAI safety standards.
        </p>
        <h2 className="font-semibold text-sm text-[#1C1917] pt-2">2. Privacy & Data Security</h2>
        <p>
          Delivery addresses and contact details are used strictly to coordinate daily meal deliveries and customer support.
        </p>
        <h2 className="font-semibold text-sm text-[#1C1917] pt-2">3. Refunds & Cancellations</h2>
        <p>
          Single orders may be cancelled up to 4 hours before the delivery slot. Subscription pauses and pro-rata refunds are handled through your dashboard.
        </p>
      </div>
    </div>
  );
};
