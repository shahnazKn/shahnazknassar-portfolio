import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const command = process.argv[2];

if (!command || !['dev', 'build', 'preview'].includes(command)) {
  console.error('Usage: node scripts/run-vite.mjs <dev|build|preview>');
  process.exit(1);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const viteBin = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');

const env = { ...process.env };
// Cursor’s sandbox sometimes injects npm_config_devdir which npm warns about ("devdir").
delete env.npm_config_devdir;

const args = [];
if (command === 'preview') args.push('preview');
if (command === 'build') args.push('build');

const child = spawn(process.execPath, [viteBin, ...args], {
  cwd: projectRoot,
  env,
  stdio: 'inherit',
});

child.on('exit', (code) => process.exit(code ?? 1));

