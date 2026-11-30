/** PRESENTATION LAYER: turns a Project into HTML. Pure functions, no fetching. */
import type { Project } from "@portfolio/shared";

/** Escape text before putting it in HTML, so data can never inject markup/scripts. */
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

export function renderProjectCard(p: Project): string {
  const skills = p.skills
    .map((s) => `<span class="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">${esc(s)}</span>`)
    .join("");

  return `
    <article class="project-card bg-surfaceBg border border-borderLight hover:border-navyAccent/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold ${esc(p.badgeStyle)} border mb-2">${esc(p.badge)}</span>
          <h3 class="text-lg sm:text-xl font-bold text-slate-900 hover:text-navyAccent transition">
            <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a>
          </h3>
        </div>
        <span class="text-xs font-mono text-slate-500 whitespace-nowrap">${esc(p.domain)}</span>
      </div>
      <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${esc(p.description)}</p>
      <div class="flex flex-wrap gap-1.5 text-[11px] font-mono text-slate-700">${skills}</div>
      <div class="pt-2 flex items-center justify-between border-t border-slate-100 text-xs font-mono">
        <span class="${esc(p.highlightStyle)} font-medium"><i class="${esc(p.highlightIcon)}"></i> ${esc(p.highlightText)}</span>
        <span class="flex items-center gap-3">
          ${p.repoUrl ? `<a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="text-slate-700 hover:text-navyAccent hover:underline font-semibold flex items-center gap-1"><i class="fa-brands fa-github"></i> <span>View Code</span></a>` : ""}
          <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="text-navyAccent hover:underline font-semibold flex items-center gap-1">
            <span>Read Case Study</span> <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          </a>
        </span>
      </div>
    </article>`;
}

export const loadingHtml = `<p class="text-sm font-mono text-slate-500 animate-pulse">Loading projects…</p>`;
