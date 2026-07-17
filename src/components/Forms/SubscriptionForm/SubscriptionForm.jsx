'use client';

import React, { useState } from 'react';
import './SubscriptionForm.scss';
import { FiArrowUpRight } from 'react-icons/fi';

export default function SubscriptionForm({ placeholder = 'Enter your email address', buttonText = 'Subscribe Now' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch('/api/form_submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formName: 'newsletter',
          email,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
        setErrorMsg(data?.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="subscription-form">
      <form className="subscription-form__inner" onSubmit={handleSubmit} noValidate>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          className="subscription-form__input"
          disabled={status === 'loading'}
        />
        <button
          type="submit"
          className="subscription-form__btn"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Subscribing...' : buttonText}
          <FiArrowUpRight className="subscription-form__btn-icon" />
        </button>
      </form>

      {status === 'success' && (
        <p className="subscription-form__feedback subscription-form__feedback--success">
          ✓ Thank you for subscribing!
        </p>
      )}
      {status === 'error' && (
        <p className="subscription-form__feedback subscription-form__feedback--error">
          ✗ {errorMsg}
        </p>
      )}
    </div>
  );
}
