'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';

const subscribeSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export default function SubscribeForm({ subscribeText }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(subscribeSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccess('');
    setError('');

    try {
      const res = await fetch('/api/form_submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, formName: 'newsletter' }),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.error || 'Something went wrong.');
      } else {
        setSuccess(result.message);
        reset();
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
        <form className="footer-subscribe-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="footer-subscribe-form__inner">
            <input
              type="text"
              placeholder="Enter Email Address"
              {...register('email')}
              disabled={loading}
              className={errors.email ? 'footer-subscribe-form__input--error' : ''}
            />
            <button type="submit" aria-label="Subscribe" disabled={loading}>
              {loading ? '...' : <FaArrowRight />}
            </button>
          </div>
          {errors.email && <p className="footer-subscribe-error">{errors.email.message}</p>}
          {error && <p className="footer-subscribe-error">{error}</p>}
        </form>
      )}
    </div>
  );
}
