/** Page sections. Each function takes content and returns HTML. */
import { coverFor } from './covers.mjs';
import { each, esc, external, icon, sprite } from './html.mjs';
import { techIcons } from './tech-icons.mjs';

const NAV = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
];

const techIcon = (name) => (techIcons[name] ? `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${techIcons[name]}"/></svg>` : icon(name));

const tags = (items) => `<ul class="tags">${each(items, (t) => `<li>${esc(t)}</li>`)}</ul>`;

const logo = `<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8"/><path d="M6 21.500v-11l4.500 6 4.500-6v11M19.500 21.500v-11h3.250a3.250 3.250 0 0 1 0 6.500H19.500m3.500 0 3.500 4.500"/></svg>`;

function head({ site, profile, contact, links }) {
  const image = `${site.url}/assets/images/og.png`;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: `${site.url}/`,
    image: `${site.url}/${profile.photo.src}`,
    email: `mailto:${contact.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
    alumniOf: 'Bangladesh University of Business and Technology',
    knowsAbout: ['PHP', 'Laravel', 'CodeIgniter', 'Microsoft SQL Server', 'Regulatory reporting'],
    sameAs: [links.github.url, links.linkedin.url],
  };
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(site.title)}</title>
  <meta name="description" content="${esc(site.description)}">
  <link rel="canonical" href="${site.url}/">
  <meta name="theme-color" content="#08090b">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${site.url}/">
  <meta property="og:title" content="${esc(site.title)}">
  <meta property="og:description" content="${esc(site.description)}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(`${profile.name}, ${profile.role}. ${profile.headline.join(' ')}`)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/images/apple-touch-icon.png">
  <script src="assets/js/theme.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..500&display=swap">
  <link rel="stylesheet" href="assets/css/main.css">
  <script type="module" src="assets/js/main.js"></script>
  <script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>
</head>`;
}

function header({ site, profile }) {
  return `<header class="site-header" id="siteHeader">
  <div class="site-header__inner">
    <a class="brand" href="#top" aria-label="${esc(profile.name)}, back to top">${logo}<span>${esc(profile.name)}</span></a>
    <nav class="nav" id="nav" aria-label="Main">
      <ul>${each(NAV, ([id, label]) => `<li><a href="#${id}">${label}</a></li>`)}</ul>
      <a class="btn btn--small" href="${site.resume}" download="Md_Rabbi_Resume.pdf">${icon('download')}Resume</a>
    </nav>
    <div class="site-header__tools">
      <button class="icon-btn" id="paletteOpen" type="button" aria-label="Search this site" aria-keyshortcuts="Control+K Meta+K">${icon('search')}</button>
      <button class="icon-btn" id="themeToggle" type="button" aria-label="Switch to light theme">${icon('sun')}${icon('moon')}</button>
      <button class="icon-btn menu-btn" id="menuToggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu">${icon('menu')}${icon('close')}</button>
    </div>
  </div>
</header>`;
}

function hero({ profile, links, facts, stream, systems, repos }) {
  const counts = { systems: String(systems.length), repos: String(repos.length) };
  return `<section class="hero" id="top">
  <canvas class="hero__stream" id="stream" aria-hidden="true"></canvas>
  <div class="wrap hero__content">
    <p class="hero__name"><b>${esc(profile.name)}</b> ${esc(profile.role)}</p>
    <h1>${each(profile.headline, (l) => `<span class="mask"><span>${esc(l)}</span></span> `)}</h1>
    <div class="hero__row">
      <div>
        <p class="hero__intro">${esc(profile.intro)}</p>
        <div class="actions">
          <a class="btn btn--primary" href="#projects">View projects${icon('arrow-down')}</a>
          <a class="btn" href="#contact">Contact me</a>
        </div>
      </div>
      <ul class="hero__links">
        <li class="status">${esc(profile.status)}</li>
        <li><a ${external(links.github.url)}>${icon('github')}GitHub</a></li>
        <li><a ${external(links.linkedin.url)}>${icon('linkedin')}LinkedIn</a></li>
      </ul>
    </div>
  </div>
  <ol class="hero__labels" aria-hidden="true">${each(stream, (s) => `<li>${esc(s)}</li>`)}</ol>
</section>
<section class="wrap" aria-label="At a glance">
  <dl class="facts">${each(facts, (f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(counts[f.value] ?? f.value)}</dd></div>`)}</dl>
