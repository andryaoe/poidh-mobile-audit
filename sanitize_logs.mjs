import fs from 'fs';
const data = fs.readFileSync('logs/run-log.jsonl', 'utf8');
// Let's create a sanitized version (redacted private keys or secrets if any)
let cleaned = data.replace(/0x[a-fA-F0-9]{64}/g, '0x[REDACTED_PRIVATE_KEY]');
fs.writeFileSync('poidh-mobile-audit/run-log-redacted.jsonl', cleaned);
console.log('Wrote redacted run log, length:', cleaned.length);
