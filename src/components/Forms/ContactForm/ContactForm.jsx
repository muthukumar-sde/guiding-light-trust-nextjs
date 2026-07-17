'use client';

import React, { useState } from 'react';
import './ContactForm.scss';
import { FiArrowUpRight } from 'react-icons/fi';

export default function ContactForm({ data }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
        setFormData({ firstName: '', lastName: '', phone: '', email: '', message: '' });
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

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="contact-form__row">
          <div className="contact-form__field">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="contact-form__input"
            />
          </div>
          <div className="contact-form__field">
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="contact-form__input"
            />
          </div>
        </div>

        <div className="contact-form__row">
          <div className="contact-form__field">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="contact-form__input"
            />
          </div>
          <div className="contact-form__field">
            <input
              type="email"
              name="email"
              placeholder="E-mail Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="contact-form__input"
            />
          </div>
        </div>

        <div className="contact-form__field">
          <textarea
            name="message"
            placeholder="Write Message..."
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="contact-form__input contact-form__textarea"
          />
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
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Sending...' : 'Submit Message'}
          <FiArrowUpRight className="contact-form__submit-icon" />
        </button>
      </form>
    </div>
  );
}