</section>`;
}

function about({ about, profile }) {
  const { photo } = profile;
  return `<section class="section" id="about">
  <div class="wrap">
    <h2 class="sr-only">About</h2>
    <p class="lead">${each(about.lead.split(' '), (w) => `<span>${esc(w)}</span> `)}</p>
    <div class="about">
      <div class="portrait" data-reveal><img src="${photo.src}" width="${photo.width}" height="${photo.height}" alt="Portrait of ${esc(profile.name)}" loading="lazy"></div>
      <div class="about__text" data-reveal>
        ${each(about.story, (p) => `<p>${esc(p)}</p>`)}
        <ul class="principles">${each(about.principles, (p) => `<li><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`)}</ul>
      </div>
    </div>
  </div>
</section>`;
}

function skills({ skills, projects }) {
  const places = [{ id: 'work', title: 'Day job' }, ...projects];
  return `<section class="section" id="skills">
  <div class="wrap">
    <div class="section-head">
      <h2>Tech stack</h2>
      <p>Pick a technology to see where I use it. Brighter ones are my main stack.</p>
    </div>
    <div class="stack" id="stack">
      <div class="stack__groups">${each(skills, (g) => `<div class="stack__group" data-reveal>
        <h3>${esc(g.title)}</h3>
        <ul>${each(g.items, (s) => `<li><button type="button" class="tech${s.core ? ' is-core' : ''}" data-used="${s.used.join(' ')}" aria-pressed="false">${techIcon(s.icon)}${esc(s.name)}</button></li>`)}</ul>
      </div>`)}</div>
      <div class="places" id="places">
        <p id="placesTitle" role="status">Where I use it</p>
        <ul>${each(places, (p) => `<li data-place="${p.id}">${esc(p.title)}</li>`)}</ul>
      </div>
    </div>
  </div>
</section>`;
}

function projectVisual(p) {
  if (p.cover) return coverFor(p.cover);
  if (p.image) return `<div class="shot"><img src="${p.image.src}" width="${p.image.width}" height="${p.image.height}" alt="${esc(p.image.alt)}" loading="lazy"></div>`;
  return `<div class="screens" data-tabs>
      <div class="screens__tabs" role="tablist" aria-label="${esc(p.title)} screens">${each(p.screens, (s, i) => `<button role="tab" type="button" id="tab-${s.id}" aria-controls="screen-${s.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${esc(s.label)}</button>`)}</div>
      <div class="screens__view">${each(p.screens, (s, i) => `<div role="tabpanel" id="screen-${s.id}" aria-labelledby="tab-${s.id}"${i ? '' : ' class="is-active"'}><img src="${s.src}" width="1440" height="900" alt="${esc(s.alt)}" loading="lazy"></div>`)}</div>
    </div>`;
}

function projectCard(p, links) {
  const link = p.repo
    ? `<a class="text-link" ${external(`${links.github.url}/${p.repo}`)}>${icon('github')}View code<span class="sr-only"> for ${esc(p.title)} on GitHub</span></a>`
    : `<a class="text-link" href="#system-${p.system}">Read the case study${icon('arrow-down')}</a>`;
  return `<li class="project project--${p.size}" id="project-${p.id}" data-reveal>
    ${projectVisual(p)}
    <div class="project__body">
      <p class="project__kind">${esc(p.kind)}</p>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      ${p.features ? `<ul class="ticks">${each(p.features, (f) => `<li>${icon('check')}${esc(f)}</li>`)}</ul>` : ''}
      ${tags(p.tags)}
      <div class="project__foot">${link}${p.cover ? '<span>Illustration, sample data</span>' : ''}</div>
    </div>
  </li>`;
}

function projectsSection({ projects, systems, categories, links }) {
  const labels = Object.fromEntries(categories.map((c) => [c.id, c.label]));
  return `<section class="section" id="projects">
  <div class="wrap">
    <div class="section-head">
      <h2>Projects</h2>
      <p>Banking systems I work on, and applications I design, build and publish myself.</p>
    </div>
    <ul class="projects">${each(projects, (p) => projectCard(p, links))}</ul>

    <div class="section-head section-head--sub" id="systems">
      <h3>Professional systems</h3>
      <p>The code belongs to my employer and client names are left out. Open a system for the problem, the solution and my part in it.</p>
    </div>
    <div class="filters" id="filters" role="group" aria-label="Filter systems by category" hidden>
      <button type="button" aria-pressed="true" data-filter="all">All</button>
      ${each(categories, (c) => `<button type="button" aria-pressed="false" data-filter="${c.id}">${esc(c.label)}</button>`)}
    </div>
    <p class="sr-only" id="filterStatus" role="status"></p>
    <ul class="ledger" id="ledger">${each(systems, (s) => `<li data-categories="${s.categories.join(' ')}">
      <details id="system-${s.id}">
        <summary><span class="ledger__title">${esc(s.title)}</span><span class="ledger__kind">${s.categories.map((c) => esc(labels[c])).join(', ')}</span>${icon('plus')}</summary>
        <div class="case">
          <div class="case__main prose">
            <p>${esc(s.overview)}</p>
            <h4>Problem</h4><p>${esc(s.problem)}</p>
            <h4>Solution</h4><p>${esc(s.solution)}</p>
            <h4>My role</h4><p>${esc(s.role)}</p>
          </div>
          <div class="case__side"><h4>Key features</h4><ul class="ticks">${each(s.features, (f) => `<li>${icon('check')}${esc(f)}</li>`)}</ul>${tags(s.tags)}</div>
        </div>
      </details>
    </li>`)}</ul>
    <button class="btn" id="showAll" type="button" aria-controls="ledger" hidden>Show all ${systems.length} systems</button>
  </div>
