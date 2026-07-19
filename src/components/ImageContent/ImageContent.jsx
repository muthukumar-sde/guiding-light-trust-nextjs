'use client';
import React from 'react';
import './ImageContent.scss';
import { Container, Row, Col } from 'react-bootstrap';
import Image from 'next/image';
import Button from '../UI/Button';
import { motion } from 'framer-motion';
import { slideUp, staggerContainer } from '@/lib/animations';

export default function ImageContent({ data }) {
  if (!data) return null;

  // Configuration
  const isImageRight = data.imagePosition === 'right';
  const bgColorClass = data.backgroundColor === 'white' ? 'image-content--bg-white' : 'image-content--bg-grey';
  
  const ImageCol = (
    <Col lg={6} className={`image-content__image-col ${isImageRight ? 'order-lg-2' : 'order-lg-1'}`}>
      <motion.div 
        className="image-content__image-wrapper"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <Image 
          src={data.image || "/images/placeholder.jpg"} 
          alt={data.heading || "Image"} 
          fill 
          sizes="(max-width: 991px) 100vw, 50vw"
        />
      </motion.div>
    </Col>
  );

  // Create the Content Column
  const ContentCol = (
    <Col lg={6} className={`image-content__content-col ${isImageRight ? 'order-lg-1' : 'order-lg-2'}`}>
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {data.heading && (
          <motion.h2 className="image-content__heading" variants={slideUp}>
            {data.heading}
          </motion.h2>
        )}
        
        {data.content && (
          <motion.div 
            className="image-content__text" 
            variants={slideUp} 
            dangerouslySetInnerHTML={{ __html: data.content }}
          />
        )}
        
        {data.buttons && data.buttons.length > 0 && (
          <motion.div className="image-content__buttons" variants={slideUp}>
            {data.buttons.map((btn, idx) => (
              <Button 
                key={idx} 
                href={btn.link} 
                className={`btn ${btn.type === 'outline' ? 'btn-outline-primary' : 'btn-primary'}`}
              >
                {btn.label}
              </Button>
            ))}
          </motion.div>
        )}
      </motion.div>
    </Col>
  );

  return (
    <section className={`image-content section-padding ${bgColorClass}`}>
      <Container>
        <Row className="align-items-center gy-5">
          {ImageCol}
          {ContentCol}
        </Row>
      </Container>
    </section>
  );
}
