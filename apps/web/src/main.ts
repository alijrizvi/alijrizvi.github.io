/** CONTROLLER: wires the tab buttons to fetch + render. */
import { TabSchema, type Tab } from "@portfolio/shared";
import { fetchProjects } from "./api";
import { loadingHtml, renderProjectCard } from "./render";

const ACTIVE = ["bg-navyPrimary", "text-white", "border-navyPrimary", "shadow-sm"];
const INACTIVE = ["bg-slate-50", "text-slate-700", "border-slate-200"];

const container = document.getElementById("projects-container")!;
const buttons = document.querySelectorAll<HTMLButtonElement>(".filter-btn");

async function showTab(tab: Tab) {
  buttons.forEach((btn) => {
    const isActive = btn.dataset.tab === tab;
    btn.classList.remove(...(isActive ? INACTIVE : ACTIVE));
    btn.classList.add(...(isActive ? ACTIVE : INACTIVE));
    btn.setAttribute("aria-pressed", String(isActive));
  });

  container.innerHTML = loadingHtml;
  const { projects, source } = await fetchProjects(tab);
  container.innerHTML = projects.map(renderProjectCard).join("");
  container.dataset.source = source; // handy when debugging in DevTools
}

buttons.forEach((btn) =>
  btn.addEventListener("click", () => {
    const tab = TabSchema.safeParse(btn.dataset.tab);
    if (tab.success) void showTab(tab.data);
  }),
);

void showTab("ai");