</section>`;
}

function experience({ experience: job, credentials, site }) {
  return `<section class="section" id="experience">
  <div class="wrap">
    <div class="section-head">
      <h2>Experience</h2>
      <a class="btn" href="${site.resume}" target="_blank" rel="noopener">View resume${icon('arrow-out')}<span class="sr-only"> (PDF, opens in a new tab)</span></a>
    </div>
    <div class="job">
      <div class="job__company"><h3>${esc(job.company)}</h3><p>${esc(job.meta)}</p></div>
      <ol class="timeline">${each(job.roles, (r) => `<li data-reveal>
        <time datetime="${r.start}">${esc(r.period)}</time>
        <h4>${esc(r.title)}</h4>
        <ul class="bullets">${each(r.points, (p) => `<li>${esc(p)}</li>`)}</ul>
      </li>`)}</ol>
    </div>
    <ul class="credentials">${each(credentials, (c) => `<li data-reveal>
      <p class="credentials__kind">${esc(c.kind)}</p><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
      ${c.link ? `<a class="text-link" ${external(c.link.url)}>${esc(c.link.label)}${icon('arrow-out')}</a>` : ''}
    </li>`)}</ul>
  </div>
</section>`;
}

function github({ links, repos }) {
  return `<section class="section" id="github">
  <div class="wrap github">
    <div class="github__intro">
      <h2>Open on GitHub</h2>
      <p>Setup steps, tests and full source for my public work.</p>
      <a class="btn" ${external(links.github.url)}>${icon('github')}${esc(links.github.handle)}</a>
    </div>
    <div class="repos" data-user="${esc(links.github.handle)}" id="repos">
      <ul>${each(repos, (r) => `<li data-repo="${esc(r.name)}"><a ${external(`${links.github.url}/${r.name}`)}>
        <span class="repos__name">${esc(r.name)}${icon('arrow-out')}</span>
        <span class="repos__text">${esc(r.text)}</span>
        <span class="repos__meta"><span class="lang" data-lang="${esc(r.language)}">${esc(r.language)}</span><span data-updated></span></span>
      </a></li>`)}</ul>
      <p class="repos__status" role="status"></p>
    </div>
  </div>
