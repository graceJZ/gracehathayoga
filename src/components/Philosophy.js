import React from 'react';
import './Philosophy.css';

const Philosophy = () => (
  <section className="philosophy">
    <div className="philosophy-half sun">
      <span className="philosophy-syllable">Ha</span>
      <h3>The sun</h3>
      <p>Strength, warmth and steady effort. The practices that build a stable, vibrant body.</p>
    </div>
    <div className="philosophy-center">
      <span className="eyebrow">Hatha</span>
      <p>Not just exercise, but a way to bring the body and mind into balance, so that stillness becomes natural.</p>
    </div>
    <div className="philosophy-half moon">
      <span className="philosophy-syllable">Tha</span>
      <h3>The moon</h3>
      <p>Stillness, ease and receptivity. The quiet that lets the practice settle within.</p>
    </div>
  </section>
);

export default Philosophy;
