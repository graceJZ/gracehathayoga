import React from 'react';
import { HashLink } from 'react-router-hash-link';
import './Intro.css';

const Intro = () => {
  return (
    <section id="intro" className="hero">
      <div className="hero-inner wrap">
        <div className="hero-text">
          <span className="eyebrow">Classical Hatha Yoga · Seattle</span>
          <h1>Where the sun<br />meets the <em>moon</em></h1>
          <p className="hero-lead">
            Hatha yoga brings together <strong>ha</strong>, the sun, and <strong>tha</strong>, the moon:
            the active and the receptive within us. Grace Hatha Yoga teaches classical practices in their
            traditional form, to bring balance to body, breath and mind.
          </p>
          <div className="hero-actions">
            <HashLink smooth to="/#future-class" className="btn btn-sun">Upcoming classes</HashLink>
            <HashLink smooth to="/#offerings" className="btn btn-ghost">Explore practices</HashLink>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-breath" aria-hidden="true">
            <span className="hero-halo" />
            <span className="hero-ripple" />
            <span className="hero-ripple delay" />
          </div>
          <img src="/logos/logo-mark.png" alt="Grace Hatha Yoga: a figure seated in meditation between the sun and the moon" />
        </div>
      </div>
    </section>
  );
};

export default Intro;
