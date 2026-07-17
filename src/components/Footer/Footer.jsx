import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import './Footer.scss';
import { Container, Row, Col } from 'react-bootstrap';
import SiteConfig from '../../data/SiteConfig.json';
import iconMap from '../../utils/iconMap';
import SubscribeForm from './SubscribeForm';

export default function Footer() {
  return (
    <footer className="footer">
      <Container>

        {/* ── Top: Logo | Text | Social ── */}
        <div className="footer-top">
          <Row className="align-items-center gy-3">
            <Col lg={3} md={4} xs={12}>
              <div className="footer-top__brand">
                <Image src={SiteConfig.logo} alt={`${SiteConfig.siteName} Logo`} width={48} height={48} style={{ objectFit: 'contain' }} />
                <span className="footer-top__brand-name">{SiteConfig.siteName}</span>
              </div>
            </Col>
            <Col lg={6} md={4} xs={12}>
              <p className="footer-top__text">
                {SiteConfig.footer.description}
              </p>
            </Col>
            <Col lg={3} md={4} xs={12} className="d-flex justify-content-md-end justify-content-start">
              <div className="footer-top__social">
                {SiteConfig.social.map((soc, idx) => (
                  <Link key={idx} href={soc.href} aria-label={soc.platform}>{iconMap[soc.platform]}</Link>
                ))}
              </div>
            </Col>
          </Row>
        </div>

        {/* ── Divider ── */}
        <hr className="footer-divider" />

        {/* ── Middle: Subscribe + 3 Link Columns ── */}
        <div className="footer-middle">
          <Row className="gy-5">

            <Col lg={4} md={6} xs={12}>
              <SubscribeForm subscribeText={SiteConfig.footer.subscribeText} />
            </Col>

            {/* Dynamic Footer Columns */}
            {SiteConfig.footer.columns.map((col, colIdx) => (
              <Col key={colIdx} lg={colIdx === 0 ? 2 : 3} md={3} xs={colIdx === 2 ? 12 : 6}>
                <div className="footer-widget">
                  <h4 className="footer-widget__title">{col.title}</h4>
                  <ul className="footer-widget__list">
                    {col.links.map((link, linkIdx) => (
                      <li key={linkIdx}><Link href={link.href}>{link.label}</Link></li>
                    ))}
                  </ul>
                </div>
              </Col>
            ))}

          </Row>
        </div>

        {/* ── Bottom: Copyright ── */}
        <hr className="footer-divider" />
        <div className="footer-bottom">
          <p>{SiteConfig.footer.copyright}</p>
        </div>

      </Container>
    </footer>
  );
}
