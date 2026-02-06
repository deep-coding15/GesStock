export function Avatar({ name }) {
  const initiale = name.charAt(0).toUpperCase();
  return (
    <div style={{
      width: "50px",          // Taille fixe
      height: "50px",         // Taille fixe
      minWidth: "50px",       // Empêche le flex de rétrécir l'avatar
      borderRadius: "50%",
      backgroundColor: "#3498db",
      color: "white",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "18px",
      fontWeight: "bold",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    }}>
      {initiale}
    </div>
  );
}