/* ==========================================================================
   Concept D v2 — Interactive Director's Console (Final Master Candidate)
   Pure Vanilla JS · 60fps 2D Canvas · Zero External Dependencies
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.DADOS || {};
  const MEDIA_PREFIX = './';
  const TARGET_LOCK_COUNT = 8;

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_COARSE = window.matchMedia('(pointer: coarse)').matches;

  const PALETTES = {
    broadcast: [
      [245, 158, 11],  // Warm Amber
      [43, 238, 246],  // Electric Cyan
      [253, 224, 71]   // Soft Gold
    ],
    ai: [
      [43, 238, 246],  // Electric Cyan
      [250, 182, 250], // Pastel Lilac
      [255, 79, 163]   // Hot Pink
    ],
    tech: [
      [52, 211, 153],  // Electric Mint
      [43, 238, 246],  // Electric Cyan
      [125, 211, 252]  // Ice Blue
    ]
  };

  const LANG_STORAGE_KEY = 'runa_portfolio_lang';

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get('lang') || '').toLowerCase();
      if (urlLang === 'pt' || urlLang === 'en') return urlLang;
    } catch (e) {}

    try {
      const saved = (window.localStorage.getItem(LANG_STORAGE_KEY) || '').toLowerCase();
      if (saved === 'pt' || saved === 'en') return saved;
    } catch (e) {}

    const navLangs = (Array.isArray(navigator.languages) && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || 'en'];
    const primary = String(navLangs[0] || 'en').toLowerCase();
    return primary.indexOf('pt') === 0 ? 'pt' : 'en';
  }

  const state = {
    lang: detectInitialLang(),
    prisma: true,
    discipline: 'broadcast',
    activeBroadcastId: 'bandnews-sempre',
    activeAiId: 'quem-ama',
    inspected: new Set(['bandnews-sempre', 'quem-ama', 'runa-suite-reel']),
    activeFlowNode: 0,
    pointer: {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.45,
      tx: window.innerWidth * 0.5,
      ty: window.innerHeight * 0.45,
      active: false
    },
    canvasPtr: {
      x: window.innerWidth * 0.55,
      y: window.innerHeight * 0.45
    },
    orbOffset: { x: 0, y: 0 },
    cursorMode: '',
    frameCount: 0,
    startTime: performance.now(),
    currentColors: PALETTES.broadcast.map(function (c) { return c.slice(); }),
    targetColors: PALETTES.broadcast.map(function (c) { return c.slice(); })
  };

  const UI_COPY = {
    pt: {
      skip: 'Pular para os trabalhos',
      navBroadcast: 'Broadcast',
      navAI: 'IA Generativa',
      navSuite: 'Runa Suite',
      navProfile: 'Trajetória & Contato',
      prismaLabel: 'PRISMA',
      heroTitleHtml: 'Direção audiovisual,<br><span class="prism-text">IA generativa</span> e<br>engenharia de mídia.',
      pillBroadcast: 'Broadcast & Cinema',
      pillAI: 'Generative AI',
      pillTech: 'Creative Tech',
      ctaDecks: 'Explorar Trabalhos',
      ctaCV: 'Currículo (PDF)',
      heroPlayHint: 'CLIQUE PARA REPRODUZIR',
      kickerDecks: '01 // MASTER MONITORS & MEDIA BINS',
      headingDecks: 'Trabalhos por Frente de Produção',
      hudHint: 'Selecione miniaturas nos decks para travar todos os sinais',
      hudUnlocked: 'ALL SIGNALS LOCKED · PRISMA READY',
      deck1Title: 'Broadcast & Comercial',
      deck1Sub: 'Edição multicâmera, ritmo publicitário, pacote gráfico e finalização broadcast',
      deck2Title: 'IA Generativa & Cinema',
      deck2Sub: 'Direção de cenas em IA generativa, consistência de personagem e narrativa digital',
      deck3Title: 'Produtora Runa — Showreel 100% Automatizado',
      deck3Sub: 'Motion programático em 60fps, trilha autoral, masterização EBU R128 e QA visual automatizado',
      binHint: 'CLIQUE PARA CARREGAR',
      playInMonitor: 'REPRODUZIR NO MONITOR',
      btnPlayShowreel: 'Reproduzir Showreel',
      kickerSuite: '02 // DECK 03 · PRODUTORA RUNA & MEDIA ENGINEERING',
      headingSuite: 'Runa Suite & Automação Ponta a Ponta',
      node1Title: 'Direção & Roteiro / IA Generativa',
      node1Sub: 'Beat-Lock 128 BPM · Flow · Veo',
      node2Title: 'Produtora Runa · Motion 60fps',
      node2Sub: 'HTML5 / Canvas / GSAP · Vetorial',
      node3Title: 'Masterização FFmpeg -14 LUFS & QA',
      node3Sub: 'EBU R128 · BT.709 · Auditoria Visual',
      node4Title: 'Entrega Broadcast & Digital',
      node4Sub: 'Band FM · BandPlay · YouTube & Reels',
      productsHeading: 'Produtos Próprios & Código Aberto',
      kickerProfile: '03 // CREDENTIALS, STACK & DIRECT PATCHBAY',
      headingProfile: 'Trajetória, Competências & Contato',
      subExperience: 'EXPERIÊNCIA',
      subEducation: 'FORMAÇÃO',
      subLanguages: 'IDIOMAS',
      subSkills: 'COMPETÊNCIAS & FERRAMENTAS',
      subCerts: 'CERTIFICAÇÕES',
      contactStatus: 'DISPONÍVEL PARA PROJETOS E POSIÇÕES',
      contactHeadline: 'Vamos montar o próximo projeto juntos.',
      padEmail: 'E-MAIL DIRETO',
      padCV: 'CURRÍCULO (PDF)',
      copy: 'COPIAR',
      copied: 'COPIADO ✓',
      backToTop: 'Voltar ao topo ↑',
      profileBase: 'São Paulo, SP · Desde 2019',
      flowStages: [
        {
          tag: 'ESTÁGIO 01 // DIREÇÃO & ROTEIRO / IA GENERATIVA',
          desc: 'Decupagem travada ao beat (128 BPM), direção de cenas em IA generativa (Google Flow / Veo / Gemini), consistência visual e trilha autoral.'
        },
        {
          tag: 'ESTÁGIO 02 // PRODUTORA RUNA · MOTION 60FPS',
          desc: 'Motor de produção audiovisual da Runa Suite: gráficos vetoriais, HUDs e física de movimento em HTML5/Canvas/GSAP capturados quadro a quadro em Full HD 60fps.'
        },
        {
          tag: 'ESTÁGIO 03 // MASTERIZAÇÃO FFMPEG -14 LUFS & QA',
          desc: 'Montagem automatizada em Python e FFmpeg, normalização broadcast EBU R128 (-14 LUFS), cor BT.709 e auditoria visual automatizada de contraste e ritmo.'
        },
        {
          tag: 'ESTÁGIO 04 // ENTREGA BROADCAST & DIGITAL',
          desc: 'Pacotes finais prontos para veiculação em Band FM, BandPlay, YouTube, Instagram Reels e TikTok com versionamento multiplataforma.'
        }
      ]
    },
    en: {
      skip: 'Skip to work',
      navBroadcast: 'Broadcast',
      navAI: 'Generative AI',
      navSuite: 'Runa Suite',
      navProfile: 'Experience & Contact',
      prismaLabel: 'PRISMA',
      heroTitleHtml: 'Audiovisual direction,<br><span class="prism-text">generative AI</span> &amp;<br>media engineering.',
      pillBroadcast: 'Broadcast & Cinema',
      pillAI: 'Generative AI',
      pillTech: 'Creative Tech',
      ctaDecks: 'Explore Work',
      ctaCV: 'Resume / CV (PDF)',
      heroPlayHint: 'CLICK TO PLAY',
      kickerDecks: '01 // MASTER MONITORS & MEDIA BINS',
      headingDecks: 'Work by Production Pillar',
      hudHint: 'Select thumbnails across decks to lock all signals',
      hudUnlocked: 'ALL SIGNALS LOCKED · PRISMA READY',
      deck1Title: 'Broadcast & Commercial',
      deck1Sub: 'Multi-cam editing, commercial pacing, broadcast graphics and finishing',
      deck2Title: 'Generative AI & Cinema',
      deck2Sub: 'Generative AI scene direction, character consistency and digital storytelling',
      deck3Title: 'Produtora Runa — 100% Automated Showreel',
      deck3Sub: '60fps programmatic motion, original score, EBU R128 mastering and automated visual QA',
      binHint: 'CLICK TO LOAD',
      playInMonitor: 'PLAY IN MONITOR',
      btnPlayShowreel: 'Play Showreel',
      kickerSuite: '02 // DECK 03 · PRODUTORA RUNA & MEDIA ENGINEERING',
      headingSuite: 'Runa Suite & End-to-End Automation',
      node1Title: 'Direction & Script / Generative AI',
      node1Sub: 'Beat-Lock 128 BPM · Flow · Veo',
      node2Title: 'Produtora Runa · 60fps Motion',
      node2Sub: 'HTML5 / Canvas / GSAP · Vector',
      node3Title: 'FFmpeg -14 LUFS Mastering & QA',
      node3Sub: 'EBU R128 · BT.709 · Visual Audit',
      node4Title: 'Broadcast & Digital Delivery',
      node4Sub: 'Band FM · BandPlay · YouTube & Reels',
      productsHeading: 'Original Products & Open Source',
      kickerProfile: '03 // CREDENTIALS, STACK & DIRECT PATCHBAY',
      headingProfile: 'Experience, Skills & Contact',
      subExperience: 'EXPERIENCE',
      subEducation: 'EDUCATION',
      subLanguages: 'LANGUAGES',
      subSkills: 'SKILLS & TOOLING',
      subCerts: 'CERTIFICATIONS',
      contactStatus: 'AVAILABLE FOR PROJECTS & ROLES',
      contactHeadline: 'Let us build the next project together.',
      padEmail: 'DIRECT EMAIL',
      padCV: 'RESUME / CV (PDF)',
      copy: 'COPY',
      copied: 'COPIED ✓',
      backToTop: 'Back to top ↑',
      profileBase: 'São Paulo, Brazil · Since 2019',
      flowStages: [
        {
          tag: 'STAGE 01 // DIRECTION & SCRIPT / GENERATIVE AI',
          desc: 'Beat-locked breakdown (128 BPM), generative AI scene direction (Google Flow / Veo / Gemini), visual consistency and original score.'
        },
        {
          tag: 'STAGE 02 // PRODUTORA RUNA · 60FPS MOTION',
          desc: 'Runa Suite audiovisual production engine: vector motion graphics, HUDs and physics rendered frame-by-frame in HTML5/Canvas/GSAP at Full HD 60fps.'
        },
        {
          tag: 'STAGE 03 // FFMPEG -14 LUFS MASTERING & QA',
          desc: 'Automated Python and FFmpeg assembly, EBU R128 (-14 LUFS) broadcast loudness, BT.709 color mastering and automated visual contrast/pacing audit.'
        },
        {
          tag: 'STAGE 04 // BROADCAST & DIGITAL DELIVERY',
          desc: 'Final broadcast-ready masters for Band FM, BandPlay, YouTube, Instagram Reels and TikTok with multi-platform versioning.'
        }
      ]
    }
  };

  function loc(value) {
    if (!value) return '';
    if (typeof value === 'string') return value;
    return value[state.lang] || value.pt || value.en || '';
  }

  function mediaPath(rel) {
    if (!rel) return '';
    if (/^https?:\/\//i.test(rel)) return rel;
    return MEDIA_PREFIX + rel.replace(/^\/+/, '');
  }

  function ytThumb(id, poster) {
    if (poster) return mediaPath(poster);
    if (!id) return '';
    return 'https://i.ytimg.com/vi/' + encodeURIComponent(id) + '/hqdefault.jpg';
  }

  function findProject(id) {
    const list = Array.isArray(DATA.projetos) ? DATA.projetos : [];
    for (let i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  /* ── Build Curated Category Decks ─────────────────────────────────────── */
  function buildDeckCatalogs() {
    const bcIds = ['bandnews-sempre', 'cafe-com-a-brisa', 'lopes', 'evo', 'natura-avon'];
    const broadcastClips = bcIds.map(function (id, index) {
      const p = findProject(id) || {};
      return {
        id: p.id || id,
        ch: 'CH-' + String(index + 1).padStart(2, '0'),
        youtube: p.youtube || '',
        poster: ytThumb(p.youtube, p.poster),
        duracao: p.duracao || '01:00',
        ano: p.ano || '2026',
        cliente: p.cliente || '',
        tipo: p.tipo || '',
        titulo: p.titulo || '',
        feito: p.feito || '',
        problema: p.problema || '',
        ferramentas: p.ferramentas || []
      };
    });

    const qaneTrailer = findProject('quem-ama') || {};
    const micaSteppes = findProject('mica-steppes') || {};
    const vela1979 = findProject('vela-1979') || {};
    const bandFreq = findProject('band-frequencia') || {};
    const bandLg = findProject('bandnews-lgtv') || {};

    const qaneFullEp = {
      id: 'qane-ep-completo',
      ch: 'CH-07',
      youtube: 'AMpjfD5m5Vs',
      poster: ytThumb('AMpjfD5m5Vs'),
      duracao: '04:12',
      ano: '2026',
      cliente: 'Band — Grupo Bandeirantes',
      tipo: { pt: 'Novela Digital · IA Generativa', en: 'Digital Soap Opera · Generative AI' },
      titulo: {
        pt: 'Quem Ama Não Esquece — Episódio Completo',
        en: 'Quem Ama Não Esquece — Full Episode'
      },
      feito: {
        pt: 'Produção audiovisual completa em IA generativa para novela digital da Band: roteiro adaptado, geração de personagens e ambientes consistentes, voz sintetizada em alta fidelidade, montagem, sound design e finalização multiplataforma.',
        en: 'Full generative-AI audiovisual production for Band\'s digital soap opera: adapted script, consistent character and environment generation, high-fidelity synthesized voice, editing, sound design and multi-platform finishing.'
      },
      problema: {
        pt: 'Sustentar continuidade dramática, identidade de elenco e ritmo cinematográfico ao longo de um episódio inteiro gerado por IA para audiência de rádio e TV.',
        en: 'Sustaining dramatic continuity, cast identity and cinematic pacing across a full AI-generated episode for radio and TV audiences.'
      },
      ferramentas: ['Google Flow', 'Veo', 'Nano Banana 3', 'ElevenLabs', 'Premiere', 'After Effects']
    };

    const qaneTools = Array.isArray(qaneTrailer.ferramentas) ? qaneTrailer.ferramentas.slice() : [];
    if (qaneTools.indexOf('Nano Banana 3') === -1) qaneTools.splice(2, 0, 'Nano Banana 3');

    const aiClips = [
      {
        id: qaneTrailer.id || 'quem-ama',
        ch: 'CH-06',
        youtube: qaneTrailer.youtube || 'c7-9kNF8siw',
        poster: ytThumb(qaneTrailer.youtube || 'c7-9kNF8siw', qaneTrailer.poster),
        duracao: qaneTrailer.duracao || '01:18',
        ano: qaneTrailer.ano || '2026',
        cliente: qaneTrailer.cliente || 'Band — Grupo Bandeirantes',
        tipo: qaneTrailer.tipo || { pt: 'Audiovisual + IA', en: 'Audiovisual + AI' },
        titulo: qaneTrailer.titulo || { pt: 'Quem Ama Não Esquece — trailer', en: 'Quem Ama Não Esquece — trailer' },
        feito: qaneTrailer.feito || '',
        problema: qaneTrailer.problema || '',
        ferramentas: qaneTools
      },
      qaneFullEp,
      {
        id: micaSteppes.id || 'mica-steppes',
        ch: 'CH-08',
        youtube: micaSteppes.youtube || 'Sc6OpnhuN0I',
        poster: ytThumb(micaSteppes.youtube || 'Sc6OpnhuN0I', micaSteppes.poster),
        duracao: micaSteppes.duracao || '02:21',
        ano: micaSteppes.ano || '2026',
        cliente: micaSteppes.cliente || 'Produtora Runa · AI Cinema',
        tipo: micaSteppes.tipo || { pt: 'IA Generativa · Sci-Fi 24fps', en: 'Generative AI · 24fps Sci-Fi' },
        titulo: micaSteppes.titulo || { pt: 'Sci-Fi Worldbuilding — Mica Steppes Hazard Survey', en: 'Sci-Fi Worldbuilding — Mica Steppes Hazard Survey' },
        feito: micaSteppes.feito || '',
        problema: micaSteppes.problema || '',
        ferramentas: micaSteppes.ferramentas || []
      },
      {
        id: vela1979.id || 'vela-1979',
        ch: 'CH-09',
        youtube: vela1979.youtube || '3iGcFKB-pcM',
        poster: ytThumb(vela1979.youtube || '3iGcFKB-pcM', vela1979.poster),
        duracao: vela1979.duracao || '02:27',
        ano: vela1979.ano || '2026',
        cliente: vela1979.cliente || 'Produtora Runa · AI Documentary',
        tipo: vela1979.tipo || { pt: 'IA Generativa · Documentário Thriller', en: 'Generative AI · Thriller Documentary' },
        titulo: vela1979.titulo || { pt: 'Dark Historical Thriller — Clarão Duplo: Incidente Vela 1979', en: 'Dark Historical Thriller — Double Flash: 1979 Vela Incident' },
        feito: vela1979.feito || '',
        problema: vela1979.problema || '',
        ferramentas: vela1979.ferramentas || []
      },
      {
        id: bandFreq.id || 'band-frequencia',
        ch: 'CH-10',
        youtube: bandFreq.youtube || '7VRyVxSzFJI',
        poster: ytThumb(bandFreq.youtube || '7VRyVxSzFJI', bandFreq.poster),
        duracao: bandFreq.duracao || '00:11',
        ano: bandFreq.ano || '2026',
        cliente: bandFreq.cliente || 'Band — Grupo Bandeirantes',
        tipo: bandFreq.tipo || { pt: 'Broadcast + IA', en: 'Broadcast + AI' },
        titulo: bandFreq.titulo || { pt: 'Band 107.3 — mudança de frequência', en: 'Band 107.3 — frequency change' },
        feito: bandFreq.feito || '',
        problema: bandFreq.problema || '',
        ferramentas: bandFreq.ferramentas || []
      },
      {
        id: bandLg.id || 'bandnews-lgtv',
        ch: 'CH-11',
        youtube: bandLg.youtube || 'KtACLqqcg38',
        poster: ytThumb(bandLg.youtube || 'KtACLqqcg38', bandLg.poster),
        duracao: bandLg.duracao || '00:10',
        ano: bandLg.ano || '2026',
        cliente: bandLg.cliente || 'Band — Grupo Bandeirantes',
        tipo: bandLg.tipo || { pt: 'IA generativa', en: 'Generative AI' },
        titulo: bandLg.titulo || { pt: 'BandNews FM na LG TV', en: 'BandNews FM on LG TV' },
        feito: bandLg.feito || '',
        problema: bandLg.problema || '',
        ferramentas: bandLg.ferramentas || []
      }
    ];

    return { broadcastClips: broadcastClips, aiClips: aiClips };
  }

  const CATALOGS = buildDeckCatalogs();
  const BC_BY_ID = {};
  const AI_BY_ID = {};
  CATALOGS.broadcastClips.forEach(function (c) { BC_BY_ID[c.id] = c; });
  CATALOGS.aiClips.forEach(function (c) { AI_BY_ID[c.id] = c; });

  /* ── DOM References ───────────────────────────────────────────────────── */
  const els = {
    orbCyan: document.getElementById('orb-cyan'),
    orbPink: document.getElementById('orb-pink'),
    orbLilac: document.getElementById('orb-lilac'),
    cursorReticle: document.getElementById('cursor-reticle'),
    cursorLabel: document.getElementById('cursor-label'),
    smpteCoords: document.getElementById('smpte-coords'),
    smpteTc: document.getElementById('smpte-tc'),
    signalLockBtn: document.getElementById('signal-lock-btn'),
    signalLockText: document.getElementById('signal-lock-text'),
    prismaToggle: document.getElementById('prisma-toggle'),
    langSwitch: document.getElementById('lang-switch'),
    heroTitle: document.getElementById('hero-title'),
    heroSubtitle: document.getElementById('hero-subtitle'),
    heroFacts: document.getElementById('hero-facts'),
    heroReelTrigger: document.getElementById('hero-reel-trigger'),
    heroReelEmbed: document.getElementById('hero-reel-embed'),
    deckModeLabel: document.getElementById('deck-mode-label'),
    signalHud: document.getElementById('signal-hud'),
    signalHudCount: document.getElementById('signal-hud-count'),
    signalHudBar: document.getElementById('signal-hud-bar'),
    signalHudFill: document.getElementById('signal-hud-fill'),
    signalHudStatus: document.getElementById('signal-hud-status'),
    // Broadcast Deck
    bcClient: document.getElementById('bc-client'),
    bcYear: document.getElementById('bc-year'),
    bcDuration: document.getElementById('bc-duration'),
    bcOsdCh: document.getElementById('bc-osd-ch'),
    bcPoster: document.getElementById('bc-poster'),
    bcThumb: document.getElementById('bc-thumb'),
    bcEmbed: document.getElementById('bc-embed'),
    bcTitle: document.getElementById('bc-title'),
    bcRole: document.getElementById('bc-role'),
    bcConstraint: document.getElementById('bc-constraint'),
    bcTools: document.getElementById('bc-tools'),
    bcYtLink: document.getElementById('bc-yt-link'),
    binBroadcast: document.getElementById('bin-broadcast'),
    // AI Deck
    aiClient: document.getElementById('ai-client'),
    aiYear: document.getElementById('ai-year'),
    aiDuration: document.getElementById('ai-duration'),
    aiOsdCh: document.getElementById('ai-osd-ch'),
    aiPoster: document.getElementById('ai-poster'),
    aiThumb: document.getElementById('ai-thumb'),
    aiEmbed: document.getElementById('ai-embed'),
    aiTitle: document.getElementById('ai-title'),
    aiRole: document.getElementById('ai-role'),
    aiConstraint: document.getElementById('ai-constraint'),
    aiTools: document.getElementById('ai-tools'),
    aiYtLink: document.getElementById('ai-yt-link'),
    binAi: document.getElementById('bin-ai'),
    // Suite Deck
    suiteLead: document.getElementById('suite-lead'),
    suitePoster: document.getElementById('suite-poster'),
    suiteEmbed: document.getElementById('suite-embed'),
    suitePlayBtn: document.getElementById('suite-play-btn'),
    suiteReelTitle: document.getElementById('suite-reel-title'),
    suiteReelFeito: document.getElementById('suite-reel-feito'),
    suiteReelProblema: document.getElementById('suite-reel-problema'),
    suiteSteps: document.getElementById('suite-steps'),
    suiteTools: document.getElementById('suite-tools'),
    suiteCards: document.getElementById('suite-cards'),
    flowReadoutTag: document.getElementById('flow-readout-tag'),
    flowReadoutDesc: document.getElementById('flow-readout-desc'),
    // Profile & Contact
    profileName: document.getElementById('profile-name'),
    profileRole: document.getElementById('profile-role'),
    profileBase: document.getElementById('profile-base'),
    profileSummary: document.getElementById('profile-summary'),
    careerList: document.getElementById('career-list'),
    educationList: document.getElementById('education-list'),
    languagesList: document.getElementById('languages-list'),
    skillsColumns: document.getElementById('skills-columns'),
    certsList: document.getElementById('certs-list'),
    contactEmailBtn: document.getElementById('contact-email-btn'),
    contactEmailVal: document.getElementById('contact-email-val'),
    contactEmailStatus: document.getElementById('contact-email-status'),
    contactSlate: document.getElementById('contact-slate')
  };

  /* ── Render Functions ─────────────────────────────────────────────────── */
  function renderAll() {
    const dict = UI_COPY[state.lang];
    document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';
    document.title = state.lang === 'pt'
      ? 'Luiz Otávio Brito Freixo — Produtor e editor audiovisual · IA generativa e automação'
      : 'Luiz Otávio Brito Freixo — Audiovisual Producer & Editor · Generative AI & Automation';

    if (els.langSwitch) {
      els.langSwitch.querySelectorAll('.lang-switch__btn').forEach(function (btn) {
        const isCurrent = btn.getAttribute('data-lang-set') === state.lang;
        btn.setAttribute('aria-pressed', String(isCurrent));
      });
    }

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      const key = node.getAttribute('data-i18n');
      if (dict[key]) node.textContent = dict[key];
    });

    if (els.heroTitle) els.heroTitle.innerHTML = dict.heroTitleHtml;
    if (els.heroSubtitle && DATA.eu) {
      els.heroSubtitle.textContent = loc(DATA.eu.papel) + ' — ' +
        (state.lang === 'pt'
          ? 'da edição multicâmera em broadcast à direção em IA generativa e motion programático em 60fps.'
          : 'from broadcast multi-cam editing to generative AI direction and 60fps programmatic motion.');
    }

    if (els.suiteLead && DATA.automacao) {
      els.suiteLead.textContent = loc(DATA.automacao.subtitulo);
    }

    renderHeroFacts();
    renderMediaBin('broadcast');
    renderMediaBin('ai');
    renderDeckMonitor('broadcast', false);
    renderDeckMonitor('ai', false);
    renderSuiteDeck();
    renderFlowReadout();
    renderSuiteCards();
    renderProfileAndContact();
    renderCredentials();
    updateSignalHud();
  }

  function renderHeroFacts() {
    if (!els.heroFacts || !DATA.eu || !Array.isArray(DATA.eu.fatos)) return;
    els.heroFacts.innerHTML = DATA.eu.fatos.map(function (f) {
      return '<div class="hero-fact"><dt>' + escapeHtml(loc(f.rotulo)) + '</dt><dd>' + escapeHtml(loc(f.valor)) + '</dd></div>';
    }).join('');
  }

  function renderMediaBin(deckKey) {
    const isBc = deckKey === 'broadcast';
    const clips = isBc ? CATALOGS.broadcastClips : CATALOGS.aiClips;
    const activeId = isBc ? state.activeBroadcastId : state.activeAiId;
    const container = isBc ? els.binBroadcast : els.binAi;
    if (!container) return;

    container.innerHTML = clips.map(function (clip) {
      const isActive = clip.id === activeId;
      const isInspected = state.inspected.has(clip.id);
      return (
        '<button type="button" class="bin-item' +
        (isActive ? ' is-active' : '') +
        (isInspected ? ' is-inspected' : '') +
        '" data-bin-deck="' + deckKey +
        '" data-clip-id="' + escapeHtml(clip.id) +
        '" data-cursor="INSPECT">' +
          '<span class="bin-thumb">' +
            '<img src="' + escapeHtml(clip.poster) + '" alt="' + escapeHtml(loc(clip.titulo)) + '">' +
            '<span class="bin-thumb__play" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor"><path d="M3 1.8L10.2 6L3 10.2V1.8Z"/></svg></span>' +
            '<span class="bin-thumb__dur">' + escapeHtml(clip.duracao) + '</span>' +
          '</span>' +
          '<span class="bin-meta">' +
            '<span class="bin-meta__top"><span class="clip-led" aria-hidden="true"></span><span>' + escapeHtml(clip.ch) + ' · ' + escapeHtml(clip.ano) + '</span></span>' +
            '<strong>' + escapeHtml(loc(clip.titulo)) + '</strong>' +
            '<small>' + escapeHtml(clip.cliente) + '</small>' +
          '</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderDeckMonitor(deckKey, autoPlay) {
    const isBc = deckKey === 'broadcast';
    const clip = isBc ? BC_BY_ID[state.activeBroadcastId] : AI_BY_ID[state.activeAiId];
    if (!clip) return;

    const clientEl = isBc ? els.bcClient : els.aiClient;
    const yearEl = isBc ? els.bcYear : els.aiYear;
    const durEl = isBc ? els.bcDuration : els.aiDuration;
    const chEl = isBc ? els.bcOsdCh : els.aiOsdCh;
    const thumbEl = isBc ? els.bcThumb : els.aiThumb;
    const posterEl = isBc ? els.bcPoster : els.aiPoster;
    const embedEl = isBc ? els.bcEmbed : els.aiEmbed;
    const titleEl = isBc ? els.bcTitle : els.aiTitle;
    const roleEl = isBc ? els.bcRole : els.aiRole;
    const constraintEl = isBc ? els.bcConstraint : els.aiConstraint;
    const toolsEl = isBc ? els.bcTools : els.aiTools;
    const ytEl = isBc ? els.bcYtLink : els.aiYtLink;

    clientEl.textContent = clip.cliente;
    yearEl.textContent = clip.ano;
    durEl.textContent = clip.duracao;
    chEl.textContent = clip.ch;
    thumbEl.src = clip.poster;
    thumbEl.alt = loc(clip.titulo);
    titleEl.textContent = loc(clip.titulo);
    roleEl.textContent = loc(clip.feito);
    constraintEl.textContent = loc(clip.problema);
    ytEl.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(clip.youtube);

    toolsEl.innerHTML = (clip.ferramentas || []).map(function (t) {
      return '<span class="tool-tag">' + escapeHtml(loc(t)) + '</span>';
    }).join('');

    if (autoPlay) {
      mountYouTube(embedEl, posterEl, clip.youtube, loc(clip.titulo));
    } else {
      embedEl.hidden = true;
      embedEl.innerHTML = '';
      posterEl.hidden = false;
      if (embedEl.parentElement) embedEl.parentElement.classList.remove('is-playing');
    }

    renderMediaBin(deckKey);
  }

  function renderSuiteDeck() {
    const auto = DATA.automacao || {};
    if (els.suiteReelTitle) els.suiteReelTitle.textContent = loc(auto.titulo);
    if (els.suiteReelFeito) els.suiteReelFeito.textContent = loc(auto.feito);
    if (els.suiteReelProblema) els.suiteReelProblema.textContent = loc(auto.problema);

    if (els.suiteSteps && Array.isArray(auto.etapas)) {
      els.suiteSteps.innerHTML = auto.etapas.map(function (et) {
        return '<li><strong>' + escapeHtml(loc(et.rotulo)) + '</strong><span>' + escapeHtml(loc(et.valor)) + '</span></li>';
      }).join('');
    }

    if (els.suiteTools && Array.isArray(auto.ferramentas)) {
      els.suiteTools.innerHTML = auto.ferramentas.map(function (t) {
        return '<span class="tool-tag">' + escapeHtml(loc(t)) + '</span>';
      }).join('');
    }
  }

  function mountYouTube(embedEl, posterEl, ytId, title) {
    if (!embedEl || !ytId) return;
    const src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0&modestbranding=1';
    embedEl.innerHTML =
      '<iframe src="' + src + '" title="' + escapeHtml(title) +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    embedEl.hidden = false;
    if (posterEl) posterEl.hidden = true;
    if (embedEl.parentElement) embedEl.parentElement.classList.add('is-playing');
    if (els.cursorReticle) els.cursorReticle.classList.add('is-iframe-hidden');
  }

  function updateSignalHud() {
    const count = Math.min(state.inspected.size, TARGET_LOCK_COUNT);
    const pct = Math.round((count / TARGET_LOCK_COUNT) * 100);
    const unlocked = count >= TARGET_LOCK_COUNT;
    const dict = UI_COPY[state.lang];

    els.signalLockText.textContent = count + ' / ' + TARGET_LOCK_COUNT;
    els.signalLockBtn.classList.toggle('is-locked', unlocked);

    els.signalHudCount.textContent = count + ' / ' + TARGET_LOCK_COUNT + ' INSPECTED';
    els.signalHudBar.setAttribute('aria-valuenow', String(count));
    els.signalHudFill.style.width = pct + '%';
    els.signalHud.classList.toggle('is-unlocked', unlocked);
    els.signalHudStatus.textContent = unlocked ? dict.hudUnlocked : dict.hudHint;
  }

  function togglePrisma(force) {
    state.prisma = typeof force === 'boolean' ? force : !state.prisma;
    document.body.classList.toggle('prisma-overdrive', state.prisma);
    els.prismaToggle.setAttribute('aria-pressed', String(state.prisma));
  }

  function renderFlowReadout() {
    const stages = UI_COPY[state.lang].flowStages;
    const stage = stages[state.activeFlowNode] || stages[0];
    els.flowReadoutTag.textContent = stage.tag;
    els.flowReadoutDesc.textContent = stage.desc;

    document.querySelectorAll('.flow-node').forEach(function (btn) {
      const idx = Number(btn.getAttribute('data-node'));
      btn.classList.toggle('is-active', idx === state.activeFlowNode);
    });
  }

  function renderSuiteCards() {
    if (!els.suiteCards || !DATA.automacao || !Array.isArray(DATA.automacao.destaques)) return;
    els.suiteCards.innerHTML = DATA.automacao.destaques.map(function (item) {
      const safeUrl = item.url || 'https://runacast.pages.dev';
      return (
        '<article class="suite-card specular-card">' +
          '<span class="suite-card__tag">' + escapeHtml(loc(item.tag)) + '</span>' +
          '<h4>' + escapeHtml(loc(item.titulo)) + '</h4>' +
          '<p>' + escapeHtml(loc(item.descricao)) + '</p>' +
          '<a class="suite-btn" href="' + escapeHtml(safeUrl) + '" target="_blank" rel="noopener noreferrer" data-magnetic data-cursor="OPEN">' +
            '<span>' + escapeHtml(loc(item.rotuloUrl)) + '</span>' +
            '<span aria-hidden="true">↗</span>' +
          '</a>' +
        '</article>'
      );
    }).join('');
  }

  function renderProfileAndContact() {
    if (DATA.eu) {
      els.profileName.textContent = 'Luiz Otávio Brito Freixo';
      els.profileRole.textContent = loc(DATA.eu.papel);
      els.profileBase.textContent = UI_COPY[state.lang].profileBase;
      const paragraphs = DATA.eu.sobre && DATA.eu.sobre[state.lang];
      if (Array.isArray(paragraphs) && paragraphs.length) {
        els.profileSummary.textContent = paragraphs[0];
      }
    }

    if (els.careerList && Array.isArray(DATA.trajetoria)) {
      els.careerList.innerHTML = DATA.trajetoria.map(function (item) {
        return (
          '<li class="career-item">' +
            '<div><strong>' + escapeHtml(item.onde) + '</strong><span>' + escapeHtml(loc(item.cargo)) + '</span></div>' +
            '<time>' + escapeHtml(loc(item.periodo)) + '</time>' +
          '</li>'
        );
      }).join('');
    }

    if (els.educationList && Array.isArray(DATA.formacao)) {
      els.educationList.innerHTML = DATA.formacao.map(function (ed) {
        return '<li><strong>' + escapeHtml(loc(ed.curso)) + '</strong> · ' + escapeHtml(ed.onde) + ' (' + escapeHtml(loc(ed.periodo)) + ')</li>';
      }).join('');
    }

    if (els.languagesList && Array.isArray(DATA.idiomas)) {
      els.languagesList.innerHTML = DATA.idiomas.map(function (lang) {
        return '<li><strong>' + escapeHtml(loc(lang.nome)) + '</strong> — ' + escapeHtml(loc(lang.nivel)) + '</li>';
      }).join('');
    }

    if (DATA.contato && els.contactSlate) {
      const c = DATA.contato;
      const t = DATA.textos || {};
      els.contactEmailVal.textContent = c.email;
      els.contactEmailStatus.textContent = UI_COPY[state.lang].copy;
      els.contactSlate.innerHTML =
        '<div><dt>' + escapeHtml(loc(t.lbVinculo) || 'Vínculo') + '</dt><dd>' + escapeHtml(loc(c.vinculo)) + '</dd></div>' +
        '<div><dt>' + escapeHtml(loc(t.lbResposta) || 'Resposta') + '</dt><dd>' + escapeHtml(loc(c.resposta)) + '</dd></div>' +
        '<div><dt>' + escapeHtml(loc(t.lbOrigem) || 'Origem') + '</dt><dd>' + escapeHtml(loc(c.origem)) + '</dd></div>';
    }
  }

  function renderCredentials() {
    // 3 grouped skill columns matching dados.js
    if (els.skillsColumns && Array.isArray(DATA.ferramentas)) {
      const postBroadcast = {
        titulo: state.lang === 'pt' ? 'Pós-Produção & Broadcast' : 'Post-Production & Broadcast',
        itens: []
      };
      const genAi = {
        titulo: state.lang === 'pt' ? 'IA Generativa' : 'Generative AI',
        itens: []
      };
      const engAuto = {
        titulo: state.lang === 'pt' ? 'Engenharia & Automação' : 'Engineering & Automation',
        itens: []
      };

      DATA.ferramentas.forEach(function (grp, idx) {
        const list = (grp.itens || []).map(function (i) { return loc(i); });
        if (idx === 0 || idx === 3) postBroadcast.itens = postBroadcast.itens.concat(list);
        else if (idx === 1) {
          if (list.indexOf('Nano Banana 3') === -1) list.splice(1, 0, 'Nano Banana 3');
          genAi.itens = genAi.itens.concat(list);
        } else engAuto.itens = engAuto.itens.concat(list);
      });

      const columns = [postBroadcast, genAi, engAuto];
      els.skillsColumns.innerHTML = columns.map(function (col) {
        return (
          '<div class="skill-group">' +
            '<h5>' + escapeHtml(col.titulo) + '</h5>' +
            '<ul>' + col.itens.map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join('') + '</ul>' +
          '</div>'
        );
      }).join('');
    }

    // Key curated certifications (FIAP + DIO/Microsoft + Alura)
    if (els.certsList && Array.isArray(DATA.certificacoes)) {
      const curatedIndices = [8, 9, 11, 1, 0, 2, 4, 6, 15, 14];
      const selected = curatedIndices
        .map(function (i) { return DATA.certificacoes[i]; })
        .filter(Boolean);

      els.certsList.innerHTML = selected.map(function (cert) {
        return (
          '<li>' +
            '<strong>' + escapeHtml(loc(cert.nome)) + '</strong>' +
            '<span>' + escapeHtml(cert.onde) + '</span>' +
          '</li>'
        );
      }).join('');
    }
  }

  /* ── Smooth Discipline Palette Shift (NO Harsh Frequency Stretch!) ────── */
  const DISCIPLINE_LABELS = {
    broadcast: 'SIGNAL // BROADCAST & CINEMA',
    ai:        'SIGNAL // GENERATIVE AI SYNTH',
    tech:      'SIGNAL // CREATIVE TECH & CODE'
  };

  function setDiscipline(mode) {
    if (!PALETTES[mode]) return;
    state.discipline = mode;
    state.targetColors = PALETTES[mode].map(function (c) { return c.slice(); });
    if (els.deckModeLabel) els.deckModeLabel.textContent = DISCIPLINE_LABELS[mode];

    document.querySelectorAll('.discipline-pill').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-mode') === mode);
    });
  }

  /* ── Event Wiring ─────────────────────────────────────────────────────── */
  function bindEvents() {
    // Discipline pills: hover shifts canvas palette smoothly; click scrolls to target deck
    document.querySelectorAll('.discipline-pill').forEach(function (btn) {
      const mode = btn.getAttribute('data-mode');
      const jump = btn.getAttribute('data-jump');
      btn.addEventListener('mouseenter', function () { setDiscipline(mode); });
      btn.addEventListener('focus', function () { setDiscipline(mode); });
      btn.addEventListener('click', function () {
        setDiscipline(mode);
        const target = jump ? document.querySelector(jump) : null;
        if (target) {
          target.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });

    // Hero Demo Reel plays directly inside the Hero Monitor
    if (els.heroReelTrigger) {
      els.heroReelTrigger.addEventListener('click', function () {
        const reel = DATA.reel || {};
        state.inspected.add('demo-reel');
        updateSignalHud();
        mountYouTube(els.heroReelEmbed, els.heroReelTrigger, reel.youtube || 'ABMCvuIdUAA', 'Demo Reel 2026');
      });
    }

    // Broadcast & AI Monitor play triggers
    function bindMonitorPlay(posterEl, deckKey) {
      if (!posterEl) return;
      function trigger() {
        renderDeckMonitor(deckKey, true);
      }
      posterEl.addEventListener('click', trigger);
      posterEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    }
    bindMonitorPlay(els.bcPoster, 'broadcast');
    bindMonitorPlay(els.aiPoster, 'ai');

    // Suite Showreel play triggers
    function playSuiteReel() {
      const auto = DATA.automacao || {};
      state.inspected.add('runa-suite-reel');
      updateSignalHud();
      mountYouTube(els.suiteEmbed, els.suitePoster, auto.youtube || 'PkWnTRz1NCU', loc(auto.titulo));
    }
    if (els.suitePoster) {
      els.suitePoster.addEventListener('click', playSuiteReel);
      els.suitePoster.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playSuiteReel();
        }
      });
    }
    if (els.suitePlayBtn) els.suitePlayBtn.addEventListener('click', playSuiteReel);

    // Media Bin click delegation (Broadcast & AI)
    function bindMediaBin(binEl, deckKey) {
      if (!binEl) return;
      binEl.addEventListener('click', function (e) {
        const btn = e.target.closest('.bin-item[data-clip-id]');
        if (!btn) return;
        const clipId = btn.getAttribute('data-clip-id');
        if (deckKey === 'broadcast') state.activeBroadcastId = clipId;
        else state.activeAiId = clipId;
        state.inspected.add(clipId);
        renderDeckMonitor(deckKey, false);
        updateSignalHud();
      });
    }
    bindMediaBin(els.binBroadcast, 'broadcast');
    bindMediaBin(els.binAi, 'ai');

    // Signal Lock header button -> scroll to decks
    if (els.signalLockBtn) {
      els.signalLockBtn.addEventListener('click', function () {
        document.getElementById('decks-section').scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
      });
    }

    // Prisma Overdrive & Segmented PT | EN Language Switch
    if (els.prismaToggle) els.prismaToggle.addEventListener('click', function () { togglePrisma(); });

    function setLang(nextLang, persist) {
      if (nextLang !== 'pt' && nextLang !== 'en') return;
      state.lang = nextLang;
      if (persist) {
        try { window.localStorage.setItem(LANG_STORAGE_KEY, nextLang); } catch (e) {}
      }
      renderAll();
      refreshSpecularCards();
    }

    function toggleLang() {
      setLang(state.lang === 'pt' ? 'en' : 'pt', true);
    }

    if (els.langSwitch) {
      els.langSwitch.addEventListener('click', function (e) {
        const btn = e.target.closest('.lang-switch__btn[data-lang-set]');
        if (!btn) return;
        setLang(btn.getAttribute('data-lang-set'), true);
      });
    }

    // Produtora Runa Signal-Flow nodes
    document.querySelectorAll('.flow-node').forEach(function (node) {
      const idx = Number(node.getAttribute('data-node'));
      node.addEventListener('mouseenter', function () {
        state.activeFlowNode = idx;
        renderFlowReadout();
      });
      node.addEventListener('click', function () {
        state.activeFlowNode = idx;
        renderFlowReadout();
      });
    });

    // High-Contrast Copy-Email Button
    if (els.contactEmailBtn) {
      els.contactEmailBtn.addEventListener('click', function () {
        const email = (DATA.contato && DATA.contato.email) || 'luiz.otavdm@gmail.com';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).catch(function () {});
        }
        els.contactEmailBtn.classList.add('is-copied');
        els.contactEmailStatus.textContent = UI_COPY[state.lang].copied;
        setTimeout(function () {
          els.contactEmailBtn.classList.remove('is-copied');
          els.contactEmailStatus.textContent = UI_COPY[state.lang].copy;
        }, 2200);
      });
    }

    // Global Keyboard Shortcuts (P = Prisma, L = PT/EN)
    window.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'p' || e.key === 'P') {
        togglePrisma();
      } else if (e.key === 'l' || e.key === 'L') {
        toggleLang();
      }
    });

    // Global Pointer Tracking (Custom Reticle + Specular Cards + Magnetic Pull)
    if (!IS_COARSE && !REDUCED_MOTION) {
      document.body.classList.add('has-custom-cursor');

      window.addEventListener('mousemove', function (e) {
        state.pointer.tx = e.clientX;
        state.pointer.ty = e.clientY;
        state.pointer.active = true;

        const overPlaying = Boolean(e.target && e.target.closest && e.target.closest('.is-playing'));
        els.cursorReticle.classList.toggle('is-iframe-hidden', overPlaying);
        els.cursorReticle.classList.add('is-visible');

        const cursorEl = overPlaying ? null : e.target.closest('[data-cursor]');
        const mode = cursorEl ? cursorEl.getAttribute('data-cursor') : '';
        if (mode !== state.cursorMode) {
          state.cursorMode = mode;
          if (mode) {
            els.cursorReticle.setAttribute('data-state', mode);
            els.cursorLabel.textContent = mode;
          } else {
            els.cursorReticle.removeAttribute('data-state');
            els.cursorLabel.textContent = '';
          }
        }
      }, { passive: true });

      window.addEventListener('blur', function () {
        els.cursorReticle.classList.add('is-iframe-hidden');
      });

      document.addEventListener('mouseleave', function () {
        els.cursorReticle.classList.remove('is-visible');
      });

      document.addEventListener('mousemove', function (e) {
        const mag = e.target.closest('[data-magnetic]');
        if (!mag) return;
        const r = mag.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width * 0.5)) * 0.14;
        const dy = (e.clientY - (r.top + r.height * 0.5)) * 0.16;
        mag.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
      }, { passive: true });

      document.addEventListener('mouseout', function (e) {
        const mag = e.target.closest('[data-magnetic]');
        if (mag && !mag.contains(e.relatedTarget)) {
          mag.style.transform = '';
        }
      }, { passive: true });
    }
  }

  /* ── Canvas 1: Smooth Damped Fluid Prismatic Signal Field (ZERO Jump!) ── */
  const heroCanvas = document.getElementById('signal-canvas');
  const heroCtx = heroCanvas ? heroCanvas.getContext('2d') : null;
  let heroW = 0;
  let heroH = 0;

  function resizeHeroCanvas() {
    if (!heroCanvas || !heroCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = heroCanvas.parentElement.getBoundingClientRect();
    heroW = rect.width;
    heroH = rect.height;
    heroCanvas.width = Math.max(1, Math.floor(heroW * dpr));
    heroCanvas.height = Math.max(1, Math.floor(heroH * dpr));
    heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawHeroSignalField(timeSec) {
    if (!heroCtx || heroW === 0 || heroH === 0) return;

    // Heavily damped fluid cursor position for silky organic wave drift
    state.canvasPtr.x += (state.pointer.x - state.canvasPtr.x) * 0.045;
    state.canvasPtr.y += (state.pointer.y - state.canvasPtr.y) * 0.045;

    // Smoothly interpolate the 3 RGB ribbon colors on discipline hover (no harsh stretch!)
    for (let c = 0; c < 3; c++) {
      for (let ch = 0; ch < 3; ch++) {
        state.currentColors[c][ch] += (state.targetColors[c][ch] - state.currentColors[c][ch]) * 0.04;
      }
    }

    const mx = state.canvasPtr.x;
    const my = state.canvasPtr.y;
    const overdrive = state.prisma ? 1.18 : 0.92;

    heroCtx.clearRect(0, 0, heroW, heroH);

    // Gentle cursor-following prismatic focal glow
    const gx = state.pointer.active ? mx : heroW * 0.6;
    const gy = state.pointer.active ? my : heroH * 0.45;
    const c0 = state.currentColors[0];
    const c2 = state.currentColors[2];
    const grad = heroCtx.createRadialGradient(gx, gy, 0, gx, gy, 360);
    grad.addColorStop(0, 'rgba(' + Math.round(c0[0]) + ',' + Math.round(c0[1]) + ',' + Math.round(c0[2]) + ',' + (state.prisma ? 0.14 : 0.09) + ')');
    grad.addColorStop(0.5, 'rgba(' + Math.round(c2[0]) + ',' + Math.round(c2[1]) + ',' + Math.round(c2[2]) + ',0.045)');
    grad.addColorStop(1, 'rgba(6, 7, 13, 0)');
    heroCtx.fillStyle = grad;
    heroCtx.fillRect(0, 0, heroW, heroH);

    const channels = [
      { rgb: state.currentColors[0], alpha: 0.5 * overdrive, offset: -12, phase: 0.0 },
      { rgb: state.currentColors[1], alpha: 0.42 * overdrive, offset: 0, phase: 0.7 },
      { rgb: state.currentColors[2], alpha: 0.46 * overdrive, offset: 12, phase: 1.4 }
    ];

    const ribbonCount = 5;
    const freqBase = 0.0038;
    const ampBase = 30;
    const sigma2 = 2 * 240 * 240; // Broad smooth Gaussian radius (zero sudden snap)

    for (let r = 0; r < ribbonCount; r++) {
      const baseY = heroH * (0.22 + r * 0.145);
      for (let c = 0; c < channels.length; c++) {
        const ch = channels[c];
        heroCtx.beginPath();
        heroCtx.strokeStyle =
          'rgba(' + Math.round(ch.rgb[0]) + ',' + Math.round(ch.rgb[1]) + ',' + Math.round(ch.rgb[2]) + ',' + Math.min(0.75, ch.alpha).toFixed(3) + ')';
        heroCtx.lineWidth = r === 2 ? 1.7 : 1.05;

        for (let x = 0; x <= heroW; x += 20) {
          const dx = x - mx;
          const dy = baseY - my;
          // Continuous C-infinity Gaussian drift: smoothly passes through 0 when dy = 0 (ZERO jump!)
          const gauss = Math.exp(-(dx * dx + dy * dy) / sigma2);
          const fluidDrift = dy * gauss * 0.16;

          const wave =
            Math.sin(x * freqBase + timeSec * (0.85 + r * 0.12) + ch.phase + r) * ampBase +
            Math.cos(x * freqBase * 1.7 - timeSec * 0.55 + r * 0.8) * (ampBase * 0.34);

          const y = baseY + ch.offset + wave + fluidDrift;
          if (x === 0) heroCtx.moveTo(x, y);
          else heroCtx.lineTo(x, y);
        }
        heroCtx.stroke();
      }
    }
  }

  /* ── Canvas 2: Produtora Runa Signal-Flow Bus ─────────────────────────── */
  const flowCanvas = document.getElementById('flow-canvas');
  const flowCtx = flowCanvas ? flowCanvas.getContext('2d') : null;
  let flowW = 0;
  let flowH = 0;

  function resizeFlowCanvas() {
    if (!flowCanvas || !flowCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = flowCanvas.parentElement.getBoundingClientRect();
    flowW = rect.width;
    flowH = rect.height;
    flowCanvas.width = Math.max(1, Math.floor(flowW * dpr));
    flowCanvas.height = Math.max(1, Math.floor(flowH * dpr));
    flowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawSignalFlow(timeSec) {
    if (!flowCtx || flowW === 0 || flowH === 0) return;
    flowCtx.clearRect(0, 0, flowW, flowH);

    const nodes = document.querySelectorAll('#flow-nodes .flow-node');
    if (nodes.length < 2) return;

    const parentRect = flowCanvas.parentElement.getBoundingClientRect();
    const centers = [];
    nodes.forEach(function (n) {
      const r = n.getBoundingClientRect();
      centers.push({
        x: r.left - parentRect.left + r.width * 0.5,
        y: r.top - parentRect.top + r.height * 0.5
      });
    });

    const colors = ['#2BEEF6', '#FAB6FA', '#FF4FA3', '#34D399'];

    for (let i = 0; i < centers.length - 1; i++) {
      const a = centers[i];
      const b = centers[i + 1];
      const isLit = i <= state.activeFlowNode || state.prisma;

      flowCtx.beginPath();
      flowCtx.moveTo(a.x, a.y);
      const midX = (a.x + b.x) * 0.5;
      flowCtx.bezierCurveTo(midX, a.y, midX, b.y, b.x, b.y);
      flowCtx.strokeStyle = isLit ? 'rgba(43, 238, 246, 0.38)' : 'rgba(248, 250, 252, 0.09)';
      flowCtx.lineWidth = isLit ? 2 : 1.2;
      flowCtx.stroke();

      const speed = state.prisma ? 0.55 : 0.36;
      const t = (timeSec * speed + i * 0.27) % 1;
      const px = cubicAt(a.x, midX, midX, b.x, t);
      const py = cubicAt(a.y, a.y, b.y, b.y, t);

      flowCtx.beginPath();
      flowCtx.arc(px, py, isLit ? 4.2 : 3, 0, Math.PI * 2);
      flowCtx.fillStyle = colors[i % colors.length];
      flowCtx.shadowColor = colors[i % colors.length];
      flowCtx.shadowBlur = 12;
      flowCtx.fill();
      flowCtx.shadowBlur = 0;
    }
  }

  function cubicAt(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
  }

  /* ── Specular Card Lighting (Batched in rAF) ──────────────────────────── */
  let specularCards = [];
  function refreshSpecularCards() {
    specularCards = Array.prototype.slice.call(document.querySelectorAll('.specular-card'));
  }

  function updateSpecularLighting() {
    if (IS_COARSE || REDUCED_MOTION || !state.pointer.active) return;
    const px = state.pointer.x;
    const py = state.pointer.y;

    for (let i = 0; i < specularCards.length; i++) {
      const card = specularCards[i];
      const r = card.getBoundingClientRect();
      if (r.bottom < -120 || r.top > window.innerHeight + 120) continue;
      const near =
        px >= r.left - 140 && px <= r.right + 140 &&
        py >= r.top - 140 && py <= r.bottom + 140;

      if (near) {
        card.style.setProperty('--mx', (px - r.left).toFixed(1) + 'px');
        card.style.setProperty('--my', (py - r.top).toFixed(1) + 'px');
        card.style.setProperty('--m-op', '1');
      } else {
        card.style.setProperty('--m-op', '0');
      }
    }
  }

  /* ── Single 60fps rAF Loop ────────────────────────────────────────────── */
  function tick(now) {
    const timeSec = (now - state.startTime) * 0.001;

    // 1. Lerp magnetic pointer reticle + gentle RGB split
    const vx = state.pointer.tx - state.pointer.x;
    const vy = state.pointer.ty - state.pointer.y;
    state.pointer.x += vx * 0.2;
    state.pointer.y += vy * 0.2;

    if (!IS_COARSE && !REDUCED_MOTION) {
      const rgbX = Math.max(-2.6, Math.min(2.6, vx * 0.032 + (state.prisma ? 1.15 : 0.6)));
      const rgbY = Math.max(-1.6, Math.min(1.6, vy * 0.022));
      document.documentElement.style.setProperty('--rgb-x', rgbX.toFixed(2) + 'px');
      document.documentElement.style.setProperty('--rgb-y', rgbY.toFixed(2) + 'px');

      // Clearly visible smooth Lissajous orbital drift + gentle mouse parallax on ambient orbs
      const targetOrbX = ((state.pointer.x / Math.max(1, window.innerWidth)) - 0.5) * -36;
      const targetOrbY = ((state.pointer.y / Math.max(1, window.innerHeight)) - 0.5) * -28;
      state.orbOffset.x += (targetOrbX - state.orbOffset.x) * 0.04;
      state.orbOffset.y += (targetOrbY - state.orbOffset.y) * 0.04;

      if (els.orbCyan) {
        const ox = Math.sin(timeSec * 0.42) * 140 + state.orbOffset.x;
        const oy = Math.cos(timeSec * 0.31) * 105 + state.orbOffset.y;
        els.orbCyan.style.transform = 'translate3d(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px,0)';
      }
      if (els.orbPink) {
        const ox = Math.cos(timeSec * 0.36) * 150 - state.orbOffset.x * 0.85;
        const oy = Math.sin(timeSec * 0.46) * 115 - state.orbOffset.y * 0.85;
        els.orbPink.style.transform = 'translate3d(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px,0)';
      }
      if (els.orbLilac) {
        const ox = Math.sin(timeSec * 0.52 + 1.4) * 120 + state.orbOffset.x * 0.6;
        const oy = Math.cos(timeSec * 0.38 + 0.8) * 95 + state.orbOffset.y * 0.6;
        els.orbLilac.style.transform = 'translate3d(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px,0)';
      }
    }

    if (!IS_COARSE && !REDUCED_MOTION && els.cursorReticle) {
      els.cursorReticle.style.transform =
        'translate3d(' + state.pointer.x.toFixed(1) + 'px,' + state.pointer.y.toFixed(1) + 'px,0)';
    }

    // 2. SMPTE coordinates & live 24fps timecode
    state.frameCount++;
    if (state.frameCount % 3 === 0) {
      if (els.smpteCoords) {
        const cx = String(Math.max(0, Math.round(state.pointer.x))).padStart(4, '0');
        const cy = String(Math.max(0, Math.round(state.pointer.y))).padStart(4, '0');
        els.smpteCoords.textContent = 'X ' + cx + ' · Y ' + cy;
      }
      if (els.smpteTc) {
        const totalFrames = Math.floor(timeSec * 24);
        const h = Math.floor(totalFrames / (3600 * 24)) % 24;
        const m = Math.floor(totalFrames / (60 * 24)) % 60;
        const s = Math.floor(totalFrames / 24) % 60;
        const f = totalFrames % 24;
        els.smpteTc.textContent =
          String(h).padStart(2, '0') + ':' +
          String(m).padStart(2, '0') + ':' +
          String(s).padStart(2, '0') + ':' +
          String(f).padStart(2, '0');
      }
    }

    // 3. Specular rim lighting
    updateSpecularLighting();

    // 4. Render 2D canvases
    drawHeroSignalField(timeSec);
    drawSignalFlow(timeSec);

    if (!REDUCED_MOTION) {
      requestAnimationFrame(tick);
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ── Init ─────────────────────────────────────────────────────────────── */
  function init() {
    renderAll();
    refreshSpecularCards();
    bindEvents();
    resizeHeroCanvas();
    resizeFlowCanvas();

    window.addEventListener('resize', function () {
      resizeHeroCanvas();
      resizeFlowCanvas();
      if (REDUCED_MOTION) {
        drawHeroSignalField(1.2);
        drawSignalFlow(1.2);
      }
    }, { passive: true });

    if (REDUCED_MOTION) {
      drawHeroSignalField(1.2);
      drawSignalFlow(1.2);
    } else {
      requestAnimationFrame(tick);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
