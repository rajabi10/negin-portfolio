import { copy, projects } from './content.mjs';
import { renderCaseStudy } from './case-study.mjs';
import { renderSiteChrome } from './chrome.mjs';
import { renderDesk } from './desk.mjs';

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
export function renderPage({lang = 'en', project = null} = {}) {
  if (!copy[lang]) throw new Error('Unsupported language: ' + lang);
  if (project && !projects.includes(project)) throw new Error('Unknown project');
  return renderDesk(lang, project?.slug);
}

export function renderOriginalStudy({lang, project, root = '../../../../'}) {
  const chrome = renderSiteChrome({lang, root, project});
  return renderCaseStudy({lang, project, root, chrome});
}
