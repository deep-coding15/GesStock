import { BlockLeft } from "../components/BlockLeft";
import { BlockRight } from "../components/BlockRight";
import { AdminDashboard } from "../pages/admin/AdminDashboard";

import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import PeopleIcon from '@mui/icons-material/People';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';

export function AdminLayout() {
  const menuItems = [
    { text: "Tableau de bord", icon: <DashboardOutlinedIcon />, active: true },
    { text: "Toutes les ventes", icon: <AttachMoneyIcon />, active: false },
    { text: "Consultation Stock", icon: <Inventory2OutlinedIcon />, active: false },
    { text: "Utilisateurs", icon: <PeopleIcon />, active: false },
    { text: "Rapports", icon: <AssessmentOutlinedIcon />, active: false },
    { text: "Paramètres", icon: <SettingsOutlinedIcon />, active: false },
  ];

  /* const item = {
    title: "Tableau de board",
    description: "Créer une nouvelle transaction",
    active: true // Ajouté pour tester le style bleu
  }; */

  return (
    <>
      <div style={{
        display: "flex",
        gridTemplateColumns: "15% 85%",
        width: "100vw",
        height: "100vh"
      }}>
        <BlockLeft name="solia" role='admin' menuItems={menuItems} backgroundColor="#f0f0f0" />
        <div style={{
          marginLeft: "15%", // On pousse le contenu de la largeur du menu
          width: "85%",
          minHeight: "100vh"
        }}>
          <AdminDashboard active={true} />
        </div>
      </div>
    </>
  );
}
