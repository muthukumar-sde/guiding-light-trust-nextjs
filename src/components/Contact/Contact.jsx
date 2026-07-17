import React from 'react';
import './Contact.scss';
import Image from 'next/image';
import { Container, Row, Col } from 'react-bootstrap';
import HeadingBadge from '../UI/HeadingBadge';
import ContactForm from './ContactForm';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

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

              {/* Image with contact chips */}
              <div className="contact-info__image-wrap">
                <Image
                  src={data.image}
                  alt="Contact"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                  className="img-zoom"
                />
                {/* Overlay chips */}
                <div className="contact-info__chips">
                  <a href={`tel:${data.phone}`} className="contact-info__chip">
                    <span className="contact-info__chip-icon">
                      <FaPhoneAlt />
                    </span>
                    <span>
                      <span className="contact-info__chip-label">Emergency Call</span>
                      <span className="contact-info__chip-value">{data.phone}</span>
                    </span>
                  </a>
                  <a href={`mailto:${data.email}`} className="contact-info__chip">
                    <span className="contact-info__chip-icon">
                      <FaEnvelope />
                    </span>
                    <span>
                      <span className="contact-info__chip-label">E-mail Us</span>
                      <span className="contact-info__chip-value">{data.email}</span>
                    </span>
                  </a>
                </div>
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
