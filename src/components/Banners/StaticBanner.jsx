import React from 'react';
import { Container } from 'react-bootstrap';
import Breadcrumbs from '../UI/Breadcrumbs';
import './StaticBanner.scss';

export default function StaticBanner({ data }) {
  if (!data) return null;

  return (
    <section className="static-banner">
      <Container>
        <Breadcrumbs items={data.breadcrumbs} />
        <h1 className="static-banner__heading">
          {data.heading}
        </h1>
      </Container>
    </section>
  );
}
