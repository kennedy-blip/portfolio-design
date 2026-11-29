// Preserve Render's existing Vite command while publishing only the Python site.
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dependencies = join(root, '.pydeps');
const output = join(root, 'dist');
const python = 'python3';
const run = (args, options = {}) => execFileSync(python, args, { cwd: root, stdio: 'inherit', ...options });

// Do not silently build with a different interpreter than the selected target.
run(['-c', "import sys; print('Python build runtime:', sys.version); assert sys.version_info[:2] == (3, 11), 'Python 3.11 is required'"]);
rmSync(dependencies, { recursive: true, force: true });
run(['-m', 'pip', 'install', '--disable-pip-version-check', '--target', dependencies, '-r', 'portfolio_site/requirements.txt']);
rmSync(output, { recursive: true, force: true });
run(['portfolio_site/build.py', '--output', output], {
  env: { ...process.env, PYTHONPATH: [dependencies, process.env.PYTHONPATH].filter(Boolean).join(':') },
});
console.log('Python portfolio generated in dist/');
