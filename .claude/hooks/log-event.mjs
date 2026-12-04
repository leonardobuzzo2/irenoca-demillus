#!/usr/bin/env node
// Cortex · hook de log de eventos dos agentes.
// Recebe o payload do Claude Code via stdin e acrescenta uma linha
// normalizada em dashboard/events.jsonl. Nunca quebra o agente (sempre sai 0).

import { appendFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', '..', 'dashboard', 'events.jsonl');
const type = process.argv[2] || 'Unknown';

function truncate(s, n = 120) {
  s = String(s ?? '').replace(/\s+/g, ' ').trim();
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

function summarize(type, p, ti) {
  const tool = p.tool_name;
  if (type === 'UserPromptSubmit') return truncate(p.prompt || 'Nova demanda recebida');
  if (type === 'Stop') return 'Fluxo concluído';
  if (type === 'SubagentStop') return 'Subagente finalizou';
  if (tool === 'Task' || tool === 'Agent') return `Delegou para ${ti.subagent_type || 'subagente'}: ${truncate(ti.description || ti.prompt || '')}`;
  if (tool === 'Edit' || tool === 'MultiEdit') return `Editou ${ti.file_path || 'arquivo'}`;
  if (tool === 'Write') return `Escreveu ${ti.file_path || 'arquivo'}`;
  if (tool === 'Read') return `Leu ${ti.file_path || 'arquivo'}`;
  if (tool === 'Bash') return `Shell: ${truncate(ti.command || '')}`;
  if (tool === 'Grep' || tool === 'Glob') return `Buscou "${truncate(ti.pattern || ti.query || '', 40)}"`;
  return tool ? `${tool}` : type;
}

async function main() {
  let raw = '';
  try {
    process.stdin.setEncoding('utf8');
    for await (const chunk of process.stdin) raw += chunk;
  } catch { /* sem stdin neste evento */ }

  let p = {};
  try { p = JSON.parse(raw || '{}'); } catch { p = {}; }
  const ti = p.tool_input || {};

  const rec = {
    ts: new Date().toISOString(),
    type,
    session: p.session_id || null,
    tool: p.tool_name || null,
    subagent: ti.subagent_type || null,
    summary: summarize(type, p, ti),
  };

  try { await appendFile(OUT, JSON.stringify(rec) + '\n', 'utf8'); } catch { /* nunca quebra o agente */ }
}

await main();
process.exit(0);
