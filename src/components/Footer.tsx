/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Instagram, Facebook, Youtube, Mail, Phone, Clock } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', Icon: Facebook },
  { label: 'YouTube', href: 'https://youtube.com', Icon: Youtube },
];

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C1917] text-[#D6D0C6] border-t border-[#292524]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#292524]">
          {/* Brand & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="font-display text-2xl font-semibold text-white tracking-tight hover:text-[#E87A48] transition-colors cursor-pointer"
              >
                BachelorBite
              </button>
              <p className="text-sm font-medium text-[#E87A48] mt-1">
                Ghar Jaisa Khana, Har Din.
              </p>
            </div>
            <p className="text-sm text-[#A8A29E] leading-relaxed max-w-sm tracking-[0.01em]">
              Connecting students and working professionals living away from home with FSSAI-verified local home chefs serving fresh daily tiffins and homestyle thalis.
            </p>

            {/* Social Media Links */}
            <div className="pt-2 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`BachelorBite on ${label}`}
                  className="min-h-[40px] min-w-[40px] rounded-lg border border-[#292524] bg-[#292524]/60 text-[#D6D0C6] hover:text-white hover:border-[#E87A48] inline-flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-sans text-xs font-semibold text-white tracking-wide">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A8A29E]">
              <li>
                <button type="button" onClick={() => navigateTo('explore')} className="hover:text-white transition-colors cursor-pointer">
                  Explore Meals
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('chefs')} className="hover:text-white transition-colors cursor-pointer">
                  Home Chefs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('subscriptions')} className="hover:text-white transition-colors cursor-pointer">
                  Subscriptions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('become-chef')} className="hover:text-white transition-colors cursor-pointer">
                  Become a Chef
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Policies */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-sans text-xs font-semibold text-white tracking-wide">
              Company & Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A8A29E]">
              <li>
                <button type="button" onClick={() => navigateTo('about')} className="hover:text-white transition-colors cursor-pointer">
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('faqs')} className="hover:text-white transition-colors cursor-pointer">
                  FAQs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('terms')} className="hover:text-white transition-colors cursor-pointer">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('privacy')} className="hover:text-white transition-colors cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('refund')} className="hover:text-white transition-colors cursor-pointer">
                  Refund Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support Information */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-sans text-xs font-semibold text-white tracking-wide">
              Customer Support
            </h3>
            <div className="space-y-2.5 text-sm text-[#A8A29E] tracking-[0.01em]">
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-[#E87A48] shrink-0" aria-hidden="true" />
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E87A48] shrink-0" aria-hidden="true" />
                <span>support@bachelorbite.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E87A48] shrink-0" aria-hidden="true" />
                <span>Daily, 8:00 AM – 10:00 PM IST</span>
              </p>
              <p className="text-xs text-[#78716C] pt-1 leading-relaxed">
                IIT Campus & Neighborhood Hubs · Mumbai, Pune & Bengaluru
              </p>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78716C]">
          <p>© {new Date().getFullYear()} BachelorBite. All rights reserved.</p>
          <p>FSSAI-verified home kitchens · Lunch & dinner tiffin service</p>
        </div>
      </div>
    </footer>
  );
};
