import React from 'react';
import { Link } from 'react-router-dom';

// items: [{ name, path }], last one is the current page
export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map((item, index) => (
        <React.Fragment key={item.path}>
          <span className="separator" aria-hidden="true">/</span>
          {index === items.length - 1
            ? <span className="current" aria-current="page">{item.name}</span>
            : <Link to={item.path}>{item.name}</Link>}
        </React.Fragment>
      ))}
    </nav>
  );
}
