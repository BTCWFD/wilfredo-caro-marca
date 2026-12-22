import { projects } from '../data/projects.js';

const SOCIAL_ICONS = {
  web: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6z"/><path d="M9.5 9c.3 2.2 2.2 4.1 4.4 4.5"/></svg>`,
  email: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
  discord: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`
};

const renderCard = (p, isCollab = false) => {
  const overlayKey = isCollab
    ? p.overlayKey || 'project_overlay_view'
    : p.inDevelopment
      ? 'project_overlay_dev'
      : 'project_overlay_view';
  const overlayText = isCollab
    ? p.overlayText || 'VIEW PROJECT'
    : p.inDevelopment
      ? 'IN DEVELOPMENT'
      : 'VIEW PROJECT';

  const tagsHtml = p.tags.map((tag) => `<span>${tag}</span>`).join('');

  // When a card includes dedicated web & social links, avoid nested <a> tags (valid HTML5)
  if (Array.isArray(p.socials) && p.socials.length > 0) {
    const socialsHtml = `
      <div class="project-socials" aria-label="${p.id} links">
        ${p.socials
          .map((s) => {
            const targetAttr = s.href.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener noreferrer"';
            return `
          <a href="${s.href}" ${targetAttr} class="project-social-pill project-social-pill--${s.type}" title="${s.label}">
            ${SOCIAL_ICONS[s.type] || SOCIAL_ICONS.web}
            <span>${s.label}</span>
          </a>
        `;
          })
          .join('')}
      </div>
    `;

    const previewInner = `<div class="preview-overlay" data-i18n="${overlayKey}">${overlayText}</div>`;
    const previewBlock = p.href
      ? `<a href="${p.href}" target="_blank" rel="noopener noreferrer" class="project-preview ${p.previewClass}" style="display: block; text-decoration: none;">${previewInner}</a>`
      : `<div class="project-preview ${p.previewClass}">${previewInner}</div>`;

    const titleInner = p.href
      ? `<a href="${p.href}" target="_blank" rel="noopener noreferrer" class="project-title-link" data-i18n="${p.nameKey}">${p.id}</a>`
      : `<span data-i18n="${p.nameKey}">${p.id}</span>`;

    return `
      <div class="project-card glass-panel reveal">
        ${previewBlock}
        <div class="project-info">
          <h3>${titleInner}</h3>
          <p data-i18n="${p.descKey}"></p>
          ${socialsHtml}
          <div class="project-tags">
            ${tagsHtml}
          </div>
        </div>
      </div>
    `;
  }

  const previewHtml = `
    <div class="project-preview ${p.previewClass}">
      <div class="preview-overlay" data-i18n="${overlayKey}">${overlayText}</div>
    </div>
  `;

  const infoHtml = `
    <div class="project-info">
      <h3 data-i18n="${p.nameKey}">${p.id}</h3>
      <p data-i18n="${p.descKey}"></p>
      <div class="project-tags">
        ${tagsHtml}
      </div>
    </div>
  `;

  if (p.href) {
    return `
      <a href="${p.href}" target="_blank" rel="noopener noreferrer" class="project-card glass-panel reveal" style="text-decoration: none; color: inherit;">
        ${previewHtml}
        ${infoHtml}
      </a>
    `;
  }

  return `
    <div class="project-card glass-panel reveal">
      ${previewHtml}
      ${infoHtml}
    </div>
  `;
};

export const renderProjects = () => {
  const projectsGrid = document.querySelector('#projects .projects-grid');
  const collaborationsGrid = document.querySelector('#collaborations .projects-grid');

  if (projectsGrid) {
    projectsGrid.innerHTML = projects
      .filter((p) => p.section === 'projects')
      .map((p) => renderCard(p, false))
      .join('');
  }

  if (collaborationsGrid) {
    collaborationsGrid.innerHTML = projects
      .filter((p) => p.section === 'collaborations')
      .map((p) => renderCard(p, true))
      .join('');
  }
};
