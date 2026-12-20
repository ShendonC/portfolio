/* ─────────────────────────────────────────────────────────────────────────
   dados.js — ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR.

   Para adicionar um projeto: copie um bloco de `projetos`, cole, troque os
   valores. Salve, `git push`, pronto.

   Todo texto tem duas versões: pt (português) e en (inglês).
   Se você deixar `en` vazio, o site mostra o português nos dois idiomas.
   ───────────────────────────────────────────────────────────────────────── */

window.DADOS = {

  /* ══ PALETA POR SEÇÃO ════════════════════════════════════════════════
     Cada bloco do site tem uma cor fixa. A página inteira migra para ela
     com um segundo de transição quando você entra na seção.

     Os valores são as seis referências reais das barras SMPTE 75% — as
     mesmas do vectorscope. Troque se quiser, mas o fundo é misturado a
     partir daí: cor muito clara aqui come o contraste do texto.

     `base` é opcional: o grafite de onde a mistura parte. Sem ele o
     padrão é #15181d. Use um valor mais escuro quando a seção existir
     para ser assistida, como Trabalhos.                                  */
  paletas: {
    topo:          { cor: '',         nome: { pt: 'Console',       en: 'Console' } },
    // sala escura: o trabalho é para ser assistido, então o chão afunda
    trabalhos:     { cor: '#B410B4',  base: '#0B0D11',
                     nome: { pt: 'Trabalhos',     en: 'Work' } },
    automacao:     { cor: '#B4B410',  base: '#06070D',
                     nome: { pt: 'Automação',     en: 'Automation' } },
    sobre:         { cor: '#10B410',  nome: { pt: 'Sobre',         en: 'About' } },
    qualificacoes: { cor: '#10B4B4',  nome: { pt: 'Qualificações', en: 'Qualifications' } },
    contato:       { cor: '#B41010',  nome: { pt: 'Contato',       en: 'Contact' } }
  },

  /* ══ VOCÊ ════════════════════════════════════════════════════════════ */
  eu: {
    nome: 'Luiz Otavio Brito Freixo',
    papel: {
      pt: 'Produtor e editor audiovisual · IA generativa e automação',
      en: 'Audiovisual producer & editor · Generative AI & automation'
    },
    // Foto de perfil. Coloque o arquivo em midia/ e aponte aqui.
    retrato: 'midia/retrato.jpg',

    // Os quatro fatos que aparecem na primeira dobra, ao lado do reel.
    fatos: [
      { rotulo: { pt: 'Base',    en: 'Based in' },    valor: { pt: 'São Paulo, SP', en: 'São Paulo, Brazil' } },
      { rotulo: { pt: 'Desde',   en: 'Since' },       valor: { pt: '2019',          en: '2019' } },
      { rotulo: { pt: 'Hoje',    en: 'Currently' },   valor: { pt: 'micro1 (EUA) · Band', en: 'micro1 (US) · Band' } },
      { rotulo: { pt: 'Foco',    en: 'Focus' },       valor: { pt: 'IA generativa e automação', en: 'Generative AI & automation' } }
    ],

    sobre: {
      pt: [
        'Sete anos produzindo e editando — broadcast, treinamento offshore para plataforma de petróleo, institucional e conteúdo social. Comecei em multimídia em Santos, passei por transmissão ao vivo, e nos últimos anos a maior parte do meu trabalho virou pipeline: montar o caminho inteiro de uma peça, do roteiro à entrega, em vez de só cortar o material que chega pronto.',
        'Atualmente atuo na micro1 (EUA, remoto) no pós-treinamento e alinhamento de modelos generativos de vídeo de fronteira — calibrando saídas multimodais e diagnosticando continuidade temporal, física de movimento, iluminação, color grading e sincronia audiovisual. Na Band construí um fluxo de produção 100% em IA generativa para novela digital — roteiro com LLM, avatares e ambientes gerados, voz sintetizada em alta fidelidade — e adaptei "Quem Ama Não Esquece" para Instagram, TikTok, YouTube e BandPlay. Na Band FM 96.1 também atuo como editor oficial e responsável pela pós-produção ponta a ponta do programa "Café com a Brisa", conduzindo identidade visual, pacote gráfico/motion, edição multicâmera, color grading, mixagem e desdobramentos em Reels a partir do material bruto de estúdio. Antes disso, na Darkroom (EUA), produzi conteúdo audiovisual em IA de alta fidelidade com engenharia de prompt e consistência de personagem. Não trato IA como novidade de portfólio: é ferramenta de produção, e entra onde resolve prazo ou escala.',
        'Com base técnica em Mecatrônica e 7+ anos em produção audiovisual, formalizo Ciência da Computação na FIAP enquanto desenvolvo pipelines de automação em Python, FFmpeg, ComfyUI, motion graphics programático, agentes de IA e produtos próprios como o RunaCast — plataforma P2P WebRTC de compartilhamento de tela em 1440p/60fps com plugin nativo para Discord, auxiliares nativos em Rust de áudio (WASAPI/PipeWire) e vídeo zero-copy (NVENC/HEVC e VA-API) e sinalização serverless em Cloudflare Workers (código aberto em github.com/ShendonC). Além de acelerar a pós-produção comercial, estruturei canais digitais com operação 100% automatizada — da pré-produção e roteiro à edição, finalização e publicação — que ultrapassaram meio milhão de visualizações orgânicas no primeiro mês. Se uma etapa se repete trezentas vezes, ela vira código.'
      ],
      en: [
        'Seven years producing and editing — broadcast, offshore oil-platform safety training, corporate and social content. I started in multimedia in Santos, spent time on live streaming, and over the last few years most of my work has become pipeline work: building the whole path of a piece, from script to delivery, rather than only cutting footage that arrives finished.',
        'Currently at micro1 (US, remote), I contribute to the post-training and alignment lifecycle of frontier generative video AI models — executing comparative preference evaluations and diagnosing temporal continuity, motion physics, lighting, color grading, and audio-visual sync. At Band I built a fully generative-AI production workflow for digital soap operas — LLM-written scripts, generated avatars and environments, high-fidelity synthesized voice — and adapted the show "Quem Ama Não Esquece" for Instagram, TikTok, YouTube and BandPlay. On Band FM 96.1 I also serve as Official Editor & End-to-End Post-Production Lead for "Café com a Brisa", owning brand identity, custom broadcast motion package, multi-cam editing, color grading, audio mastering, and 9:16 Reels deliverables from raw studio footage. Previously, at Darkroom (US), I produced high-fidelity AI-generated audiovisual content applying prompt engineering and character consistency pipelines. I don\'t treat AI as a portfolio novelty: it is a production tool, and it goes where it solves a deadline or a scale problem.',
        'Backed by a technical foundation in Mechatronics and 7+ years in audiovisual production, I am formalizing a B.Sc. in Computer Science at FIAP while shipping production Python, FFmpeg, ComfyUI, programmatic motion, agentic AI pipelines, and original products like RunaCast — a 1440p/60fps P2P WebRTC screen-sharing and watch-party platform with a native Discord plugin, native Rust helpers for audio (WASAPI/PipeWire) and zero-copy video (NVENC/HEVC & VA-API), and serverless Cloudflare Workers signaling (open-source tooling at github.com/ShendonC). Beyond accelerating commercial post-production, I architected fully automated digital channels — running end to end from pre-production and scripting to editing, finishing, and publishing — that passed half a million organic views in their first month. If a stage repeats three hundred times, it becomes code.'
      ]
    }
  },

  /* ══ SHOWREEL ════════════════════════════════════════════════════════
     `youtube` = só o ID do vídeo. Ex: para
     youtube.com/watch?v=dQw4w9WgXcQ  →  youtube: 'dQw4w9WgXcQ'
     Deixe '' enquanto não subir — o site mostra um estado de espera limpo.
     `poster` é opcional: sem ele, a capa vem do próprio YouTube.
     `cor` é opcional: 3 hex medidos da sua imagem (sombra, médio, alta luz).
     Sem `cor`, o site mede a capa sozinho.                                */
  reel: {
    youtube: 'ABMCvuIdUAA',
    poster: 'midia/capa-reel.jpg',
    titulo:   { pt: 'Demo Reel',      en: 'Demo Reel' },
    duracao:  '00:57',
    ano:      '2026',
  },

  /* ══ SHOWREEL — MOTION PONTA A PONTA 100% AUTOMATIZADO ═══════════════
     Área dedicada destacando a geração programática de motion graphics e
     finalização audiovisual ponta a ponta via código.                     */
  automacao: {
    youtube: 'PkWnTRz1NCU',
    poster: 'midia/capa-automacao.jpg',
    duracao: '01:26',
    ano: '2026',
    titulo: {
      pt: 'Showreel — Motion Ponta a Ponta 100% Automatizado',
      en: 'Showreel — 100% Automated End-to-End Motion'
    },
    subtitulo: {
      pt: 'Engenharia audiovisual · Pipeline programática sem edição manual',
      en: 'Audiovisual engineering · Programmatic pipeline with zero manual editing'
    },
    tipo: {
      pt: 'Motion programático · 60fps',
      en: 'Programmatic motion · 60fps'
    },
    feito: {
      pt: 'Showreel gerado e finalizado ponta a ponta via pipeline híbrida de IA generativa e motion programático em 60fps: decupagem travada ao beat (128 BPM), síntese visual com Gemini Omni 1.2 Flash e Nano Banana 3, trilha autoral no Lyria 4, gráficos HTML5/Canvas/GSAP em Chromium headless, mixagem EBU R128 (-14 LUFS), masterização BT.709 em Python/FFmpeg e auditoria visual automatizada em circuito fechado (VLM QA).',
      en: 'End-to-end AI and programmatic motion showreel at 60fps: beat-locked breakdown (128 BPM), generative visual synthesis with Gemini Omni 1.2 Flash and Nano Banana 3, original score via Lyria 4, headless Chromium HTML5/Canvas/GSAP graphics, EBU R128 (-14 LUFS) mixing, BT.709 mastering in Python/FFmpeg, and automated closed-loop visual QA (VLM).'
    },
    problema: {
      pt: 'Produzir motion graphics complexos em 60fps com precisão matemática de curvas, sincronia musical ao beat e verificação visual automatizada de contraste e geometria — eliminando keyframes manuais em timeline tradicional.',
      en: 'Producing complex 60fps motion graphics with mathematical easing precision, beat-locked musical sync, and automated visual verification for contrast and geometry — eliminating manual keyframes on a traditional timeline.'
    },
    etapas: [
      {
        rotulo: { pt: '01 · Direção e IA generativa', en: '01 · Direction & generative AI' },
        valor:  { pt: 'Decupagem ao beat (128 BPM), cenas em Gemini Omni 1.2 Flash, assets em Nano Banana 3 e trilha no Lyria 4.', en: 'Beat-locked breakdown (128 BPM), Gemini Omni 1.2 Flash scenes, Nano Banana 3 assets, and Lyria 4 score.' }
      },
      {
        rotulo: { pt: '02 · Motion programático 60fps', en: '02 · 60fps programmatic motion' },
        valor:  { pt: 'Composição vetorial e física em HTML5/Canvas/GSAP capturada quadro a quadro em Full HD (BT.709).', en: 'Vector and physics composition in HTML5/Canvas/GSAP captured frame by frame in Full HD (BT.709).' }
      },
      {
        rotulo: { pt: '03 · Masterização e QA automático', en: '03 · Mastering & automated QA' },
        valor:  { pt: 'Montagem em Python/FFmpeg, loudness EBU R128 (-14 LUFS) e verificação visual automatizada (VLM QA).', en: 'Python/FFmpeg assembly, EBU R128 (-14 LUFS) loudness, and automated visual verification (VLM QA).' }
      }
    ],
    github: 'https://github.com/ShendonC',
    ferramentas: ['Gemini Omni 1.2 Flash', 'Nano Banana 3', 'Lyria 4', 'HTML5 / Canvas / GSAP 60fps', 'Python / FFmpeg', 'BT.709 · EBU R128 (-14 LUFS)', 'Automated Visual QA (VLM)', 'GitHub · github.com/ShendonC'],
    destaques: [
      {
        tag: { pt: 'Produto próprio · WebRTC + Rust', en: 'Original product · WebRTC + Rust' },
        titulo: { pt: 'RunaCast — Streaming 1440p/60fps & Plugin Discord', en: 'RunaCast — 1440p/60fps Streaming & Discord Plugin' },
        descricao: {
          pt: 'Plataforma P2P WebRTC de compartilhamento de tela e Watch Party (v1.6.7) com plugin nativo para Discord/Vencord (TypeScript/React/Electron IPC), auxiliares nativos em Rust de vídeo zero-copy (DXGI/MFT NVENC/HEVC e VA-API Linux) e áudio WASAPI/PipeWire, sinalização serverless em Cloudflare Workers + Durable Objects e instaladores multiplataforma.',
          en: 'P2P WebRTC screen-sharing and Watch Party platform (v1.6.7) with a native Discord/Vencord plugin (TypeScript/React/Electron IPC), native Rust helpers for zero-copy video (DXGI/MFT NVENC/HEVC & Linux VA-API) and WASAPI/PipeWire audio, serverless Cloudflare Workers + Durable Objects signaling, and cross-platform installers.'
        },
        url: 'https://runacast.pages.dev',
        rotuloUrl: { pt: 'Acessar runacast.pages.dev', en: 'Open runacast.pages.dev' }
      },
      {
        tag: { pt: 'Open source · Rust & Sistemas', en: 'Open source · Rust & Systems' },
        titulo: { pt: 'Runa Suite — Native Rust Core & Desktop', en: 'Runa Suite — Native Rust Core & Desktop' },
        descricao: {
          pt: 'Ecossistema nativo em Rust e C++23 focado em baixo consumo: runa-core (daemon IPC, vault, policy e gateway MCP progressivo em 4,4 MB), runa-panel (driver WinUSB e estúdio 30fps para LCD 8,8"), runa-rgb (controlador RGB em DirectX 12 seguro para OLED VRR), runa-toys (captura com marcação e utilitários em <1 MB RAM) e windhawk-mods para Windows 11.',
          en: 'Low-overhead native Rust and C++23 systems suite: runa-core (4.4 MB IPC daemon, vault, policy engine & progressive MCP gateway), runa-panel (WinUSB driver & 30fps HUD studio for 8.8" LCDs), runa-rgb (DirectX 12 VRR-safe RGB controller), runa-toys (sub-1 MB Snip & desktop utilities), and custom Windows 11 Windhawk mods.'
        },
        url: 'https://github.com/ShendonC/runa-core',
        rotuloUrl: { pt: 'Explorar runa-core no GitHub', en: 'Explore runa-core on GitHub' }
      },
      {
        tag: { pt: 'Open source · Vídeo & AI QA', en: 'Open source · Video & AI QA' },
        titulo: { pt: 'Broadcast, Motion 60fps & AI QA Tooling', en: 'Broadcast, 60fps Motion & AI QA Tooling' },
        descricao: {
          pt: 'Suite pública de engenharia audiovisual e avaliação de modelos: ffmpeg-broadcast-mastering (EBU R128 -14 LUFS / BT.709), gsap-60fps-video-renderer (renderização determinística a 60fps), vlm-video-qa-critic (auditoria visual em circuito fechado), video-ai-eval-rubrics (JSON Schema 2020-12) e broadcast-ai-pipeline-architecture.',
          en: 'Public audiovisual engineering and AI evaluation suite: ffmpeg-broadcast-mastering (EBU R128 -14 LUFS / BT.709), gsap-60fps-video-renderer (deterministic 60fps virtual-time motion), vlm-video-qa-critic (closed-loop visual QA), video-ai-eval-rubrics (Draft 2020-12 schemas), and broadcast-ai-pipeline-architecture.'
        },
        url: 'https://github.com/ShendonC',
        rotuloUrl: { pt: 'Ver repositórios no GitHub', en: 'Browse GitHub repositories' }
      }
    ]
  },

  /* ══ PROJETOS ════════════════════════════════════════════════════════
     Ordem aqui = ordem na página. O primeiro é o mais forte.
     `feito` é o que VOCÊ fez — seja específico, é o que contratante lê.
     `problema` é a restrição que você resolveu. Isso separa você de quem
     só mostra imagem bonita. Pode deixar vazio se não fizer sentido.
     `largura`: 'cheia' ocupa a linha toda, 'meia' divide com o vizinho.
     `formato: 'vertical'` para Shorts / 9:16 — vão três por linha.
     Sem nenhum dos dois, a peça fica em meia largura, 16:9.
     A capa e a assinatura de cor vêm do YouTube sozinhas — não precisa
     de `poster` nem de `cor`.                                             */
  projetos: [
    {
      id: 'quem-ama',
      largura: 'cheia',
      youtube: 'c7-9kNF8siw',
      duracao: '01:18',
      titulo:  { pt: 'Quem Ama Não Esquece — trailer', en: 'Quem Ama Não Esquece — trailer' },
      cliente: 'Band — Grupo Bandeirantes',
      ano: '2026',
      tipo: { pt: 'Audiovisual + IA', en: 'Audiovisual + AI' },
      feito: {
        pt: 'Adaptação digital do programa para Instagram, TikTok, YouTube e BandPlay. Decupagem, corte, direção de cenas em IA generativa, legendagem e versionamento por plataforma.',
        en: 'Digital adaptation of the show for Instagram, TikTok, YouTube and BandPlay. Logging, editing, generative-AI scene direction, captioning and per-platform versioning.'
      },
      problema: {
        pt: 'Um programa pensado para narrativa de rádio e tempo de TV tinha que virar peça visual que segura atenção nos primeiros três segundos, mantendo consistência de personagem e fidelidade dramática.',
        en: 'A show built for radio storytelling and TV pacing had to become a visual piece that holds attention in the first three seconds while preserving character consistency and dramatic tone.'
      },
      ferramentas: ['Premiere', 'After Effects', 'Photoshop', 'Google Flow', 'Veo', 'ElevenLabs']
    },
    {
      id: 'cafe-com-a-brisa',
      largura: 'cheia',
      youtube: 'TtzckMoe2qc',
      duracao: '25:47',
      titulo:  { pt: 'Café com a Brisa #03 — Gabriel Fanart (Band FM 96.1)', en: 'Café com a Brisa #03 — Gabriel Fanart (Band FM 96.1)' },
      cliente: 'Band FM 96.1 — Grupo Bandeirantes',
      ano: '2026',
      tipo: { pt: 'Broadcast + Motion', en: 'Broadcast + Motion' },
      feito: {
        pt: 'Editor oficial e responsável pela pós-produção ponta a ponta do programa, assinando identidade visual, pacote gráfico/motion, edição multicâmera (3 câmeras), color grading adaptativo, masterização em -14 LUFS e desdobramentos em Reels a partir do material bruto de estúdio. Inclui logotipo, vinheta de abertura em Full HD (8,4s), GCs animados em ProRes 4444 com transparência, transições, HUDs gráficos, thumbnails autorais e dezenas de cortes verticais em Reels ao longo dos episódios semanais.',
        en: 'Official Editor & End-to-End Post-Production Lead for the show, owning brand identity, custom broadcast motion package, 3-camera studio editing, adaptive color grading, -14 LUFS audio mastering, and 9:16 Reels deliverables from raw studio footage. Includes custom logo, Full HD broadcast opening animation (8.4s), animated vector lower thirds (ProRes 4444 alpha), transitions, graphic HUDs, custom thumbnails, and dozens of vertical Reels deliverables across weekly episodes.'
      },
      problema: {
        pt: 'Transformar horas de gravação bruta multicâmera em um programa semanal de 25 a 28 minutos com acabamento de broadcast e dezenas de cortes verticais — estruturando uma pipeline enxuta de pós-produção com apoio de automação customizada em Python, FFmpeg, Whisper e ExtendScript.',
        en: 'Turning hours of raw multi-camera studio footage into a weekly 25–28 minute broadcast-grade show plus dozens of vertical Reels — running a streamlined end-to-end post-production pipeline supported by custom Python, FFmpeg, Whisper, and ExtendScript automation.'
      },
      ferramentas: ['Premiere', 'After Effects', 'Photoshop', 'Python / FFmpeg', 'Whisper', 'ExtendScript', 'EBU R128 (-14 LUFS)']
    },
    {
      id: 'lopes',
      largura: 'meia',
      youtube: 'NolvdpoGYlM',
      duracao: '01:00',
      titulo:  { pt: 'Lopes Imobiliária — comercial 60s', en: 'Lopes Imobiliária — 60s commercial' },
      cliente: 'SyLoB',
      ano: '2024',
      tipo: { pt: 'Publicidade', en: 'Advertising' },
      feito: {
        pt: 'Edição, montagem de ritmo, motion graphics e finalização do filme comercial de 60 segundos em corte horizontal.',
        en: 'Editing, pacing assembly, motion graphics and finishing for the 60-second horizontal commercial spot.'
      },
      problema: {
        pt: 'Condensar posicionamento institucional e argumento comercial em uma janela exata de 60 segundos, mantendo clareza de leitura e progressão visual.',
        en: 'Condensing brand positioning and commercial argument into an exact 60-second slot while maintaining clear reading and visual progression.'
      },
      ferramentas: ['Premiere', 'After Effects', 'Photoshop']
    },
    {
      id: 'bandnews-sempre',
      largura: 'meia',
      youtube: 'K67viVT1dwI',
      duracao: '01:01',
      titulo:  { pt: 'BandNews FM — Sempre com você', en: 'BandNews FM — Always with you' },
      cliente: 'Band — Grupo Bandeirantes',
      ano: '2026',
      tipo: { pt: 'Broadcast', en: 'Broadcast' },
      feito: {
        pt: 'Edição, desenho de ritmo sonoro, inserção de grafismos de marca e finalização da chamada institucional da BandNews FM.',
        en: 'Editing, audio pacing design, brand graphics integration and finishing for the BandNews FM promo spot.'
      },
      problema: {
        pt: 'Traduzir a presença contínua do jornalismo de rádio em uma peça visual dinâmica de um minuto, sincronizando locução, trilha e assinatura gráfica da emissora.',
        en: 'Translating the continuous presence of radio journalism into a dynamic one-minute visual piece, synchronizing voiceover, score and network graphic signature.'
      },
      ferramentas: ['Premiere', 'After Effects']
    },
    {
      id: 'evo',
      largura: 'cheia',
      youtube: 'xRRmfrYg0fI',
      duracao: '02:47',
      titulo:  { pt: 'EVO HSS Corp — institucional', en: 'EVO HSS Corp — corporate' },
      cliente: 'EVO Human Safety Solutions',
      ano: '2020–2025',
      tipo: { pt: 'Institucional', en: 'Corporate' },
      feito: {
        pt: 'Ciclo completo de produção: pré-produção, gravação, animação e edição. Também logo, fotografia e material de marketing.',
        en: 'Full production cycle: pre-production, shooting, animation and editing. Also logos, photography and marketing material.'
      },
      problema: {
        pt: 'Conteúdo de segurança offshore precisa ser entendido por quem vai trabalhar numa plataforma — sem margem para ambiguidade e sem plateia cativa.',
        en: 'Offshore safety content has to be understood by people about to work on a rig — no room for ambiguity, and no captive audience.'
      },
      ferramentas: [{ pt: 'Captação', en: 'Shooting' }, 'Premiere', 'After Effects', 'Photoshop']
    },
    {
      id: 'bandnews-lgtv',
      youtube: 'KtACLqqcg38',
      duracao: '00:10',
      formato: 'vertical',
      titulo:  { pt: 'BandNews FM na LG TV', en: 'BandNews FM on LG TV' },
      cliente: 'Band — Grupo Bandeirantes',
      ano: '2026',
      tipo: { pt: 'IA generativa', en: 'Generative AI' },
      feito: {
        pt: 'Síntese de cena em IA generativa, composição em After Effects e finalização vertical (9:16) anunciando a chegada da BandNews FM às Smart TVs LG.',
        en: 'Generative-AI scene synthesis, After Effects compositing and vertical (9:16) finishing announcing BandNews FM on LG Smart TVs.'
      },
      problema: {
        pt: 'Comunicar a estreia do aplicativo na TV em uma janela vertical de 10 segundos sem captação presencial em estúdio.',
        en: 'Communicating the TV app launch within a 10-second vertical window without an in-studio shoot.'
      },
      ferramentas: ['Google Flow', 'Veo', 'After Effects', 'Premiere']
    },
    {
      id: 'natura-avon',
      youtube: '_KGBNwWwpGY',
      duracao: '01:00',
      formato: 'vertical',
      titulo:  { pt: 'Natura e Avon — Experiência de Beleza', en: 'Natura & Avon — Beauty Experience' },
      cliente: 'SyLoB',
      ano: '2025',
      tipo: { pt: 'Vertical', en: 'Vertical' },
      feito: {
        pt: 'Direção de corte vertical (9:16), tratamento visual, motion design e finalização para peça digital de experiência de marca Natura e Avon.',
        en: 'Vertical cut direction (9:16), visual treatment, motion design and finishing for a Natura & Avon digital brand-experience piece.'
      },
      problema: {
        pt: 'Sustentar retenção por 60 segundos em formato vertical de feed, equilibrando estética de cosméticos e leitura rápida em tela de celular.',
        en: 'Sustaining 60-second retention in a vertical feed format while balancing cosmetics aesthetics and fast mobile readability.'
      },
      ferramentas: ['Premiere', 'After Effects', 'Photoshop']
    },
    {
      id: 'band-frequencia',
      youtube: '7VRyVxSzFJI',
      duracao: '00:11',
      formato: 'vertical',
      titulo:  { pt: 'Band 107.3 — mudança de frequência', en: 'Band 107.3 — frequency change' },
      cliente: 'Band — Grupo Bandeirantes',
      ano: '2026',
      tipo: { pt: 'Broadcast + IA', en: 'Broadcast + AI' },
      feito: {
        pt: 'Síntese visual com IA generativa ambientada no MASP, motion de sintonia e corte vertical de impacto para o aviso da frequência 107.3 FM.',
        en: 'Generative-AI visual synthesis set at MASP, tuning motion graphics and high-impact vertical cut announcing the 107.3 FM frequency.'
      },
      problema: {
        pt: 'Fixar o novo número de sintonia (107.3 FM) em 11 segundos usando um marco visual imediato de São Paulo para frear o scroll.',
        en: 'Anchoring the new dial number (107.3 FM) in 11 seconds using an immediate São Paulo landmark to stop the scroll.'
      },
      ferramentas: ['Google Flow', 'Veo', 'After Effects', 'Premiere']
    },
    {
      id: 'mica-steppes',
      youtube: 'Sc6OpnhuN0I',
      duracao: '02:21',
      formato: 'vertical',
      titulo: {
        pt: 'Sci-Fi Worldbuilding — Mica Steppes Hazard Survey',
        en: 'Sci-Fi Worldbuilding — Mica Steppes Hazard Survey'
      },
      cliente: 'Produtora Runa · AI Cinema',
      ano: '2026',
      tipo: { pt: 'IA Generativa · Sci-Fi 24fps', en: 'Generative AI · 24fps Sci-Fi' },
      feito: {
        pt: 'Curta de ficção científica e worldbuilding em 24fps nativo: direção visual, consistência de bioma alienígena, narrativa estilo guia de campo analógico, síntese neural de voz, sound design imersivo e masterização EBU R128 (-14 LUFS).',
        en: 'Native 24fps sci-fi worldbuilding short: visual direction, alien-biome continuity, weathered analog field-guide storytelling, neural narration, immersive sound design and EBU R128 (-14 LUFS) mastering.'
      },
      problema: {
        pt: 'Manter coerência estética, física de luz e continuidade cinematográfica em 24fps ao longo de uma expedição sci-fi gerada ponta a ponta por IA.',
        en: 'Maintaining aesthetic coherence, lighting physics and 24fps cinematic continuity across an end-to-end AI-generated sci-fi expedition.'
      },
      ferramentas: ['Google Flow', 'Veo', 'Nano Banana 3', 'ElevenLabs', 'Python / FFmpeg', 'EBU R128 (-14 LUFS)']
    },
    {
      id: 'vela-1979',
      youtube: '3iGcFKB-pcM',
      duracao: '02:27',
      formato: 'vertical',
      titulo: {
        pt: 'Dark Historical Thriller — Clarão Duplo: Incidente Vela 1979',
        en: 'Dark Historical Thriller — Double Flash: 1979 Vela Incident'
      },
      cliente: 'Produtora Runa · AI Documentary',
      ano: '2026',
      tipo: { pt: 'IA Generativa · Documentário Thriller', en: 'Generative AI · Thriller Documentary' },
      feito: {
        pt: 'Curta documental de suspense histórico sobre a Guerra Fria: direção visual cinematográfica de alto contraste, atmosfera de arquivo e satélite, narração neural, trilha e sound design em camadas com masterização broadcast.',
        en: 'Cold War historical-thriller micro-documentary: high-contrast cinematic visual direction, archival and satellite suspense atmosphere, neural narration, layered sound design and broadcast mastering.'
      },
      problema: {
        pt: 'Construir tensão documental contínua e credibilidade visual de época em formato vertical sem acervo filmado, combinando síntese generativa e edição rítmica.',
        en: 'Building continuous documentary tension and period visual credibility in vertical format without live-action footage, combining generative synthesis and rhythmic editing.'
      },
      ferramentas: ['Google Flow', 'Veo', 'Nano Banana 3', 'ElevenLabs', 'Python / FFmpeg', 'EBU R128 (-14 LUFS)']
    }
  ],

  /* ══ TRAJETÓRIA ══════════════════════════════════════════════════════ */
  trajetoria: [
    {
      onde: 'micro1 (EUA · Remoto)',
      cargo: { pt: 'AI Model Development & Video Quality Specialist', en: 'AI Model Development & Video Quality Specialist' },
      periodo: { pt: 'nov/2026 — hoje', en: 'Nov 2026 — present' }
    },
    {
      onde: 'Band — Grupo Bandeirantes de Comunicação',
      cargo: { pt: 'Produtor e editor audiovisual · "Quem Ama Não Esquece" & "Café com a Brisa"', en: 'Audiovisual Producer & Editor · "Quem Ama Não Esquece" & "Café com a Brisa"' },
      periodo: { pt: 'jan/2026 — hoje', en: 'Jan 2026 — present' }
    },
    {
      onde: 'Darkroom',
      cargo: { pt: 'Especialista em conteúdo digital com IA', en: 'AI Digital Content Specialist' },
      periodo: { pt: 'mai/2025 — out/2025', en: 'May 2025 — Oct 2025' }
    },
    {
      onde: 'EVO Human Safety Solutions',
      cargo: { pt: 'Produtor e editor audiovisual líder', en: 'Lead Audiovisual Producer & Editor' },
      periodo: { pt: 'nov/2020 — jan/2025', en: 'Nov 2020 — Jan 2025' }
    },
    {
      onde: 'Livres Coop',
      cargo: { pt: 'Técnico de transmissão e streaming', en: 'Broadcast & Streaming Technician' },
      periodo: { pt: 'jan/2021 — mai/2021', en: 'Jan 2021 — May 2021' }
    },
    {
      onde: 'SyLoB',
      cargo: { pt: 'Produtor audiovisual, multimídia e automação (PJ)', en: 'Audiovisual, Multimedia & Automation Producer (contractor)' },
      periodo: { pt: 'jul/2019 — hoje', en: 'Jul 2019 — present' }
    }
  ],

  formacao: [
    { curso: { pt: 'Bacharelado em Ciência da Computação', en: 'BSc Computer Science' },
      onde: 'FIAP — São Paulo', periodo: { pt: '2026 — cursando', en: '2026 — in progress' } },
    { curso: { pt: 'Tecnólogo em Produção Multimídia', en: 'Technology Degree, Multimedia Production' },
      onde: 'Universidade Santa Cecília — Santos', periodo: { pt: '2019 — 2020', en: '2019 — 2020' } },
    { curso: { pt: 'Técnico em Mecatrônica', en: 'Technical Certificate, Mechatronics' },
      onde: 'FORTEC — Santos', periodo: { pt: '2014 — 2016', en: '2014 — 2016' } }
  ],

  /* ══ FERRAMENTAS ═════════════════════════════════════════════════════ */
  ferramentas: [
    { grupo: { pt: 'Edição e finalização', en: 'Editing and finishing' },
      itens: ['Adobe Premiere', 'DaVinci Resolve', 'Final Cut Pro', 'After Effects', 'Photoshop'] },
    { grupo: { pt: 'IA generativa', en: 'Generative AI' },
      itens: [
        'Google Flow / Veo',
        'ComfyUI / Runway / Kling',
        { pt: 'Alinhamento e auditoria de modelos de vídeo (RLHF)', en: 'Video model alignment & QA (RLHF)' },
        { pt: 'Engenharia de prompt e consistência', en: 'Prompt engineering & consistency' },
        { pt: 'TTS de alta fidelidade (ElevenLabs)', en: 'High-fidelity TTS (ElevenLabs)' },
        'Ollama / LLM local',
        { pt: 'Agentes autônomos de IA', en: 'Autonomous AI agents' }
      ] },
    { grupo: { pt: 'Automação e engenharia', en: 'Automation & engineering' },
      itens: [
        'Python / FFmpeg',
        'ExtendScript (Premiere / After Effects)',
        { pt: 'Whisper (alinhamento de legendas)', en: 'Whisper (caption alignment)' },
        { pt: 'Motion programático (HTML/GSAP)', en: 'Programmatic motion (HTML/GSAP)' },
        'WebRTC / Cloudflare Workers / TypeScript / Rust',
        { pt: 'Automação de canais e publicação', en: 'Channel & publishing automation' },
        'MLOps / Cloud',
        'Git & GitHub (github.com/ShendonC)'
      ] },
    { grupo: { pt: 'Transmissão', en: 'Broadcast' },
      itens: [
        'OBS Studio',
        { pt: 'Sistemas HD/SD', en: 'HD/SD broadcast systems' },
        { pt: 'Multiplataforma ao vivo', en: 'Multi-platform live streaming' }
      ] }
  ],

  certificacoes: [
    { nome: { pt: 'Videomaking', en: 'Videomaking' }, onde: 'FIAP' },
    { nome: { pt: 'Sound Design e Criação de Vídeos', en: 'Sound Design and Video Creation' }, onde: 'FIAP' },
    { nome: { pt: 'Linguagem Audiovisual', en: 'Audiovisual Language' }, onde: 'FIAP' },
    { nome: { pt: 'Linguagem Sonora e Musical', en: 'Sound and Musical Language' }, onde: 'FIAP' },
    { nome: { pt: 'Roteiro para Multimídia', en: 'Multimedia Scriptwriting' }, onde: 'FIAP' },
    { nome: { pt: 'Fotografia Digital', en: 'Digital Photography' }, onde: 'FIAP' },
    { nome: { pt: 'Design Gráfico', en: 'Graphic Design' }, onde: 'FIAP' },
    { nome: { pt: 'Game Design', en: 'Game Design' }, onde: 'FIAP' },
    { nome: { pt: 'IA Agêntica (agentes autônomos)', en: 'Agentic AI (autonomous agents)' }, onde: 'FIAP' },
    { nome: { pt: 'IA e Inteligência Computacional', en: 'AI and Computational Intelligence' }, onde: 'FIAP' },
    { nome: { pt: 'Chatbots', en: 'Chatbots' }, onde: 'FIAP' },
    { nome: { pt: 'Engenharia de Software', en: 'Software Engineering' }, onde: 'FIAP' },
    { nome: { pt: 'Web & Game Developing', en: 'Web & Game Development' }, onde: 'FIAP' },
    { nome: { pt: 'Inteligência e Contrainteligência', en: 'Intelligence and Counterintelligence' }, onde: 'FIAP' },
    { nome: { pt: 'Computação Quântica: da teoria à prática de simulação', en: 'Quantum Computing: From Theory to Simulation Practice' }, onde: 'Alura' },
    { nome: { pt: 'Smart Prompts — Microsoft 50 Years Bootcamp', en: 'Smart Prompts — Microsoft 50 Years Bootcamp' }, onde: 'DIO' },
    { nome: { pt: 'Programa de Impacto Social e Sustentabilidade', en: 'Social Impact & Sustainability Program' }, onde: 'FIAP' }
  ],

  idiomas: [
    { nome: { pt: 'Português', en: 'Portuguese' }, nivel: { pt: 'Nativo', en: 'Native' } },
    { nome: { pt: 'Inglês',    en: 'English' },    nivel: { pt: 'Avançado (B2)', en: 'Advanced (B2)' } },
    { nome: { pt: 'Espanhol',  en: 'Spanish' },    nivel: { pt: 'Intermediário (A2)', en: 'Intermediate (A2)' } }
  ],

  /* ══ CONTATO ═════════════════════════════════════════════════════════ */
  contato: {
    email: 'luiz.otavdm@gmail.com',
    // Formato internacional, só dígitos — é assim que o link do WhatsApp funciona.
    whatsapp: '5513991180593',
    whatsappVisivel: '+55 13 99118-0593',
    linkedin: 'https://www.linkedin.com/in/luiz-otavio-brito-freixo',
    linkedinVisivel: '/luiz-otavio-brito-freixo',
    github: 'https://github.com/ShendonC',
    githubVisivel: 'github.com/ShendonC',
    // Coloque o PDF em midia/ com este nome, ou mude o caminho aqui.
    curriculo: 'midia/curriculo-luiz-freixo.pdf',

    /* Slate de cauda, embaixo dos botões. Campo vazio não aparece.
       'origem' não diz remoto nem presencial de propósito: a preferência
       é remoto, mas dizer isso aqui filtraria uma boa vaga presencial
       antes de você poder avaliar. */
    vinculo:  { pt: 'PJ · CLT · Projetos', en: 'Contract · Full-time · Per project' },
    resposta: { pt: 'Menos de 24h',        en: 'Under 24h' },
    origem:   { pt: 'São Paulo, BR',       en: 'São Paulo, BR' }
  },

  /* ══ TEXTOS DO SITE ══════════════════════════════════════════════════ */
  textos: {
    tituloPagina: {
      pt: 'Luiz Otavio Brito Freixo — Produtor e editor audiovisual · IA generativa e automação',
      en: 'Luiz Otavio Brito Freixo — Audiovisual producer & editor · Generative AI & automation'
    },
    descPagina: {
      pt: 'Portfólio de Luiz Otavio Brito Freixo: produção e edição audiovisual, broadcast, IA generativa e automação de mídia. São Paulo, Brasil.',
      en: 'Portfolio of Luiz Otavio Brito Freixo: audiovisual production and editing, broadcast, generative AI and media automation. São Paulo, Brazil.'
    },
    navSecoes:    { pt: 'Seções',                en: 'Sections' },
    pularConteudo:{ pt: 'Pular para os trabalhos', en: 'Skip to work' },
    verReel:      { pt: 'Reproduzir showreel',   en: 'Play showreel' },
    verVideo:     { pt: 'Reproduzir',            en: 'Play' },
    reelEmBreve:  { pt: 'Showreel em preparação', en: 'Showreel in preparation' },
    videoEmBreve: { pt: 'Vídeo em preparação',   en: 'Video in preparation' },
    semFoto:      { pt: 'Substituir por midia/retrato.jpg', en: 'Replace with midia/retrato.jpg' },
    medindo:      { pt: 'Medindo',               en: 'Measuring' },
    trabalhos:    { pt: 'Trabalhos',             en: 'Selected work' },
    automacao:    { pt: 'Motion e automação ponta a ponta', en: 'End-to-end motion & automation' },
    seloAutomacao:{ pt: '100% automatizado · 60fps',        en: '100% automated · 60fps' },
    produtosOpenSource: { pt: 'Produtos e código aberto',   en: 'Products & open source' },
    qualificacoes:{ pt: 'Qualificações',         en: 'Qualifications' },
    trajetoria:   { pt: 'Trajetória',            en: 'Experience' },
    experiencia:  { pt: 'Onde trabalhei',        en: 'Where I have worked' },
    pausarOutro:  { pt: 'Reproduzindo',          en: 'Now playing' },
    formacao:     { pt: 'Formação',              en: 'Education' },
    ferramentas:  { pt: 'Ferramentas',           en: 'Tools' },
    certificacoes:{ pt: 'Certificações',         en: 'Certifications' },
    idiomas:      { pt: 'Idiomas',               en: 'Languages' },
    sobre:        { pt: 'Sobre',                 en: 'About' },
    contato:      { pt: 'Contato',               en: 'Contact' },
    oQueFiz:      { pt: 'O que fiz',             en: 'What I did' },
    oProblema:    { pt: 'A restrição',           en: 'The constraint' },
    barras:       { pt: 'Barras SMPTE 75%',      en: 'SMPTE 75% bars' },
    email:        { pt: 'Mandar e-mail',         en: 'Send an email' },
    emailCopiado: { pt: 'E-mail copiado · OK',   en: 'Email copied · OK' },
    whatsapp:     { pt: 'WhatsApp',              en: 'WhatsApp' },
    linkedin:     { pt: 'LinkedIn',              en: 'LinkedIn' },
    curriculo:    { pt: 'Currículo (PDF)',       en: 'CV (PDF)' },
    chamada:      { pt: 'Disponível para projetos e posições.', en: 'Available for projects and positions.' },
    emBreve:      { pt: 'Em breve',              en: 'Coming soon' },
    voltarTopo:   { pt: 'Voltar ao topo',        en: 'Back to top' },
    fimDaFita:    { pt: 'Fim da fita',           en: 'End of reel' },
    lbVinculo:    { pt: 'Vínculo',               en: 'Engagement' },
    lbResposta:   { pt: 'Resposta',              en: 'Reply' },
    lbOrigem:     { pt: 'Origem',                en: 'Based in' },
    menu:         { pt: 'Menu',                  en: 'Menu' }
  }
};
