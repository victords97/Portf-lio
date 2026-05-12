const technologies = [
  { name: "JavaScript", type: "Frontend", icon: "JS", text: "Interatividade, DOM, regras de tela e consumo de APIs." },
  { name: "React", type: "Frontend", icon: "RC", text: "Componentização, estados e construção de interfaces modernas." },
  { name: "TypeScript", type: "Frontend", icon: "TS", text: "Tipagem estática para deixar aplicações JavaScript mais seguras e escaláveis." },
  { name: "HTML", type: "Frontend", icon: "HT", text: "Estrutura semântica, acessibilidade e organização de páginas." },
  { name: "CSS", type: "Frontend", icon: "CS", text: "Layouts responsivos, animações e identidade visual consistente." },
  { name: "Node.js", type: "Backend", icon: "ND", text: "Rotas, servidores, regras de negócio e integrações." },
  { name: "Docker", type: "DevOps", icon: "DK", text: "Criação de ambientes consistentes para desenvolvimento e publicação de aplicações." },
  { name: "SQLite3", type: "Dados", icon: "SQ", text: "Banco leve para sistemas objetivos e protótipos funcionais." },
  { name: "SQL", type: "Dados", icon: "DB", text: "Consultas, modelagem relacional e manipulação de registros." },
  { name: "MongoDB", type: "Dados", icon: "MG", text: "Persistência em documentos para aplicações flexíveis." },
  { name: "API REST", type: "Backend", icon: "AR", text: "Endpoints claros para conectar sistemas, telas e bancos." },
];

const education = [
  {
    title: "Graduação",
    course: "Análise e Desenvolvimento de Sistemas",
    text: "Formação voltada para lógica, desenvolvimento, banco de dados e construção de sistemas.",
  },
  {
    title: "Pós-graduação",
    course: "Desenvolvimento de Sistemas para Ambiente Web",
    text: "Especialização focada em aplicações web, arquitetura, backend e tecnologias para internet.",
  },
];

const projects = [
  {
    title: "Mesa Flow",
    text: "Aplicação web publicada na Vercel com foco em experiência dinâmica e fluxo de uso organizado.",
    tags: ["JavaScript", "HTML", "CSS"],
    featured: true,
    url: "https://mesa-flow-eight.vercel.app/",
    image: "assets/mesaflow.png",
  },
  {
    title: "AC Engenharia",
    text: "Projeto web institucional para apresentação profissional da empresa e seus serviços.",
    tags: ["Frontend", "Responsivo", "Web"],
    featured: true,
    url: "https://ac-front-end.vercel.app/",
    image: "assets/acegenharia.png",
  },
  {
    title: "API REST com Node.js",
    text: "Backend com rotas organizadas, controllers, validações e persistência de dados.",
    tags: ["Node.js", "API REST", "SQL"],
    featured: false,
  },
  {
    title: "Dashboard Web Responsivo",
    text: "Interface dinâmica para visualização de dados, filtros e componentes reutilizáveis.",
    tags: ["JavaScript", "HTML", "CSS"],
    featured: false,
  },
  {
    title: "VotaFucapi",
    text: "Sistema de votação com reconhecimento facial, criado para validar a identidade do usuário e organizar uma experiência de voto digital mais segura.",
    tags: ["Reconhecimento Facial", "JavaScript", "Node.js"],
    featured: true,
    url: "https://github.com/victords97/VotaFucapi",
    image: "assets/votafucapi.png",
  },
  {
    title: "Integração com MongoDB",
    text: "Modelo de persistência em documentos para aplicações web modernas.",
    tags: ["MongoDB", "Node.js"],
    featured: false,
  },
  {
    title: "Landing Page Profissional",
    text: "Página responsiva com foco em apresentação, performance e boa leitura.",
    tags: ["HTML", "CSS", "JavaScript"],
    featured: false,
  },
  {
    title: "Consumo de API",
    text: "Experiência frontend conectada a endpoints REST com estados dinâmicos.",
    tags: ["API REST", "JavaScript"],
    featured: false,
  },
];

