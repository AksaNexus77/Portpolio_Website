/**
 * main.js — bootstraps the page.
 * Renders content from data.js, then wires interactions.
 */

import {
  projects,
  experience,
  skills,
  education,
  certifications,
  navItems
} from './data.js';
import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initAgentGraph } from './hero-graph.js';
import { initCopyEmail } from './contact.js';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Escapes text before it enters an HTML template. */
function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const STATUS_CLASS = {
  Ongoing: 'status-pill--ongoing',
  Completed: 'status-pill--completed',
  Proposal: 'status-pill--proposal',
  Contribution: 'status-pill--contribution'
};

function statusPill(status) {
  const cls = STATUS_CLASS[status] || '';
  return `<span class="status-pill ${cls}">${esc(status)}</span>`;
}

function stackList(items) {
  return `<ul class="stack" role="list">${items
    .map((item) => `<li>${esc(item)}</li>`)
    .join('')}</ul>`;
}

function metaRow(items) {
  return `<div class="meta-row">${items
    .map((item) => `<span><b>${esc(item.k)}</b>${esc(item.v)}</span>`)
    .join('')}</div>`;
}

function projectLinks(project, { solid = false } = {}) {
  const parts = [];
  if (project.repo) {
    parts.push(
      `<a class="link-btn ${solid ? 'link-btn--solid' : ''}" href="${esc(
        project.repo
      )}" target="_blank" rel="noopener noreferrer" aria-label="Repository — ${esc(
        project.title
      )} on GitHub (opens in a new tab)">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 4.8 18 5.1 18 5.1c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>
        Repository
      </a>`
    );
  }
  if (project.demo) {
    parts.push(
      `<a class="link-btn" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>`
    );
  }
  if (!project.repo && !project.demo) {
    parts.push(`<span class="link-btn link-btn--muted" aria-hidden="true">Repository not public</span>`);
  }
  return `<div class="links">${parts.join('')}</div>`;
}

/* ------------------------------------------------------------------ */
/* Featured project                                                    */
/* ------------------------------------------------------------------ */

function renderFeatured(project) {
  const host = document.getElementById('featuredProject');
  if (!host || !project) return;

  host.innerHTML = `
    <article class="featured__body" aria-labelledby="featuredTitle">
      <div class="featured__top">
        <div>
          <p class="featured__cat">${esc(project.category)}</p>
        </div>
        <span class="featured__num" aria-hidden="true">${esc(project.index)}</span>
      </div>

      <h3 class="featured__title" id="featuredTitle">${esc(project.title)}</h3>

      <div class="meta-row">
        <span>${statusPill(project.status)}</span>
        <span><b>Role</b>${esc(project.role)}</span>
        <span><b>Period</b>${esc(project.year)}</span>
      </div>

      <p class="featured__summary">${esc(project.summary)}</p>

      <div class="featured__top" style="margin-bottom:.9rem">
        <p class="featured__cat" style="color:var(--text-faint)">Stack</p>
      </div>
      ${stackList(project.stack)}

      <div style="margin-top:var(--sp-4)">
        ${projectLinks(project, { solid: true })}
      </div>

      ${caseStudy(project, 'Read the case study', 'case-featured')}
    </article>

    <div class="featured__panel">
      <div class="arch">
        <p class="arch__caption">Request lifecycle</p>
        <div class="pipeline">
          ${project.how
            .map(
              (step, i) => `
            <div class="pipeline__step">
              <span class="pipeline__n">${String(i + 1).padStart(2, '0')}</span>
              <span><span class="pipeline__k">${esc(step.step)}</span><br>
              <span class="pipeline__v">${esc(step.text)}</span></span>
            </div>`
            )
            .join('')}
        </div>
      </div>
      ${metaRow(project.notes)}
    </div>
  `;
}

/* ------------------------------------------------------------------ */
/* Case study disclosure                                               */
/* ------------------------------------------------------------------ */

