import React from 'react';

// Renders a newline-separated text field from the JSON data as paragraphs or list items.
const TextLines = ({ text, as = 'p' }) => {
  if (!text) return null;
  const lines = text.split('\n');
  if (as === 'li') {
    return <ul>{lines.map((line, index) => <li key={index}>{line}</li>)}</ul>;
  }
  return <div>{lines.map((line, index) => <p key={index}>{line}</p>)}</div>;
};

export default TextLines;
