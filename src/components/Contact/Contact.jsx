import React from 'react';
import './Contact.scss';
import Image from 'next/image';
import { Container, Row, Col } from 'react-bootstrap';
import HeadingBadge from '../UI/HeadingBadge';
import ContactForm from './ContactForm';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

export default function Contact({ data }) {
  if (!data) return null;

  return (
    <section className="contact section-padding">
      <Container>
        <Row className="align-items-center g-5">

          {/* Left: Info + Image */}
          <Col lg={6} md={12}>
            <div className="contact-info">
              <HeadingBadge label={data.badge} theme="light" />
              <h2 className="contact-info__heading">{data.heading}</h2>
              <p className="contact-info__desc">{data.description}</p>

              <div className="contact-info__list">
                {data.address && (
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.address)}`} target="_blank" rel="noreferrer" className="contact-info__item">
                    <span className="contact-info__icon"><FaMapMarkerAlt /></span>
                    <div className="contact-info__details">
                      <span className="contact-info__label">Our Address</span>
                      <span className="contact-info__value">{data.address}</span>
                    </div>
                  </a>
                )}
                {data.phone && (
                  <a href={`tel:${data.phone}`} className="contact-info__item">
                    <span className="contact-info__icon"><FaPhoneAlt /></span>
                    <div className="contact-info__details">
                      <span className="contact-info__label">Phone Number</span>
                      <span className="contact-info__value">{data.phone}</span>
                    </div>
                  </a>
                )}
                {data.email && (
                  <a href={`mailto:${data.email}`} className="contact-info__item">
                    <span className="contact-info__icon"><FaEnvelope /></span>
                    <div className="contact-info__details">
                      <span className="contact-info__label">Email Address</span>
                      <span className="contact-info__value">{data.email}</span>
                    </div>
                  </a>
                )}
                {data.whatsapp && (
                  <a href={`https://wa.me/${data.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="contact-info__item">
                    <span className="contact-info__icon"><FaWhatsapp /></span>
                    <div className="contact-info__details">
                      <span className="contact-info__label">WhatsApp</span>
                      <span className="contact-info__value">{data.whatsapp}</span>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </Col>

          {/* Right: Form */}
          <Col lg={6} md={12}>
            <ContactForm data={data} />
          </Col>

        </Row>
      </Container>
    </section>
  );
}
