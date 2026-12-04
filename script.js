(() => {
  // =========================================================================
  // 1. DADOS DE TRADUÇÃO (PT / EN)
  // =========================================================================
  const i18n = {
    pt: {
      pageTitle: "Carlos Gabriel · Desenvolvedor Full Stack",
      "nav.about": "Sobre",
      "nav.projects": "Projetos",
      "nav.wip": "Em andamento",
      "nav.career": "Trajetória",
      "nav.skills": "Habilidades",
      "nav.contact": "Contato",
      "hero.title": "Desenvolvedor Full Stack construindo sistemas web confiáveis para operações reais.",
      "hero.copy": "Carlos Gabriel de Morais Leal, Analista de TI na Norte Tech em Boa Vista, RR, com mais de 3,5 anos de experiência em tecnologia.",
      "hero.ctaProjects": "Explorar projetos",
      "about.title": "Sobre",
      "about.p1": "Sou Carlos Gabriel de Morais Leal, atualmente Analista de TI na Norte Tech Comercios e Serviços LTDA e estudante de Tecnologia em Análise e Desenvolvimento de Sistemas (TADS) no Instituto Federal de Roraima (IFRR).",
      "about.p2": "Minha atuação cobre o ciclo completo de sistemas web: interfaces, APIs, modelagem de bancos de dados, regras de negócio, testes automatizados e sustentação em produção. A experiência anterior em suporte técnico fortalece meu olhar para diagnóstico rápido e uso real no dia a dia.",
      "about.p3": "Em paralelo aos sistemas corporativos, desenvolvo o Kairus, uma plataforma própria de gestão financeira pessoal atualmente em fase de testes.",
      "facts.roleLabel": "Cargo atual",
      "facts.roleValue": "Analista de TI · Norte Tech",
      "facts.expLabel": "Experiência em TI",
      "facts.expValue": "3,5+ anos (desde 2022)",
      "facts.prodLabel": "Em produção",
      "facts.prodValue": "2 sistemas corporativos",
      "facts.eduLabel": "Graduação",
      "facts.eduValue": "TADS no IFRR (prev. 2028)",
      "facts.langLabel": "Idiomas",
      "facts.langValue": "Português nativo · Inglês B1-B2",
      "projects.title": "Sistemas desenvolvidos",
      "projects.filterAll": "Todos",
      "projects.filterCorp": "Corporativos",
      "projects.filterProduct": "Produto próprio",
      "projects.stock.meta": "Em produção · 2025 · Sistema corporativo · Web",
      "projects.stock.desc": "Gestão de estoque e patrimônio para controle de materiais, equipamentos, compras, fornecedores e movimentações com rastreabilidade completa de ativos.",
      "projects.inspector.meta": "Em produção · 2026 · Sistema corporativo · Web / PWA",
      "projects.inspector.desc": "Execução e gestão de inspeções de saúde e segurança do trabalho com checklists digitais, evidências fotográficas, assinaturas, relatórios PDF e operação offline.",
      "projects.kairus.meta": "Em fase de testes · 2026 até o momento · Produto próprio · Web e Mobile",
      "projects.kairus.desc": "Plataforma de gestão financeira pessoal para acompanhar receitas, despesas, contas, cartões, dívidas, recorrências e metas. Minha atuação cobre Web Full Stack, arquitetura, APIs, banco de dados, regras de negócio e testes.",
      "projects.kairus.credit": "Desenvolvimento Mobile (React Native e Expo) por Eric Freitas Sampaio.",
      "projects.trilha.meta": "No GitHub · 2026 · Projeto pessoal · Web local",
      "projects.trilha.desc": "Gestor local de projetos que registra com data módulos, cronograma Gantt, tarefas, marcos, requisitos, bugs, demandas, releases, diário, histórico e relatórios em PDF, Markdown, CSV e JSON.",
      "projects.designSystem.meta": "v4.0.0 · No GitHub · 2026 · Design system · Web e Mobile",
      "projects.designSystem.desc": "Design system arquitetônico em quatro temas verificados (Obsidian, Paper, Amethyst e Iris), com tokens W3C DTCG, auditoria automática de 188 pares WCAG 2.2, componentes acessíveis e preset Tailwind CSS.",
      "projects.portfolio.meta": "Em produção · 2026 · Projeto pessoal · Web",
      "projects.portfolio.title": "Portfólio Profissional",
      "projects.portfolio.desc": "Esta própria página, construída sem frameworks com foco em desempenho, acessibilidade, design system próprio (Obsidian Minimal), suporte bilíngue (PT/EN) e linhas do tempo responsivas.",
      "projects.portfolio.here": "Você está aqui",
      "projects.demo": "Demo ↗",
      "projects.viewDetails": "Ver detalhes →",
      "projects.privatePlanned": "Repositório privado",
      "projects.githubPlanned": "Publicação no GitHub prevista",
      "projects.footnote": "Inspector e Stock RRE terão versões públicas adaptadas no GitHub, removendo dados internos, credenciais e integrações confidenciais.",
      "study.title": "Projetos de estudo",
      "study.note": "Separados dos sistemas em produção",
      "study.gallery": "Organização de imagens e álbuns com upload, pesquisa e gerenciamento de arquivos.",
      "study.bookstore": "API REST para gerenciamento de livros e autores com CRUD, filtros, paginação e tratamento de erros.",
      "study.webMeta": "2024 · Fundamentos Web",
      "study.clockTitle": "Relógio Digital",
      "study.clock": "Exercício de desenvolvimento web focado em manipulação do DOM e atualização em tempo real.",
      "study.imcTitle": "Calculadora IMC",
      "study.imc": "Exercício de programação web para cálculo e classificação do índice de massa corporal.",
      "common.private": "Privado",
      "wip.title": "Em andamento",
      "wip.note": "Etapas qualitativas de evolução",
      "wip.kairus.meta": "Fase de testes · 2026 até o momento · Produto próprio",
      "wip.kairus.title": "Kairus: gestão financeira pessoal",
      "wip.kairus.desc": "Validação dos fluxos financeiros, correção de inconsistências e refinamento da experiência de uso antes da preparação de infraestrutura para lançamento público.",
      "wip.kairus.m1Title": "Implementado",
      "wip.kairus.m1Desc": "Arquitetura, API, banco de dados, autenticação, módulos financeiros, aplicação Web, base Mobile, importação e exportação, notificações e painel administrativo.",
      "wip.kairus.m2Title": "Em andamento",
      "wip.kairus.m2Desc": "Testes, validação de funcionalidades, correção de inconsistências e aprimoramento da experiência do usuário.",
      "wip.kairus.m3Title": "Previsto",
      "wip.kairus.m3Desc": "Finalização da validação, preparação da infraestrutura de produção e lançamento público.",
      "career.title": "Experiência e formação",
      "career.filterAll": "Tudo",
      "career.filterExp": "Experiência",
      "career.filterEdu": "Formação",
      "career.typeExp": "Experiência",
      "career.typeEdu": "Formação",
      "career.r1.period": "Out 2026 até o momento",
      "career.r1.role": "Analista de TI (Desenvolvedor Full Stack)",
      "career.r1.org": "Norte Tech Comercios e Serviços LTDA · Boa Vista, RR · Presencial",
      "career.r1.b1": "Desenvolvimento e manutenção de sistemas web, interfaces, APIs e regras de negócio.",
      "career.r1.b2": "Modelagem de bancos de dados, testes automatizados e correção de falhas e vulnerabilidades.",
      "career.r1.b3": "Elaboração e manutenção de documentação técnica para processos corporativos.",
      "career.r2.period": "Fev 2025 a Out 2026",
      "career.r2.role": "Estagiário de Nível Superior em Tecnologia da Informação",
      "career.r2.b1": "Desenvolvimento e manutenção de sistemas internos e digitalização de processos corporativos.",
      "career.r2.b2": "Suporte técnico aos colaboradores, diagnóstico de hardware, software e conectividade.",
      "career.r2.b3": "Instalação e configuração de sistemas, equipamentos e gerenciamento de acessos.",
      "career.e1.period": "Jan 2025 a 2028",
      "career.e1.role": "Tecnologia em Análise e Desenvolvimento de Sistemas (TADS)",
      "career.e1.org": "Instituto Federal de Roraima (IFRR) · Graduação em andamento",
      "career.e1.summary": "Formação superior focada em engenharia de software, modelagem de dados, redes, programação orientada a objetos e arquitetura de aplicações.",
      "career.r3.period": "Jan 2024 a Dez 2024",
      "career.r3.role": "Estagiário de Nível Médio em Tecnologia da Informação",
      "career.r3.b1": "Manutenção preventiva e corretiva de computadores e substituição de componentes.",
      "career.r3.b2": "Preparação de estações de trabalho, instalação de softwares corporativos e suporte presencial e remoto.",
      "career.r4.period": "Ago 2022 a Ago 2023",
      "career.r4.role": "Jovem Aprendiz em Tecnologia da Informação",
      "career.r4.b1": "Atendimento e suporte técnico de primeiro nível, registro e acompanhamento de chamados.",
      "career.r4.b2": "Manutenção básica de equipamentos, instalação de softwares e apoio aos usuários.",
      "career.e2.role": "Ensino Médio",
      "career.e2.org": "Escola Estadual Monteiro Lobato · Concluído",
      "certs.title": "Cursos e certificações",
      "certs.note": "27 certificados verificados · 1.430 h+ documentadas · 5 instituições",
      "certs.alura.meta": "21 cursos · 175 h · 2025",
      "certs.alura.desc": "JavaScript, Node.js, APIs REST com Express e MongoDB, ORM Sequelize, WebSockets, Swagger/OpenAPI, testes automatizados e JWT.",
      "certs.alura.listBtn": "Ver 21 cursos →",
      "certs.rocket.meta": "1 extensão · 35 h · 2025",
      "certs.rocket.desc": "Extensão em React: hooks, Context API, Vite, Tailwind CSS, React Query, Radix UI, NUQS, Zod e deploy.",
      "certs.senai.meta": "2 cursos · 1.160 h · 2022 a 2023",
      "certs.senai.desc": "Assistente Administrativo (1.000 h, aprendizagem industrial) e Operador de Computador (160 h, fundamentos de TI).",
      "certs.senac.meta": "1 curso · 60 h · 2023",
      "certs.senac.desc": "Lógica de Programação, aperfeiçoamento profissional em algoritmos estruturados.",
      "certs.cisco.meta": "2 cursos · 2024",
      "certs.cisco.desc": "Começando com o Cisco Packet Tracer e Fundamentos do Hardware do Computador (via SENAI-RR).",
      "certs.viewCert": "Certificado ↗",
      "certs.viewCerts": "Certificados ↗",
      "skills.title": "Habilidades e stack",
      "skills.langs": "Português nativo · Inglês intermediário (B1-B2)",
      "skills.g1": "Stack principal",
      "skills.g2": "Frameworks, testes e persistência",
      "skills.g3": "Bibliotecas e ferramentas",
      "skills.g4": "Engenharia e suporte de TI",
      "skills.tLangs": "Linguagens",
      "skills.tUi": "Biblioteca de UI",
      "skills.tDb": "Banco de dados",
      "skills.tInfra": "Infra e versão",
      "skills.tCore": "Fundamentos",
      "skills.tTests": "Testes",
      "skills.tPersist": "Persistência",
      "skills.tAcademic": "Acadêmico",
      "skills.e1": "Arquitetura modular e MVC",
      "skills.e2": "APIs REST, WebSockets e JWT",
      "skills.e3": "Modelagem relacional e migrações",
      "skills.e4": "Testes unitários, integração e E2E",
      "skills.e5": "Scrum, requisitos e documentação",
      "skills.e6": "Hardware, Windows, redes e suporte",
      "skills.tArch": "Arquitetura",
      "skills.tData": "Dados",
      "skills.tQuality": "Qualidade",
      "skills.tProduct": "Produto",
      "skills.tSupport": "Suporte TI",
      "contact.title": "Contato",
      "contact.lead": "Fique à vontade para entrar em contato sobre projetos, tecnologia ou networking profissional.",
      "contact.copyEmail": "Copiar e-mail",
      "contact.location": "Localização",
      "contact.resume": "Currículo em PDF",
      "contact.resumeStatus": "Em atualização",
      "contact.formName": "Nome",
      "contact.formEmail": "E-mail",
      "contact.formMsg": "Mensagem",
      "contact.formSend": "Enviar por e-mail",
      "footer.top": "Voltar ao topo ↑",
      placeholders: {
        nome: "Como posso te chamar?",
        email: "voce@exemplo.com",
        mensagem: "Escreva sua mensagem..."
      },
      toasts: {
        emailCopied: "E-mail copiado para a área de transferência.",
        fillFields: "Preencha todos os campos antes de enviar.",
        invalidEmail: "Informe um endereço de e-mail válido.",
        mailtoOpened: "Abrindo seu cliente de e-mail com a mensagem preenchida."
      },
      themeLabel: {
        toLight: "Alternar para tema claro",
        toDark: "Alternar para tema escuro"
      }
    },
    en: {
      pageTitle: "Carlos Gabriel · Full Stack Software Developer",
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.wip": "In Progress",
      "nav.career": "Career",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "hero.title": "Full Stack Software Developer building reliable web systems for real operations.",
      "hero.copy": "Carlos Gabriel de Morais Leal, IT Analyst at Norte Tech in Boa Vista, Brazil, with 3.5+ years of experience in technology.",
      "hero.ctaProjects": "Explore projects",
      "about.title": "About",
      "about.p1": "I am Carlos Gabriel de Morais Leal, currently working as an IT Analyst at Norte Tech Comercios e Serviços LTDA and pursuing a degree in Systems Analysis and Development at IFRR.",
      "about.p2": "My work covers the full web development lifecycle: interfaces, APIs, database modeling, business rules, automated testing, and maintaining production applications. My background in technical support strengthens my focus on fast diagnostics and everyday usability.",
      "about.p3": "Alongside corporate systems, I am building Kairus, a personal finance management platform currently in testing.",
      "facts.roleLabel": "Current role",
      "facts.roleValue": "IT Analyst · Norte Tech",
      "facts.expLabel": "IT Experience",
      "facts.expValue": "3.5+ years (since 2022)",
      "facts.prodLabel": "In production",
      "facts.prodValue": "2 corporate systems",
      "facts.eduLabel": "Degree",
      "facts.eduValue": "TADS at IFRR (est. 2028)",
      "facts.langLabel": "Languages",
      "facts.langValue": "Portuguese native · English B1-B2",
      "projects.title": "Developed systems",
      "projects.filterAll": "All",
      "projects.filterCorp": "Corporate",
      "projects.filterProduct": "Own product",
      "projects.stock.meta": "In production · 2025 · Corporate system · Web",
      "projects.stock.desc": "Inventory and asset management for tracking materials, equipment, purchases, suppliers, and stock movements with full asset traceability.",
      "projects.inspector.meta": "In production · 2026 · Corporate system · Web / PWA",
      "projects.inspector.desc": "Workplace health and safety inspection platform featuring digital checklists, photo evidence, signatures, PDF reports, and offline-first sync.",
      "projects.kairus.meta": "In testing · 2026 to present · Own product · Web & Mobile",
      "projects.kairus.desc": "Personal finance platform for tracking income, expenses, accounts, credit cards, debts, recurring bills, and goals. My scope covers Web Full Stack, architecture, APIs, database, business rules, and testing.",
      "projects.kairus.credit": "Mobile development (React Native and Expo) by Eric Freitas Sampaio.",
      "projects.trilha.meta": "On GitHub · 2026 · Personal project · Local web",
      "projects.trilha.desc": "Local-first project logbook tracking dated modules, Gantt schedule, tasks, milestones, requirements, bugs, extra demands, releases, journal, history, and PDF, Markdown, CSV, and JSON reports.",
      "projects.designSystem.meta": "v4.0.0 · On GitHub · 2026 · Design system · Web & Mobile",
      "projects.designSystem.desc": "Architectural design system across four verified themes (Obsidian, Paper, Amethyst, and Iris), featuring W3C DTCG tokens, automated 188-pair WCAG 2.2 contrast checks, accessible components, and a Tailwind CSS preset.",
      "projects.portfolio.meta": "In production · 2026 · Personal project · Web",
      "projects.portfolio.title": "Professional Portfolio",
      "projects.portfolio.desc": "This website itself, built with zero frameworks focusing on performance, accessibility, a custom design system (Obsidian Minimal), bilingual support (PT/EN), and responsive timelines.",
      "projects.portfolio.here": "You are here",
      "projects.demo": "Demo ↗",
      "projects.viewDetails": "View details →",
      "projects.privatePlanned": "Private repository",
      "projects.githubPlanned": "GitHub release planned",
      "projects.footnote": "Inspector and Stock RRE will have sanitized public versions on GitHub, removing internal company data, credentials, and private integrations.",
      "study.title": "Study projects",
      "study.note": "Kept separate from production systems",
      "study.gallery": "Image and album organization web app with upload, search, and file management.",
      "study.bookstore": "REST API for books and authors management with CRUD, filters, pagination, and error handling.",
      "study.webMeta": "2024 · Web Fundamentals",
      "study.clockTitle": "Digital Clock",
      "study.clock": "Web fundamentals exercise focused on DOM manipulation and real-time updates.",
      "study.imcTitle": "BMI Calculator",
      "study.imc": "Web programming exercise for Body Mass Index calculation and classification.",
      "common.private": "Private",
      "wip.title": "In progress",
      "wip.note": "Qualitative progress stages",
      "wip.kairus.meta": "Testing phase · 2026 to present · Own product",
      "wip.kairus.title": "Kairus: personal finance management",
      "wip.kairus.desc": "Validating financial workflows, fixing edge cases, and refining user experience ahead of production infrastructure and public release.",
      "wip.kairus.m1Title": "Implemented",
      "wip.kairus.m1Desc": "Architecture, API, database, authentication, financial modules, Web app, Mobile base, import and export, notifications, and admin panel.",
      "wip.kairus.m2Title": "In progress",
      "wip.kairus.m2Desc": "Testing, feature validation, bug fixing, and user experience refinement.",
      "wip.kairus.m3Title": "Planned",
      "wip.kairus.m3Desc": "Final validation, production infrastructure setup, and public release.",
      "career.title": "Experience and education",
      "career.filterAll": "All",
      "career.filterExp": "Experience",
      "career.filterEdu": "Education",
      "career.typeExp": "Experience",
      "career.typeEdu": "Education",
      "career.r1.period": "Oct 2026 to present",
      "career.r1.role": "IT Analyst (Full Stack Software Developer)",
      "career.r1.org": "Norte Tech Comercios e Serviços LTDA · Boa Vista, Brazil · On-site",
      "career.r1.b1": "Development and maintenance of web systems, interfaces, APIs, and business rules.",
      "career.r1.b2": "Database modeling, automated testing, and bug and vulnerability fixes.",
      "career.r1.b3": "Authoring and maintaining technical documentation for corporate workflows.",
      "career.r2.period": "Feb 2025 to Oct 2026",
      "career.r2.role": "Undergraduate IT Intern",
      "career.r2.b1": "Development and maintenance of internal web systems and corporate process digitalization.",
      "career.r2.b2": "Technical support, hardware, software, and connectivity diagnostics.",
      "career.r2.b3": "System setup, workstation deployment, and access management.",
      "career.e1.period": "Jan 2025 to 2028",
      "career.e1.role": "B.Tech in Systems Analysis and Development (TADS)",
      "career.e1.org": "Federal Institute of Roraima (IFRR) · In progress",
      "career.e1.summary": "Undergraduate degree focused on software engineering, database design, networking, OOP, and application architecture.",
      "career.r3.period": "Jan 2024 to Dec 2024",
      "career.r3.role": "High School IT Intern",
      "career.r3.b1": "Preventive and corrective computer maintenance and component replacement.",
      "career.r3.b2": "Workstation provisioning, corporate software setup, and on-site and remote support.",
      "career.r4.period": "Aug 2022 to Aug 2023",
      "career.r4.role": "IT Apprentice",
      "career.r4.b1": "Tier-1 technical support, ticket logging, and follow-up.",
      "career.r4.b2": "Basic equipment maintenance, software installation, and user assistance.",
      "career.e2.role": "High School",
      "career.e2.org": "Escola Estadual Monteiro Lobato · Completed",
      "certs.title": "Courses and certifications",
      "certs.note": "27 verified certificates · 1,430+ documented hours · 5 institutions",
      "certs.alura.meta": "21 courses · 175 h · 2025",
      "certs.alura.desc": "JavaScript, Node.js, REST APIs with Express and MongoDB, Sequelize ORM, WebSockets, Swagger/OpenAPI, automated testing, and JWT.",
      "certs.alura.listBtn": "View 21 courses →",
      "certs.rocket.meta": "1 extension · 35 h · 2025",
      "certs.rocket.desc": "React extension course: hooks, Context API, Vite, Tailwind CSS, React Query, Radix UI, NUQS, Zod, and deployment.",
      "certs.senai.meta": "2 courses · 1,160 h · 2022 to 2023",
      "certs.senai.desc": "Administrative Assistant (1,000 h industrial apprenticeship) and Computer Operator (160 h IT fundamentals).",
      "certs.senac.meta": "1 course · 60 h · 2023",
      "certs.senac.desc": "Programming Logic, professional training in structured algorithms.",
      "certs.cisco.meta": "2 courses · 2024",
      "certs.cisco.desc": "Getting Started with Cisco Packet Tracer and Computer Hardware Basics (via SENAI-RR).",
      "certs.viewCert": "Certificate ↗",
      "certs.viewCerts": "Certificates ↗",
      "skills.title": "Skills and stack",
      "skills.langs": "Portuguese native · English intermediate (B1-B2)",
      "skills.g1": "Core stack",
      "skills.g2": "Frameworks, testing and persistence",
      "skills.g3": "Libraries and tooling",
      "skills.g4": "Software engineering and IT support",
      "skills.tLangs": "Languages",
      "skills.tUi": "UI library",
      "skills.tDb": "Database",
      "skills.tInfra": "Infra and VCS",
      "skills.tCore": "Web core",
      "skills.tTests": "Testing",
      "skills.tPersist": "Persistence",
      "skills.tAcademic": "Academic",
      "skills.e1": "Modular architecture and MVC",
      "skills.e2": "REST APIs, WebSockets and JWT",
      "skills.e3": "Relational modeling and migrations",
      "skills.e4": "Unit, integration and E2E testing",
      "skills.e5": "Scrum, requirements and docs",
      "skills.e6": "Hardware, Windows, networking and support",
      "skills.tArch": "Architecture",
      "skills.tData": "Data",
      "skills.tQuality": "Quality",
      "skills.tProduct": "Product",
      "skills.tSupport": "IT Support",
      "contact.title": "Contact",
      "contact.lead": "Feel free to reach out about software projects, engineering, or professional networking.",
      "contact.copyEmail": "Copy email",
      "contact.location": "Location",
      "contact.resume": "Resume (PDF)",
      "contact.resumeStatus": "Updating",
      "contact.formName": "Name",
      "contact.formEmail": "Email",
      "contact.formMsg": "Message",
      "contact.formSend": "Send via email",
      "footer.top": "Back to top ↑",
      placeholders: {
        nome: "How should I call you?",
        email: "you@example.com",
        mensagem: "Write your message..."
      },
      toasts: {
        emailCopied: "Email copied to clipboard.",
        fillFields: "Please fill in all fields before sending.",
        invalidEmail: "Please enter a valid email address.",
        mailtoOpened: "Opening your email client with the message ready."
      },
      themeLabel: {
        toLight: "Switch to light theme",
        toDark: "Switch to dark theme"
      }
    }
  };

  // =========================================================================
  // 2. CONTEÚDO DOS MODAIS (PROJETOS E 21 CURSOS DA ALURA)
  // =========================================================================
  const aluraCourses = [
    ["Começando em Programação: carreira e primeiros passos", "1 h", "27/03/2025"],
    ["Lógica de programação: mergulhe em programação com JavaScript", "6 h", "29/03/2025"],
    ["Lógica de programação: explore funções e listas", "6 h", "29/03/2025"],
    ["Git e GitHub: compartilhando e colaborando em projetos", "8 h", "29/03/2025"],
    ["Lógica de programação: praticando com desafios", "8 h", "30/03/2025"],
    ["JavaScript: utilizando tipos, variáveis e funções", "8 h", "06/07/2025"],
    ["JavaScript: conhecendo arrays", "8 h", "08/07/2025"],
    ["JavaScript: conhecendo objetos", "8 h", "10/07/2025"],
    ["JavaScript com Node.js: criando sua primeira biblioteca", "10 h", "14/07/2025"],
    ["JavaScript: programação orientada a objetos", "8 h", "15/07/2025"],
    ["HTTP: entendendo a web por baixo dos panos", "10 h", "18/07/2025"],
    ["Node.js: criando uma API REST com Express e MongoDB", "10 h", "28/07/2025"],
    ["Node.js: lidando com buscas, filtros, paginação e erros em uma API", "10 h", "31/07/2025"],
    ["ORM com Node.js: desenvolvendo uma API com Sequelize e SQLite", "10 h", "07/08/2025"],
    ["ORM com Node.js: avançando nas funcionalidades do Sequelize", "10 h", "12/08/2025"],
    ["WebSockets: implemente comunicações em tempo real com Socket.IO e MongoDB", "10 h", "14/08/2025"],
    ["Swagger: documentando APIs REST com OpenAPI", "6 h", "19/08/2025"],
    ["WebSockets: implemente autenticação e avance no Socket.IO", "10 h", "20/08/2025"],
    ["Node.js: testes unitários e de integração", "12 h", "28/08/2025"],
    ["Node.js: implementando testes em uma API REST", "6 h", "04/09/2025"],
    ["Node.js: criptografia e tokens JWT", "10 h", "09/09/2025"]
  ];

  const modalData = {
    "stock-rre": {
      preview: {
        light: "assets/previews/stock-rre-light.png",
        dark: "assets/previews/stock-rre-dark.png",
        alt: "Stock RRE"
      },
      pt: {
        meta: "2025 · Sistema corporativo · Em produção",
        title: "Stock RRE: gestão de estoque e patrimônio",
        overview: "Sistema web desenvolvido para organizar e controlar materiais, equipamentos, compras, fornecedores e movimentações, garantindo rastreabilidade completa de itens e ativos patrimoniais.",
        featuresTitle: "Funcionalidades principais",
        features: [
          "Gerenciamento de inventário e cadastro estruturado de materiais e equipamentos.",
          "Controle de fornecedores, compras e histórico de movimentações.",
          "Registro de entradas, saídas, devoluções e descartes com rastreabilidade.",
          "Histórico completo por ativo patrimonial."
        ],
        stackTitle: "Stack principal e bibliotecas complementares",
        tags: ["TypeScript", "Node.js", "Express", "React", "PostgreSQL", "Tailwind CSS", "Knex.js", "Zod", "Axios", "Vite", "pnpm"],
        note: "Repositório iniciado em 20/10/2025. Atualmente privado, com versão pública adaptada prevista sem dados corporativos."
      },
      en: {
        meta: "2025 · Corporate system · In production",
        title: "Stock RRE: inventory and asset management",
        overview: "Web system built to organize and track materials, equipment, purchases, suppliers, and stock movements, ensuring full traceability of inventory and company assets.",
        featuresTitle: "Core capabilities",
        features: [
          "Inventory management and structured catalog of materials and equipment.",
          "Supplier management, purchasing workflow, and movement history.",
          "Inbound, outbound, return, and disposal tracking with auditability.",
          "Full lifecycle history per asset."
        ],
        stackTitle: "Core stack and complementary libraries",
        tags: ["TypeScript", "Node.js", "Express", "React", "PostgreSQL", "Tailwind CSS", "Knex.js", "Zod", "Axios", "Vite", "pnpm"],
        note: "Repository started Oct 20, 2025. Currently private, with a sanitized public release planned."
      }
    },
    inspector: {
      preview: {
        light: "assets/previews/inspector-light.png",
        dark: "assets/previews/inspector-dark.png",
        alt: "Inspector"
      },
      pt: {
        meta: "2026 · Sistema corporativo · Web / PWA · Em produção",
        title: "Inspector: inspeções de segurança do trabalho",
        overview: "Sistema de gerenciamento e execução de inspeções de saúde e segurança do trabalho com operação offline-first em campo, coleta de evidências e geração de relatórios.",
        featuresTitle: "Funcionalidades principais",
        features: [
          "Checklists digitais configuráveis e gestão completa de inspeções.",
          "Coleta de evidências fotográficas e registro de assinaturas.",
          "Funcionamento offline (PWA, IndexedDB e Dexie.js) com sincronização posterior.",
          "Painel administrativo e geração automatizada de relatórios em PDF."
        ],
        stackTitle: "Stack principal, testes e infraestrutura",
        tags: ["TypeScript", "Node.js", "Express", "React", "PostgreSQL", "Tailwind CSS", "PWA", "Knex.js", "Dexie.js", "IndexedDB", "Zod", "TanStack Query", "Puppeteer", "PDF-lib", "Jest", "Vitest", "Playwright", "Docker", "Turborepo"],
        note: "Repositório iniciado em 03/07/2026. Atualmente privado, com versão pública adaptada prevista sem dados corporativos."
      },
      en: {
        meta: "2026 · Corporate system · Web / PWA · In production",
        title: "Inspector: workplace safety inspections",
        overview: "System for managing and executing workplace health and safety inspections with offline-first field operation, evidence capture, and automated reporting.",
        featuresTitle: "Core capabilities",
        features: [
          "Configurable digital checklists and end-to-end inspection workflows.",
          "Photo evidence capture and digital signature recording.",
          "Offline-first operation (PWA, IndexedDB, and Dexie.js) with background sync.",
          "Administrative dashboard and automated PDF report generation."
        ],
        stackTitle: "Core stack, testing and infrastructure",
        tags: ["TypeScript", "Node.js", "Express", "React", "PostgreSQL", "Tailwind CSS", "PWA", "Knex.js", "Dexie.js", "IndexedDB", "Zod", "TanStack Query", "Puppeteer", "PDF-lib", "Jest", "Vitest", "Playwright", "Docker", "Turborepo"],
        note: "Repository started Jul 3, 2026. Currently private, with a sanitized public release planned."
      }
    },
    kairus: {
      preview: {
        light: "assets/previews/kairus-light.png",
        dark: "assets/previews/kairus-dark.png",
        alt: "Kairus"
      },
      pt: {
        meta: "2026 até o momento · Produto próprio e projeto acadêmico · Fase de testes",
        title: "Kairus: gestão financeira pessoal",
        overview: "Plataforma de gestão financeira pessoal (kairus.com.br) para acompanhamento de receitas, despesas, contas, cartões, dívidas, recorrências e metas financeiras.",
        featuresTitle: "Minha atuação e escopo entregue",
        features: [
          "Desenvolvimento Web Full Stack, arquitetura modular, APIs REST e banco relacional.",
          "Autenticação, módulos financeiros completos, importação/exportação, notificações e painel admin.",
          "Regras de negócio, validação de dados, testes e refinamento de experiência do usuário.",
          "Desenvolvimento Mobile (React Native e Expo) conduzido por Eric Freitas Sampaio."
        ],
        stackTitle: "Stack da minha atuação",
        tags: ["TypeScript", "Node.js", "Fastify", "React", "TanStack Start", "PostgreSQL", "Drizzle ORM", "Tailwind CSS", "Docker"],
        note: "Repositório privado (iniciado em 22/04/2026). Atualmente em fase de testes e validação, sem data pública definida."
      },
      en: {
        meta: "2026 to present · Own product and academic project · Testing phase",
        title: "Kairus: personal finance management",
        overview: "Personal finance platform (kairus.com.br) designed to organize income, expenses, accounts, credit cards, debts, recurring transactions, and financial goals.",
        featuresTitle: "My scope and implemented modules",
        features: [
          "Web Full Stack development, modular architecture, REST APIs, and PostgreSQL schema.",
          "Authentication, financial modules, import/export, notifications, and admin panel.",
          "Business rules, validation, automated testing, and UX refinement.",
          "Mobile app (React Native and Expo) built by Eric Freitas Sampaio."
        ],
        stackTitle: "My engineering stack",
        tags: ["TypeScript", "Node.js", "Fastify", "React", "TanStack Start", "PostgreSQL", "Drizzle ORM", "Tailwind CSS", "Docker"],
        note: "Private repository (started Apr 22, 2026). Currently in testing and validation."
      }
    },
    trilha: {
      preview: {
        light: "assets/previews/trilha-light.png",
        dark: "assets/previews/trilha-dark.png",
        alt: "Trilha"
      },
      pt: {
        meta: "2026 · Projeto pessoal · Web local · Publicado no GitHub",
        title: "Trilha: gestão e histórico de projetos",
        overview: "Aplicação web local sem login para registrar, com data, tudo o que acontece em projetos pessoais e profissionais, mantendo banco local SQLite com histórico automático, demonstração interativa online e backup em JSON.",
        featuresTitle: "Funcionalidades principais",
        features: [
          "Visão detalhada em 12 abas e cronograma Gantt com filtro global entre projetos pessoais e profissionais.",
          "Registro datado de módulos, tarefas, marcos, requisitos, bugs, demandas extras, releases e diário.",
          "Exportação de relatórios por período em JSON, CSV, Markdown e PDF (pdfmake).",
          "Atalhos de teclado completos (Ctrl+K para busca global, N para registro rápido e troca de tema)."
        ],
        stackTitle: "Stack e ferramentas",
        tags: ["TypeScript", "React", "Vite", "React Router", "Fastify", "Zod", "SQLite (better-sqlite3)", "Drizzle ORM", "pdfmake", "Docker"],
        links: [
          { label: "Abrir demo online ↗", href: "https://carlosdevj.github.io/trilha/" },
          { label: "Ver repositório no GitHub ↗", href: "https://github.com/carlosdevj/trilha" }
        ],
        note: "Disponível no GitHub com demonstração interativa no GitHub Pages (dados fictícios em navegador ou ambiente limpo)."
      },
      en: {
        meta: "2026 · Personal project · Local web · Published on GitHub",
        title: "Trilha: local project logbook and tracker",
        overview: "Local-first web app without login to track dated events across personal and professional projects, backed by SQLite with automatic history logging, interactive online demo, and JSON backup/restore.",
        featuresTitle: "Core capabilities",
        features: [
          "12-tab project workspace and Gantt schedule with global personal/professional scope filter.",
          "Dated tracking for modules, tasks, milestones, requirements, bugs, demands, releases, and journal.",
          "Period report exports in JSON, CSV, Markdown, and PDF (pdfmake).",
          "Keyboard-first workflow (Ctrl+K command palette, N quick entry, and theme switching)."
        ],
        stackTitle: "Stack and tooling",
        tags: ["TypeScript", "React", "Vite", "React Router", "Fastify", "Zod", "SQLite (better-sqlite3)", "Drizzle ORM", "pdfmake", "Docker"],
        links: [
          { label: "Open live demo ↗", href: "https://carlosdevj.github.io/trilha/" },
          { label: "View GitHub repository ↗", href: "https://github.com/carlosdevj/trilha" }
        ],
        note: "Published on GitHub with an interactive GitHub Pages demo (sample browser data or clean workspace)."
      }
    },
    "design-system": {
      preview: {
        light: "assets/previews/design-system-light.png",
        dark: "assets/previews/design-system-dark.png",
        alt: "Obsidian & Paper Minimal"
      },
      pt: {
        meta: "v4.0.0 · 2026 · Design system · Publicado no GitHub",
        title: "Obsidian & Paper Minimal (Design System)",
        overview: "Design system arquitetônico e editorial com quatro temas verificados (Obsidian e Paper monocromáticos; Amethyst e Iris em violeta suave), geometria semântica de bordas (Sharp, Architectural e Soft) e modo de densidade compacta.",
        featuresTitle: "Destaques de arquitetura e qualidade",
        features: [
          "Fonte única da verdade em tokens W3C DTCG (tokens.json) compilada automaticamente para tokens.css e preset Tailwind CSS.",
          "Auditoria automatizada de 188 pares de contraste WCAG 2.2 AA (4.5:1) e 1.4.11 (3.0:1) nos 4 temas.",
          "Suíte completa de componentes web e mobile (App Shell com 2 asides, Command Palette, Drawer, Bottom Sheet e Cards) em CSS + ESM zero-dependências.",
          "6 páginas de demonstração cobrindo catálogo, dashboard analítico, app console, app mobile, landing page e documentação."
        ],
        stackTitle: "Tecnologias e ferramentas",
        tags: ["W3C DTCG", "CSS Custom Properties", "JavaScript ESM", "Tailwind CSS Preset", "WCAG 2.2 AA", "Node.js Scripts", "Space Grotesk", "Inter"],
        links: [
          { label: "Ver repositório no GitHub ↗", href: "https://github.com/carlosdevj/design-system-cgmleal" }
        ],
        note: "Base visual utilizada no Trilha e neste portfólio, com documentação e scripts de verificação automatizados no GitHub."
      },
      en: {
        meta: "v4.0.0 · 2026 · Design system · Published on GitHub",
        title: "Obsidian & Paper Minimal (Design System)",
        overview: "Architectural and editorial design system with four verified themes (monochrome Obsidian & Paper; soft violet Amethyst & Iris), semantic border-radius geometry (Sharp, Architectural, Soft), and compact density mode.",
        featuresTitle: "Architecture & quality highlights",
        features: [
          "Single source of truth in W3C DTCG tokens (tokens.json) compiled automatically to tokens.css and a Tailwind CSS preset.",
          "Automated contrast audit validating 188 WCAG 2.2 AA (4.5:1) and 1.4.11 (3.0:1) pairs across all 4 themes.",
          "Full web and mobile component suite (2-aside App Shell, Command Palette, Drawer, Bottom Sheet, and Cards) in zero-dependency CSS + ESM.",
          "6 demo pages covering catalog, analytical dashboard, SaaS app console, mobile app, editorial landing page, and 3-column docs."
        ],
        stackTitle: "Technologies and tooling",
        tags: ["W3C DTCG", "CSS Custom Properties", "JavaScript ESM", "Tailwind CSS Preset", "WCAG 2.2 AA", "Node.js Scripts", "Space Grotesk", "Inter"],
        links: [
          { label: "View GitHub repository ↗", href: "https://github.com/carlosdevj/design-system-cgmleal" }
        ],
        note: "Visual foundation powering Trilha and this portfolio, with full documentation and automated verification scripts on GitHub."
      }
    },
    portfolio: {
      preview: {
        light: "assets/previews/portfolio-light.png",
        dark: "assets/previews/portfolio-dark.png",
        alt: "Portfólio Profissional"
      },
      pt: {
        meta: "2026 · Projeto pessoal · Web · Em produção",
        title: "Portfólio Profissional (Obsidian Minimal)",
        overview: "Aplicação web estática sem dependências externas de runtime, criada para apresentar sistemas em produção, projetos em andamento, trajetória profissional e certificações com máxima clareza visual.",
        featuresTitle: "Destaques técnicos e de UI/UX",
        features: [
          "Design system próprio documentado (Obsidian Minimal) com disciplina tipográfica em Space Grotesk e Inter.",
          "Alternador de idioma PT/EN em tempo real com persistência local.",
          "Linhas do tempo responsivas (horizontal de marcos e vertical de trajetória) com filtros animados.",
          "Modais nativos (&lt;dialog&gt;), barra de progresso de leitura, toast discreto e suporte completo a prefers-reduced-motion."
        ],
        stackTitle: "Tecnologias utilizadas",
        tags: ["HTML5", "CSS3 (Custom Properties)", "JavaScript ES6+", "Space Grotesk", "Inter", "i18n (PT/EN)", "Obsidian Minimal Design System"],
        note: "Você está navegando na versão atual em execução."
      },
      en: {
        meta: "2026 · Personal project · Web · In production",
        title: "Professional Portfolio (Obsidian Minimal)",
        overview: "Zero-dependency static web application built to showcase production systems, active work, career timeline, and verified certifications with architectural visual restraint.",
        featuresTitle: "Technical & UI/UX highlights",
        features: [
          "Custom documented design system (Obsidian Minimal) with strict Space Grotesk and Inter typographic hierarchy.",
          "Real-time PT/EN bilingual switcher with local persistence.",
          "Responsive timelines (horizontal milestones and vertical career track) with animated category filters.",
          "Accessible native &lt;dialog&gt; modals, reading progress indicator, discrete toast feedback, and reduced-motion support."
        ],
        stackTitle: "Technologies used",
        tags: ["HTML5", "CSS3 (Custom Properties)", "JavaScript ES6+", "Space Grotesk", "Inter", "i18n (PT/EN)", "Obsidian Minimal Design System"],
        note: "You are currently browsing this live project."
      }
    }
  };

  let currentLang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "pt";

  // =========================================================================
  // 3. SISTEMA DE TOAST DISCRETO
  // =========================================================================
  const toastEl = document.getElementById("toast");
  const toastMessageEl = document.getElementById("toastMessage");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl || !toastMessageEl) return;
    toastMessageEl.textContent = message;
    toastEl.classList.add("is-visible");
    toastEl.setAttribute("aria-hidden", "false");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
      toastEl.setAttribute("aria-hidden", "true");
    }, 2800);
  };

  // =========================================================================
  // 4. ALTERNADOR DE TEMA (OBSIDIAN DARK / PAPER LIGHT) E IDIOMA (PT / EN)
  // =========================================================================
  const themeToggleBtn = document.getElementById("themeToggle");
  let currentTheme = localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";

  const sunIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path></svg>`;
  const moonIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`;

  const syncThemeButton = () => {
    if (!themeToggleBtn) return;
    const isLight = currentTheme === "light";
    themeToggleBtn.innerHTML = isLight ? moonIcon : sunIcon;
    themeToggleBtn.setAttribute("aria-pressed", String(isLight));
    themeToggleBtn.setAttribute(
      "aria-label",
      isLight ? i18n[currentLang].themeLabel.toDark : i18n[currentLang].themeLabel.toLight
    );
  };

  const applyTheme = (theme) => {
    currentTheme = theme;
    localStorage.setItem("portfolio-theme", theme);
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    syncThemeButton();
  };

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "light" ? "dark" : "light");
    });
  }

  const langButtons = document.querySelectorAll(".lang-btn");

  const applyLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem("portfolio-lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = i18n[lang].pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (i18n[lang][key] !== undefined) {
        el.textContent = i18n[lang][key];
      }
    });

    const placeholders = i18n[lang].placeholders;
    const nomeInput = document.getElementById("nome");
    const emailInput = document.getElementById("email");
    const msgInput = document.getElementById("mensagem");
    if (nomeInput) nomeInput.placeholder = placeholders.nome;
    if (emailInput) emailInput.placeholder = placeholders.email;
    if (msgInput) msgInput.placeholder = placeholders.mensagem;

    langButtons.forEach((btn) => {
      const isSelected = btn.dataset.lang === lang;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    syncThemeButton();
  };

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  applyLanguage(currentLang);
  applyTheme(currentTheme);

  // =========================================================================
  // 5. MODAL ACESSÍVEL DE DETALHES (PROJETOS E CURSOS ALURA)
  // =========================================================================
  const detailModal = document.getElementById("detailModal");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const openModal = (modalKey) => {
    if (!detailModal || !modalMeta || !modalTitle || !modalBody) return;

    if (modalKey === "alura-courses") {
      modalMeta.textContent = currentLang === "en" ? "Alura · 21 verified courses · 175 hours · 2025" : "Alura · 21 cursos verificados · 175 horas · 2025";
      modalTitle.textContent = currentLang === "en" ? "Completed Alura Courses" : "Cursos concluídos na Alura";

      const thCourse = currentLang === "en" ? "Course" : "Curso";
      const thHours = currentLang === "en" ? "Hours" : "Carga";
      const thDate = currentLang === "en" ? "Date" : "Conclusão";

      const rowsHtml = aluraCourses
        .map(([name, hours, date]) => `<tr><td>${name}</td><td>${hours}</td><td>${date}</td></tr>`)
        .join("");

      modalBody.innerHTML = `
        <table class="course-table">
          <thead>
            <tr><th>${thCourse}</th><th>${thHours}</th><th>${thDate}</th></tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;
    } else if (modalData[modalKey]) {
      const item = modalData[modalKey];
      const entry = item[currentLang];
      modalMeta.textContent = entry.meta;
      modalTitle.textContent = entry.title;

      const previewHtml = item.preview
        ? `
          <div class="modal-preview">
            <img src="${item.preview.light}" alt="${item.preview.alt}" class="preview-img preview-img-light" width="1280" height="800" />
            <img src="${item.preview.dark}" alt="${item.preview.alt}" class="preview-img preview-img-dark" width="1280" height="800" />
          </div>
        `
        : "";

      const featuresHtml = entry.features.map((feat) => `<li>${feat}</li>`).join("");
      const stackText = entry.tags.join(" · ");
      const linksHtml = entry.links?.length
        ? `<div class="modal-links">${entry.links
            .map(
              (link) =>
                `<a href="${link.href}" target="_blank" rel="noreferrer" class="btn btn-secondary btn-small">${link.label}</a>`
            )
            .join("")}</div>`
        : "";

      modalBody.innerHTML = `
        ${previewHtml}
        <div>
          <p class="item-body">${entry.overview}</p>
        </div>
        <div>
          <p class="modal-section-title">${entry.featuresTitle}</p>
          <ul class="modal-list">${featuresHtml}</ul>
        </div>
        <div>
          <p class="modal-section-title">${entry.stackTitle}</p>
          <p class="item-body">${stackText}</p>
        </div>
        ${linksHtml}
        <p class="meta-line">${entry.note}</p>
      `;
    } else {
      return;
    }

    detailModal.showModal();
  };

  document.querySelectorAll("[data-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => openModal(trigger.dataset.modal));
  });

  if (modalCloseBtn && detailModal) {
    modalCloseBtn.addEventListener("click", () => detailModal.close());
    detailModal.addEventListener("click", (event) => {
      const rect = detailModal.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) detailModal.close();
    });
  }

  // =========================================================================
  // 6. ANO ATUAL, MENU MOBILE, HEADER SCROLLED E PROGRESSO DE LEITURA
  // =========================================================================
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    };

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  const siteHeader = document.getElementById("topo");
  const progressBar = document.getElementById("readingProgressBar");
  const backToTop = document.getElementById("backToTop");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollTop > 12);
    }

    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    if (backToTop) {
      const shouldShow = scrollTop >= 550;
      backToTop.classList.toggle("is-visible", shouldShow);
      backToTop.setAttribute("aria-hidden", String(!shouldShow));
      backToTop.tabIndex = shouldShow ? 0 : -1;
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // =========================================================================
  // 7. FILTROS DE PROJETOS E LINHA DO TEMPO
  // =========================================================================
  const projectFilterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  const triggerFilterAnimation = (el) => {
    el.classList.remove("is-filtering-in");
    void el.offsetWidth;
    el.classList.add("is-filtering-in");
  };

  projectFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;
      projectFilterButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle("active", isSelected);
        b.setAttribute("aria-selected", String(isSelected));
      });
      projectCards.forEach((card) => {
        const matches = category === "todos" || card.dataset.category === category;
        card.classList.toggle("is-hidden", !matches);
        if (matches) triggerFilterAnimation(card);
      });
    });
  });

  const timelineFilterButtons = document.querySelectorAll(".timeline-filter");
  const timelineItems = document.querySelectorAll(".timeline-item");

  timelineFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.timeline;
      timelineFilterButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle("active", isSelected);
        b.setAttribute("aria-selected", String(isSelected));
      });
      timelineItems.forEach((item) => {
        const matches = type === "todos" || item.dataset.type === type;
        item.classList.toggle("is-hidden", !matches);
        if (matches) triggerFilterAnimation(item);
      });
    });
  });

  // =========================================================================
  // 8. COPIAR E-MAIL / TELEFONE E FORMULÁRIO COM MAILTO
  // =========================================================================
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const tempInput = document.createElement("input");
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }
  };

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");
  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener("click", async () => {
      await copyText(emailText.textContent.trim());
      showToast(i18n[currentLang].toasts.emailCopied);
    });
  }

  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = contactForm.nome.value.trim();
      const email = contactForm.email.value.trim();
      const mensagem = contactForm.mensagem.value.trim();

      if (!nome || !email || !mensagem) {
        formFeedback.textContent = i18n[currentLang].toasts.fillFields;
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = i18n[currentLang].toasts.invalidEmail;
        return;
      }

      formFeedback.textContent = "";
      const subject = encodeURIComponent(`Contato via Portfólio — ${nome}`);
      const body = encodeURIComponent(`Nome: ${nome}\nE-mail: ${email}\n\n${mensagem}`);
      window.location.href = `mailto:carlos.gabrieldevj@gmail.com?subject=${subject}&body=${body}`;
      showToast(i18n[currentLang].toasts.mailtoOpened);
      contactForm.reset();
    });
  }

  // =========================================================================
  // 9. REVELAÇÃO ESCALONADA AO ROLAR E DESTAQUE DA SEÇÃO ATIVA
  // =========================================================================
  document.querySelectorAll(".projects-grid, .skills-matrix, .timeline").forEach((group) => {
    group.querySelectorAll(":scope > .reveal").forEach((child, idx) => {
      child.style.setProperty("--reveal-delay", `${Math.min(idx, 3) * 65}ms`);
    });
  });

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));
  }
})();
