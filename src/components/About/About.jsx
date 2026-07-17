import React from 'react';
import './About.scss';
import Image from 'next/image';
import { Container, Row, Col } from 'react-bootstrap';
import Button from '../UI/Button';
import HeadingBadge from '../UI/HeadingBadge';
import iconMap from '../../utils/iconMap';

export default function About({ data }) {
  if (!data) return null;

  return (
    <section className="about section-padding">
      <Container>
        <Row className="align-items-center g-5">
          {/* Left Side: Images */}
          <Col lg={6} md={12}>
            <div className="about-image-section">
              <div className="about-image-main">
                <Image
                  src={data.images[0]}
                  alt="Charity Work"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                  style={{ objectFit: 'cover' }}
                  className="img-zoom"
                />
              </div>
              <div className="about-image-inset">
                <Image
                  src={data.images[1]}
                  alt="Smiling Child"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                  style={{ objectFit: 'cover' }}
                  className="img-zoom"
                />
              </div>
            </div>
          </Col>

          {/* Right Side: Text Content */}
          <Col lg={6} md={12}>
            <div className="about-text">
              <HeadingBadge label={data.badge} theme="light" />
              <h2>{data.heading}</h2>
              <p>{data.description}</p>

              <Row className="g-3 mb-4">
                {data.features.map((feature, idx) => (
                  <Col sm={6} key={idx}>
                    <div className="about-feature-card">
                      <div className="about-feature-card__icon">
                        {iconMap[feature.icon]}
                      </div>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </Col>
                ))}
              </Row>

              <Button href={data.button.href}>{data.button.text}</Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
