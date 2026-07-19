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
          <Row className="align-items-center gy-4">
            <Col lg={3} md={12} xs={12} className="text-lg-start text-center">
              <div className="footer-top__brand justify-content-lg-start justify-content-center">
                <Image src={SiteConfig.logo} alt={`${SiteConfig.siteName} Logo`} width={48} height={48} style={{ objectFit: 'contain' }} />
                <span className="footer-top__brand-name">
                  <span className="brand-highlight">{SiteConfig.siteName.split(' ')[0]}</span>{' '}
                  <span className="brand-rest">{SiteConfig.siteName.split(' ').slice(1).join(' ')}</span>
                </span>
              </div>
            </Col>
            <Col lg={6} md={12} xs={12} className="text-center">
              <p className="footer-top__text mx-auto" style={{ maxWidth: '600px' }}>
                {SiteConfig.footer.description}
              </p>
            </Col>
            <Col lg={3} md={12} xs={12} className="d-flex justify-content-lg-end justify-content-center">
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

            <Col lg={4} md={12} xs={12}>
              <SubscribeForm subscribeText={SiteConfig.footer.subscribeText} />
            </Col>

            {/* Dynamic Footer Columns */}
            {SiteConfig.footer.columns.map((col, colIdx) => (
              <Col key={colIdx} lg={colIdx === 0 ? 2 : 3} md={4} sm={6} xs={12}>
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
