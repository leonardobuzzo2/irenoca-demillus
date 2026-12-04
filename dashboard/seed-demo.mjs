// Cortex · gera uma sequência de eventos de demonstração em events.jsonl.
// ATENÇÃO: sobrescreve o events.jsonl atual. Use só para ver o dashboard "vivo".
//   node dashboard/seed-demo.mjs
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, 'events.jsonl');

let t = Date.now() - 1000 * 60 * 13; // a história começa ~13 min atrás
const step = () => { t += 1000 * (6 + Math.floor(Math.random() * 13)); return new Date(t).toISOString(); };
const E = [];
const push = (o) => E.push({ ts: step(), session: 'demo', subagent: null, tool: null, ...o });
const demanda = (titulo) => push({ type: 'UserPromptSubmit', summary: titulo });
const task = (sub, desc) => push({ type: 'PreToolUse', tool: 'Task', subagent: sub, summary: `Delegou para ${sub}: ${desc}` });
const tool = (tl, summary) => push({ type: 'PreToolUse', tool: tl, summary });
const done = (summary) => push({ type: 'SubagentStop', summary });
const stop = (summary) => push({ type: 'Stop', summary });

// ---- DEMO-142 — ciclo completo COM retrabalho, segurança e docs ----
demanda('Implementar endpoint de login com validação de senha (DEMO-142)');
task('planejador', 'dividir a demanda em passos'); tool('Grep', 'Buscou "auth"'); tool('Read', 'Leu src/auth/routes.ts'); done('planejador finalizou: plano com 4 passos');
task('arquiteto', 'desenhar o AuthService'); tool('Read', 'Leu src/auth/service.ts'); done('arquiteto finalizou: contrato do AuthService definido');
task('desenvolvedor', 'implementar o endpoint'); tool('Write', 'Escreveu src/auth/login.ts'); tool('Write', 'Escreveu src/auth/login.test.ts'); tool('Bash', 'Shell: npm test'); done('desenvolvedor finalizou: endpoint + testes passando');
task('revisor', 'revisar o diff'); tool('Bash', 'Shell: git diff'); done('revisor finalizou: PRECISA DE RETRABALHO — senha não sanitizada');
task('desenvolvedor', 'corrigir sanitização'); tool('Edit', 'Editou src/auth/login.ts'); tool('Bash', 'Shell: npm test'); done('desenvolvedor finalizou: correção aplicada');
task('revisor', 'revisar novamente'); done('revisor finalizou: aprovado');
task('seguranca', 'revisão de segurança'); tool('Grep', 'Buscou "password"'); done('seguranca finalizou: liberado — sem segredos expostos');
task('documentador', 'atualizar docs'); tool('Edit', 'Editou README.md'); done('documentador finalizou: README atualizado');
stop('Demanda DEMO-142 concluída — pronta para PR');

// ---- DEMO-130 — rápida ----
demanda('Ajustar mensagem de erro no formulário de contato (DEMO-130)');
task('planejador', 'localizar o texto'); done('planejador finalizou: 1 arquivo a alterar');
task('desenvolvedor', 'ajustar a mensagem'); tool('Edit', 'Editou src/forms/contact.tsx'); done('desenvolvedor finalizou: texto corrigido');
task('revisor', 'revisar'); done('revisor finalizou: aprovado');
stop('Demanda DEMO-130 concluída');

// ---- DEMO-170 — .NET ----
demanda('Criar endpoint de relatório de vendas na API .NET (DEMO-170)');
task('planejador', 'definir o contrato'); done('planejador finalizou: plano pronto');
task('senior-dotnet', 'implementar o controller e o service'); tool('Write', 'Escreveu Controllers/SalesReportController.cs'); tool('Bash', 'Shell: dotnet test'); done('senior-dotnet finalizou: endpoint + testes xUnit passando');
task('revisor', 'revisar'); done('revisor finalizou: aprovado');
stop('Demanda DEMO-170 concluída');

// ---- DEMO-175 — Node ----
demanda('Adicionar webhook de pagamento no serviço Node (DEMO-175)');
task('planejador', 'mapear o fluxo do webhook'); done('planejador finalizou: plano pronto');
task('senior-node', 'implementar o handler'); tool('Write', 'Escreveu src/webhooks/payment.ts'); tool('Bash', 'Shell: npm test'); done('senior-node finalizou: handler + testes passando');
task('seguranca', 'validar assinatura do webhook'); done('seguranca finalizou: liberado');
stop('Demanda DEMO-175 concluída');

// ---- DEMO-180 — Python ----
demanda('Script de importação de planilha de clientes em Python (DEMO-180)');
task('planejador', 'definir parsing e validações'); done('planejador finalizou: plano pronto');
task('senior-python', 'implementar o importador'); tool('Write', 'Escreveu importers/customers.py'); tool('Bash', 'Shell: pytest'); done('senior-python finalizou: importador + testes passando');
task('revisor', 'revisar'); done('revisor finalizou: aprovado');
stop('Demanda DEMO-180 concluída');

// ---- DEMO-160 — React — EM ANDAMENTO agora ----
demanda('Construir tela de dashboard de pedidos em React (DEMO-160)');
task('planejador', 'quebrar a UI em componentes'); done('planejador finalizou: 3 componentes mapeados');
task('senior-react', 'implementar os componentes'); tool('Read', 'Leu src/pages/Orders.tsx'); tool('Write', 'Escreveu src/components/OrdersTable.tsx');

await writeFile(OUT, E.map((o) => JSON.stringify(o)).join('\n') + '\n', 'utf8');
console.log(`Semente escrita: ${E.length} eventos em ${OUT}`);
