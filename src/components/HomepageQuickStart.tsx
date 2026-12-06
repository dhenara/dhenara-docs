import React, { JSX } from 'react';
import Link from '@docusaurus/Link';
import './HomepageQuickStart.css';

export default function HomepageQuickStart(): JSX.Element {
  return (
    <section className="quickstart">
      <div className="container">
        <div className="row">
          <div className="col col--6 quickstart-content">
            <h2>Installation guides</h2>
            <div className="quickstart-links">
              <Link className="quickstart-card" to="/dhenara-ai/getting-started/installation">
                <div className="quickstart-card-content">
                  <h3>Dhenara AI Installation</h3>
                  <p>Set up the Python client and provider credentials.</p>
                </div>
                <div className="quickstart-arrow">→</div>
              </Link>
              <Link className="quickstart-card" to="/dhenara-agent/getting-started/installation">
                <div className="quickstart-card-content">
                  <h3>Agent DSL Installation</h3>
                  <p>Set up the agent framework and command-line tools.</p>
                </div>
                <div className="quickstart-arrow">→</div>
              </Link>
            </div>
          </div>
          <div className="col col--6 quickstart-code">
            <div className="code-header">
              <div className="code-pill">pip install</div>
            </div>
            <div className="code-block">
              <pre>
                <code>
                  # Dhenara AI
                  <br />
                  pip install dhenara-ai
                  <br />
                  <br />
                  # Agent DSL
                  <br />
                  pip install dhenara-agent
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
