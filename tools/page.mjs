/** Page sections. Each function takes content and returns HTML. */
import { coverFor } from './covers.mjs';
import { each, esc, external, icon, sprite } from './html.mjs';

const NAV = [
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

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
  <meta name="theme-color" content="#ffffff">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${site.url}/">
  <meta property="og:title" content="${esc(site.title)}">
  <meta property="og:description" content="${esc(site.description)}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(`${profile.name}. ${profile.headline}`)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/images/apple-touch-icon.png">
  <script src="assets/js/theme.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400..700&display=swap">
  <link rel="stylesheet" href="assets/css/main.css">
  <script type="module" src="assets/js/main.js"></script>
  <script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>
</head>`;
}

function header({ site, profile }) {
  return `<header class="site-header" id="siteHeader">
  <div class="wrap site-header__inner">
    <a class="brand" href="#top" aria-label="${esc(profile.name)}, back to top">${logo}<span>${esc(profile.name)}</span></a>
    <nav class="nav" id="nav" aria-label="Main">
      <ul>${each(NAV, ([id, label]) => `<li><a href="#${id}">${label}</a></li>`)}</ul>
      <a class="btn btn--small" href="${site.resume}" download="Md_Rabbi_Resume.pdf">${icon('download')}Resume</a>
    </nav>
    <div class="site-header__tools">
      <button class="icon-btn" id="themeToggle" type="button" aria-label="Switch to dark theme">${icon('sun')}${icon('moon')}</button>
      <button class="icon-btn menu-btn" id="menuToggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu">${icon('menu')}${icon('close')}</button>
    </div>
  </div>
</header>`;
}

function hero({ profile, links, facts, systems, repos }) {
  const counts = { systems: String(systems.length), repos: String(repos.length) };
  const { photo } = profile;
  return `<section class="hero" id="top">
  <div class="wrap hero__grid">
    <div class="hero__text">
      <h1>${esc(profile.name)}</h1>
      <p class="hero__role">${esc(profile.headline)}</p>
      <p class="hero__intro">${esc(profile.intro)}</p>
      <div class="actions">
        <a class="btn btn--primary" href="#projects">View my projects</a>
        <a class="btn" href="#contact">Contact me</a>
      </div>
      <ul class="hero__links">
        <li><a ${external(links.github.url)}>${icon('github')}GitHub</a></li>
        <li><a ${external(links.linkedin.url)}>${icon('linkedin')}LinkedIn</a></li>
        <li>${icon('pin')}${esc(profile.location)}</li>
      </ul>
    </div>
    <div class="portrait"><img src="${photo.src}" width="${photo.width}" height="${photo.height}" alt="Portrait of ${esc(profile.name)}" fetchpriority="high"></div>
  </div>
  <div class="wrap">
    <dl class="facts">${each(facts, (f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(counts[f.value] ?? f.value)}</dd></div>`)}</dl>
  </div>
</section>`;
}

function about({ about, profile }) {
  return `<section class="section band" id="about">
  <div class="wrap about">
    <div class="about__story" data-reveal>
      <h2>About me</h2>
      <p class="about__lead">${esc(about.lead)}</p>
      ${each(about.story, (p) => `<p>${esc(p)}</p>`)}
      <p class="status">${esc(profile.status)}</p>
    </div>
    <ul class="principles" data-reveal>${each(about.principles, (p) => `<li>${icon(p.icon)}<div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div></li>`)}</ul>
  </div>
</section>`;
}

function skills({ skills }) {
  return `<section class="section section--tint" id="skills">
  <div class="wrap">
    <div class="section-head">
      <h2>Skills</h2>
      <p>Highlighted skills are my main stack.</p>
    </div>
    <ul class="skills">${each(skills, (g) => `<li data-reveal>
      <h3>${icon(g.icon)}${esc(g.title)}</h3>
      <ul class="tags">${each(g.core, (s) => `<li class="is-core">${esc(s)}</li>`)}${each(g.items, (s) => `<li>${esc(s)}</li>`)}</ul>
      <p>Personal projects: ${esc(g.personal.join(', '))}</p>
    </li>`)}</ul>
  </div>
</section>`;
}

function projects({ featured, repos, systems, categories, links }) {
  const labels = Object.fromEntries(categories.map((c) => [c.id, c.label]));
  return `<section class="section section--tint" id="projects">
  <div class="wrap">
    <div class="section-head">
      <h2>Projects</h2>
      <p>Banking systems I work on, and applications I build and publish myself.</p>
    </div>

    <ul class="cards cards--two">${each(featured, (p) => `<li class="card" data-reveal>
      ${coverFor(p.cover)}
      <div class="card__body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        ${tags(p.tags)}
        <div class="card__foot"><a class="text-link" href="#system-${p.system}">Read the case study${icon('arrow-down')}</a><span>Illustration, sample data</span></div>
      </div>
    </li>`)}</ul>

    <ul class="cards cards--three" id="repos" data-user="${esc(links.github.handle)}">${each(repos, (r) => `<li class="card" data-repo="${esc(r.name)}" data-reveal>
      <div class="shot"><img src="${r.image.src}" width="${r.image.width}" height="${r.image.height}" alt="${esc(r.image.alt)}" loading="lazy"></div>
      <div class="card__body">
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.text)}</p>
        ${tags(r.tags)}
        <div class="card__foot"><a class="text-link" ${external(`${links.github.url}/${r.name}`)}>${icon('github')}View code<span class="sr-only"> for ${esc(r.title)} on GitHub</span></a><span data-updated></span></div>
      </div>
    </li>`)}</ul>
    <p class="more"><a class="text-link" ${external(links.github.url)}>See everything on GitHub${icon('arrow-out')}</a> <span id="repoStatus" role="status"></span></p>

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
      <h2>Experience and education</h2>
      <a class="btn" href="${site.resume}" target="_blank" rel="noopener">View resume${icon('arrow-out')}<span class="sr-only"> (PDF, opens in a new tab)</span></a>
    </div>
    <div class="career">
      <div class="job" data-reveal>
        <div class="job__company"><h3>${esc(job.company)}</h3><p>${esc(job.meta)}</p></div>
        <ol class="timeline">${each(job.roles, (r) => `<li>
          <div class="timeline__head"><h4>${esc(r.title)}</h4><time datetime="${r.start}">${esc(r.period)}</time></div>
          <ul class="bullets">${each(r.points, (p) => `<li>${esc(p)}</li>`)}</ul>
        </li>`)}</ol>
      </div>
      <ul class="credentials" data-reveal>${each(credentials, (c) => `<li>
        <p class="credentials__kind">${esc(c.kind)}</p><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
        ${c.link ? `<a class="text-link" ${external(c.link.url)}>${esc(c.link.label)}${icon('arrow-out')}</a>` : ''}
      </li>`)}</ul>
    </div>
  </div>
</section>`;
}

function contactSection({ contact, links }) {
  const field = (id, label, control, hint = '') => `<div class="field">
        <label for="${id}">${label}</label>${control}<p class="field__error" id="${id}-error" hidden></p>${hint}</div>`;
  const attrs = (id) => `id="${id}" name="${id}" required aria-describedby="${id}-error"`;
  const direct = Boolean(contact.endpoint);
  return `<section class="section" id="contact">
  <div class="wrap contact">
    <div class="contact__intro">
      <h2>Contact me</h2>
      <p>Have a reporting system to build, a slow query to fix or older PHP to look after? Tell me what you are working on.</p>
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
<html lang="en">
${head(content)}
<body>
<a class="skip" href="#main">Skip to content</a>
${sprite}
${header(content)}
<main id="main">
${hero(content)}
${projects(content)}
${experience(content)}
${skills(content)}
${about(content)}
${contactSection(content)}
</main>
${footer(content)}
</body>
</html>
`;
}
