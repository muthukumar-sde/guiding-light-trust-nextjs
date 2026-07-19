'use client';
import React from 'react';
import './IntroContent.scss';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { slideUp, staggerContainer } from '@/lib/animations';

export default function IntroContent({ data }) {
  if (!data) return null;

  return (
    <section className="intro-content section-padding">
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={9}>
            <motion.div
              variants={staggerContainer(0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {data.heading && (
                <motion.h2 
                  className="intro-content__heading mb-4" 
                  variants={slideUp}
                >
                  {data.heading}
                </motion.h2>
              )}
              {data.content && (
                <motion.p 
                  className="intro-content__text" 
                  variants={slideUp}
                >
                  {data.content}
                </motion.p>
              )}
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
