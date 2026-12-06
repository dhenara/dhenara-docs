import React, { JSX } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import './HomepageHero.css';

export default function HomepageHero(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();

  return (
    <header className="hero-banner">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">{siteConfig.title}</h1>
          <p className="hero-subtitle">Guides and examples for the original Dhenara Python packages.</p>
          <div className="hero-buttons">
            <Link className="button button--primary button--lg" href="https://dhenara.com/">
              Visit dhenara.com
            </Link>
          </div>
          <div className="hero-deprecated-link">
            <Link to="/dhenara-ai/introduction">Dhenara AI docs</Link>
            {' · '}
            <Link to="/dhenara-agent/introduction">Agent DSL docs</Link>
          </div>
        </div>
        <div className="hero-graphic">
          <div className="hero-graphic-inner">
            <div className="cube-1"></div>
            <div className="cube-2"></div>
            <div className="cube-3"></div>
          </div>
        </div>
      </div>
    </header>
  );
}
