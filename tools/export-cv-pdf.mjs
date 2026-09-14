import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'files', 'Haiqian_Han_CV_web.pdf');
const candidates = [process.env.CV_BROWSER, '/mnt/c/Program Files/Google/Chrome/Application/chrome.exe', '/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].filter(Boolean);
const browser = candidates.find(p => fs.existsSync(p));
if (!browser) throw new Error('Chrome/Edge not found. Set CV_BROWSER to the browser executable path.');
const windowsViaWsl = process.platform !== 'win32' && browser.endsWith('.exe');
function browserPath(p) {
  if (!windowsViaWsl) return p;
  const result = spawnSync('wslpath', ['-w', p], { encoding: 'utf8' });
  if (result.status !== 0) throw new Error(result.stderr);
  return result.stdout.trim();
}
fs.mkdirSync(path.dirname(output), { recursive: true });
const profile = fs.mkdtempSync(path.join(root, '.cv-pdf-'));
try {
  const input = windowsViaWsl
    ? 'file:///' + browserPath(path.join(root, 'index.html')).replaceAll('\\', '/')
    : pathToFileURL(path.join(root, 'index.html')).href;
  const result = spawnSync(browser, ['--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--no-pdf-header-footer', '--allow-file-access-from-files', '--virtual-time-budget=3000', '--user-data-dir=' + browserPath(profile), '--print-to-pdf=' + browserPath(output), input], { encoding: 'utf8', timeout: 60000 });
  if (result.error || result.status !== 0) throw result.error || new Error(result.stderr);
  if (!fs.existsSync(output) || fs.statSync(output).size < 1000) throw new Error('Browser did not create a valid PDF.');
  console.log('Exported ' + output);
} finally {
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
