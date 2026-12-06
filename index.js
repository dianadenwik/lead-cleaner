import { readCsv } from './src/csv.js';

const leads = readCsv('data/leads_raw.csv');
const contacted = readCsv('data/already_contacted.csv');

console.log(`Read ${leads.length} leads and ${contacted.length} already-contacted emails.`);

console.log(leads[0]);

console.table(leads.slice(0, 20), ['company', 'title', 'email']);