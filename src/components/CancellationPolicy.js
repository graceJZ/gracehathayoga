import React from 'react';
import cancellationPolicyText from './cancellationPolicyText';
import './Detail.css';

const CancellationPolicy = () => {
  return (
    <article className="policy">
      <header className="page-header">
        <span className="eyebrow">Policies</span>
        <h1>Cancellation Policy</h1>
      </header>
      <div className="wrap policy-body prose" style={{ maxWidth: 760, padding: '64px 0 96px' }}>
        <ul>
          {cancellationPolicyText.split('\n').map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default CancellationPolicy;
