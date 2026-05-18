const technologies = [
  { name: "JavaScript", type: "Frontend", icon: "JS", text: "Interatividade, DOM, regras de tela e consumo de APIs." },
  { name: "React", type: "Frontend", icon: "RC", text: "Componentização, estados e construção de interfaces modernas." },
  { name: "TypeScript", type: "Frontend", icon: "TS", text: "Tipagem estática para deixar aplicações JavaScript mais seguras e escaláveis." },
  { name: "Tailwind CSS", type: "Frontend", icon: "TW", text: "Criação de interfaces responsivas com classes utilitárias e design consistente." },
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
    title: "Graduação em andamento",
    course: "Engenharia de Software",
    text: "Curso atual com foco em arquitetura, qualidade, processos e construção de software escalável.",
  },
  {
    title: "Pós-graduação",
    course: "Engenharia de Software de IA",
    text: "Especialização voltada à aplicação de inteligência artificial no desenvolvimento e evolução de sistemas.",
  },
];

const projects = [
  {
    title: "Mesa Flow",
    text: "Sistema web para organizar pedidos, mesas e fluxo de atendimento em uma interface simples e responsiva.",
    result: "Ajuda o usuário a visualizar etapas do atendimento com mais clareza e reduzir confusão no fluxo operacional.",
    highlights: ["Fluxo visual organizado", "Interface responsiva", "Publicação na Vercel"],
    tags: ["JavaScript", "HTML", "CSS"],
    featured: true,
    url: "https://mesa-flow-eight.vercel.app/",
    image: "assets/mesaflow.png",
  },
  {
    title: "AC Engenharia",
    text: "Site institucional para apresentar serviços, posicionamento profissional e canais de contato da empresa.",
    result: "Fortalece a presença digital da marca com uma experiência objetiva, responsiva e fácil de navegar.",
    highlights: ["Layout institucional", "Seções comerciais", "Experiência mobile"],
    tags: ["Frontend", "Responsivo", "Web"],
    featured: true,
    url: "https://ac-front-end.vercel.app/",
    image: "assets/acegenharia.png",
  },
  {
    title: "API REST com Node.js",
    text: "Backend para estruturar rotas, controllers, validações e persistência de dados em aplicações web.",
    result: "Cria uma base clara para conectar interfaces front-end a regras de negócio e bancos de dados.",
    highlights: ["Rotas REST", "Controllers organizados", "Persistência SQL"],
    tags: ["Node.js", "API REST", "SQL"],
    featured: false,
  },
  {
    title: "Dashboard Web Responsivo",
    text: "Interface dinâmica para visualização de dados, filtros e componentes reutilizáveis em diferentes telas.",
    result: "Facilita a leitura de indicadores e mantém a navegação consistente em desktop e mobile.",
    highlights: ["Cards de métricas", "Filtros de dados", "Layout adaptável"],
    tags: ["JavaScript", "HTML", "CSS"],
    featured: false,
  },
  {
    title: "VotaFucapi",
    text: "Sistema de votação com reconhecimento facial para validar a identidade do usuário no processo de voto digital.",
    result: "Aumenta a confiabilidade da votação ao combinar validação de identidade e uma jornada digital guiada.",
    highlights: ["Reconhecimento facial", "Fluxo de votação", "Validação de usuário"],
    tags: ["Reconhecimento Facial", "JavaScript", "Node.js"],
    featured: true,
    url: "https://github.com/victords97/VotaFucapi",
    image: "assets/votafucapi.png",
  },
  {
    title: "Integração com MongoDB",
    text: "Modelo de persistência em documentos para salvar e consultar dados de aplicações web modernas.",
    result: "Permite trabalhar com dados flexíveis e preparar integrações para APIs Node.js.",
    highlights: ["Modelagem NoSQL", "Consultas por documento", "Integração backend"],
    tags: ["MongoDB", "Node.js"],
    featured: false,
  },
  {
    title: "Landing Page Profissional",
    text: "Página responsiva para apresentar oferta, conteúdo e chamada para ação com boa hierarquia visual.",
    result: "Entrega uma primeira impressão mais profissional, com leitura rápida e navegação direta.",
    highlights: ["Boa hierarquia", "Responsividade", "Performance visual"],
    tags: ["HTML", "CSS", "JavaScript"],
    featured: false,
  },
  {
    title: "Consumo de API",
    text: "Experiência front-end conectada a endpoints REST com estados dinâmicos de carregamento e resposta.",
    result: "Transforma dados externos em uma interface utilizável, organizada e preparada para feedback visual.",
    highlights: ["Estados dinâmicos", "Fetch API", "Tratamento de dados"],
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
            <div class="project-card__case">
              <span>O que resolve</span>
              <p>${project.result}</p>
            </div>
            <div class="project-card__features">
              <span>Diferenciais</span>
              <ul>
                ${project.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
              </ul>
            </div>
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
