'use client';
import React from 'react';
import './LandingBanner.scss';
import { Container, Row, Col, Breadcrumb } from 'react-bootstrap';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { staggerContainer, slideUp } from '@/lib/animations';

export default function LandingBanner({ data }) {
  if (!data) return null;

  return (
    <section className="landing-banner" style={{ backgroundImage: `url(${data.image})` }}>
      <div className="landing-banner__overlay"></div>
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <motion.div 
              className="landing-banner__content"
              variants={staggerContainer()}
              initial="hidden"
              animate="visible"
            >
              <motion.h1 variants={slideUp} className="landing-banner__heading">
                {data.heading}
              </motion.h1>
              
              {data.breadcrumbs && (
                <motion.div variants={slideUp}>
                  <Breadcrumb className="landing-banner__breadcrumbs justify-content-center">
                    {data.breadcrumbs.map((crumb, idx) => (
                      <Breadcrumb.Item 
                        key={idx}
                        active={idx === data.breadcrumbs.length - 1}
                        linkAs={idx !== data.breadcrumbs.length - 1 ? Link : undefined}
                        href={idx !== data.breadcrumbs.length - 1 ? crumb.href : undefined}
                      >
                        {crumb.label}
                      </Breadcrumb.Item>
                    ))}
                  </Breadcrumb>
                </motion.div>
              )}
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
