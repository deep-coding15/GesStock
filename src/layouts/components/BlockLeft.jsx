import {Block} from './Block'
import { UserAvatar } from './UserAvatar'; 
import { FooterLeft } from './FooterLeft';
import { Logo } from './Logo';
import { NavMenu } from './NavMenu';

export function BlockLeft({ name, role, menuItems, backgroundColor }) {

  return (
    <div style={{
      position: "fixed",
      width: "15%",
      zIndex: 100,
      backgroundColor: backgroundColor,
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <Block value={<Logo />} backgroundColor={backgroundColor} />
      <UserAvatar name={name} role={role} />
      <NavMenu menuItems={menuItems}/>
      <FooterLeft />
    </div>
  );
}
