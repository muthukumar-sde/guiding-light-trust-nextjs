'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import './ContactForm.scss';
import { FiArrowUpRight } from 'react-icons/fi';

const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().min(1, 'Phone number is required'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  message: z.string().min(1, 'Message is required'),
});

export default function ContactForm({ data }) {
  const [status, setStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = async (formData) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/form_submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formName: 'contact',
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });
      if (res.ok) {
        setStatus('success');
        reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="contact-form-card">
      <h3 className="contact-form-card__title">{data?.formHeading || 'Get In Touch'}</h3>
      <p className="contact-form-card__desc">{data?.formDescription}</p>

      <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="contact-form__row">
          <div className="contact-form__field">
            <input
              type="text"
              placeholder="First Name"
              {...register('firstName')}
              className={`contact-form__input ${errors.firstName ? 'contact-form__input--error' : ''}`}
            />
            {errors.firstName && <span className="contact-form__error-text">{errors.firstName.message}</span>}
          </div>
          <div className="contact-form__field">
            <input
              type="text"
              placeholder="Last Name"
              {...register('lastName')}
              className={`contact-form__input ${errors.lastName ? 'contact-form__input--error' : ''}`}
            />
            {errors.lastName && <span className="contact-form__error-text">{errors.lastName.message}</span>}
          </div>
        </div>

        <div className="contact-form__row">
          <div className="contact-form__field">
            <input
              type="tel"
              placeholder="Phone Number"
              {...register('phone')}
              className={`contact-form__input ${errors.phone ? 'contact-form__input--error' : ''}`}
            />
            {errors.phone && <span className="contact-form__error-text">{errors.phone.message}</span>}
          </div>
          <div className="contact-form__field">
            <input
              type="email"
              placeholder="E-mail Address"
              {...register('email')}
              className={`contact-form__input ${errors.email ? 'contact-form__input--error' : ''}`}
            />
            {errors.email && <span className="contact-form__error-text">{errors.email.message}</span>}
          </div>
        </div>

        <div className="contact-form__field">
          <textarea
            placeholder="Write Message..."
            {...register('message')}
            rows={5}
            className={`contact-form__input contact-form__textarea ${errors.message ? 'contact-form__input--error' : ''}`}
          />
          {errors.message && <span className="contact-form__error-text">{errors.message.message}</span>}
        </div>

        {status === 'success' && (
          <p className="contact-form__feedback contact-form__feedback--success">
            ✓ Message sent successfully!
          </p>
        )}
        {status === 'error' && (
          <p className="contact-form__feedback contact-form__feedback--error">
            ✗ Something went wrong. Please try again.
          </p>
        )}

        <button
          type="submit"
          className="contact-form__submit"
          disabled={isSubmitting || status === 'loading'}
        >
          {(isSubmitting || status === 'loading') ? 'Sending...' : 'Submit Message'}
          <FiArrowUpRight className="contact-form__submit-icon" />
        </button>
      </form>
    </div>
  );
}
