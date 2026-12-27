import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createInterface } from 'node:readline';

// Certains clients annoncent tous les outils malgré la liste dans .mcp.json.
const [server, ...args] = process.argv.slice(2);
const config = JSON.parse(readFileSync(new URL('../.mcp.json', import.meta.url), 'utf8'));
const allowed = new Set(config.mcpServers[server].tools);
assert(allowed.size && !allowed.has('*'), 'Liste explicite des outils MCP requise');
const npx = join(dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npx-cli.js');
const child = spawn(process.execPath, [npx, ...args], { stdio: ['pipe', 'pipe', 'inherit'] });
const input = createInterface({ input: process.stdin });
const output = createInterface({ input: child.stdout });

function send(message) {
  process.stdout.write(JSON.stringify(message) + '\n');
}

input.on('line', line => {
  const request = JSON.parse(line);
  if (Array.isArray(request) || (request.method === 'tools/call' && !allowed.has(request.params?.name))) {
    send({ jsonrpc: '2.0', id: request.id ?? null, error: { code: -32601, message: 'Outil non autorisé' } });
    return;
  }
  child.stdin.write(line + '\n');
});
output.on('line', line => {
  const response = JSON.parse(line);
  if (Array.isArray(response.result?.tools)) {
    response.result.tools = response.result.tools.filter(tool => allowed.has(tool.name));
    assert.deepEqual(new Set(response.result.tools.map(tool => tool.name)), allowed, 'Outils MCP manquants');
  }
  send(response);
});
input.on('close', () => child.stdin.end());
child.on('close', code => {
  input.close();
  process.exitCode = code ?? 1;
});
