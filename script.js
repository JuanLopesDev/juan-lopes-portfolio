(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const typed = $('#typed');

  const translations = {
    pt: {
      skip:'Pular para o conteúdo', navAbout:'Sobre', navStack:'Stack', navExperience:'Experiência', navEducation:'Formação', navProjects:'Projetos', navContact:'Vamos conversar', goodPractices:'Boas práticas', heroUx:'UI/UX responsivo', solidPrinciples:'Princípios SOLID', adaptaAudience:'TEA · Dislexia · TDAH', academicProject:'Projeto acadêmico', top15:'Top 15 Sul do Estado',
      rolePrefix:'Eu sou', heroIntro:'Desenvolvo aplicações web e APIs com foco em código organizado, experiência de uso e soluções que evoluem com clareza.', seeProjects:'Ver projetos', downloadCv:'Baixar currículo PDF', cvAria:'Abrir currículo e baixar como PDF',
      aboutKicker:'01 — Sobre mim', aboutHeading:'Código bem pensado, interfaces claras e <em>evolução constante.</em>',
      aboutP1:'Atuo como programador na UGB — Centro Universitário Geraldo Di Biase, enquanto curso Engenharia de Software. Minha trajetória combina desenvolvimento de sistemas, suporte à tecnologia e interfaces web.',
      aboutP2:'Meu foco é Full Stack: conectar experiências de uso bem resolvidas a APIs, dados e código organizado. Valorizo boas práticas, princípios SOLID e soluções simples de manter.', linkedinJourney:'Conhecer trajetória no LinkedIn',
      stackHeading:'Ferramentas para transformar requisitos em <em>software útil.</em>', stackLead:'Uma base voltada para sistemas web, dados e desenvolvimento de APIs.', stackBackend:'01 / Back-end', applicationsApis:'Aplicações & APIs', stackData:'02 / Dados', dataPersistence:'Persistência consciente', relationalDb:'Bancos relacionais', dataModeling:'Modelagem de dados', reports:'Relatórios', stackFrontend:'03 / Front-end', webInterfaces:'Interfaces web', responsiveDesign:'Design responsivo', stackWorkflow:'04 / Fluxo', delivery:'Entrega e colaboração', versionControl:'Versionamento', codeOrganization:'Organização de código', workStyle:'<strong>Como trabalho:</strong> boas práticas de desenvolvimento, atenção à experiência de uso (UI/UX), código legível e princípios SOLID como referência para soluções mais organizadas e fáceis de evoluir.',
      experienceKicker:'02 — Experiência profissional', experienceHeading:'Experiência que aproxima <em>estudo e prática.</em>', programmerDate:'Jan. 2026 — Atual', programmer:'Programador', fullTime:'Tempo integral', labDate:'Jun. 2025 — Dez. 2025', labTech:'Técnico de Laboratório de Informática', internDate:'Mai. 2024 — Abr. 2025', softwareIntern:'Estagiário de Software',
      educationKicker:'03 — Formação acadêmica', educationHeading:'Base técnica para continuar <em>construindo melhor.</em>', softwareEngineering:'Engenharia de Software', industrialAutomation:'Técnico em Automação Industrial',
      projectsKicker:'04 — Projetos selecionados', projectsHeading:'Ideias em processo de <em>virar produto.</em>', viewGithub:'Ver GitHub', original:'Original', adapted:'Adaptada', projectOneTag:'Projeto / 01 · MVP',
      adaptaDescription:'Plataforma web para professores revisarem e adaptarem a apresentação de avaliações escolares em PDF ou DOCX, voltada a estudantes com Autismo (TEA), Dislexia e TDAH. O professor envia a prova, confere a extração, escolhe os apoios, compara o resultado e aprova antes de baixar o PDF.',
      adaptaFeature1:'Extração de questões e revisão manual antes da adaptação', adaptaFeature2:'Comparativo visual entre a versão original e a adaptada', adaptaFeature3:'Ajustes com IA (Gemini) ou apenas por regras de apresentação', adaptaFeature4:'Login de professores, gestão de usuários e documentos privados', viewOnGithub:'Ver no GitHub',
      projectTwoTag:'Projeto / 02', inovaDescription:'Ideia desenvolvida em contexto acadêmico, conectando tecnologia e prevenção auditiva. O projeto ficou entre os 15 melhores projetos do Sul do Estado.', viewProjectContext:'Ver contexto do projeto', moreProjects:'Mais projetos serão adicionados a partir dos repositórios públicos verificados.',
      contactKicker:'Próxima conexão', contactHeading:'Vamos construir algo <em>relevante?</em>', contactLead:'Estou aberto a oportunidades e parcerias para criar soluções claras, bem construídas e úteis para as pessoas.', sendEmail:'Enviar e-mail', footerDescription:'Desenvolvedor Full Stack criando experiências web úteis, consistentes e fáceis de manter.', country:'Brasil', backTop:'Voltar ao topo ↑',
      menuOpen:'Abrir menu', menuClose:'Fechar menu', themeToggle:'Alternar tema claro e escuro', themeDark:'Ativar tema escuro', themeLight:'Ativar tema claro', copied:'Copiado!', copy:'Copiar', copyFail:'Selecione e copie',
      phrases:['Desenvolvedor Full Stack','Focado em .NET e APIs','Apaixonado por interfaces','Aprendendo e evoluindo todo dia']
    },
    en: {
      skip:'Skip to content', navAbout:'About', navStack:'Skills', navExperience:'Experience', navEducation:'Education', navProjects:'Projects', navContact:'Contact me', goodPractices:'Good practices', heroUx:'Responsive UI/UX', solidPrinciples:'SOLID principles', adaptaAudience:'ASD · Dyslexia · ADHD', academicProject:'Academic project', top15:'Top 15 in the southern region',
      rolePrefix:'I am a', heroIntro:'I build web applications and APIs with a focus on clear code, thoughtful user experiences, and solutions that can grow over time.', seeProjects:'View projects', downloadCv:'Download résumé PDF', cvAria:'Open résumé and save it as a PDF',
      aboutKicker:'01 — About me', aboutHeading:'Thoughtful code, clear interfaces, and <em>continuous growth.</em>',
      aboutP1:'I work as a programmer at UGB — Geraldo Di Biase University Center, while studying Software Engineering. My background brings together systems development, IT support, and web interfaces.',
      aboutP2:'My focus is Full Stack development: connecting well-designed user experiences with APIs, data, and organized code. I value good practices, SOLID principles, and solutions that are easy to maintain.', linkedinJourney:'See my experience on LinkedIn',
      stackHeading:'Tools for turning requirements into <em>useful software.</em>', stackLead:'A foundation focused on web systems, data, and API development.', stackBackend:'01 / Back end', applicationsApis:'Applications & APIs', stackData:'02 / Data', dataPersistence:'Thoughtful data persistence', relationalDb:'Relational databases', dataModeling:'Data modeling', reports:'Reports', stackFrontend:'03 / Front end', webInterfaces:'Web interfaces', responsiveDesign:'Responsive design', stackWorkflow:'04 / Workflow', delivery:'Delivery & collaboration', versionControl:'Version control', codeOrganization:'Code organization', workStyle:'<strong>How I work:</strong> good development practices, attention to user experience (UI/UX), readable code, and SOLID principles as a guide for organized solutions that are easier to evolve.',
      experienceKicker:'02 — Professional experience', experienceHeading:'Experience that connects <em>learning and practice.</em>', programmerDate:'Jan. 2026 — Present', programmer:'Programmer', fullTime:'Full time', labDate:'Jun. 2025 — Dec. 2025', labTech:'IT Lab Technician', internDate:'May 2024 — Apr. 2025', softwareIntern:'Software Intern',
      educationKicker:'03 — Education', educationHeading:'A technical foundation to keep <em>building better.</em>', softwareEngineering:'Software Engineering', industrialAutomation:'Industrial Automation Technician',
      projectsKicker:'04 — Selected projects', projectsHeading:'Ideas on their way to <em>becoming products.</em>', viewGithub:'View GitHub', original:'Original', adapted:'Adapted', projectOneTag:'Project / 01 · MVP',
      adaptaDescription:'A web platform that helps teachers review and adapt school assessments in PDF or DOCX for students with Autism (ASD), Dyslexia, and ADHD. Teachers upload an assessment, review extracted questions, choose supports, compare versions, and approve the result before downloading a PDF.',
      adaptaFeature1:'Question extraction and manual review before adaptation', adaptaFeature2:'Visual comparison of the original and adapted versions', adaptaFeature3:'AI-assisted adjustments (Gemini) or presentation rules only', adaptaFeature4:'Teacher sign-in, user management, and private documents', viewOnGithub:'View on GitHub',
      projectTwoTag:'Project / 02', inovaDescription:'An academic project connecting technology with hearing health awareness. The project was selected among the 15 best in the southern region of the state.', viewProjectContext:'Project background', moreProjects:'More projects will be added from verified public repositories.',
      contactKicker:'Let’s connect', contactHeading:'Let’s build something <em>meaningful.</em>', contactLead:'I am open to opportunities and partnerships to create clear, well-built solutions that are useful to people.', sendEmail:'Send an email', footerDescription:'Full Stack developer building useful, consistent, and maintainable web experiences.', country:'Brazil', backTop:'Back to top ↑',
      menuOpen:'Open menu', menuClose:'Close menu', themeToggle:'Switch between light and dark theme', themeDark:'Switch to dark theme', themeLight:'Switch to light theme', copied:'Copied!', copy:'Copy', copyFail:'Select and copy',
      phrases:['Full Stack Developer','Focused on .NET and APIs','Passionate about interfaces','Learning and improving every day']
    }
  };
  let language = document.documentElement.lang === 'en' ? 'en' : 'pt';
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage may be unavailable */ } };
  const applyLanguage = (next) => {
    language = next === 'en' ? 'en' : 'pt';
    const words = translations[language];
    document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
    $$('[data-i18n]').forEach((el) => { const value = words[el.dataset.i18n]; if (value) el.textContent = value; });
    $$('[data-i18n-html]').forEach((el) => { const value = words[el.dataset.i18nHtml]; if (value) el.innerHTML = value; });
    $$('[data-set-language]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.setLanguage === language)));
    $('.language-switch').setAttribute('aria-label', language === 'en' ? 'Choose language' : 'Escolher idioma');
    $('.header-tools').setAttribute('aria-label', language === 'en' ? 'Site preferences' : 'Preferências do site');
    $$('[data-set-language]').forEach((button) => button.setAttribute('aria-label', language === 'en'
      ? (button.dataset.setLanguage === 'en' ? 'Show the site in English' : 'Show the site in Portuguese')
      : (button.dataset.setLanguage === 'en' ? 'Exibir o site em inglês' : 'Exibir o site em português')));
    $('.skip-link').setAttribute('aria-label', words.skip);
    $('.nav').setAttribute('aria-label', language === 'en' ? 'Main navigation' : 'Navegação principal');
    $$('.brand').forEach((brand, index) => brand.setAttribute('aria-label', language === 'en'
      ? (index === 0 ? 'Juan Lopes — home' : 'Back to top')
      : (index === 0 ? 'Juan Lopes — início' : 'Voltar ao início')));
    const cvLink = $('.cv-link');
    cvLink.href = `curriculo.html?lang=${language}`;
    cvLink.setAttribute('aria-label', words.cvAria);
    $('.menu-toggle').setAttribute('aria-label', $('.menu-toggle').getAttribute('aria-expanded') === 'true' ? words.menuClose : words.menuOpen);
    const themeButton = $('.theme-toggle');
    const currentTheme = document.documentElement.dataset.theme;
    themeButton.setAttribute('aria-label', words[currentTheme === 'light' ? 'themeDark' : 'themeLight']);
    themeButton.title = words[currentTheme === 'light' ? 'themeDark' : 'themeLight'];
    document.title = language === 'en' ? 'Juan Lopes Silvério — Full Stack Developer' : 'Juan Lopes Silvério — Desenvolvedor Full Stack';
    $('meta[name="description"]').content = language === 'en' ? 'Portfolio of Juan Lopes Silvério, Full Stack developer focused on .NET, APIs, and web systems.' : 'Portfólio de Juan Lopes Silvério, desenvolvedor Full Stack em formação com foco em .NET, APIs e sistemas web.';
    $('meta[property="og:locale"]').content = language === 'en' ? 'en_US' : 'pt_BR';
    $$('a[href^="mailto:juan.lopes.silverio@gmail.com"]').forEach((link) => {
      link.href = `mailto:juan.lopes.silverio@gmail.com?subject=${encodeURIComponent(language === 'en' ? 'Portfolio contact' : 'Contato pelo portfólio')}`;
    });
    if (typed) typed.textContent = words.phrases[0];
    save('portfolio-language', language);
  };
  $$('[data-set-language]').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.setLanguage)));
  const themeButton = $('.theme-toggle');
  const applyTheme = (theme, persist = true) => {
    document.documentElement.dataset.theme = theme;
    $('meta[name="theme-color"]').content = theme === 'light' ? '#f6f5fb' : '#0d1020';
    themeButton.setAttribute('aria-pressed', String(theme === 'light'));
    themeButton.setAttribute('aria-label', translations[language][theme === 'light' ? 'themeDark' : 'themeLight']);
    themeButton.title = translations[language][theme === 'light' ? 'themeDark' : 'themeLight'];
    if (persist) save('portfolio-theme', theme);
  };
  themeButton?.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'));
  const systemTheme = matchMedia('(prefers-color-scheme: light)');
  systemTheme.addEventListener?.('change', (event) => {
    try { if (!localStorage.getItem('portfolio-theme')) applyTheme(event.matches ? 'light' : 'dark', false); } catch { /* storage may be unavailable */ }
  });
  applyLanguage(language);
  applyTheme(document.documentElement.dataset.theme || (systemTheme.matches ? 'light' : 'dark'), false);

  /* Ano no rodapé */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* Menu mobile */
  const toggle = $('.menu-toggle');
  const nav = $('#nav');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', translations[language][open ? 'menuClose' : 'menuOpen']);
    nav.classList.toggle('open', open);
  };
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !e.target.closest('.header-inner')) setMenu(false);
  });

  /* Header, barra de progresso e linhas do tempo (um único listener de scroll) */
  const header = $('.site-header');
  const bar = $('.progress span');
  const timelines = $$('[data-timeline]');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    timelines.forEach((t) => {
      const r = t.getBoundingClientRect();
      const p = (innerHeight * 0.65 - r.top) / r.height;
      t.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* Revelar ao rolar */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* Link ativo no menu */
  const links = $$('.nav-list a');
  const sections = $$('main section[id]').filter((s) => links.some((l) => l.hash === `#${s.id}`));
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('is-active', l.hash === `#${en.target.id}`));
    }), { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach((s) => so.observe(s));
  }

  /* Digitação alternando funções */
  if (typed && !reduced) {
    const phrases = translations[language].phrases;
    let p = 0, i = phrases[0].length, deleting = true;
    let activeLanguage = language;
    const tick = () => {
      const activePhrases = translations[language].phrases;
      if (activeLanguage !== language) {
        activeLanguage = language;
        p = 0;
        i = activePhrases[0].length;
        deleting = true;
      }
      if (p >= activePhrases.length) p = 0;
      const word = activePhrases[p];
      typed.textContent = word.slice(0, i);
      if (!deleting && i === word.length) { deleting = true; return setTimeout(tick, 2200); }
      if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; return setTimeout(tick, 350); }
      i += deleting ? -1 : 1;
      setTimeout(tick, deleting ? 28 : 65);
    };
    setTimeout(tick, 4500);
  }

  /* Contadores */
  const counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduced) {
    counters.forEach((c) => { c.textContent = '0'; });
    const co = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      co.unobserve(en.target);
      const end = +en.target.dataset.count, t0 = performance.now(), dur = 1400;
      const step = (now) => {
        const k = Math.min((now - t0) / dur, 1);
        en.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  /* Spotlight que segue o mouse nos cards */
  $$('[data-spot]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  if (finePointer && !reduced) {
    /* Inclinação 3D */
    $$('[data-tilt]').forEach((el) => {
      const max = el.classList.contains('skill') ? 5 : 9;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    /* Botões magnéticos */
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 10}px, ${((e.clientY - r.top) / r.height - 0.5) * 8 - 2}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    /* Parallax suave do fundo */
    const blobs = $$('.blob');
    addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      blobs.forEach((b, i) => { b.style.translate = `${x * (i + 1) * -30}px ${y * (i + 1) * -30}px`; });
    }, { passive: true });
  }

  /* Copiar e-mail */
  const copy = $('.copy-mail');
  copy?.addEventListener('click', async () => {
    const hint = $('.copy-hint', copy);
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      hint.textContent = translations[language].copied;
    } catch {
      hint.textContent = translations[language].copyFail;
    }
    copy.classList.add('done');
    setTimeout(() => { hint.textContent = translations[language].copy; copy.classList.remove('done'); }, 2000);
  });
})();
