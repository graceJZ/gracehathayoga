import React, { useEffect, useState } from 'react';
import './Offerings.css';

const Offerings = () => {
  const [programs, setPrograms] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch('/yoga.json')
      .then(response => response.json())
      .then(data => setPrograms(data))
      .catch(error => console.error('Error fetching the programs:', error));
  }, []);

  const displayedPrograms = showAll ? programs : programs.slice(0, 6);

  return (
    <section id="offerings" className="section program-offerings">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Practices</span>
          <h2>Our Offerings</h2>
          <p>Each practice is taught in full, as a complete process you can carry home and make your own.</p>
        </div>
        <div className="program-grid">
          {displayedPrograms.map((program, i) => (
            <a key={program.yoga_id} href={`/#/yoga/${program.yoga_id}`} className="program-card">
              <div className="program-image">
                <img src={program.image_url} alt={program.name} loading="lazy" />
                <span className="program-number">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{program.name}</h3>
              <p>{program.tagline}</p>
              <span className="link-arrow">Discover</span>
            </a>
          ))}
        </div>
        {programs.length > 6 && (
          <div className="show-more-container">
            <button className="btn btn-ghost" onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Show fewer' : 'Show all practices'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Offerings;
