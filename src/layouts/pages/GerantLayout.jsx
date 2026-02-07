import { BlockLeft } from "../components/BlockLeft";
import { BlockRight } from "../components/BlockRight";

import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';

export function GerantLayout() {
  const menuItems = [
    { text: "Tableau de bord", icon: <DashboardOutlinedIcon />, active: true },
    { text: "Toutes les ventes", icon: <AttachMoneyIcon />, active: false },
    { text: "Nouvelle vente", icon: <AddOutlinedIcon />, active: false },
    { text: "Gestion du Stock", icon: <Inventory2OutlinedIcon />, active: false },
    { text: "Rapports", icon: <AssessmentOutlinedIcon />, active: false },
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
        <BlockLeft name="solia" role='gerant' menuItems={menuItems} backgroundColor="#f0f0f0" />
        <BlockRight title={item.title} description={item.description} active={item.active} />
      </div>
    </>
  );
}
