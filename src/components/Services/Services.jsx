import React from 'react';
import './Services.scss';
import Link from 'next/link';
import { Container, Row, Col } from 'react-bootstrap';
import HeadingBadge from '../UI/HeadingBadge';
import iconMap from '../../utils/iconMap';
import Image from 'next/image';

export default function Services({ data }) {
  if (!data) return null;

  return (
    <section className="services section-padding">
      <Container>
        {/* Section Header */}
        <Row className="justify-content-center mb-5">
          <Col lg={7} className="text-center">
            <div className="services-header">
              <HeadingBadge label={data.badge} theme="grey" align="center" />
              <h2>{data.heading}</h2>
            </div>
          </Col>
        </Row>

        {/* Cards */}
        <Row className="g-4">
          {data.items.map((service) => (
            <Col key={service.id} lg={4} md={6} xs={12}>
              <div className="services-card">
                <div className="services-card__header">
                  <div className="services-card__icon">
                    {iconMap[service.icon]}
                  </div>
                  <h3 className="services-card__title">{service.title}</h3>
                </div>
                {service.image && (
                  <div className="services-card__image-wrapper">
                    <Image src={service.image} alt={service.title} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover' }} />
                  </div>
                )}
                <p className="services-card__desc">{service.description}</p>
              </div>
            </Col>
          ))}
        </Row>

        {/* Bottom Tagline */}
        <Row className="justify-content-center mt-5">
          <Col xs="auto">
            <p className="services-tagline">
              {data.tagline}{' '}
              <a href={data.phone.href} className="services-tagline__phone">{data.phone.text}</a>
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
