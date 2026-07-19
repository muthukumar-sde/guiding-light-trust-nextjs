'use client';

import React from 'react';
import './FloatingWhatsApp.scss';
import { FaWhatsapp } from 'react-icons/fa';
import SiteConfig from '@/data/SiteConfig.json';

export default function FloatingWhatsApp() {
  const phone = SiteConfig.contact.phone;
  // Strip out spaces, dashes, parentheses to get clean number
  const whatsappNumber = phone.replace(/\D/g, '');
  
  return (
    <a 
      href={`https://wa.me/${whatsappNumber}`} 
      className="floating-whatsapp"
      target="_blank" 
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}
