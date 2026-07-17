import React from 'react';
import './Button.scss';
import { FaArrowRight } from 'react-icons/fa6';
import Link from 'next/link';

export default function Button({ children, href, onClick }) {
  const content = (
    <>
      <span className="btn__text">{children}</span>
      <span className="btn__icon">
        <FaArrowRight style={{ transform: 'rotate(-45deg)' }} />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className="btn-arrow">
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className="btn-arrow">
      {content}
    </button>
  );
}
