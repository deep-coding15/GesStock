import DashboardIcon from '@mui/icons-material/Dashboard';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';

export function NavMenu({menuItems}) {
  
    if (!menuItems || !Array.isArray(menuItems)) return null;

  return (
    <nav style={{ width: "100%", marginTop: "20px" }}>
      {menuItems.map((item, index) => (
        <div 
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "12px 20px",
            gap: "15px",
            cursor: "pointer",
            backgroundColor: item.active ? "#e3f2fd" : "transparent",
            color: item.active ? "#1976d2" : "#555",
            borderLeft: item.active ? "4px solid #1976d2" : "4px solid transparent",
            transition: "0.2s"
          }}
        >
          {item.icon}
          <span style={{ fontWeight: item.active ? "600" : "400" }}>
            {item.text}
          </span>
        </div>
      ))}
    </nav>
  );
}