function caseStudy(project, label, id) {
  const panelId = `${id}-panel`;

  return `
    <div class="disclosure">
      <button class="disclosure__btn" type="button" aria-expanded="false" aria-controls="${panelId}" data-disclosure>
        ${esc(label)}
        <span class="disclosure__icon" aria-hidden="true"></span>
      </button>
      <div class="disclosure__panel" id="${panelId}">
        <div>
          <div class="case">
            <div class="case__block">
              <h4>Problem</h4>
              <p>${esc(project.problem)}</p>
            </div>
            <div class="case__block">
              <h4>Approach</h4>
              <p>${esc(project.approach)}</p>
            </div>
            <div class="case__block">
              <h4>What I built</h4>
              <ul>${project.built.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
            </div>
            <div class="case__block">
              <h4>What I learned</h4>
              <p>${esc(project.learned)}</p>
            </div>
            <div class="case__block case__block--caveat">
              <h4>Status &amp; limitations</h4>
              <p>${esc(project.caveat)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ------------------------------------------------------------------ */
/* Supporting projects                                                 */
/* ------------------------------------------------------------------ */

function renderProjects(list) {
  const host = document.getElementById('projectGrid');
  if (!host) return;

  host.innerHTML = list
    .map(
      (project) => `
    <article class="card" aria-labelledby="p-${project.id}">
      <div class="card__top">
        <p class="card__cat">${esc(project.category)}</p>
        <span class="card__index" aria-hidden="true">${esc(project.index)}</span>
      </div>

      <h3 class="card__title" id="p-${project.id}">
        ${project.repo
          ? `<a href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(project.title)} — repository on GitHub (opens in a new tab)">${esc(project.title)}</a>`
          : esc(project.title)}
      </h3>

      <div class="meta-row">
        <span>${statusPill(project.status)}</span>
        <span><b>${esc(project.year)}</b></span>
      </div>

      <p class="card__summary">${esc(project.summary)}</p>

      <div class="card__foot">
        ${stackList(project.stack)}
        ${projectLinks(project)}
        ${caseStudy(project, 'Case study', `case-${project.id}`)}
      </div>
    </article>`
    )
    .join('');
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

function renderExperience(list) {
  const host = document.getElementById('timeline');
  if (!host) return;

  host.innerHTML = list
    .map(
      (item) => `
    <li class="entry" data-reveal>
      <span class="entry__index" aria-hidden="true">${esc(item.index)}</span>

      <div class="entry__main">
        <h3 class="entry__role">${esc(item.role)}</h3>
        <p class="entry__org">
          <span>${esc(item.org)}</span>
          <span class="entry__period">${esc(item.period)}</span>
        </p>
        <p class="entry__loc">${esc(item.location)}</p>
        <p class="entry__summary">${esc(item.summary)}</p>
      </div>

      <div class="entry__resp">
        <p class="entry__resp-title">Responsibilities</p>
        <ul>${item.responsibilities.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
      </div>
    </li>`
    )
    .join('');
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

function renderSkills(list) {
  const host = document.getElementById('skillsGrid');
  if (!host) return;

  host.innerHTML = list
    .map(
      (group) => `
    <section class="skill-group" aria-labelledby="sg-${esc(group.title.replace(/\W+/g, '-'))}">
      <div class="skill-group__head">
        <h3 class="skill-group__title" id="sg-${esc(group.title.replace(/\W+/g, '-'))}">${esc(group.title)}</h3>
        <span class="skill-group__count">${group.items.length}</span>
      </div>
      <p class="skill-group__caption">${esc(group.caption)}</p>
      <ul class="skill-list" role="list">
        ${group.items
          .map(
            (item) => `
          <li class="skill">
            <span class="skill__name">${esc(item.name)}</span>
            <span class="skill__level" data-level="${esc(item.level)}">${esc(item.level)}</span>
            <span class="skill__note">${esc(item.note)}</span>
          </li>`
          )
          .join('')}
      </ul>
    </section>`
    )
    .join('');
}

/* ------------------------------------------------------------------ */
/* Certifications                                                      */
/* ------------------------------------------------------------------ */

function renderCerts(list) {
  const host = document.getElementById('certsList');
  if (!host) return;

  host.innerHTML = list
    .map(
      (cert, i) => `
    <li class="cert">
      <span class="cert__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <div>
        <p class="cert__title">${esc(cert.title)}</p>
        <p class="cert__meta"><b>${esc(cert.issuer)}</b> · ${esc(cert.platform)} · ${esc(cert.date)}</p>
        <p class="cert__note">${esc(cert.note)}</p>
      </div>
      ${
        cert.verify
          ? `<a class="cert__verify" href="${esc(cert.verify)}" target="_blank" rel="noopener noreferrer" aria-label="Verify ${esc(cert.title)} (opens in a new tab)">Verify ↗</a>`
          : `<span class="cert__pending" title="No public verification URL available">Link pending</span>`
      }
    </li>`
    )
    .join('');
}

/* ------------------------------------------------------------------ */
/* Disclosure behaviour (delegated)                                    */
/* ------------------------------------------------------------------ */

function initDisclosures() {
  document.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-disclosure]');
    if (!btn) return;

    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const open = btn.getAttribute('aria-expanded') === 'true';

    btn.setAttribute('aria-expanded', String(!open));
    if (panel) panel.classList.toggle('is-open', !open);
  });
}

/* ------------------------------------------------------------------ */
/* Dynamic year                                                        */
/* ------------------------------------------------------------------ */

function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = String(new Date().getFullYear());
}

/* ------------------------------------------------------------------ */
/* Nav sanity check + skip-link target                                 */
/* ------------------------------------------------------------------ */

function syncNav() {
  const list = document.querySelector('.nav__list');
  if (list && navItems.length) {
    // Ensure every declared nav item exists in the DOM exactly once.
    const present = new Set(
      Array.from(list.querySelectorAll('a')).map((a) => a.getAttribute('href'))
    );
    navItems.forEach((item) => {
      if (!present.has(`#${item.id}`)) {
        console.warn(`Nav item "#${item.id}" is declared in data.js but missing in HTML.`);
      }
    });
  }
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */

function boot() {
  renderFeatured(projects.find((p) => p.featured));
  renderProjects(projects.filter((p) => !p.featured));
  renderExperience(experience);
  renderSkills(skills);
  renderCerts(certifications);
  syncNav();
  setYear();

  initTheme();
  initNavigation();
  initDisclosures();
  initCopyEmail();
  initAgentGraph();

  // Education data is static in markup; verify it stays in sync with data.js.
  if (education.length && !document.querySelector('.degree')) {
    console.warn('Education block missing from markup.');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
