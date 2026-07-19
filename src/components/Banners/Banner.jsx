'use client';
import React from 'react';
import './Banner.scss';
import { Container, Row, Col } from 'react-bootstrap';
import Button from '../UI/Button';
import HeadingBadge from '../UI/HeadingBadge';
import StaticBanner from './StaticBanner';
import { motion } from 'framer-motion';
import { staggerContainer, slideUp } from '@/lib/animations';

export default function Banner({ data }) {
  if (!data) return null;

  if (data.layout === 'static') {
    return <StaticBanner data={data} />;
  }

  return (
    <section className="banner">
      <div className="banner__overlay"></div>
      <Container>
        <Row>
          <Col lg={7} md={10} xs={12}>
            <motion.div 
              className="banner__content"
              variants={staggerContainer()}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={slideUp}>
                <HeadingBadge label={data.badge} theme="dark" />
              </motion.div>
              <motion.h1 variants={slideUp} className="banner__heading">
                {data.heading}
              </motion.h1>
              <motion.p variants={slideUp} className="banner__desc">
                {data.description}
              </motion.p>
              <motion.div variants={slideUp} className="banner__actions">
                <Button href={data.button.href}>{data.button.text}</Button>
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
