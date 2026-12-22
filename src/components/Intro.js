import React from 'react';
import { HashLink } from 'react-router-hash-link';
import './Intro.css';

const Intro = () => {
  return (
    <section id="intro" className="hero">
      <div className="hero-inner wrap">
        <div className="hero-text">
          <span className="eyebrow">Classical Hatha Yoga · Seattle</span>
          <h1>Discover the ancient science of <em>Hatha Yoga</em> for holistic <span className="nowrap">well-being.</span></h1>
          <p className="hero-lead">
            Hatha yoga brings together <strong>ha</strong>, the sun, and <strong>tha</strong>, the moon:
            the active and the receptive within us. Grace Hatha Yoga teaches classical practices in their
            traditional form, to bring balance to body and mind.
          </p>
          <div className="hero-actions">
            <HashLink smooth to="/#future-class" className="btn btn-sun">Upcoming classes</HashLink>
            <HashLink smooth to="/#offerings" className="btn btn-ghost">Explore practices</HashLink>
          </div>
        </div>
        <div className="hero-art">
          {/* Ha (sun) and Tha (moon) draw together around the seated figure. */}
          <div className="hero-mark" role="img" aria-label="Grace Hatha Yoga: a figure seated in meditation between the sun and the moon">
            <div className="hero-layer sun"><img src="/logos/hero-sun.png" alt="" /></div>
            <div className="hero-layer moon"><img src="/logos/hero-moon.png" alt="" /></div>
            <div className="hero-layer figure"><img src="/logos/hero-figure.png" alt="" /></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
