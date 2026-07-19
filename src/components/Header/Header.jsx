'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import './Header.scss';
import { Container, Row, Col } from 'react-bootstrap';
import Button from '../UI/Button';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaAngleDown } from 'react-icons/fa';
import SiteConfig from '../../data/SiteConfig.json';
import iconMap from '../../utils/iconMap';

function DesktopNavItem({ item }) {
  if (!item.children) {
    return (
      <li>
        <Link href={item.href}>{item.label}</Link>
      </li>
    );
  }

  return (
    <li className="has-dropdown">
      <Link href={item.href} className="dropdown-link">
        {item.label} <FaAngleDown className="dropdown-icon" />
      </Link>
      <ul className="dropdown-menu">
        {item.children.map((child, idx) => (
          <DesktopNavItem key={idx} item={child} />
        ))}
      </ul>
    </li>
  );
}

function MobileNavItem({ item, closeMenu }) {
  const [isOpen, setIsOpen] = useState(false);
  
  if (!item.children) {
    return (
      <li>
        <Link href={item.href} onClick={closeMenu}>{item.label}</Link>
      </li>
    );
  }

  return (
    <li className="has-mobile-dropdown">
      <div className="mobile-dropdown-toggle" onClick={() => setIsOpen(!isOpen)}>
        <span>{item.label}</span>
        <FaAngleDown className={`mobile-dropdown-icon ${isOpen ? 'open' : ''}`} />
      </div>
      {isOpen && (
        <ul className="mobile-dropdown-menu">
          {item.children.map((child, idx) => (
            <MobileNavItem key={idx} item={child} closeMenu={closeMenu} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.overflow = 'hidden';
    } else {
      const top = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      if (top) {
        window.scrollTo(0, parseInt(top || '0', 10) * -1);
      }
    }
    return () => {
      const top = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      if (top) {
        window.scrollTo(0, parseInt(top || '0', 10) * -1);
      }
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* ── Topbar ── */}
      <div className="header-topbar">
        <Container>
          <Row className="align-items-center">
            <Col md={8} xs={12}>
              <ul className="header-topbar__contact">
                <li>
                  <a href={`tel:${SiteConfig.contact.phone.replace(/\\s+/g, '')}`}>
                    <FaPhoneAlt />&nbsp;{SiteConfig.contact.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SiteConfig.contact.email}`}>
                    <FaEnvelope />&nbsp;{SiteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </Col>
            <Col md={4} xs={12} className="d-flex justify-content-md-end justify-content-start mt-2 mt-md-0">
              <div className="header-topbar__social">
                {SiteConfig.social.map((soc, idx) => (
                  <Link key={idx} href={soc.href} aria-label={soc.platform}>{iconMap[soc.platform]}</Link>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ── Main Nav ── */}
      <header className="header-main">
        <Container>
          <div className="header-main__inner">
            <div className="header-main__logo">
              <Link href="/">
                <Image src={SiteConfig.logo} alt={`${SiteConfig.siteName} Logo`} width={44} height={44} style={{ objectFit: 'contain' }} />
                <span className="header-main__logo-text">
                  <span className="brand-highlight">{SiteConfig.siteName.split(' ')[0]}</span>{' '}
                  <span className="brand-rest">{SiteConfig.siteName.split(' ').slice(1).join(' ')}</span>
                </span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="header-main__nav header-main__nav--desktop">
              <ul>
                {SiteConfig.headerNav.map((link, idx) => (
                  <DesktopNavItem key={idx} item={link} />
                ))}
              </ul>
            </nav>

            <div className="header-main__actions">
              <Link href="/contact" className="header-donate-btn header-donate-btn--desktop">
                Donate Now
              </Link>

              <button
                className={`header-burger ${menuOpen ? 'header-burger--open' : ''}`}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
              >
                <span className="header-burger__line" />
                <span className="header-burger__line" />
                <span className="header-burger__line" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* ── Mobile Drawer Overlay ── */}
      <div
        className={`header-overlay ${menuOpen ? 'header-overlay--visible' : ''}`}
        onClick={closeMenu}
      />

      {/* ── Mobile Drawer ── */}
      <nav className={`header-drawer ${menuOpen ? 'header-drawer--open' : ''}`}>
        <div className="header-drawer__top">
          <div className="header-main__logo">
            <Link href="/" onClick={closeMenu}>
              <Image src={SiteConfig.logo} alt={`${SiteConfig.siteName} Logo`} width={44} height={44} style={{ objectFit: 'contain' }} />
              <span className="header-main__logo-text">
                <span className="brand-highlight">{SiteConfig.siteName.split(' ')[0]}</span>{' '}
                <span className="brand-rest">{SiteConfig.siteName.split(' ').slice(1).join(' ')}</span>
              </span>
            </Link>
          </div>
          <button className="header-drawer__close" onClick={closeMenu} aria-label="Close menu">✕</button>
        </div>

        <ul className="header-drawer__links">
          {SiteConfig.headerNav.map((link, idx) => (
            <MobileNavItem key={idx} item={link} closeMenu={closeMenu} />
          ))}
        </ul>

        <Link href="/contact" className="header-donate-btn header-donate-btn--mobile" onClick={closeMenu}>
          Donate Now
        </Link>

        <div className="header-drawer__social">
          {SiteConfig.social.map((soc, idx) => (
            <Link key={idx} href={soc.href} aria-label={soc.platform}>{iconMap[soc.platform]}</Link>
          ))}
        </div>
      </nav>
    </>
  );
}
