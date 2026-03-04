// src/components/Card.jsx
import React from "react";
import "./Card.css"; // Puedes crear estilos propios

export const Card = ({ trek }) => {
  return (
    <div className="trek-card">
      <img
        src={trek.image || "/placeholder.jpg"} 
        alt={trek.name}
        className="trek-image"
      />
      <div className="trek-info">
        <h3 className="trek-name">{trek.name}</h3>
        <p className="trek-description">{trek.description}</p>
        <p className="trek-island">{trek.island}</p>
        <p className="trek-date">{trek.date}</p>
      </div>
    </div>
  );
};