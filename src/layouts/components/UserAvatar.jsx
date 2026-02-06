import { Avatar } from './Avatar'

export function UserAvatar({ name, role }) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "row",    // Aligne Avatar et Texte horizontalement
      alignItems: "center",     // Centre verticalement l'avatar et le texte
      padding: "15px",          // Espace interne
      gap: "15px",              // Espace entre l'avatar et le texte
      fontFamily: "sans-serif",
      width: "100%",            // Prend toute la largeur de BlockLeft
      boxSizing: "border-box",  // Pour que le padding ne dépasse pas des 100%
      borderBottom: "1px solid #ddd"
    }}>
      {/* 1. L'Avatar à gauche */}
      <Avatar name={name} />

      {/* 2. Le groupe de texte à droite */}
      <div style={{ 
        display: "flex", 
        flexDirection: "column", // Empile le Nom au-dessus du Rôle
        justifyContent: "center" 
      }}>
        <span style={{
          fontWeight: "bold",
          fontSize: "1.3rem",
          color: "#333",
          lineHeight: "1.2"
        }}>
          {name}
        </span>

        <span style={{
          fontSize: "0.8rem",
          color: "#7f8c8d",
          textTransform: "uppercase",
          marginTop: "2px"
        }}>
          {role}
        </span>
      </div>
    </div>
  );
}