// Creates or updates the admin login in .env.local. Usage: npm run admin:create -- you@example.com
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';
import bcrypt from 'bcryptjs';

const ENV_FILE = '.env.local';
const MIN_PASSWORD_LENGTH = 12;
const MAX_PASSWORD_BYTES = 72; // bcrypt ignores anything longer

// While a password is typed, this holds its label and the screen shows "*" per character.
let hiddenLabel = null;
const output = new Writable({
  write: (chunk, encoding, done) => {
    if (hiddenLabel === null) process.stdout.write(chunk, encoding);
    else process.stdout.write(`\r\x1b[K${hiddenLabel}${'*'.repeat(terminal.line.length)}`);
    done();
  },
});
const terminal = createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY });
const lines = terminal[Symbol.asyncIterator]();

const fail = (message) => {
  console.error(`\n${message} Nothing was saved.`);
  process.exit(1);
};

const ask = async (label, { hidden = false } = {}) => {
  process.stdout.write(label);
  if (hidden) hiddenLabel = label;
  const { value, done } = await lines.next();
  hiddenLabel = null;
  if (hidden) process.stdout.write('\n');
  if (done) fail('Setup was stopped.');
  return value;
};

const getPasswordProblem = (value) => {
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `Too short: you typed ${value.length} characters, but it needs at least ${MIN_PASSWORD_LENGTH}.`;
  }
  if (Buffer.byteLength(value) > MAX_PASSWORD_BYTES) return 'Too long: use a shorter password.';
  return null;
};

const askNewPassword = async () => {
  while (true) {
    const value = await ask('New password: ', { hidden: true });
    const problem = getPasswordProblem(value);
    if (problem) {
      console.log(`${problem} Try again.\n`);
      continue;
    }
    if ((await ask('Repeat password: ', { hidden: true })) === value) return value;
    console.log('The two passwords are different. Try again.\n');
  }
};

const email = (process.argv[2] ?? (await ask('Admin email: '))).trim().toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('That is not a valid email address.');

console.log(`Creating the admin login for ${email}`);
console.log(`Choose a password with at least ${MIN_PASSWORD_LENGTH} characters.\n`);
const password = await askNewPassword();
terminal.close();

const existing = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, 'utf8') : '';
const values = {
  ADMIN_EMAIL: email,
  ADMIN_PASSWORD_HASH_BASE64: Buffer.from(await bcrypt.hash(password, 12)).toString('base64'),
};
if (!/^AUTH_SECRET=\S+/m.test(existing)) values.AUTH_SECRET = randomBytes(32).toString('base64');

const keptLines = existing
  .split(/\r?\n/)
  .filter((line) => line && !Object.keys(values).some((key) => line.startsWith(`${key}=`)));
const newLines = Object.entries(values).map(([key, value]) => `${key}=${value}`);
writeFileSync(ENV_FILE, [...keptLines, ...newLines, ''].join('\n'));

console.log(`\nSaved to ${ENV_FILE}. Restart the site, then sign in at /login.`);
console.log('For the live site, add the same variables in your hosting settings.');
