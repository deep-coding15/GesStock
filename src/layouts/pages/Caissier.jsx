import { BlockLeft } from "../components/BlockLeft";
import { BlockRight } from "../components/BlockRight";

import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';

export function Caissier() {
  const menuItems = [
    { text: "Nouvelle vente", icon: <AddOutlinedIcon />, active: true },
    { text: "Mes ventes", icon: <DescriptionOutlinedIcon />, active: false },
  ];

  return (
    <>
      <div style={{
        display: "grid",
        gridTemplateColumns: "15% 85%",
        width: "100vw",
        height: "100vh"
      }}>
        <BlockLeft name="Solia" role='caissier' menuItems={menuItems} backgroundColor="#f0f0f0" />
        <BlockRight />
      </div>
    </>
  );
}
