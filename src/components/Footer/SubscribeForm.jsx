'use client';

import React, { useState } from 'react';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';

export default function SubscribeForm({ subscribeText }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');
    setError('');

    try {
      const res = await fetch('/api/form_submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong.');
      } else {
        setSuccess(data.message);
        setEmail('');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="footer-widget">
      <p className="footer-widget__subscribe-text">{subscribeText}</p>

      {success ? (
        <div className="footer-subscribe-success">
          <FaCheckCircle />
          <span>{success}</span>
        </div>
      ) : (
        <form className="footer-subscribe-form" onSubmit={handleSubmit}>
          <div className="footer-subscribe-form__inner">
            <input
              type="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
            <button type="submit" aria-label="Subscribe" disabled={loading}>
              {loading ? '...' : <FaArrowRight />}
            </button>
          </div>
          {error && <p className="footer-subscribe-error">{error}</p>}
        </form>
      )}
    </div>
  );
}
