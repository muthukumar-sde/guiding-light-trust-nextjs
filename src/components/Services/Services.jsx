'use client';
import React from 'react';
import './Services.scss';
import Link from 'next/link';
import { Container, Row, Col } from 'react-bootstrap';
import HeadingBadge from '../UI/HeadingBadge';
import iconMap from '../../utils/iconMap';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { staggerContainer, slideUp, fadeIn } from '@/lib/animations';

export default function Services({ data }) {
  if (!data) return null;

  return (
    <section className="services section-padding">
      <Container>
        {/* Section Header */}
        <Row className="justify-content-center mb-5">
          <Col lg={7} className="text-center">
            <motion.div 
              className="services-header"
              variants={staggerContainer()}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div variants={slideUp}>
                <HeadingBadge label={data.badge} theme="grey" align="center" />
              </motion.div>
              <motion.h2 variants={slideUp}>{data.heading}</motion.h2>
            </motion.div>
          </Col>
        </Row>

        {/* Cards */}
        <motion.div
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <Row className="g-4 justify-content-center">
            {data.items.map((service) => (
              <Col key={service.id} lg={4} md={6} xs={12}>
                <motion.div variants={slideUp} className="services-card">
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
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Bottom Tagline */}
        <Row className="justify-content-center mt-5">
          <Col xs="auto">
            <motion.p 
              className="services-tagline"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              {data.tagline}{' '}
              <a href={data.phone.href} className="services-tagline__phone">{data.phone.text}</a>
            </motion.p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
