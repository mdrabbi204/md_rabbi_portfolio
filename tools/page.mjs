/** Page sections. Each function takes content and returns HTML. */
import { each, esc, external, highlight, icon, sprite } from './html.mjs';
import { preview } from './previews.mjs';

const NAV = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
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
  <meta name="theme-color" content="#0a111b">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${site.url}/">
  <meta property="og:title" content="${esc(site.title)}">
  <meta property="og:description" content="${esc(site.description)}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(`${profile.name}, ${profile.role}. ${profile.headline}`)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/images/apple-touch-icon.png">
  <script src="assets/js/theme.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap">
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
      <button class="icon-btn" id="themeToggle" type="button" aria-label="Switch to light theme">${icon('sun')}${icon('moon')}</button>
      <button class="icon-btn menu-btn" id="menuToggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu">${icon('menu')}${icon('close')}</button>
    </div>
  </div>
</header>`;
}

function hero({ profile, links, pipeline, facts, systems, repos }) {
  const counts = { systems: String(systems.length), repos: String(repos.length) };
  return `<section class="hero" id="top">
  <div class="wrap hero__grid">
    <div class="hero__text">
      <p class="hero__name"><strong>${esc(profile.name)}</strong> <span>${esc(profile.role)}</span></p>
      <h1>${esc(profile.headline)}</h1>
      <p class="hero__intro">${esc(profile.intro)}</p>
      <div class="actions">
        <a class="btn btn--primary" href="#projects">View my projects</a>
        <a class="btn" href="#contact">Contact me</a>
      </div>
      <ul class="hero__links">
        <li><a ${external(links.github.url)}>${icon('github')}GitHub</a></li>
        <li><a ${external(links.linkedin.url)}>${icon('linkedin')}LinkedIn</a></li>
        <li class="status">${esc(profile.status)}</li>
      </ul>
    </div>
    <div class="console" id="console">
      <div class="console__tabs" role="tablist" aria-label="Follow one report from database to regulator">
        ${each(pipeline, (s, i) => `<button role="tab" type="button" id="tab-${s.id}" aria-controls="panel-${s.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${esc(s.label)}</button>`)}
      </div>
      <div class="console__panels">
        ${each(pipeline, (s, i) => `<div class="console__panel${i ? '' : ' is-active'}" role="tabpanel" id="panel-${s.id}" aria-labelledby="tab-${s.id}" tabindex="0">
          <p class="console__file">${esc(s.file)}</p>
          <pre><code>${each(highlight(s.code, s.lang).split('\n'), (l) => `<span class="line">${l || ' '}</span>`)}</code></pre>
          <p class="console__note">${esc(s.note)}</p>
        </div>`)}
      </div>
      <p class="console__label">Simplified example with sample data</p>
    </div>
  </div>
  <div class="wrap">
    <dl class="facts">${each(facts, (f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(counts[f.value] ?? f.value)}</dd></div>`)}</dl>
  </div>
</section>`;
}

function about({ about }) {
  return `<section class="section" id="about">
  <div class="wrap about">
    <div class="about__side">
      <h2>About</h2>
      <ul class="principles" data-reveal>${each(about.principles, (p) => `<li><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`)}</ul>
    </div>
    <p class="about__lead" data-reveal>${esc(about.lead)}</p>
    <div class="about__story prose" data-reveal>${each(about.story, (p) => `<p>${esc(p)}</p>`)}</div>
  </div>
</section>`;
}

function skills({ skills }) {
  const list = (items, kind) => each(items, (s) => `<li class="${kind}">${esc(s)}</li>`);
  return `<section class="section section--raised" id="skills">
  <div class="wrap">
    <div class="section-head">
      <h2>Skills</h2>
      <ul class="legend" aria-label="Key"><li class="core">Core stack</li><li class="item">Also use</li><li class="personal">Personal projects</li></ul>
    </div>
    <dl class="skills" data-reveal>${each(skills, (g) => `<div><dt>${esc(g.title)}</dt><dd><ul>${list(g.core, 'core')}${list(g.items, 'item')}${list(g.personal, 'personal')}</ul></dd></div>`)}</dl>
  </div>
</section>`;
}

function projects({ featured, repos, systems, categories, links }) {
  const labels = Object.fromEntries(categories.map((c) => [c.id, c.label]));
  return `<section class="section" id="projects">
  <div class="wrap">
    <div class="section-head">
      <h2>Projects</h2>
      <p>Banking systems I work on professionally, and applications I build and share publicly.</p>
    </div>

    <ul class="showcase showcase--two">${each(featured, (p) => `<li class="card" data-reveal>
      ${preview(p.preview)}
      <div class="card__body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        <p class="card__role">${esc(p.role)}</p>
        ${tags(p.tags)}
        <a class="text-link" href="#system-${p.system}">Read the case study${icon('arrow-down')}</a>
      </div>
    </li>`)}</ul>

    <h3 class="subhead" id="public-projects">Public projects</h3>
    <ul class="showcase showcase--three">${each(repos, (r) => `<li class="card" data-reveal>
      ${preview(r.preview)}
      <div class="card__body">
        <h4>${esc(r.title)}</h4>
        <p>${esc(r.text)}</p>
        <ul class="ticks">${each(r.features, (f) => `<li>${icon('check')}${esc(f)}</li>`)}</ul>
        ${tags(r.tags)}
        <a class="text-link" ${external(`${links.github.url}/${r.name}`)}>View the source${icon('arrow-out')}<span class="sr-only"> of ${esc(r.title)} on GitHub</span></a>
      </div>
    </li>`)}</ul>

    <div class="section-head section-head--sub" id="systems">
      <h3 class="subhead">All professional systems</h3>
      <p>The code belongs to my employer, so these describe the problem, the solution and my part in it. Client names are left out.</p>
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
  </div>
</section>`;
}

function experience({ experience: job, credentials, site }) {
  return `<section class="section section--raised" id="experience">
  <div class="wrap">
    <div class="section-head">
      <h2>Experience</h2>
      <a class="text-link" href="${site.resume}" target="_blank" rel="noopener">View my resume${icon('arrow-out')}<span class="sr-only"> (PDF, opens in a new tab)</span></a>
    </div>
    <div class="job">
      <div class="job__company"><h3>${esc(job.company)}</h3><p>${esc(job.meta)}</p></div>
      <ol class="timeline">${each(job.roles, (r) => `<li data-reveal>
        <div class="timeline__head"><h4>${esc(r.title)}</h4><p><time datetime="${r.start}">${esc(r.period)}</time></p></div>
        <ul class="bullets">${each(r.points, (p) => `<li>${esc(p)}</li>`)}</ul>
      </li>`)}</ol>
    </div>
    <ul class="credentials" data-reveal>${each(credentials, (c) => `<li>
      <p class="credentials__kind">${esc(c.kind)}</p><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
      ${c.link ? `<a class="text-link" ${external(c.link.url)}>${esc(c.link.label)}${icon('arrow-out')}</a>` : ''}
    </li>`)}</ul>
  </div>
</section>`;
}

function github({ links, repos, otherRepos, workflow }) {
  const rows = [...repos, ...otherRepos];
  return `<section class="section" id="github">
  <div class="wrap github">
    <div class="github__intro">
      <h2>On GitHub</h2>
      <p>The source code behind my public projects, and how I like to work.</p>
      <a class="btn" ${external(links.github.url)}>${icon('github')}${esc(links.github.handle)}</a>
      <dl class="workflow">${each(workflow, (w) => `<div><dt>${esc(w.title)}</dt><dd>${esc(w.text)}</dd></div>`)}</dl>
    </div>
    <div class="repos" data-user="${esc(links.github.handle)}" id="repos">
      <ul>${each(rows, (r) => `<li data-repo="${esc(r.name)}">
        <a ${external(`${links.github.url}/${r.name}`)}><span class="repos__name">${esc(r.name)}</span>${icon('arrow-out')}</a>
        <p>${esc(r.text)}</p>
        <p class="repos__meta"><span class="lang" data-lang="${esc(r.language)}">${esc(r.language)}</span><span data-updated></span></p>
      </li>`)}</ul>
      <p class="repos__status" role="status"></p>
    </div>
  </div>
</section>`;
}

function contactSection({ contact, links }) {
  const field = (id, label, control, hint = '') => `<div class="field">
        <label for="${id}">${label}</label>${control}<p class="field__error" id="${id}-error" hidden></p>${hint}</div>`;
  const attrs = (id) => `id="${id}" name="${id}" required aria-describedby="${id}-error"`;
  const direct = Boolean(contact.endpoint);
  return `<section class="section section--raised" id="contact">
  <div class="wrap contact">
    <div class="contact__intro">
      <h2>Let’s talk</h2>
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
<html lang="en" class="dark">
${head(content)}
<body>
<a class="skip" href="#main">Skip to content</a>
${sprite}
<div class="progress" aria-hidden="true"></div>
${header(content)}
<main id="main">
${hero(content)}
${about(content)}
${skills(content)}
${projects(content)}
${experience(content)}
${github(content)}
${contactSection(content)}
</main>
${footer(content)}
</body>
</html>
`;
}
