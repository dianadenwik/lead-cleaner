import { readFileSync } from 'node:fs';

/**
 * Reads a CSV file and turns it into an array of objects.
 * Each row becomes one object, and the column names from the first row become the keys.
 *
 * Example: "Nordvik Outdoor,Norway" → { company: 'Nordvik Outdoor', country: 'Norway' }
 *
 * Note: this simple version splits by commas, so values must not contain commas.
 *
 * @param {string} path - path to the CSV file, e.g. 'data/leads_raw.csv'
 * @returns {object[]} array of row objects
 */
export function readCsv(path) {
  // Read the whole file as one text string
  const text = readFileSync(path, 'utf8');

  // Split the text into lines (works with Mac and Windows line endings) and drop empty lines
  const lines = text
    .split(/\r?\n/)
    .filter((line) => line.trim() !== '');

  // The first line holds the column names
  const headers = lines[0].split(',').map((header) => header.trim());

  // Turn every other line into an object: { columnName: value }
  const rows = lines.slice(1).map((line) => {
    const values = line.split(',');
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index] ?? ''; // empty string if the value is missing
    });
    return row;
  });

  return rows;
}