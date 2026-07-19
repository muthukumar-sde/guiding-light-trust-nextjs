'use client';
import React from 'react';
import './CallToAction.scss';
import { Container, Row, Col } from 'react-bootstrap';
import Button from '../UI/Button';
import { motion } from 'framer-motion';
import { slideUp, staggerContainer } from '@/lib/animations';

export default function CallToAction({ data }) {
  if (!data) return null;

  return (
    <section className="cta-section section-padding">
      <Container>
        <Row className="justify-content-center">
          <Col lg={10} xl={9}>
            <motion.div 
              className="cta-section__content text-center"
              variants={staggerContainer(0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.h2 
                className="cta-section__heading" 
                variants={slideUp}
              >
                {data.heading || "Ready to get started?"}
              </motion.h2>
              
              <motion.p 
                className="cta-section__text" 
                variants={slideUp}
              >
                {data.text || "Join us today and experience the difference."}
              </motion.p>
              
              <motion.div 
                className="cta-section__buttons" 
                variants={slideUp}
              >
                {data.buttons && data.buttons.map((btn, idx) => (
                  <Button 
                    key={idx} 
                    href={btn.link} 
                    className={`btn ${btn.type === 'outline' ? 'btn-outline' : btn.type === 'blue' ? 'btn-blue' : 'btn-secondary'}`}
                  >
                    {btn.label}
                  </Button>
                ))}
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
