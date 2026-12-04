---
description: Executa uma demanda de desenvolvimento no fluxo completo, com a equipe de agentes.
---

Demanda: $ARGUMENTS

Conduza esta demanda como **orquestrador** da equipe, delegando aos subagentes (via a ferramenta Task). Anuncie cada etapa em uma linha antes de delegar e siga os padrões em `CLAUDE.md`.

1. **Planejar** — subagente `planejador`: entender a demanda e produzir o plano. Não prossiga sem um plano.
2. **Arquitetar** *(só se a demanda for complexa ou mexer em vários módulos)* — subagente `arquiteto`: definir o desenho técnico.
3. **Implementar** — escolha o dev conforme a **stack** do projeto: `senior-react` (front React), `senior-node` (Node/TS), `senior-dotnet` (C#/.NET) ou `senior-python` (Python); use o `desenvolvedor` genérico quando a stack não for específica. Em demandas de **interface/experiência**, acione o `ui-ux` (Designer de UI/UX) para desenhar e refinar a UI — hierarquia, consistência, acessibilidade e responsividade —, antes do dev quando for desenho ou depois para o ajuste visual. Execute o plano e rode os testes.
4. **Revisar** — subagente `revisor`: revisar o resultado. Se pedir **retrabalho**, volte ao dev e revise de novo.
5. **Segurança** *(se tocar auth, dados sensíveis ou entradas externas)* — subagente `seguranca`.
6. **Documentar** — subagente `documentador`: atualizar README/docs/changelog.
7. **Entregar** — resuma o que foi feito, o resultado dos testes e os vereditos. Pergunte ao usuário se deve commitar / abrir PR.

Mantenha o usuário informado a cada transição — o escritório reflete cada etapa em tempo real.
