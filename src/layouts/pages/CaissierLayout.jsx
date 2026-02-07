import { BlockLeft } from "../components/BlockLeft";
import { BlockRight } from "../components/BlockRight";

import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';

export function CaissierLayout() {
  const menuItems = [
    { text: "Nouvelle vente", icon: <AddOutlinedIcon />, active: true },
    { text: "Mes ventes", icon: <DescriptionOutlinedIcon />, active: false },
  ];

  const item = {
    title: "Nouvelle Vente",
    description: "Créer une nouvelle transaction",
    active: true // Ajouté pour tester le style bleu
  };

  return (
    <>
      <div style={{
        display: "grid",
        gridTemplateColumns: "15% 85%",
        width: "100vw",
        height: "100vh"
      }}>
        <BlockLeft name="Solia" role='caissier' menuItems={menuItems} backgroundColor="#f0f0f0" />
        <BlockRight title={item.title} description={item.description} active={item.active} />

      </div>
    </>
  );
}
