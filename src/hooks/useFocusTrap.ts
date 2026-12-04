import { useEffect, type RefObject } from 'react';

const SELETOR_FOCAVEL = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const elementosFocaveis = (container: HTMLElement): HTMLElement[] =>
  Array.from(container.querySelectorAll<HTMLElement>(SELETOR_FOCAVEL))
    // Ignora o que está oculto (display:none etc.).
    .filter(el => el.getClientRects().length > 0);

/**
 * Prende o foco do teclado dentro de `ref` enquanto `ativo` for verdadeiro.
 * Ao ativar, guarda o elemento focado anteriormente e move o foco para o
 * primeiro focável do container (ou o próprio container). Tab/Shift+Tab
 * ciclam entre o primeiro e o último focável. Ao desativar/desmontar,
 * restaura o foco no elemento guardado.
 */
export function useFocusTrap<T extends HTMLElement>(
  ref: RefObject<T | null>,
  ativo: boolean,
): void {
  useEffect(() => {
    if (!ativo) return;
    const container = ref.current;
    if (!container) return;

    const anterior = document.activeElement as HTMLElement | null;

    const iniciais = elementosFocaveis(container);
    (iniciais[0] ?? container).focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const focaveis = elementosFocaveis(container);
      if (focaveis.length === 0) {
        e.preventDefault();
        return;
      }
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      const atual = document.activeElement;

      if (e.shiftKey) {
        if (atual === primeiro || !container.contains(atual)) {
          e.preventDefault();
          ultimo.focus();
        }
      } else if (atual === ultimo || !container.contains(atual)) {
        e.preventDefault();
        primeiro.focus();
      }
    };

    container.addEventListener('keydown', onKeyDown);
    return () => {
      container.removeEventListener('keydown', onKeyDown);
      anterior?.focus?.();
    };
  }, [ativo, ref]);
}

export default useFocusTrap;
