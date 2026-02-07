import React from "react";
import { Block } from "./Block";

export function BlockRight({ title, description, valueCard, active = true }) {

  return (
    <div style={{ width: "100%", height: "100%", padding: "20px", boxSizing: "border-box" }}>
      <header style={{ marginBottom: "30px" }}>
        <div
          style={{
            display: "flex",           // Changé de block à flex
            flexDirection: "column",   // Empile titre et description
            padding: "16px 0px",
            
            gap: "4px",                // Espace entre titre et description
            cursor: "pointer",
            borderRadius: "8px",       // Coins arrondis pour un look moderne
            backgroundColor: active ? "#e3f2fd" : "#f8f9fa",
            color: active ? "#1976d2" : "#555",
            transition: "all 0.3s ease",
            boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
          }}
        >
          <div style={{
            fontWeight: "700",         // Gras
            fontSize: "1.2rem",        // Taille du titre
          }}>
            {title}
          </div>

          <div style={{
            fontWeight: "400",
            fontSize: "0.9rem",        // Taille de la description
            opacity: 0.8               // Légèrement plus discret
          }}>
            {description}
          </div>
        </div>
      </header>

      {/* Ton composant de contenu en dessous */}
      <Block value="Ici le contenu principal de la page" backgroundColor="#fff" />
      {valueCard}
    </div>
  );
}

