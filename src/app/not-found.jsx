import React from 'react';
import Button from '@/components/UI/Button';
import Image from 'next/image';
import './not-found.scss';

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container text-center">
        <div className="not-found-image">
          <Image 
            src="/images/404-error-img.png" 
            alt="404 Error" 
            width={600} 
            height={350} 
            style={{ maxWidth: '100%', height: 'auto', objectFit: 'contain' }} 
            priority
          />
        </div>
        <h1 className="not-found-title">Oops! page not found</h1>
        <p className="not-found-desc">The page you are looking for does not exist.</p>
        <div className="not-found-action">
          <Button href="/">Back To Homepage</Button>
        </div>
      </div>
    </main>
  );
}
