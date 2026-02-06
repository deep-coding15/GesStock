export function Block({ value, backgroundColor }) {
  return (
    <>
      <div style={{
        backgroundColor: backgroundColor,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "0px",
        width: "100%",
        overflow: 'hidden'
      }}>
        {value}
      </div>
    </>
  );
}