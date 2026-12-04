# Changelog

Todas as mudanças relevantes deste projeto são registradas neste arquivo.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e o projeto adota [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

### Fixed

- Número de WhatsApp corrigido na documentação (`CLAUDE.md` e `lovable-prompt.md`)
  para **(11) 94466-9394**, agora batendo com o número usado no código.

### Changed

- Contato centralizado em `src/data/contato.ts` como fonte única (WhatsApp e TikTok);
  `src/context/sacola.ts` passa a apenas reexportar `WHATSAPP_NUMERO` e `linkWhatsApp`.
- Link do TikTok unificado para `https://vt.tiktok.com/ZSs1TAjRy/` em todos os pontos.
- Banner "revendedora independente" migrado de estilo inline para `src/App.module.css`.

### Accessibility (a11y)

- Focus trap e restauração de foco nos modais **Sacola**, **Galeria** e **Revista**,
  via novo hook `src/hooks/useFocusTrap.ts` (Tab/Shift+Tab ciclam dentro do modal e o
  foco volta ao elemento anterior ao fechar).

### Added

- Respeito a `prefers-reduced-motion` no scroll-reveal do `App.tsx` (usando
  `useLayoutEffect`, o que também elimina o FOUC) e no carrossel do Hero.

---

> **Follow-ups pendentes:** consentimento de cookies/Google Ads (LGPD);
> lazy-load do `pdf.js` (bundle grande); `useMemo` no `filtered` da Galeria;
> tipar o `any` do `pdf.js`; componente `Contato` não utilizado; campo
> `folhearUrl` sem uso.
