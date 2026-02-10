import { Container } from 'react-bootstrap';
import { FiPhone, FiInstagram, FiMail, FiMapPin } from 'react-icons/fi';
import footerStyles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={footerStyles.footer}>
      <Container>
        <h5>Contact Us</h5>
        <p>
          <FiPhone className={footerStyles.icon} /> 073 909 2439 (WhatsApp Only)<br />
          <FiInstagram className={footerStyles.icon} /> <a href="https://instagram.com/nextgentutoring">@nextgentutoring</a><br />
          <FiMail className={footerStyles.icon} /> mathsbiologytutor@gmail.com<br />
          <FiMapPin className={footerStyles.icon} /> Hoofstraat 171, Paarl, 7646
        </p>
        <p>&copy; 2026 NextGen Tutoring</p>
      </Container>
    </footer>
  );
};

export default Footer;