import React from 'react';
import Link from 'next/link';
import './Breadcrumbs.scss';

export default function Breadcrumbs({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="breadcrumbs">
      {items.map((crumb, index) => (
        <React.Fragment key={index}>
          {crumb.link ? (
            <Link href={crumb.link} className="breadcrumbs__link">
              {crumb.label}
            </Link>
          ) : (
            <span className="breadcrumbs__current">{crumb.label}</span>
          )}
          {index < items.length - 1 && (
            <span className="breadcrumbs__separator">/</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
