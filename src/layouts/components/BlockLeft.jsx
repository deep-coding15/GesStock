import {Block} from './Block'
import { UserAvatar } from './UserAvatar'; 
import { FooterLeft } from './FooterLeft';
import { Logo } from './Logo';

export function BlockLeft({ backgroundColor }) {
  return (
    <div style={{
      backgroundColor: backgroundColor,
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <Block value={<Logo />} backgroundColor={backgroundColor} />
      <UserAvatar name="Solia" role="admin" />
      <FooterLeft />
    </div>

  );
}