import { BlockLeft } from "./BlockLeft";
import { BlockRight } from "./BlockRight";

export function Layout() {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "15% 85%",
      width: "100vw",
      height: "100vh"
    }}>
      <BlockLeft backgroundColor="#f0f0f0" />
      <BlockRight/>
    </div>
  );
}