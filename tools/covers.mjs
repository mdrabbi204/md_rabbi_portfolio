/**
 * Covers for professional projects. The real screens belong to the employer,
 * so these are illustrations with sample data, and the page says so.
 */
import { each, esc, icon } from './html.mjs';

const cover = (name, label, body) => `<div class="cover cover--${name}" role="img" aria-label="${esc(label)}"><div class="cover__body" aria-hidden="true">${body}</div></div>`;

const covers = {
  fx: () =>
    cover(
      'fx',
      'Illustration: rows of a foreign exchange return are checked, one is flagged, and the return is exported as XLSX, TXT and XML.',
      `<div class="sheet">
        <div class="sheet__head"><b>FX return</b><span>November 2026</span></div>
        <table><tr><th>Schedule</th><th>Currency</th><th>Amount</th><th>Check</th></tr>${each(
          [['E-2', 'USD', '12,500.00', 1], ['E-3', 'EUR', '8,240.00', 1], ['P-1', 'GBP', '3,975.50', 0], ['J-1', 'USD', '21,080.00', 1], ['J-2', 'JPY', '640,000.00', 1]],
          ([schedule, currency, amount, ok]) => `<tr class="${ok ? 'is-ok' : 'is-flagged'}"><td>${schedule}</td><td>${currency}</td><td>${amount}</td><td>${ok ? icon('check') : 'Review'}</td></tr>`,
        )}</table>
      </div>
      <ul class="files">${each(['XLSX', 'TXT', 'XML'], (type) => `<li>${type}</li>`)}</ul>`,
    ),
  goaml: () =>
    cover(
      'goaml',
      'Illustration: core banking data passes through mapping and validation to the goAML portal.',
      `<ol class="flow">${each(
        [['Core banking', 'Transactions'], ['Middleware', 'Map, filter, validate'], ['goAML portal', 'XML report']],
        ([name, detail]) => `<li><b>${name}</b><span>${detail}</span></li>`,
      )}</ol>`,
    ),
};

/** @param {keyof typeof covers} name */
export const coverFor = (name) => covers[name]();
