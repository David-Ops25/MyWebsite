const username = "David-Ops25";
const projectsGrid = document.getElementById("projectsGrid");
const caseStudies = document.getElementById("caseStudies");
const projectsStatus = document.getElementById("projectsStatus");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");
const themeToggle = document.getElementById("themeToggle");
const contactForm = document.getElementById("contactForm");
const contactNotice = document.getElementById("contactNotice");

document.documentElement.classList.add("dark");
document.getElementById("year").textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.documentElement.classList.remove("dark");
}

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );
});

function escapeHtml(text = "") {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeInput(value) {
  return escapeHtml(value).trim().slice(0, 1000);
}

function inferTech(repo) {
  const language = repo.language ? [repo.language] : [];
  const text = `${repo.name} ${repo.description || ""}`.toLowerCase();
  const keywords = [
    ["kubernetes", "Kubernetes"],
    ["docker", "Docker"],
    ["terraform", "Terraform"],
    ["ansible", "Ansible"],
    ["jenkins", "Jenkins"],
    ["github actions", "GitHub Actions"],
    ["ci/cd", "CI/CD"],
    ["aws", "AWS"],
    ["azure", "Azure"],
    ["gcp", "GCP"],
    ["security", "Security"],
    ["devsecops", "DevSecOps"]
  ];

  const inferred = keywords.filter(([needle]) => text.includes(needle)).map(([, label]) => label);
  return [...new Set([...language, ...inferred])].slice(0, 5);
}

function scoreRepo(repo) {
  const text = `${repo.name} ${repo.description || ""}`.toLowerCase();
  const domainBoost = [
    "devops",
    "devsecops",
    "security",
    "kubernetes",
    "docker",
    "terraform",
    "cloud",
    "cicd",
    "ci/cd",
    "pipeline"
  ].some((keyword) => text.includes(keyword))
    ? 30
    : 0;
  const starBoost = repo.stargazers_count * 3;
  const recencyBoost = Math.max(
    0,
    20 - Math.floor((Date.now() - new Date(repo.pushed_at).getTime()) / (1000 * 60 * 60 * 24 * 30))
  );
  return domainBoost + starBoost + recencyBoost;
}

function enhanceDescription(repo) {
  if (repo.description && repo.description.trim().length > 20) return repo.description;
  const tech = inferTech(repo);
  if (tech.length > 0) {
    return `Repository focused on ${tech.join(", ")} workflows and implementation patterns.`;
  }
  return "Repository demonstrating practical engineering patterns for automation and platform delivery.";
}

function createProjectCard(repo) {
  const tech = inferTech(repo);
  return `
    <article class="glass rounded-2xl p-5 fade-in hover:shadow-glow transition">
      <div class="flex items-start justify-between gap-3 mb-3">
        <h3 class="font-semibold text-lg">${escapeHtml(repo.name)}</h3>
        <span class="text-xs px-2 py-1 rounded bg-slate-800">★ ${repo.stargazers_count}</span>
      </div>
      <p class="text-sm text-slate-300 mb-4">${escapeHtml(enhanceDescription(repo))}</p>
      <div class="flex flex-wrap gap-2 mb-4">
        ${tech.map((item) => `<span class="text-xs px-2 py-1 rounded bg-slate-800">${escapeHtml(item)}</span>`).join("")}
      </div>
      <a class="text-neon-blue text-sm hover:underline" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">Open Repository</a>
    </article>
  `;
}

function createCaseStudy(repo) {
  const tools = inferTech(repo);
  return `
    <article class="glass rounded-2xl p-6 fade-in">
      <h3 class="font-semibold text-neon-green mb-3">${escapeHtml(repo.name)}</h3>
      <p class="text-sm text-slate-300 mb-2"><strong>Problem:</strong> Need for repeatable, reliable delivery workflows captured in code and version control.</p>
      <p class="text-sm text-slate-300 mb-2"><strong>Solution:</strong> ${escapeHtml(enhanceDescription(repo))}</p>
      <p class="text-sm text-slate-300 mb-2"><strong>Tools:</strong> ${escapeHtml(tools.join(", ") || "Platform engineering stack")}</p>
      <p class="text-sm text-slate-300"><strong>Impact:</strong> Public repository evidence includes ${repo.stargazers_count} stars, ${repo.forks_count} forks, and active maintenance signals from recent updates.</p>
    </article>
  `;
}

function refreshAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
}

async function loadProjects() {
  try {
    projectsStatus.textContent = "Fetching repositories from GitHub...";
    const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
    if (!response.ok) throw new Error("GitHub request failed");

    const repos = await response.json();
    const eligible = repos.filter((repo) => !repo.fork && !repo.archived);
    const featured = eligible.sort((a, b) => scoreRepo(b) - scoreRepo(a)).slice(0, 6);
    const caseStudySelection = featured.slice(0, 3);

    projectsGrid.innerHTML = featured.map(createProjectCard).join("");
    caseStudies.innerHTML = caseStudySelection.map(createCaseStudy).join("");
    projectsStatus.textContent = `Showing ${featured.length} selected repositories prioritized for DevOps, cloud, CI/CD, and security relevance.`;
    refreshAnimations();
  } catch (error) {
    projectsGrid.innerHTML = `
      <article class="glass rounded-2xl p-5">
        <h3 class="font-semibold mb-2">Unable to load repositories</h3>
        <p class="text-sm text-slate-300">GitHub API may be rate-limited. Please reload later or deploy with a small build-time cache.</p>
      </article>
    `;
    caseStudies.innerHTML = "";
    projectsStatus.textContent = "Project data unavailable at the moment.";
  }
}

terminalInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const value = terminalInput.value.trim().toLowerCase();
  let response = "command not recognized. try: whoami, skills, projects";

  if (value === "whoami") {
    response = "David Angyu - DevOps | DevSecOps | DevSecAI Engineer";
  } else if (value === "skills") {
    response = "docker, kubernetes, terraform, ci/cd, cloud security, devsecai";
  } else if (value === "projects") {
    response = "top repositories loaded from github.com/David-Ops25";
  }

  terminalOutput.innerHTML += `<p class="terminal-line">${escapeHtml(value)}</p><p>${escapeHtml(response)}</p>`;
  terminalInput.value = "";
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = sanitizeInput(document.getElementById("contactName").value);
  const email = sanitizeInput(document.getElementById("contactEmail").value);
  const message = sanitizeInput(document.getElementById("contactMessage").value);

  if (!name || !email || !message) {
    contactNotice.textContent = "Please complete all fields. This frontend form does not persist or send your data.";
    return;
  }

  contactNotice.textContent = `Thanks ${name}. Your message is validated locally only and is not stored or transmitted.`;
  contactForm.reset();
});

refreshAnimations();
loadProjects();
