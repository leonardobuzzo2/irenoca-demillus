import { useState } from 'react';
import { FaWhatsapp, FaTimes } from 'react-icons/fa';
import { linkWhatsApp } from '../../data/contato';
import styles from './styles.module.css';

const WhatsAppFloat = () => {
  const [tooltipVisible, setTooltipVisible] = useState(false);

  return (
    <div className={styles.wrapper}>
      {tooltipVisible && (
        <div className={styles.tooltip}>
          <button
            className={styles.closeTooltip}
            onClick={() => setTooltipVisible(false)}
            aria-label="Fechar"
          >
            <FaTimes />
          </button>
          <p>Olá! Como posso te ajudar?</p>
          <a
            href={linkWhatsApp('Olá! Gostaria de saber mais sobre os produtos da Irenoca Demillus.')}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.tooltipBtn}
            onClick={() => setTooltipVisible(false)}
          >
            <FaWhatsapp /> Iniciar conversa
          </a>
        </div>
      )}

      <button
        className={styles.fab}
        onClick={() => setTooltipVisible(!tooltipVisible)}
        aria-label="Abrir WhatsApp"
      >
        <FaWhatsapp className={styles.icon} />
        <span className={styles.pulse} />
      </button>
    </div>
  );
};

export default WhatsAppFloat;
