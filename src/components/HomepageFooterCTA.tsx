import React, { JSX } from 'react';
import Link from '@docusaurus/Link';
import './HomepageFooterCTA.css';

export default function HomepageFooterCTA(): JSX.Element {
  return (
    <section className="footer-cta">
      <div className="container">
        <div className="footer-cta-content">
          <h2>Dhenara platform</h2>
          <div className="footer-cta-buttons">
            <Link className="button button--primary button--lg" href="https://dhenara.com/">
              Visit dhenara.com
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
