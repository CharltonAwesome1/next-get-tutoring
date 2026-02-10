import { Navbar, Container } from 'react-bootstrap';
import headerStyles from './Header.module.css';

const Header = () => {
  return (
    <Navbar className={headerStyles.header}>
      <Container>
        <Navbar.Brand href="/" className={headerStyles.brand}>
          <img src="/favicon.ico" alt="Logo" width="36" height="36" className={headerStyles.logo} />
          <div>
            <div className={headerStyles.brandMain}>NextGen Tutoring</div>
            <div className={headerStyles.brandSub}>Foster Your Future • ESTD 2020</div>
          </div>
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default Header;