#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const exists = (p) => existsSync(join(root, p));
const dir = (p) => { try { return readdirSync(join(root, p)); } catch { return []; } };
const read = (p) => readFileSync(join(root, p), 'utf-8');
const write = (p, c) => writeFileSync(join(root, p), c);

// ── Detect what's built ─────────────────────────────────────────────────
const detect = {
  backend: exists('apps/api/src/index.ts'),
  frontend: exists('apps/web/src/app/page.tsx'),
  types: exists('packages/types/src/index.ts'),
  i18n: exists('packages/i18n/src/index.ts'),
  prisma: exists('packages/database/prisma/schema.prisma'),
  prismaClient: exists('node_modules/@prisma/client'),
  auth: exists('apps/api/src/routes/auth.ts'),
  loadsAPI: exists('apps/api/src/routes/loads.ts'),
  bookingsAPI: exists('apps/api/src/routes/bookings.ts'),
  carriersAPI: exists('apps/api/src/routes/carriers.ts'),
  payments: exists('apps/api/src/routes/payments.ts'),
  ewaybill: exists('apps/api/src/routes/ewaybill.ts'),
  tracking: exists('apps/api/src/routes/tracking.ts'),
  loadsPage: exists('apps/web/src/app/loads'),
  bookingsPage: exists('apps/web/src/app/bookings'),
  carriersPage: exists('apps/web/src/app/carriers'),
  authPage: exists('apps/web/src/app/auth'),
  trackingPage: exists('apps/web/src/app/tracking'),
  paymentsPage: exists('apps/web/src/app/payments'),
  socketio: exists('apps/api/src/services/socket.ts'),
  mcpConfigured: exists('.mcp.json'),
};

// ── Tasks completed map ─────────────────────────────────────────────────
const tasks = [
  { key: 'backend', label: 'Backend API (Express + health endpoint)', done: detect.backend },
  { key: 'frontend', label: 'Frontend (Next.js + landing page)', done: detect.frontend },
  { key: 'types', label: 'Shared types package (@trucky/types)', done: detect.types },
  { key: 'i18n', label: 'Hindi language support (react-i18next)', done: detect.i18n },
  { key: 'prisma', label: 'Database schema (Prisma + Supabase)', done: detect.prisma },
  { key: 'prismaClient', label: 'Prisma client generated', done: detect.prismaClient },
  { key: 'auth', label: 'Authentication system (Firebase)', done: detect.auth },
  { key: 'loadsAPI', label: 'Load posting API', done: detect.loadsAPI },
  { key: 'bookingsAPI', label: 'Booking system API', done: detect.bookingsAPI },
  { key: 'carriersAPI', label: 'Carrier listing API', done: detect.carriersAPI },
  { key: 'payments', label: 'Payment integration (Razorpay)', done: detect.payments },
  { key: 'ewaybill', label: 'E-Way Bill integration', done: detect.ewaybill },
  { key: 'tracking', label: 'Real-time tracking API', done: detect.tracking },
  { key: 'loadsPage', label: 'Load posting UI page', done: detect.loadsPage },
  { key: 'bookingsPage', label: 'Booking UI page', done: detect.bookingsPage },
  { key: 'carriersPage', label: 'Carrier listing UI page', done: detect.carriersPage },
  { key: 'authPage', label: 'Authentication UI page', done: detect.authPage },
  { key: 'trackingPage', label: 'Real-time tracking UI', done: detect.trackingPage },
  { key: 'paymentsPage', label: 'Payment UI page', done: detect.paymentsPage },
  { key: 'socketio', label: 'WebSocket real-time setup', done: detect.socketio },
];

const doneTasks = tasks.filter(t => t.done).map(t => t.label);
const pendingTasks = tasks.filter(t => !t.done).map(t => t.label);

// ── 1. Update memory.md ─────────────────────────────────────────────────
function updateMemory() {
  let mem = read('memory.md');

  const newDate = new Date().toISOString().slice(0, 10);
  const dateHeader = `### ${newDate}`;

  if (!mem.includes(dateHeader)) {
    const doneBullets = doneTasks.map(t => `- [x] ${t}`).join('\n');
    const entry = `\n### ${newDate}\n${doneBullets}\n`;
    mem = mem.replace(/(### Next Steps)/, `${entry}\n### Next Steps`);
  }

  const pendingBullets = pendingTasks.map(t => `- [ ] ${t}`).join('\n');
  const nextSection = `### Next Steps\n${pendingBullets}`;

  if (mem.includes('### Next Steps')) {
    mem = mem.replace(/### Next Steps[\s\S]*$/, nextSection);
  } else {
    mem += `\n### Next Steps\n${pendingBullets}\n`;
  }

  write('memory.md', mem);
  console.log('✅ memory.md updated');
}

// ── 2. Update README.md ─────────────────────────────────────────────────
function updateReadme() {
  let readme = read('README.md');

  const completedCount = doneTasks.length;
  const totalCount = tasks.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  const badgeLine = `![Progress](https://img.shields.io/badge/progress-${progressPct}%25-blue?style=for-the-badge)`;
  const versionLine = `![Version](https://img.shields.io/badge/version-0.1.0-blue?style=for-the-badge)`;

  if (readme.includes('![Progress]')) {
    readme = readme.replace(/!\[Progress\]\(.*\)/, badgeLine);
  } else {
    readme = readme.replace(
      /!\[Version\].*/,
      `${versionLine}\n${badgeLine}`
    );
  }

  write('README.md', readme);
  console.log('✅ README.md updated');
}

// ── 3. Update docs/IMPLEMENTATION_PLAN.md ────────────────────────────────────
function updateImplementationPlan() {
  let plan = read('docs/IMPLEMENTATION_PLAN.md');

  for (const task of tasks) {
    if (task.done) {
      const marker = `- [ ] ${task.label}`;
      if (plan.includes(marker)) {
        plan = plan.replace(marker, `- [x] ${task.label}`);
      }
    }
  }

  write('docs/IMPLEMENTATION_PLAN.md', plan);
  console.log('✅ docs/IMPLEMENTATION_PLAN.md updated');
}

// ── Run ─────────────────────────────────────────────────────────────────
console.log('\n=== Auto-Detected Project State ===');
console.log(`  ✅ Completed: ${doneTasks.length}/${tasks.length}`);
if (doneTasks.length) console.log(`  Done: ${doneTasks.join(', ')}`);
if (pendingTasks.length) console.log(`  Pending: ${pendingTasks.join(', ')}`);
console.log('');

updateMemory();
updateReadme();
updateImplementationPlan();

console.log('\nAll docs synced. Ready for next task.');
