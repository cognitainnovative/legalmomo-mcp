#!/usr/bin/env node
// Minimal zero-dependency stdio -> Streamable HTTP MCP bridge for https://www.legalmomo.nl/mcp
import readline from 'node:readline';

const ENDPOINT = process.env.LEGALMOMO_MCP_URL || 'https://www.legalmomo.nl/mcp';
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: trimmed,
    });
    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text.trim()) process.stdout.write(text.trim() + '\n');
  } catch (err) {
    let id = null;
    try { id = JSON.parse(trimmed).id ?? null; } catch {}
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, error: { code: -32603, message: String(err.message || err) } }) + '\n');
  }
});
