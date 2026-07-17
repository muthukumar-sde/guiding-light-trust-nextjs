import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import parse from 'html-react-parser';
import './ContentBlock.scss';

export default function ContentBlock({ data }) {
  if (!data || !data.content) return null;

  return (
    <section className="content-block-section section-padding">
      <Container>
        <Row className="justify-content-center">
          <Col lg={9}>
            <div className="content-block__body">
              {parse(data.content)}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
