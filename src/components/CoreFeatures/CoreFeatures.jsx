'use client';
import React from 'react';
import './CoreFeatures.scss';
import { Container, Row, Col } from 'react-bootstrap';
import HeadingBadge from '../UI/HeadingBadge';
import iconMap from '../../utils/iconMap';
import { motion } from 'framer-motion';
import { staggerContainer, scaleUp, slideUp } from '@/lib/animations';

export default function CoreFeatures({ data }) {
  if (!data) return null;

  return (
    <section className="core-features section-padding position-relative">
      <div className="core-features__bg-shape"></div>
      <Container className="position-relative z-1">
        <Row className="justify-content-center mb-5 text-center">
          <Col lg={8}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer()}
            >
              <motion.div variants={slideUp}>
                <HeadingBadge label={data.badge} theme="light" />
              </motion.div>
              <motion.h2 variants={slideUp} className="core-features__heading mt-3">{data.heading}</motion.h2>
              <motion.p variants={slideUp} className="core-features__description">{data.description}</motion.p>
            </motion.div>
          </Col>
        </Row>
        
        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Row className="g-4 justify-content-center">
            {data.features.map((feature, idx) => (
              <Col lg={4} md={6} key={idx}>
                <motion.div variants={scaleUp} className="core-feature-card h-100">
                  <div className="core-feature-card__icon-wrapper">
                    {iconMap[feature.icon]}
                  </div>
                  <div className="core-feature-card__content">
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </Container>
    </section>
  );
}
