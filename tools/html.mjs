/** Small helpers for writing HTML in template strings. */

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** @param {unknown} value */
export const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ENTITIES[c]);

/** @template T @param {T[]} items @param {(item: T, index: number) => string} render */
export const each = (items, render) => items.map(render).join('');

/** @param {string} name  Symbol id in the sprite below. */
export const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

/** Attributes for a link that leaves the site. */
export const external = (url) => `href="${esc(url)}" target="_blank" rel="noopener noreferrer"`;

const line = (id, body) =>
  `<symbol id="i-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${body}</symbol>`;

export const sprite = `<svg class="sprite" aria-hidden="true" width="0" height="0">
${line('arrow-out', '<path d="M7 17 17 7M8 7h9v9"/>')}
${line('arrow-down', '<path d="M12 5v14M6 13l6 6 6-6"/>')}
${line('download', '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>')}
${line('plus', '<path d="M12 5v14M5 12h14"/>')}
${line('check', '<path d="m5 12.5 4.5 4.5L19 7.5"/>')}
${line('copy', '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V6a2 2 0 0 1 2-2h9v1"/>')}
${line('mail', '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7.5 8 6 8-6"/>')}
${line('menu', '<path d="M4 8h16M4 16h16"/>')}
${line('close', '<path d="m6 6 12 12M18 6 6 18"/>')}
${line('sun', '<circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1"/>')}
${line('moon', '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500Z"/>')}
${line('chat', '<path d="M20 11.500a8 8 0 0 1-11.800 7L4 20l1.500-4.200A8 8 0 1 1 20 11.500Z"/>')}
${line('search', '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.500-4.500"/>')}
${line('shield', '<path d="M12 3.500 5 6v5.500c0 4.300 2.900 7.600 7 9 4.100-1.400 7-4.700 7-9V6l-7-2.500Z"/><path d="m9 12 2.200 2.200L15 10.300"/>')}
${line('layers', '<path d="m12 4 8.500 4.500L12 13 3.500 8.500 12 4Z"/><path d="m4 13 8 4.200L20 13"/>')}
${line('code', '<path d="m8.500 7-5 5 5 5M15.500 7l5 5-5 5"/>')}
${line('server', '<rect x="4" y="4.500" width="16" height="6.500" rx="1.500"/><rect x="4" y="13" width="16" height="6.500" rx="1.500"/><path d="M8 7.750h.01M8 16.250h.01"/>')}
${line('database', '<ellipse cx="12" cy="6" rx="7" ry="2.500"/><path d="M5 6v12c0 1.400 3.100 2.500 7 2.500s7-1.100 7-2.500V6M5 12c0 1.400 3.100 2.500 7 2.500s7-1.100 7-2.500"/>')}
${line('window', '<rect x="3.500" y="5" width="17" height="14" rx="2"/><path d="M3.500 9.500h17"/>')}
${line('table', '<rect x="4" y="4.500" width="16" height="15" rx="2"/><path d="M4 9.500h16M4 14.500h16M10 9.500v10"/>')}
${line('branch', '<circle cx="7" cy="5.500" r="2"/><circle cx="7" cy="18.500" r="2"/><circle cx="17" cy="8.500" r="2"/><path d="M7 7.500v9M17 10.500c0 3.500-6 2.500-9.500 6.200"/>')}
${line('pin', '<path d="M12 21s6.500-5.700 6.500-10.700a6.500 6.500 0 0 0-13 0C5.500 15.300 12 21 12 21Z"/><circle cx="12" cy="10.200" r="2.300"/>')}
<symbol id="i-github" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.650.5.5 5.650.5 12c0 5.080 3.290 9.390 7.860 10.910.57.1.79-.25.79-.55v-1.940c-3.200.7-3.870-1.540-3.870-1.540-.52-1.330-1.280-1.680-1.280-1.680-1.040-.71.08-.7.08-.7 1.160.08 1.770 1.190 1.770 1.190 1.030 1.760 2.700 1.250 3.360.96.1-.75.4-1.250.73-1.540-2.550-.29-5.240-1.280-5.240-5.680 0-1.250.45-2.280 1.180-3.080-.12-.29-.51-1.460.11-3.040 0 0 .97-.31 3.160 1.180a10.980 10.980 0 0 1 5.760 0c2.190-1.490 3.150-1.180 3.150-1.180.63 1.580.24 2.750.12 3.040.74.8 1.180 1.830 1.180 3.080 0 4.420-2.690 5.390-5.250 5.670.41.36.78 1.060.78 2.140v3.170c0 .31.21.67.8.55A11.510 11.510 0 0 0 23.500 12C23.500 5.650 18.350.5 12 .5Z"/></symbol>
<symbol id="i-linkedin" viewBox="0 0 24 24" fill="currentColor"><path d="M20.450 20.450h-3.560v-5.570c0-1.330-.02-3.040-1.850-3.040-1.850 0-2.140 1.450-2.140 2.940v5.670H9.350V9h3.410v1.560h.05a3.740 3.740 0 0 1 3.370-1.850c3.600 0 4.270 2.370 4.270 5.460v6.280ZM5.340 7.430a2.060 2.060 0 1 1 0-4.130 2.060 2.060 0 0 1 0 4.130Zm1.780 13.020H3.550V9h3.570v11.450ZM22.220 0H1.770C.79 0 0 .77 0 1.730v20.540C0 23.230.79 24 1.770 24h20.450c.98 0 1.780-.77 1.780-1.730V1.730C24 .77 23.200 0 22.220 0Z"/></symbol>
</svg>`;
