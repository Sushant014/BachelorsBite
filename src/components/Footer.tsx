/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Clock, Facebook, Instagram, Mail, Phone, Youtube } from 'lucide-react';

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
    <footer className="bg-[#1C1917] text-[#D6D0C6] border-t border-[#292524] px-5 pt-10 pb-24">
      <div className="space-y-8">
        {/* Brand */}
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-xl font-semibold text-white tracking-tight cursor-pointer"
          >
            BachelorBite
          </button>
          <p className="text-xs font-medium text-[#E87A48]">Ghar Jaisa Khana, Har Din.</p>
          <p className="text-xs text-[#A8A29E] leading-relaxed tracking-[0.01em]">
            Fresh, low-oil homemade tiffins and thalis from FSSAI-verified local home chefs.
          </p>
        </div>

        {/* 2-Column Compact Mobile Links */}
        <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#292524]">
          <div className="space-y-2">
            <h3 className="font-sans text-xs font-semibold text-white">Explore</h3>
            <ul className="space-y-1 text-xs text-[#A8A29E]">
              <li>
                <button type="button" onClick={() => navigateTo('explore')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  Explore Meals
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('chefs')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  Home Chefs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('subscriptions')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  Subscriptions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('become-chef')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  Become a Chef
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-sans text-xs font-semibold text-white">Company & Policies</h3>
            <ul className="space-y-1 text-xs text-[#A8A29E]">
              <li>
                <button type="button" onClick={() => navigateTo('about')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('contact')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  Contact
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('faqs')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  FAQs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('terms')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('privacy')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('refund')} className="min-h-[36px] py-1 hover:text-white cursor-pointer">
                  Refund Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Customer Support + Social Icons */}
        <div className="pt-6 border-t border-[#292524] space-y-4">
          <div className="space-y-2 text-xs text-[#A8A29E] tracking-[0.01em]">
            <p className="font-semibold text-white">Customer Support</p>
            <p className="flex items-center gap-2 tabular-nums">
              <Phone className="w-3.5 h-3.5 text-[#E87A48] shrink-0" aria-hidden="true" />
              <span>+91 98765 43210</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#E87A48] shrink-0" aria-hidden="true" />
              <span>support@bachelorbite.com</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#E87A48] shrink-0" aria-hidden="true" />
              <span>Daily, 8:00 AM – 10:00 PM IST</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`BachelorBite on ${label}`}
                className="min-h-[44px] min-w-[44px] rounded-xl border border-[#292524] bg-[#292524]/70 text-[#D6D0C6] hover:text-white hover:border-[#E87A48] inline-flex items-center justify-center transition-colors"
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <p className="pt-4 border-t border-[#292524] text-[11px] text-[#78716C]">
          © {new Date().getFullYear()} BachelorBite. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
