import { FaWhatsapp, FaInstagram, FaFacebookF, FaShoppingBag, FaEnvelope } from 'react-icons/fa';
import { FaTiktok } from 'react-icons/fa6';
import { CONTATO, linkWhatsApp } from '../../data/contato';
import styles from './styles.module.css';

const Contato = () => {
  return (
    <section id="contato" className={styles.section}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>Fale com a gente</span>
        <h2 className={styles.title}>Entre em Contato</h2>
        <p className={styles.text}>
          Seu espaço DeMillus continua com você! Agora nosso atendimento é 100% online, com todo o carinho e atendimento personalizado que você merece. Produtos à pronta entrega e pedidos semanais — é só chamar no WhatsApp!
        </p>

        <a
          href={linkWhatsApp('Olá! Gostaria de saber mais sobre os produtos da Irenoca Demillus.')}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsappBtn}
        >
          <FaWhatsapp className={styles.whatsappIcon} />
          <span>
            <strong>Chamar pelo WhatsApp</strong>
            <small>(11) 94466-9394</small>
          </span>
        </a>

        <a
          href="mailto:irenocaprontaentrega@gmail.com"
          className={styles.emailBtn}
        >
          <FaEnvelope className={styles.whatsappIcon} />
          <span>
            <strong>Enviar um E-mail</strong>
            <small>irenocaprontaentrega@gmail.com</small>
          </span>
        </a>

        <p className={styles.orLabel}>Ou nos siga nas redes sociais</p>

        <div className={styles.socials}>
          <a href="https://www.instagram.com/irenocademillus" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <FaInstagram /> Instagram
          </a>
          <a href={CONTATO.tiktokUrl} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <FaTiktok /> TikTok
          </a>
          <a href="https://www.facebook.com/ConsultoraIrenocaDeMillus" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <FaFacebookF /> Facebook
          </a>
          <a href="https://lista.mercadolivre.com.br/_CustId_226992186_PrCategId_AD" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <FaShoppingBag /> Mercado Livre
          </a>
          <a href="https://shopee.com.br/irenoca_demillus10?entryPoint=ShopBySearch&searchKeyword=irenocademillus" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <FaShoppingBag /> Shopee
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contato;
