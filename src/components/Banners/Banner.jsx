import React from 'react';
import './Banner.scss';
import { Container, Row, Col } from 'react-bootstrap';
import Button from '../UI/Button';
import HeadingBadge from '../UI/HeadingBadge';
import StaticBanner from './StaticBanner';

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
            <div className="banner__content">
              <HeadingBadge label={data.badge} theme="dark" />
              <h1 className="banner__heading">
                {data.heading}
              </h1>
              <p className="banner__desc">
                {data.description}
              </p>
              <div className="banner__actions">
                <Button href={data.button.href}>{data.button.text}</Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
