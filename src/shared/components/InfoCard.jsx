import React from 'react';

/**
 * Composant réutilisable pour afficher une métrique simple.
 * @param {object} props
 * @param {string} props.title - Le titre (ex: "Total des ventes")
 * @param {string} props.value - La valeur (ex: "8 249,81 €")
 * @param {React.ReactNode} props.icon - L'icône MUI à afficher
 * @param {'up' | 'down'} props.trend - La direction de la tendance
 */
export function InfoCard({ title, value, icon, trend }) {
  const trendColor = trend === 'up' ? '#2ecc71' : '#e74c3c'; // Vert pour + / Rouge pour -

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px",
      backgroundColor: "#fff",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      width: "300px" // Taille fixe pour l'exemple
    }}>
      <div>
        <div style={{ fontSize: "1.1rem", color: "#7f8c8d", marginBottom: "5px" }}>
          {title}
        </div>
        <div style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#2c3e50" }}>
          {value}
        </div>
      </div>
      
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "50px",
        height: "50px",
        borderRadius: "8px",
        backgroundColor: `${trendColor}1a` // Couleur de fond légère (RGBA)
      }}>
        {/* L'icône prend la couleur de la tendance */}
        {React.cloneElement(icon, { style: { color: trendColor } })}
      </div>
    </div>
  );
}
