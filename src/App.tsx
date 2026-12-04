import { useLayoutEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Categorias from './components/Categorias';
import Galeria from './components/Galeria';
import Quiz from './components/Quiz';
import Catalogo from './components/Catalogo';
import Videos from './components/Videos';
import Depoimentos from './components/Depoimentos';
import Localizacao from './components/Localizacao';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import MobileCTA from './components/MobileCTA';
import Tamanho from './components/Tamanho';
import Sacola from './components/Sacola';
import SacolaProvider from './context/SacolaProvider';
import styles from './App.module.css';

const App = () => {
  useLayoutEffect(() => {
    // Respeita quem prefere menos movimento: não esconde nem anima as seções.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sections = Array.from(document.querySelectorAll('section[id]')) as HTMLElement[];

    // useLayoutEffect aplica o estado oculto antes da pintura, evitando o flash (FOUC).
    sections.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(32px)';
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    });

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'none';
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.07, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <SacolaProvider>
      <div className={styles.disclaimer}>
        ⚠️ Somos uma <strong className={styles.disclaimerStrong}>revendedora independente</strong> de produtos DeMillus — <strong className={styles.disclaimerStrongPlain}>não somos a loja oficial da marca.</strong>
      </div>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Categorias />
        <Galeria />
        <Quiz />
        <Tamanho />
        <Catalogo />
        <Videos />
        <Depoimentos />
        <Localizacao />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileCTA />
      <Sacola />
    </SacolaProvider>
  );
};

export default App;
