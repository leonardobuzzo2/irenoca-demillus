// Cortex · servidor do dashboard (zero dependências).
// Serve a interface, a lista de agentes (/api/team) e os eventos (/api/events).
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4317;
const EVENTS = join(__dirname, 'events.jsonl');
const INDEX = join(__dirname, 'index.html');
const TEAM_JSON = join(__dirname, 'team.json');
const CONFIG_JSON = join(__dirname, 'config.json');
const AGENTS_DIR = join(__dirname, '..', '.claude', 'agents');

function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

// Lê o campo `name` do frontmatter de um arquivo de agente (parser mínimo).
function parseName(text, fallback) {
  const fm = text.match(/^---\s*\n([\s\S]*?)\n---/);
  if (fm) {
    const m = fm[1].match(/^\s*name\s*:\s*(.+)\s*$/m);
    if (m) return m[1].trim();
  }
  return fallback;
}

async function buildTeam() {
  let pres = {};
  try { pres = JSON.parse(await readFile(TEAM_JSON, 'utf8')); } catch { /* usa defaults */ }

  // O orquestrador é a thread principal, não é um arquivo de agente.
  const ids = new Set(['orquestrador']);
  try {
    const files = await readdir(AGENTS_DIR);
    for (const f of files) {
      if (!f.endsWith('.md')) continue;
      let name = f.replace(/\.md$/, '');
      try { name = parseName(await readFile(join(AGENTS_DIR, f), 'utf8'), name); } catch { /* usa o nome do arquivo */ }
      ids.add(name);
    }
  } catch { /* sem pasta de agentes */ }

  const team = [...ids].map((id) => {
    const p = pres[id] || {};
    return {
      id,
      nome: p.nome || cap(id),
      cargo: p.cargo || 'Agente',
      emoji: p.emoji || '🤖',
      cor: p.cor || '#5b6675',
      ordem: typeof p.ordem === 'number' ? p.ordem : 99,
    };
  });
  team.sort((a, b) => (a.ordem - b.ordem) || a.nome.localeCompare(b.nome));
  return team;
}

const server = createServer(async (req, res) => {
  try {
    const url = (req.url || '/').split('?')[0];

    if (url === '/api/config') {
      let cfg = { nome: 'Cortex', tagline: 'Sala de Operações dos Agentes', icone: '🧠' };
      try { cfg = { ...cfg, ...JSON.parse(await readFile(CONFIG_JSON, 'utf8')) }; } catch {}
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(cfg));
      return;
    }

    if (url === '/api/team') {
      const team = await buildTeam();
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(team));
      return;
    }

    if (url === '/api/events') {
      let text = '';
      try { text = await readFile(EVENTS, 'utf8'); } catch { /* ainda sem eventos */ }
      const events = text
        .split('\n')
        .filter(Boolean)
        .map((l) => { try { return JSON.parse(l); } catch { return null; } })
        .filter(Boolean);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(events));
      return;
    }

    const html = await readFile(INDEX, 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Erro interno');
  }
});

server.listen(PORT, () => {
  console.log(`Sala de Operações rodando em http://localhost:${PORT}`);
});
