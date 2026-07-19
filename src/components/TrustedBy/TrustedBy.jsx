'use client';
import React from 'react';
import './TrustedBy.scss';
import { Container, Row, Col } from 'react-bootstrap';
import { SwiperSlide } from 'swiper/react';
import SwiperWrapper from '../UI/SwiperWrapper';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { slideUp, staggerContainer } from '@/lib/animations';
import { FaCheckCircle } from 'react-icons/fa';

export default function TrustedBy({ data }) {
  if (!data) return null;

  return (
    <section className="trusted-by section-padding">
      <Container>
        <Row className="justify-content-center text-center mb-5">
          <Col lg={8}>
            <motion.h2 
              className="trusted-by__heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={slideUp}
            >
              {data.heading || "Trusted by 500+ Organizations"}
            </motion.h2>
          </Col>
        </Row>
        
        <Row className="mb-5">
          <Col>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={slideUp}
            >
              <SwiperWrapper
                spaceBetween={30}
                slidesPerView={2}
                breakpoints={{
                  640: { slidesPerView: 3 },
                  992: { slidesPerView: 5 }
                }}
                autoplay={{ delay: 2500, disableOnInteraction: false }}
                className="trusted-by__slider"
              >
                {data.logos && data.logos.map((logo, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="trusted-by__logo-wrapper">
                      {logo.image ? (
                        <Image src={logo.image} alt={logo.name || "Client Logo"} fill style={{ objectFit: 'contain', padding: '10px' }} />
                      ) : (
                        <div className="trusted-by__logo-placeholder">{logo.name || "Logo"}</div>
                      )}
                    </div>
                  </SwiperSlide>
                ))}
              </SwiperWrapper>
            </motion.div>
          </Col>
        </Row>

        <Row className="justify-content-center text-center">
          <Col lg={10}>
            <motion.div
              variants={staggerContainer()}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="trusted-by__certifications"
            >
              <motion.h4 variants={slideUp} className="mb-4">Certifications</motion.h4>
              <div className="d-flex flex-wrap justify-content-center gap-4">
                {data.certifications && data.certifications.map((cert, idx) => (
                  <motion.div variants={slideUp} key={idx} className="trusted-by__cert">
                    <FaCheckCircle className="trusted-by__cert-icon" />
                    <span>{cert}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
