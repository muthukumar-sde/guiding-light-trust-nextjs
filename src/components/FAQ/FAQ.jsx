'use client';

import React, { useContext } from 'react';
import './FAQ.scss';
import Image from 'next/image';
import { Container, Row, Col, Accordion, useAccordionButton, AccordionContext } from 'react-bootstrap';
import { FaPlus, FaMinus } from 'react-icons/fa6';
import HeadingBadge from '../UI/HeadingBadge';

function CustomToggle({ children, eventKey }) {
  const { activeEventKey } = useContext(AccordionContext);
  const decoratedOnClick = useAccordionButton(eventKey);
  const isCurrentEventKey = activeEventKey === eventKey;

  return (
    <div 
      className="faq-accordion__header" 
      onClick={decoratedOnClick}
    >
      <h4 className="faq-accordion__question">{children}</h4>
      <span className="faq-accordion__icon">
        {isCurrentEventKey ? <FaMinus /> : <FaPlus />}
      </span>
    </div>
  );
}

function FaqItem({ faq }) {
  const { activeEventKey } = useContext(AccordionContext);
  const isActive = activeEventKey === faq.id.toString();

  return (
    <div className={`faq-accordion__item ${isActive ? 'active' : ''}`}>
      <CustomToggle eventKey={faq.id.toString()}>
        {faq.question}
      </CustomToggle>
      <Accordion.Collapse eventKey={faq.id.toString()}>
        <div className="faq-accordion__body">
          <p className="faq-accordion__answer">{faq.answer}</p>
        </div>
      </Accordion.Collapse>
    </div>
  );
}

export default function FAQ({ data }) {
  if (!data) return null;

  return (
    <section className="faq section-padding">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={5} md={12}>
            <div className="faq-image">
              <Image 
                src={data.image} 
                alt="FAQ Illustration" 
                width={600} 
                height={750} 
                className="img-fluid img-zoom"
              />
            </div>
          </Col>
          <Col lg={7} md={12}>
            <div className="faq-content">
              <HeadingBadge label={data.badge} theme="light" />
              <h2 className="faq-content__title">{data.heading}</h2>
              
              <Accordion defaultActiveKey="1" className="faq-accordion">
                {data.items.map((faq) => (
                  <FaqItem key={faq.id} faq={faq} />
                ))}
              </Accordion>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
