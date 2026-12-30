/**
 * Project previews: small diagrams of how each project really works.
 * To use a screenshot instead, return an <img> with width, height and alt text.
 */
import { each, esc, icon } from './html.mjs';

const frame = (kind, label, body) =>
  `<div class="preview preview--${kind}" role="img" aria-label="${esc(label)}"><div class="preview__body" aria-hidden="true">${body}</div></div>`;

const previews = {
  fx: () =>
    frame(
      'fx',
      'Diagram: FX data becomes schedules, statements, text files and XML files.',
      `<div class="node node--source">FX data</div>
      <div class="outputs">${each(
        [
          ['Schedules', 'EPZ, OBU, FCP/FCR', 'FI Master'],
          ['Statements', '1, 2, 4, 6 and 9', 'FI Master'],
          ['Soft copies', 'Invoice, import, export', 'TXT'],
          ['Returns', 'TM, Form-C, RIT', 'XML'],
        ],
        ([name, detail, format]) =>
          `<div class="output"><b>${name}</b><span>${detail}</span><i>${format}</i></div>`,
      )}</div>`,
    ),

  goaml: () =>
    frame(
      'goaml',
      'Diagram: core banking data is mapped, checked against the CTR rule, validated and exported as goAML XML.',
      `<ol class="steps">${each(
        [
          ['Core banking data', 'Accounts and transactions'],
          ['Map reference codes', 'Bank values to FIU lookups'],
          ['Apply the CTR rule', 'Filter reportable transactions'],
          ['Check the schema', 'Log missing or invalid fields'],
          ['goAML XML', 'Generated and archived'],
        ],
        ([name, detail]) => `<li><b>${name}</b><span>${detail}</span></li>`,
      )}</ol>`,
    ),

  api: () =>
    frame(
      'api',
      'Example API exchange: log in, refresh the token, then a reused refresh token is rejected.',
      `<div class="wire">${each(
        [
          ['POST', '/api/login', 'Access token, 15 minutes', 'ok'],
          ['POST', '/api/refresh', 'New pair, old token retired', 'ok'],
          ['POST', '/api/refresh', 'Old token reused: family revoked', 'bad'],
        ],
        ([method, path, result, state]) =>
          `<div class="wire__row is-${state}"><code><b>${method}</b> ${path}</code><span>${icon(state === 'ok' ? 'check' : 'close')}${result}</span></div>`,
      )}</div>`,
    ),

  planner: () =>
    frame(
      'planner',
      'Diagram: a day plan where study, work and exercise fit around five prayer times.',
      `<div class="day">${each(
        [
          ['Fajr', 1], ['Quran and study', 0], ['Dhuhr', 1], ['Project work', 0], ['Asr', 1],
          ['Run', 0], ['Maghrib', 1], ['Reading', 0], ['Isha', 1],
        ],
        ([name, fixed]) => `<div class="${fixed ? 'day__fixed' : 'day__block'}">${name}</div>`,
      )}</div>`,
    ),

  phone: () =>
    frame(
      'phone',
      'Diagram: the app’s main areas are hospitals, doctors, diagnostics and emergency.',
      `<div class="phone"><div class="phone__search">${icon('search')}Search in Dhaka</div>${each(
        [
          ['Hospitals', 'Details and location'],
          ['Doctors', 'By specialty'],
          ['Diagnostics', 'Compare tests'],
          ['Emergency', 'Quick contacts'],
        ],
        ([name, detail]) => `<div class="phone__item"><b>${name}</b><span>${detail}</span></div>`,
      )}</div>`,
    ),
};

/** @param {keyof typeof previews} kind */
export const preview = (kind) => previews[kind]();
