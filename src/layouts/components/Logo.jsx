import monLogo from '../../assets/logo/logo-v2.png'

export function Logo() {
  return (
    <div style={{ borderBottom: "1px solid #ddd", margin: "0 auto", backgroundColor: "#f9f9f9" }}>
      <img
        src={monLogo}
        alt="logo de GesStock"
        style={{
          width: "80%",
          height: "auto",
          maxHeight: "15%",
          objectFit: "contain", // l'image ne sera pas deforme
          borderRadius: "8px",
          display: 'block'
        }}
      />
    </div>
  );
}