</section>`;
}

function palette() {
  return `<dialog class="palette" id="palette" aria-label="Search this site">
  <div class="palette__search">${icon('search')}<input type="text" id="paletteInput" role="combobox" aria-expanded="true" aria-controls="paletteList" aria-autocomplete="list" aria-label="Search sections, systems and actions" placeholder="Search this site" autocomplete="off" spellcheck="false"></div>
  <ul id="paletteList" role="listbox" aria-label="Results"></ul>
  <p class="palette__empty" id="paletteEmpty" role="status" hidden>Nothing matches. Try “resume” or “FX”.</p>
</dialog>`;
}

function contactSection({ contact, links }) {
  const field = (id, label, control, hint = '') => `<div class="field">
        <label for="${id}">${label}</label>${control}<p class="field__error" id="${id}-error" hidden></p>${hint}</div>`;
  const attrs = (id) => `id="${id}" name="${id}" required aria-describedby="${id}-error"`;
  const direct = Boolean(contact.endpoint);
  return `<section class="section" id="contact">
  <div class="wrap contact">
    <div class="contact__intro">
      <h2>Have an interesting problem? Let’s build something great.</h2>
      <div class="email">
        <a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>
        <button class="icon-btn" type="button" id="copyEmail" data-email="${esc(contact.email)}" aria-label="Copy email address">${icon('copy')}${icon('check')}</button>
        <span class="email__status" role="status" id="copyStatus"></span>
      </div>
      <ul class="contact__links">
        <li><a ${external(links.linkedin.url)}>${icon('linkedin')}<span>LinkedIn</span><b>${esc(links.linkedin.handle)}</b></a></li>
        <li><a ${external(links.github.url)}>${icon('github')}<span>GitHub</span><b>${esc(links.github.handle)}</b></a></li>
        <li><a ${external(links.whatsapp.url)}>${icon('chat')}<span>WhatsApp</span><b>${esc(links.whatsapp.handle)}</b></a></li>
      </ul>
    </div>
    <form class="form" id="contactForm" novalidate data-endpoint="${esc(contact.endpoint)}" data-email="${esc(contact.email)}">
      <div class="form__row">
        ${field('name', 'Name', `<input type="text" ${attrs('name')} autocomplete="name" maxlength="100">`)}
        ${field('email', 'Email', `<input type="email" ${attrs('email')} autocomplete="email" maxlength="200">`)}
      </div>
      ${field('subject', 'Subject', `<input type="text" ${attrs('subject')} maxlength="150">`)}
      ${field('message', 'Message', `<textarea ${attrs('message')} rows="6" maxlength="5000"></textarea>`)}
      <div class="form__trap" aria-hidden="true"><label for="website">Leave this empty</label><input type="text" id="website" name="website" tabindex="-1" autocomplete="off"></div>
      <div class="form__foot">
        <button class="btn btn--primary" type="submit"><span>${direct ? 'Send message' : 'Continue in email app'}</span></button>
        <p>${direct ? 'I read every message myself.' : 'Opens your email app with this message ready to send.'}</p>
      </div>
      <p class="form__status" id="formStatus" role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>`;
}

function footer({ profile, links, contact }) {
  return `<footer class="footer">
  <div class="wrap footer__inner">
    <a class="brand" href="#top" aria-label="Back to top">${logo}<span>${esc(profile.name)}</span></a>
    <p>© 2026 ${esc(profile.name)}. Designed and built in ${esc(profile.location)}.</p>
    <ul>
      <li><a ${external(links.github.url)}>GitHub</a></li>
      <li><a ${external(links.linkedin.url)}>LinkedIn</a></li>
      <li><a href="mailto:${esc(contact.email)}">Email</a></li>
    </ul>
  </div>
</footer>`;
}

/** @param {Record<string, any>} content */
export function page(content) {
  return `<!doctype html>
<!-- Generated by tools/build.mjs. Edit the files in content/ and tools/, then rebuild. -->
<html lang="en" class="dark">
${head(content)}
<body>
<a class="skip" href="#main">Skip to content</a>
${sprite}
${header(content)}
<main id="main">
${hero(content)}
${about(content)}
${skills(content)}
${projectsSection(content)}
${experience(content)}
${github(content)}
${contactSection(content)}
</main>
${footer(content)}
${palette()}
</body>
</html>
`;
}
