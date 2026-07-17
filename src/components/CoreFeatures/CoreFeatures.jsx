import React from 'react';
import './CoreFeatures.scss';
import { Container, Row, Col } from 'react-bootstrap';
import HeadingBadge from '../UI/HeadingBadge';
import iconMap from '../../utils/iconMap';

export default function CoreFeatures({ data }) {
  if (!data) return null;

  return (
    <section className="core-features section-padding position-relative">
      <div className="core-features__bg-shape"></div>
      <Container className="position-relative z-1">
        <Row className="justify-content-center mb-5 text-center">
          <Col lg={8}>
            <HeadingBadge label={data.badge} theme="light" />
            <h2 className="core-features__heading mt-3">{data.heading}</h2>
            <p className="core-features__description">{data.description}</p>
          </Col>
        </Row>
        
        <Row className="g-4">
          {data.features.map((feature, idx) => (
            <Col lg={4} md={6} key={idx}>
              <div className="core-feature-card h-100">
                <div className="core-feature-card__icon-wrapper">
                  {iconMap[feature.icon]}
                </div>
                <div className="core-feature-card__content">
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
