import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export const categories = [
  "Microcontrollers",
  "Embedded Firmware",
  "RTOS",
  "Industrial Communication",
  "EtherCAT",
  "CAN and CANopen",
  "RS485 and Modbus",
  "Motor Control",
  "Robotics",
  "Encoders and Sensors",
  "PCB Design",
  "Power Electronics",
  "EMC/ESD",
  "Functional Safety",
  "Embedded Cybersecurity",
  "Debugging and Testing",
  "Simulation",
  "Open Hardware",
  "Reference Designs",
  "Reliability and Manufacturing",
  "Technical Documentation"
];
const requiredFiles = ['README.md', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'CHANGELOG.md',
  'ROADMAP.md', 'MAINTENANCE.md', 'LICENSE', '.gitignore',
  '.github/workflows/structure.yml', '.github/workflows/link-check.yml',
  '.github/PULL_REQUEST_TEMPLATE.md', '.github/ISSUE_TEMPLATE/resource.yml'];

export function anchor(title) {
  return title.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');
}

export function canonicalUrl(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('HTTPS without embedded credentials is required');
  }
  url.hash = '';
  url.pathname = url.pathname.replace(/\/+$/, '') || '/';
  if (url.hostname === 'github.com') url.pathname = url.pathname.toLowerCase();
  url.searchParams.sort();
  return url.href;
}

export function validate(markdown) {
  const errors = [];
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const headings = lines.filter(line => line.startsWith('## ')).map(line => line.slice(3));
  const expected = ['Contents', ...categories, 'Contributing', 'Footnotes'];
  if (JSON.stringify(headings) !== JSON.stringify(expected)) {
    errors.push('Unexpected or missing section headings');
  }
  const contentsIndex = lines.indexOf('## Contents');
  const endContents = lines.findIndex((line, i) => i > contentsIndex && line.startsWith('## '));
  const contents = lines.slice(contentsIndex + 1, endContents).filter(line => line.trim());
  const expectedContents = categories.map(name => '- [' + name + '](#' + anchor(name) + ')');
  if (JSON.stringify(contents) !== JSON.stringify(expectedContents)) {
    errors.push('Contents entries do not match the category headings and anchors');
  }

  const seenUrls = new Set();
  const seenNames = new Set();
  const totals = new Map(categories.map(name => [name, 0]));
  let current = null;
  let previous = '';
  let entries = 0;
  for (const [index, line] of lines.entries()) {
    if (line.startsWith('## ')) {
      current = line.slice(3);
      previous = '';
      continue;
    }
    if (!totals.has(current) || !line.trim()) continue;
    const match = line.match(/^- \[([^\]]+)\]\((https:\/\/[^\s)]+)\) - ([A-Z].*\.)$/);
    if (!match) {
      errors.push('Line ' + (index + 1) + ': invalid resource entry format');
      continue;
    }
    const [, name, address] = match;
    const key = name.trim().toLowerCase();
    if (seenNames.has(key)) errors.push('Duplicate name: ' + name);
    seenNames.add(key);
    try {
      const canonical = canonicalUrl(address);
      if (seenUrls.has(canonical)) errors.push('Duplicate URL: ' + address);
      seenUrls.add(canonical);
    } catch (error) {
      errors.push('Invalid URL: ' + address + ' (' + error.message + ')');
    }
    if (previous && previous.localeCompare(name, 'en', { sensitivity: 'base' }) > 0) {
      errors.push('Unsorted entries in ' + current + ': ' + previous + ' before ' + name);
    }
    previous = name;
    totals.set(current, totals.get(current) + 1);
    entries++;
  }
  for (const [name, count] of totals) {
    if (count === 0) errors.push('Empty category: ' + name);
  }
  return { errors, entries, categories: totals.size };
}

function main() {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const missing = requiredFiles.filter(name => !existsSync(resolve(root, name)));
  const result = validate(readFileSync(resolve(root, 'README.md'), 'utf8'));
  result.errors.push(...missing.map(name => 'Missing file: ' + name));
  const localLinks = ['CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'ROADMAP.md', 'CHANGELOG.md', 'MAINTENANCE.md'];
  const markdown = readFileSync(resolve(root, 'README.md'), 'utf8');
  for (const name of localLinks) {
    if (!markdown.includes('](' + name + ')')) result.errors.push('Missing README link: ' + name);
  }
  if (result.errors.length) {
    for (const error of result.errors) console.error(error);
    process.exitCode = 1;
  } else {
    console.log('Validated ' + result.entries + ' unique resources across ' + result.categories + ' categories.');
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
