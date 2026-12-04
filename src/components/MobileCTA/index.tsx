import { FaBookOpen, FaWhatsapp } from 'react-icons/fa';
import { linkWhatsApp } from '../../data/contato';
import styles from './styles.module.css';

const MobileCTA = () => (
  <div className={styles.bar}>
    <a href="#catalogo" className={styles.btnCatalogo}>
      <FaBookOpen />
      <span>Catálogo</span>
    </a>
    <a
      href={linkWhatsApp('Olá! Gostaria de saber mais sobre os produtos da Irenoca Demillus.')}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.btnWhatsapp}
    >
      <FaWhatsapp />
      <span>WhatsApp</span>
    </a>
  </div>
);

export default MobileCTA;
