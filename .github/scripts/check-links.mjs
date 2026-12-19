#!/usr/bin/env node
// Dependency-free external link check for tracked Markdown files. Run from the repository root.
// Fails on 404/410 only. 429, other errors and timeouts are warnings, so a flaky host does not block a pull request.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const TIMEOUT_MS = 15000;
const CONCURRENCY = 8;
const FAIL_STATUSES = new Set([404, 410]);
const HEADERS = { 'user-agent': 'awesome-saudi-open-source-link-check', accept: 'text/html,application/xhtml+xml,*/*;q=0.8' };

const files = execFileSync('git', ['ls-files', '-z', '*.md'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const stripCode = text => text
  .replace(/^\s*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm, '')
  .replace(/`[^`\n]*`/g, '')
  .replace(/<!--[\s\S]*?-->/g, '');

const urls = new Map(); // url -> Set of files
for (const file of files) {
  const text = stripCode(readFileSync(file, 'utf8'));
  const found = [
    ...[...text.matchAll(/\]\((https?:\/\/[^\s)]+)(?:\s+"[^"]*")?\)/g)].map(m => m[1]),
    ...[...text.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)].map(m => m[1]),
    ...[...text.matchAll(/<(https?:\/\/[^>\s]+)>/g)].map(m => m[1]),
  ];
  for (const url of found) {
    if (!urls.has(url)) urls.set(url, new Set());
    urls.get(url).add(file);
  }
}

async function request(url, method) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { method, headers: HEADERS, redirect: 'follow', signal: controller.signal });
    res.body?.cancel().catch(() => {});
    return { status: res.status, finalUrl: res.url };
  } catch (error) {
    return { error: error.name === 'AbortError' ? `timeout after ${TIMEOUT_MS / 1000}s` : (error.cause?.code || error.message) };
  } finally {
    clearTimeout(timer);
  }
}

async function check(url) {
  let result = await request(url, 'HEAD');
  // Many hosts reject or mishandle HEAD; confirm anything that is not a success with GET.
  if (result.error || result.status >= 400) result = await request(url, 'GET');
  return { url, ...result };
}

const queue = [...urls.keys()];
const results = [];
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
  while (queue.length) results.push(await check(queue.shift()));
}));

const failures = [], warnings = [], redirects = [];
for (const r of results.sort((a, b) => a.url.localeCompare(b.url))) {
  const where = [...urls.get(r.url)].join(', ');
  if (r.error) warnings.push(`WARN ${r.url} (${r.error}) in ${where}`);
  else if (FAIL_STATUSES.has(r.status)) failures.push(`FAIL ${r.status} ${r.url} in ${where}`);
  else if (r.status === 429) warnings.push(`WARN 429 rate limited ${r.url} in ${where}`);
  else if (r.status >= 400) warnings.push(`WARN ${r.status} ${r.url} in ${where}`);
  else if (r.finalUrl && r.finalUrl.replace(/\/$/, '') !== r.url.replace(/\/$/, '') && /^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(r.url)) {
    redirects.push(`MOVED ${r.url} -> ${r.finalUrl} in ${where}`);
  }
}

for (const line of [...redirects, ...warnings]) console.log(line);
if (failures.length) {
  console.error(failures.join('\n'));
  console.error(`Link check failed: ${failures.length} broken of ${results.length} external links in ${files.length} Markdown files.`);
  process.exitCode = 1;
} else {
  console.log(`Link check passed: ${results.length} external links in ${files.length} Markdown files (${warnings.length} warnings, ${redirects.length} moved).`);
}
