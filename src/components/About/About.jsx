'use client';
import React from 'react';
import './About.scss';
import Image from 'next/image';
import { Container, Row, Col } from 'react-bootstrap';
import Button from '../UI/Button';
import HeadingBadge from '../UI/HeadingBadge';
import iconMap from '../../utils/iconMap';
import { motion } from 'framer-motion';
import { staggerContainer, slideUp, slideInLeft, slideInRight } from '@/lib/animations';

export default function About({ data }) {
  if (!data) return null;

  return (
    <section className="about section-padding">
      <Container>
        <Row className="align-items-center g-5">
          {/* Left Side: Images */}
          <Col lg={6} md={12}>
            <motion.div 
              className="about-image-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideInLeft}
            >
              <div className="about-image-main">
                <Image
                  src={data.images[0]}
                  alt="Charity Work"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                  style={{ objectFit: 'cover' }}
                  className="img-zoom"
                  priority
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
            </motion.div>
          </Col>

          {/* Right Side: Text Content */}
          <Col lg={6} md={12}>
            <motion.div 
              className="about-text"
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div variants={slideUp}>
                <HeadingBadge label={data.badge} theme="light" />
              </motion.div>
              <motion.h2 variants={slideUp}>{data.heading}</motion.h2>
              <motion.p variants={slideUp}>{data.description}</motion.p>

              <Row className="g-3 mb-4">
                {data.features.map((feature, idx) => (
                  <Col sm={6} key={idx}>
                    <motion.div variants={slideUp} className="about-feature-card h-100">
                      <div className="about-feature-card__icon">
                        {iconMap[feature.icon]}
                      </div>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </motion.div>
                  </Col>
                ))}
              </Row>

              <motion.div variants={slideUp}>
                <Button href={data.button.href}>{data.button.text}</Button>
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
