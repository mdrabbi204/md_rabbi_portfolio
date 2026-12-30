/**
 * Covers for professional projects. The real screens belong to the employer,
 * so these are illustrations with sample data, and the page says so.
 */
import { each, esc } from './html.mjs';

const cover = (label, body) => `<div class="cover" role="img" aria-label="${esc(label)}"><div class="cover__body" aria-hidden="true">${body}</div></div>`;

const covers = {
  fx: () =>
    cover(
      'Illustration: a foreign exchange return with sample rows, exported as XLSX, TXT and XML.',
      `<div class="sheet">
        <div class="sheet__head"><b>FX return</b><span>November 2026</span></div>
        <table><tr><th>Schedule</th><th>Currency</th><th>Amount</th></tr>${each(
          [['E-2', 'USD', '12,500.00'], ['E-3', 'EUR', '8,240.00'], ['P-1', 'GBP', '3,975.50'], ['J-1', 'USD', '21,080.00']],
          (row) => `<tr>${each(row, (cell) => `<td>${cell}</td>`)}</tr>`,
        )}</table>
      </div>
      <ul class="files">${each(['XLSX', 'TXT', 'XML'], (type) => `<li>${type}</li>`)}</ul>`,
    ),
  goaml: () =>
    cover(
      'Illustration: core banking data passes through mapping and validation to the goAML portal.',
      `<ol class="flow">${each(
        [['Core banking', 'Transactions'], ['Middleware', 'Map, filter, validate'], ['goAML portal', 'XML report']],
        ([name, detail]) => `<li><b>${name}</b><span>${detail}</span></li>`,
      )}</ol>`,
    ),
};

/** @param {keyof typeof covers} name */
export const coverFor = (name) => covers[name]();