const state = {
  activeTechFilter: "Todos",
  activeProjectFilter: "Destaques",
};

const $ = (selector) => document.querySelector(selector);

function renderFilters() {
  const filterBar = $("[data-filter-bar]");
  const filters = ["Todos", ...new Set(technologies.map((tech) => tech.type))];

  filterBar.innerHTML = filters
    .map(
      (filter) => `
        <button class="filter-button ${filter === state.activeTechFilter ? "is-active" : ""}" type="button" data-filter="${filter}">
          ${filter}
        </button>
      `
    )
    .join("");

  filterBar.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeTechFilter = button.dataset.filter;
      renderFilters();
      renderTechnologies();
    });
  });
}

function renderTechnologies() {
  const grid = $("[data-tech-grid]");
  const visibleTechs =
    state.activeTechFilter === "Todos"
      ? technologies
      : technologies.filter((tech) => tech.type === state.activeTechFilter);

  grid.innerHTML = visibleTechs
    .map(
      (tech) => `
        <article class="skills-card reveal is-visible" data-icon="${tech.icon}">
          <h3>${tech.name}</h3>
          <p>${tech.text}</p>
        </article>
      `
    )
    .join("");
}

function renderTimeline() {
  $("[data-timeline]").innerHTML = education
    .map(
      (item) => `
        <article class="education-card reveal">
          <span>${item.title}</span>
          <h3>${item.course}</h3>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");
}

function renderProjectTabs() {
  document.querySelectorAll("[data-project-filter]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.projectFilter === state.activeProjectFilter);
  });
}

function setupProjectTabs() {
  document.querySelectorAll("[data-project-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeProjectFilter = button.dataset.projectFilter;
      renderProjectTabs();
      renderProjects();
    });
  });
}

function renderProjects() {
  const grid = $("[data-project-grid]");
  const visibleProjects =
    state.activeProjectFilter === "Destaques"
      ? projects.filter((project) => project.featured)
      : projects;

  grid.innerHTML = visibleProjects
    .map(
      (project, index) => `
        <article class="project-card reveal is-visible">
          <div class="project-card__cover" style="filter:hue-rotate(${index * 26}deg)">
            ${
              project.image
                ? `<img src="${project.image}" alt="Imagem do projeto ${project.title}" loading="lazy" />`
                : ""
            }
          </div>
          <div class="project-card__body">
            <h3>${project.title}</h3>
            <p>${project.text}</p>
            ${
              project.url
                ? `<a class="project-card__link" href="${project.url}" target="_blank" rel="noreferrer">Acessar projeto</a>`
                : ""
            }
            <div class="project-card__tags">
              ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const target = Number(entry.target.dataset.count);
        let current = 0;
        const timer = window.setInterval(() => {
          current += 1;
          entry.target.textContent = current;
          if (current >= target) window.clearInterval(timer);
        }, 70);

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function setupNavigation() {
  const nav = $("[data-nav]");
  const toggle = $("[data-nav-toggle]");
  const links = [...document.querySelectorAll(".site-nav a")];

  toggle.addEventListener("click", () => nav.classList.toggle("is-open"));
  links.forEach((link) => link.addEventListener("click", () => nav.classList.remove("is-open")));

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -52% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupTilt() {
  const card = $("[data-tilt]");
  if (!card) return;

  card.addEventListener("mousemove", (event) => {
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const rotateX = (y / bounds.height - 0.5) * -7;
    const rotateY = (x / bounds.width - 0.5) * 7;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

function init() {
  renderFilters();
  renderTechnologies();
  renderTimeline();
  setupProjectTabs();
  renderProjectTabs();
  renderProjects();
  setupReveal();
  setupCounters();
  setupNavigation();
  setupTilt();
}

init();
