import React from 'react';
import './Stats.scss';
import { Container, Row, Col } from 'react-bootstrap';
import iconMap from '../../utils/iconMap';

export default function Stats({ data }) {
  if (!data) return null;

  return (
    <section className="stats section-padding pb-0">
      <Container>
        <div className="stats-box">
          <Row className="g-4 g-lg-5">
            {data.map((stat) => (
              <Col key={stat.id} md={4} xs={12}>
                <div className="stats-item">
                  <div className="stats-item__icon">
                    {iconMap[stat.icon]}
                  </div>
                  <h3 className="stats-item__number">{stat.number}</h3>
                  <h4 className="stats-item__title">{stat.title}</h4>
                  <p className="stats-item__desc">{stat.description}</p>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
}
