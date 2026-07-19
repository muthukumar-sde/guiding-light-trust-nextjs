'use client';
import React from 'react';
import './MapEmbed.scss';

export default function MapEmbed({ data }) {
  if (!data || !data.mapUrl) return null;

  return (
    <section className="map-embed">
      <iframe 
        src={data.mapUrl} 
        allowFullScreen="" 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        title="Location Map"
      ></iframe>
      
    </section>
  );
}
