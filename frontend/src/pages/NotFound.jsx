import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { categoriesData } from '../data/categoriesData';

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found | Sunrise Industries" description="This page does not exist. Browse SS nipples, fittings and CNC parts from Sunrise Industries, Ahmedabad." path="/404" noindex />
      <section className="section">
        <div className="container not-found">
          <h1>We can't find that page</h1>
          <p>The address may be mistyped, or the page may have moved. These links cover most of what people look for.</p>
          <ul className="link-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All products</Link></li>
            {categoriesData.map((category) => <li key={category.slug}><Link to={category.url}>{category.name}</Link></li>)}
            <li><Link to="/market-area">Cities we supply</Link></li>
            <li><Link to="/contact-us">Contact us</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
