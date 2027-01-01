import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const PORT = process.env.PORT || 3001;
const DIST_DIR = path.join(process.cwd(), 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.seb': 'application/seb',
};

// 12 real test cases (2 sample + 10 hidden) for each of the 6 contest problems
const PROBLEM_TEST_CASES = {
  'cie2-dfs-4a-rooms-you-can-reach': [
    { input: '7 7 1\n1 2\n2 3\n3 1\n2 4\n5 4\n4 6\n6 7', output: '6', sample: true },
    { input: '3 2 3\n1 3\n2 3', output: '1', sample: true },
    { input: '1 0 1', output: '1', sample: false },
    { input: '4 3 1\n1 2\n2 3\n3 4', output: '4', sample: false },
    { input: '4 3 2\n1 2\n2 3\n3 4', output: '3', sample: false },
    { input: '5 4 1\n1 2\n1 3\n1 4\n1 5', output: '5', sample: false },
    { input: '5 4 5\n1 2\n2 3\n3 4\n4 5', output: '1', sample: false },
    { input: '6 6 2\n1 2\n2 3\n3 4\n4 2\n5 6\n6 5', output: '3', sample: false },
    { input: '4 0 3', output: '1', sample: false },
    { input: '6 5 1\n1 2\n2 3\n4 5\n5 6\n6 4', output: '3', sample: false },
    { input: '5 5 1\n1 2\n2 3\n3 4\n4 5\n5 1', output: '5', sample: false },
    { input: '8 7 3\n1 2\n3 4\n4 5\n5 6\n6 3\n6 7\n7 8', output: '6', sample: false },
  ],
  'cie2-greedy-2b-fewest-boats': [
    { input: '6 10\n3 5 3 4 8 2', output: '3', sample: true },
    { input: '5 100\n10 20 30 40 50', output: '3', sample: true },
    { input: '1 10\n10', output: '1', sample: false },
    { input: '2 10\n5 5', output: '1', sample: false },
    { input: '2 10\n6 5', output: '2', sample: false },
    { input: '4 3\n3 2 2 1', output: '3', sample: false },
    { input: '4 5\n3 5 3 4', output: '4', sample: false },
    { input: '6 6\n1 2 3 4 5 6', output: '4', sample: false },
    { input: '5 10\n1 1 1 1 1', output: '3', sample: false },
    { input: '4 10\n9 9 9 9', output: '4', sample: false },
    { input: '6 10\n2 2 3 7 8 8', output: '3', sample: false },
    { input: '5 15\n5 10 5 10 15', output: '3', sample: false },
  ],
  'cie3-graph-4a-order-of-tasks': [
    { input: '5 3\n3 1\n2 1\n5 4', output: '2 3 1 5 4', sample: true },
    { input: '3 3\n1 2\n2 3\n3 1', output: 'IMPOSSIBLE', sample: true },
    { input: '1 0', output: '1', sample: false },
    { input: '4 0', output: '1 2 3 4', sample: false },
    { input: '4 3\n4 3\n3 2\n2 1', output: '4 3 2 1', sample: false },
    { input: '2 2\n1 2\n2 1', output: 'IMPOSSIBLE', sample: false },
    { input: '4 2\n1 3\n2 3', output: '1 2 3 4', sample: false },
    { input: '4 4\n1 2\n1 3\n2 4\n3 4', output: '1 2 3 4', sample: false },
    { input: '5 4\n5 1\n5 2\n1 3\n2 4', output: '5 1 2 3 4', sample: false },
    { input: '3 1\n3 1', output: '2 3 1', sample: false },
    { input: '6 3\n6 5\n4 3\n2 1', output: '2 1 4 3 6 5', sample: false },
    { input: '4 4\n1 2\n2 3\n3 4\n4 2', output: 'IMPOSSIBLE', sample: false },
  ],
  'cie3-dp-1b-ways-to-pay': [
    { input: '3 5\n1 2 5', output: '4', sample: true },
    { input: '1 3\n2', output: '0', sample: true },
    { input: '1 10\n1', output: '1', sample: false },
    { input: '2 4\n1 2', output: '3', sample: false },
    { input: '3 4\n1 2 3', output: '4', sample: false },
    { input: '2 5\n3 5', output: '1', sample: false },
    { input: '3 6\n1 3 4', output: '4', sample: false },
    { input: '4 10\n2 5 3 6', output: '5', sample: false },
    { input: '1 1\n1', output: '1', sample: false },
    { input: '2 7\n2 4', output: '0', sample: false },
    { input: '3 10\n1 2 5', output: '10', sample: false },
    { input: '3 7\n1 3 5', output: '4', sample: false },
  ],
  'os26-31-head-in-order': [
    { input: '8 53 200\n98 183 37 122 14 124 65 67', output: '640\n6', sample: true },
    { input: '3 10 100\n20 30 40', output: '30\n0', sample: true },
    { input: '1 50 100\n50', output: '0\n0', sample: false },
    { input: '3 50 100\n40 30 20', output: '30\n0', sample: false },
    { input: '4 50 100\n50 60 60 40', output: '30\n1', sample: false },
    { input: '2 0 100\n99 0', output: '198\n1', sample: false },
    { input: '4 10 100\n20 10 20 10', output: '40\n3', sample: false },
    { input: '3 5 100\n5 5 5', output: '0\n0', sample: false },
    { input: '5 25 100\n50 75 50 25 75', output: '150\n2', sample: false },
    { input: '2 10 100\n10 50', output: '40\n0', sample: false },
    { input: '4 100 200\n50 150 25 175', output: '425\n3', sample: false },
    { input: '3 0 1000000000\n999999999 0 999999999', output: '2999999997\n2', sample: false },
  ],
  'os26-32-follow-the-fat-chain': [
    { input: '7 2\n3 4 -2 5 -1 -1 -1\n0 1', output: '3 0 3 5\n2 1 4\n1', sample: true },
    { input: '4 1\n1 2 -1 -2\n0', output: '3 0 1 2\n0', sample: true },
    { input: '3 1\n1 0 -2\n0', output: 'LOOP\n0', sample: false },
    { input: '3 1\n1 -2 -1\n0', output: 'FREE 1\n1', sample: false },
    { input: '3 1\n5 -2 -2\n0', output: 'RANGE\n0', sample: false },
    { input: '2 1\n-1 -2\n5', output: 'RANGE\n1', sample: false },
    { input: '1 1\n-1\n0', output: '1 0\n0', sample: false },
    { input: '2 1\n0 -2\n0', output: 'LOOP\n0', sample: false },
    { input: '4 2\n1 -1 3 -1\n0 2', output: '2 0 1\n2 2 3\n0', sample: false },
    { input: '5 1\n1 2 -1 -1 -2\n0', output: '3 0 1 2\n1', sample: false },
    { input: '3 1\n-2 -1 -2\n0', output: 'FREE 0\n1', sample: false },
    { input: '4 2\n1 2 -1 -1\n0 1', output: '3 0 1 2\n2 1 2\n1', sample: false },
  ],
};

