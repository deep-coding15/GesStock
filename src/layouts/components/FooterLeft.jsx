import LogoutIcon from '@mui/icons-material/Logout';

export function FooterLeft() {
  return (
    <div style={{
      marginTop: "auto",      // Pousse l'élément vers le bas
      width: "100%",          // Prend toute la largeur
      padding: "20px 0px",        // Espace par rapport au bord
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderTop: "1px solid #ddd", // Optionnel : petite ligne de séparation
      cursor: "pointer",
      gap: "10px",
      color: "#e74c3c",       // Couleur rouge pour le logout
      transition: "background 0.3s"
    }}
    onMouseEnter={(e) => e.target.style.backgroundColor = "#fee2e2"}
    onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
    >
      <LogoutIcon />
      <span style={{ fontWeight: "600" }}>Déconnexion</span>
    </div>
  );
}