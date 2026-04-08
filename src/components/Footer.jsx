import React from "react";
import "./Footer.css";

export const Footer = () => {
  const quotes = [
    '"D\'oh!" — Homer Simpson',
    '"¡Ay Caramba!" — Bart Simpson',
    '"Hrmmm..." — Marge Simpson',
    '"Excellent!" — Mr. Burns',
    '"Howdily-doodily!" — Ned Flanders',
  ];
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <footer className="simpsons-footer">
      <span className="footer-text">{quote}</span>
      <span className="footer-right">Springfield, USA © 2026</span>
    </footer>
  );
};