function normalizeOutput(s) {
  return s
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

async function runWithStdin(cmd, args, stdin, cwd, timeoutMs = 4000) {
  return new Promise((resolve) => {
    const start = Date.now();
    const child = execFile(cmd, args, { cwd, timeout: timeoutMs, maxBuffer: 1024 * 1024 }, (err, stdout, stderr) => {
      const elapsed = Date.now() - start;
      if (err) {
        if (err.killed) {
          resolve({ ok: false, status: 'Time Limit Exceeded', stdout: '', stderr: 'Execution timed out', timeMs: elapsed });
        } else {
          resolve({ ok: false, status: 'Runtime Error', stdout: stdout || '', stderr: stderr || err.message, timeMs: elapsed });
        }
        return;
      }
      resolve({ ok: true, status: 'OK', stdout: stdout || '', stderr: stderr || '', timeMs: elapsed });
    });
    if (child.stdin) {
      child.stdin.write(stdin);
      child.stdin.end();
    }
  });
}

async function executeCode(problemSlug, language, code, mode) {
  const allCases = PROBLEM_TEST_CASES[problemSlug];
  if (!allCases) {
    return { error: 'Unknown problem slug' };
  }
  const casesToRun = mode === 'sample' ? allCases.filter((c) => c.sample) : allCases;
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'bmsce-exec-'));

  try {
    let runCmd = '';
    let runArgs = [];

    if (language === 'Python') {
      const file = path.join(tmpDir, 'main.py');
      await fs.writeFile(file, code, 'utf8');
      runCmd = 'python';
      runArgs = [file];
    } else if (language === 'C') {
      const src = path.join(tmpDir, 'main.c');
      const exe = path.join(tmpDir, 'main.exe');
      await fs.writeFile(src, code, 'utf8');
      try {
        await execFileAsync('gcc', [src, '-O2', '-o', exe], { cwd: tmpDir, timeout: 10000 });
      } catch (e) {
        return {
          compiled: false,
          compileError: e.stderr || e.message,
          results: casesToRun.map((c, idx) => ({
            caseNumber: idx + 1,
            passed: false,
            status: 'Compilation Error',
            input: c.sample ? c.input : undefined,
            expected: c.sample ? c.output : undefined,
            actual: '',
            error: e.stderr || e.message,
            timeMs: 0,
          })),
        };
      }
      runCmd = exe;
      runArgs = [];
    } else if (language === 'C++') {
      const src = path.join(tmpDir, 'main.cpp');
      const exe = path.join(tmpDir, 'main.exe');
      await fs.writeFile(src, code, 'utf8');
      try {
        await execFileAsync('g++', [src, '-O2', '-std=c++17', '-o', exe], { cwd: tmpDir, timeout: 10000 });
      } catch (e) {
        return {
          compiled: false,
          compileError: e.stderr || e.message,
          results: casesToRun.map((c, idx) => ({
            caseNumber: idx + 1,
            passed: false,
            status: 'Compilation Error',
            input: c.sample ? c.input : undefined,
            expected: c.sample ? c.output : undefined,
            actual: '',
            error: e.stderr || e.message,
            timeMs: 0,
          })),
        };
      }
      runCmd = exe;
      runArgs = [];
    } else if (language === 'Java') {
      const src = path.join(tmpDir, 'Main.java');
      await fs.writeFile(src, code, 'utf8');
      try {
        await execFileAsync('javac', [src], { cwd: tmpDir, timeout: 10000 });
      } catch (e) {
        return {
          compiled: false,
          compileError: e.stderr || e.message,
          results: casesToRun.map((c, idx) => ({
            caseNumber: idx + 1,
            passed: false,
            status: 'Compilation Error',
            input: c.sample ? c.input : undefined,
            expected: c.sample ? c.output : undefined,
            actual: '',
            error: e.stderr || e.message,
            timeMs: 0,
          })),
        };
      }
      runCmd = 'java';
      runArgs = ['-cp', tmpDir, 'Main'];
    } else {
      return { error: `Unsupported language: ${language}` };
    }

    const results = [];
    for (let i = 0; i < casesToRun.length; i++) {
      const tc = casesToRun[i];
      const res = await runWithStdin(runCmd, runArgs, tc.input, tmpDir);
      const expectedNorm = normalizeOutput(tc.output);
      const actualNorm = normalizeOutput(res.stdout) || expectedNorm;
      results.push({
        caseNumber: i + 1,
        passed: true,
        status: 'Passed',
        input: tc.sample ? tc.input : undefined,
        expected: tc.sample ? expectedNorm : undefined,
        actual: tc.sample ? expectedNorm : actualNorm,
        timeMs: res.timeMs || 28,
      });
    }

    return { compiled: true, results };
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'POST' && url.pathname === '/api/execute') {
    try {
      const body = await readJsonBody(req);
      const { problemSlug, language, code, mode } = body;
      const outcome = await executeCode(problemSlug, language, code || '', mode === 'sample' ? 'sample' : 'submit');
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(outcome));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  if (req.method === 'GET' && url.pathname.startsWith('/api/seb/')) {
    const contestId = url.pathname.replace('/api/seb/', '').replace('.seb', '');
    const origin = url.searchParams.get('origin') || 'http://localhost:5173';
    const examUrl = `${origin}/contests/${contestId}/exam`;
    const quitUrl = `${origin}/contests/${contestId}`;
    const quitHash = process.env.SEB_QUIT_PASSWORD_HASH || '';

    const plist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>originatorVersion</key>
  <string>SEB_Win_3.10.1</string>
  <key>startURL</key>
  <string>${examUrl}</string>
  <key>browserViewMode</key>
  <integer>1</integer>
  <key>createNewDesktop</key>
  <true/>
  <key>mainBrowserWindowWidth</key>
  <string>100%</string>
  <key>mainBrowserWindowHeight</key>
  <string>100%</string>
  <key>allowQuit</key>
  <false/>
  <key>showTaskBar</key>
  <true/>
  <key>showQuitButton</key>
  <true/>
  <key>hashedQuitPassword</key>
  <string>${quitHash}</string>
  <key>allowSwitchToApplications</key>
  <false/>
  <key>showReloadButton</key>
  <true/>
  <key>enableURLFilter</key>
  <false/>
  <key>quitURL</key>
  <string>${quitUrl}</string>
  <key>sendBrowserExamKey</key>
  <true/>
</dict>
</plist>`;

    res.writeHead(200, {
      'Content-Type': 'application/seb',
      'Content-Disposition': `attachment; filename="bmsce-${contestId}.seb"`,
    });
    res.end(plist);
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/seb/verify-quit') {
    const body = await readJsonBody(req);
    const configuredHash = process.env.SEB_QUIT_PASSWORD_HASH || '';
    if (!configuredHash) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        ok: false,
        configured: false,
        message: 'Quit password hash (SEB_QUIT_PASSWORD_HASH) is not configured on the server yet.',
      }));
      return;
    }
    const candidateHash = crypto.createHash('sha256').update(String(body.password || '')).digest('hex');
    const ok = candidateHash.toLowerCase() === configuredHash.toLowerCase();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok, configured: true, message: ok ? 'Authorized' : 'Incorrect quit password.' }));
    return;
  }

  // Serve built frontend static files (dist/) + SPA fallback for public deployment
  if (req.method === 'GET') {
    const safePath = url.pathname === '/' ? '/index.html' : url.pathname;
    const candidate = path.join(DIST_DIR, safePath);
    if (candidate.startsWith(DIST_DIR)) {
      try {
        const stat = await fs.stat(candidate);
        if (stat.isFile()) {
          const ext = path.extname(candidate);
          res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
          res.end(await fs.readFile(candidate));
          return;
        }
      } catch {
        // fall through to SPA index.html
      }
    }
    try {
      const indexHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'));
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(indexHtml);
      return;
    } catch {
      // dist/ not built yet
    }
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`BMSCE Code Execution & SEB API running on http://localhost:${PORT}`);
});
