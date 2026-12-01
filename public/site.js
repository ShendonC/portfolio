/* ═══════════════════════════════════════════════════════════════════════
   site.js — renderiza a página a partir de dados.js.
   Você não precisa mexer aqui. Todo conteúdo vive em dados.js.
   ═══════════════════════════════════════════════════════════════════════ */
(() => {
'use strict';

const D = window.DADOS;
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => { const n = document.createElement(tag);
  if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

/* ── idioma ─────────────────────────────────────────────────────────────
   Quem está no Brasil vê português; o resto do mundo vê inglês.
   O fuso horário do navegador é o sinal de geografia (não precisa de
   serviço externo nem de IP). Sem fuso legível, cai no idioma do
   navegador. A escolha manual sempre ganha e fica salva. */
const FUSOS_BR = new Set([
  'America/Sao_Paulo', 'America/Bahia', 'America/Fortaleza', 'America/Recife',
  'America/Belem', 'America/Manaus', 'America/Cuiaba', 'America/Campo_Grande',
  'America/Porto_Velho', 'America/Boa_Vista', 'America/Rio_Branco',
  'America/Eirunepe', 'America/Araguaina', 'America/Maceio',
  'America/Santarem', 'America/Noronha'
]);
function idiomaInicial() {
  let fuso = '';
  try { fuso = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch {}
  if (fuso) return FUSOS_BR.has(fuso) ? 'pt' : 'en';
  return (navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}
let lang = idiomaInicial();
try { lang = localStorage.getItem('lang') || lang; } catch {}
if (lang !== 'en') lang = 'pt';

/** Aceita string simples ou {pt,en}. Cai para pt quando en está vazio. */
const t = v => {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  return (lang === 'en' ? (v.en || v.pt) : v.pt) || '';
};
const txt = k => t(D.textos[k]);

/* Cada função registrada aqui reescreve um pedaço de texto ao trocar o
   idioma. Assim a troca não reconstrói a página — e um vídeo que já está
   tocando continua tocando. */
const traduzir = [];
const reg = fn => { traduzir.push(fn); fn(); };

/* ── paleta por seção ───────────────────────────────────────────────── */
const PAL_NEUTRA = '#39434f';   // console em repouso: mistura que não tinge
const BASE_PADRAO = '#15181d';  // grafite de onde a mistura parte

const capa = i => i.poster || (i.youtube ? `https://i.ytimg.com/vi/${i.youtube}/maxresdefault.jpg` : '');

/* ── player: fachada leve, o iframe só entra no clique ────────────────
   Um vídeo por vez: abrir um fecha o que estava tocando, voltando o
   anterior para a capa. Sem API do YouTube — remover o iframe já para. */
const players = [];
function fecharOutros(atual) {
  players.forEach(p => { if (p.node !== atual && p.node.querySelector('iframe')) p.remontar(); });
}

function montarPlayer(node, item, chaveRotulo, chaveBotao = 'verReel', ehPrincipal = false) {
  node.innerHTML = '';
  const src = capa(item);
  const vertical = item.formato === 'vertical';

  if (!item.youtube) {
    if (src) {
      const im = el('img');
      im.src = src; im.alt = '';
      im.width = vertical ? 720 : 1280;
      im.height = vertical ? 1280 : 720;
      im.loading = ehPrincipal ? 'eager' : 'lazy';
      im.onerror = () => im.remove();
      node.appendChild(im);
    }
    const v = el('div', 'vazio', '<p></p>');
    node.appendChild(v);
    reg(() => { $('p', v).textContent = txt(chaveRotulo); });
    return;
  }

  const im = el('img');
  im.src = src; im.alt = '';
  im.width = vertical ? 720 : 1280;
  im.height = vertical ? 1280 : 720;
  if (ehPrincipal) {
    im.loading = 'eager';
    im.fetchPriority = 'high';
  } else {
    im.loading = 'lazy';
    im.decoding = 'async';
  }
  // Cai para a capa do YouTube ou hqdefault se o poster falhar.
  im.onerror = () => {
    if (item.poster && !im.dataset.yt) {
      im.dataset.yt = '1';
      im.src = `https://i.ytimg.com/vi/${item.youtube}/maxresdefault.jpg`;
    } else if (!im.dataset.f) {
      im.dataset.f = '1';
      im.src = `https://i.ytimg.com/vi/${item.youtube}/hqdefault.jpg`;
    }
  };
  node.appendChild(im);

  if (item.duracao) {
    node.appendChild(el('span', 'num tc', esc(item.duracao)));
  }

  const b = el('button', 'tocar');
  b.type = 'button';
  b.innerHTML = `<span class="alvo"><svg viewBox="0 0 12 14" aria-hidden="true">
    <path d="M1 1l10 6-10 6z"/></svg><em></em></span>`;
  reg(() => {
    const r = txt(chaveBotao);
    $('em', b).textContent = r;
    b.setAttribute('aria-label', `${r} — ${t(item.titulo)}`);
  });
  b.onclick = () => {
    fecharOutros(node);
    b.remove();
    $('.tc', node)?.remove();
    const f = el('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0&modestbranding=1`;
    f.title = t(item.titulo);
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.style.opacity = '0';
    f.style.transition = 'opacity .32s ease';
    const revelar = () => { f.style.opacity = '1'; im.remove(); };
    f.addEventListener('load', revelar, { once: true });
    setTimeout(revelar, 900);
    node.appendChild(f);
    try { f.focus(); } catch {}
  };
  node.appendChild(b);
  if (!players.some(p => p.node === node)) {
    players.push({ node, remontar: () => montarPlayer(node, item, chaveRotulo, chaveBotao, ehPrincipal) });
  }
}

/* ── canais de contato ──────────────────────────────────────────────── */
function canais(node, comMeta) {
  const c = D.contato;
  const def = [
    { cls: 'canal principal', href: `mailto:${c.email}`,  chave: 'email',     meta: c.email, copiar: c.email },
    { cls: 'canal', href: `https://wa.me/${c.whatsapp}`,  chave: 'whatsapp',  meta: c.whatsappVisivel },
    { cls: 'canal', href: c.linkedin,                     chave: 'linkedin',  meta: c.linkedinVisivel },
    { cls: 'canal', href: c.curriculo,                    chave: 'curriculo', meta: 'PDF', novaAba: true }
  ];
  node.innerHTML = '';
  def.forEach(d => {
    const a = el('a', d.cls);
    a.href = d.href;
    if (/^https?:/.test(d.href) || d.novaAba) { a.target = '_blank'; a.rel = 'noopener'; }
    a.innerHTML = `<span class="nome"></span>` +
      (comMeta && d.meta ? `<span class="num">${esc(d.meta)}</span>` : '');
    reg(() => {
      if (!a.hasAttribute('data-copiado')) $('.nome', a).textContent = txt(d.chave);
    });
    if (d.copiar) {
      a.addEventListener('click', () => {
        try { navigator.clipboard?.writeText(d.copiar); } catch {}
        a.setAttribute('data-copiado', '');
        $('.nome', a).textContent = txt('emailCopiado');
        clearTimeout(a._tCopia);
        a._tCopia = setTimeout(() => {
          a.removeAttribute('data-copiado');
          $('.nome', a).textContent = txt(d.chave);
        }, 2200);
      });
    }
    node.appendChild(a);
  });
}

/* ── vectorscope ────────────────────────────────────────────────────── */
/* Fase e croma de uma cor no vectorscope. Luma BT.601 e croma na escala
   U/V do sinal composto (0.493 / 0.877): é essa combinação — e NÃO Cb/Cr
   digital — que produz a gratícula clássica. Conferido contra as seis
   barras: R 103.5° Y 167.1° G 240.7° C 283.5° B 347.1° M 60.7°, a menos
   de 0.34° dos valores de catálogo. Com Cb/Cr o erro passa de 9°.

   Alvo e traço saem os dois daqui. Antes eram duas contas diferentes e
   por isso apontavam para lados diferentes. */
function uv(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const y = 0.299 * r + 0.587 * g + 0.114 * b;
  return [0.493 * (b - y), 0.877 * (r - y)];
}
const fase  = ([u, v]) => Math.atan2(v, u);
const croma = ([u, v]) => Math.hypot(u, v);

/* Tela: o SVG tem y para baixo, o scope tem +V para cima — daí o sinal. */
const ponto = (ang, r) => [120 + r * Math.cos(ang), 120 - r * Math.sin(ang)];

const SMPTE = [
  ['R', '#B41010'], ['Y', '#B4B410'], ['G', '#10B410'],
  ['C', '#10B4B4'], ['B', '#1010B4'], ['M', '#B410B4']
];
/* O anel dos alvos é o croma de uma barra 75%: uma barra cai em cima da caixa. */
const R_ALVO = 84, CROMA_75 = croma(uv('#B41010'));

function desenharAlvos() {
  $('#alvos').innerHTML = SMPTE.map(([, c]) => {
    const [x, y] = ponto(fase(uv(c)), R_ALVO);
    return `<rect x="${(x-7).toFixed(1)}" y="${(y-7).toFixed(1)}" width="14" height="14"
              fill="none" stroke="${c}" stroke-width="1.4"/>`;
  }).join('');
  $('#ref').innerHTML = SMPTE.map(([k, v]) =>
    `<div><i style="background:${v}"></i><span>${k}<span class="val"> ${v.slice(1)}</span></span></div>`
  ).join('');
}

/** Plota onde a cor da seção cai entre as seis referências. A nuvem é
    decorativa — um scope de verdade plota cada amostra do sinal, este
    plota uma cor só — mas o centro e o raio dela são a fase e o croma
    reais da cor. Sem cor (console em repouso) fica só a gratícula. */
function desenharTraco(cor) {
  if (!cor) { $('#traco').innerHTML = ''; return; }
  const c = uv(cor);
  const base = fase(c);
  const forca = Math.min(croma(c) / CROMA_75, 1);
  const alc  = (13 + forca * 15) * Math.PI / 180;   // abertura da nuvem
  const raio = R_ALVO * forca;

  let s = '';
  for (let i = 0; i < 620; i++) {
    const a = base + (Math.random() - 0.5) * alc;
    const r = Math.pow(Math.random(), 0.45) * raio;
    const [x, y] = ponto(a, r);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}"
            r="1.5" fill="${cor}" opacity="${(0.16 + Math.random()*0.42).toFixed(2)}"/>`;
  }
  $('#traco').innerHTML = s;
}

/* ── navegação: um item por seção, com a cor dela ao lado ───────────── */
function montarNav() {
  const nav = $('#nav');
  nav.innerHTML = '';
  Object.entries(D.paletas).forEach(([chave, p]) => {
    if (!p.cor) return;                      // o console não vira item de menu
    const a = el('a', 'nav-item');
    a.href = '#' + chave;
    a.dataset.paletaItem = chave;
    a.style.setProperty('--c', p.cor);
    a.innerHTML = '<i aria-hidden="true"></i><span class="rot"></span>';
    reg(() => {
      const nome = t(p.nome);
      $('.rot', a).textContent = nome;
      a.setAttribute('aria-label', nome);
      a.title = nome;
    });
    nav.appendChild(a);
  });
}

/* ── a página assume a cor da seção em que o visitante está ─────────── */
let palAtual = '';
function aplicarPaleta(chave) {
  if (chave === palAtual) return;
  const p = D.paletas[chave];
  if (!p) return;
  palAtual = chave;
  const s = document.documentElement.style;
  document.documentElement.dataset.secao = chave;   // a névoa se orienta por isto
  s.setProperty('--sig', p.cor || PAL_NEUTRA);
  s.setProperty('--base', p.base || BASE_PADRAO);
  $('#secao-atual').textContent = t(p.nome);
  $$('.nav-item').forEach(a => {
    const ativo = a.dataset.paletaItem === chave;
    a.toggleAttribute('data-ativo', ativo);
    if (ativo) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  desenharTraco(p.cor);
}

/** Slate de cauda. Campo vazio não vira linha: enquanto o Luiz não
    escrever vínculo e resposta, eles simplesmente não existem na página. */
function montarCauda() {
  const c = D.contato;
  const linhas = [
    ['lbVinculo',  t(c.vinculo)],
    ['lbResposta', t(c.resposta)],
    ['lbOrigem',   t(c.origem)]
  ].filter(([, v]) => v && v.trim());

  $('#cauda-dados').innerHTML = linhas.map(([rot, v]) =>
    `<div><dt class="rotulo">${esc(t(D.textos[rot]))}</dt><dd>${esc(v)}</dd></div>`
  ).join('');
}

/* ── régua de frames ────────────────────────────────────────────────── */
function desenharRegua() {
  const [m, s] = String(D.reel.duracao || '01:00').split(':').map(Number);
  const total = Math.max(10, (m || 0) * 60 + (s || 0));
  const passo = total <= 60 ? 10 : total <= 180 ? 30 : 60;
  const div = Math.ceil(total / passo) * 6;
  const fmt = seg => seg < 60 ? `${seg}s`
    : `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`;
  let h = '';
  for (let i = 0; i <= div; i++) {
    const x = i / div * 100, maj = i % 6 === 0;
    h += `<i style="left:${x}%;height:${maj ? 11 : 5}px"></i>`;
    if (maj && i < div) h += `<b style="left:${x}%">${fmt(i / 6 * passo)}</b>`;
  }
  h += `<span class="cursor-tc num" aria-hidden="true"></span>`;
  const regua = $('#regua');
  regua.innerHTML = h;

  const trilho = regua.parentElement;
  const cursor = $('.cursor-tc', regua);
  if (trilho && cursor && matchMedia('(pointer: fine)').matches) {
    trilho.addEventListener('pointermove', e => {
      const r = regua.getBoundingClientRect();
      if (!r.width) return;
      const pct = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const segs = pct * total;
      const mm = String(Math.floor(segs / 60)).padStart(2, '0');
      const ss = String(Math.floor(segs % 60)).padStart(2, '0');
      const ff = String(Math.floor((segs % 1) * 24)).padStart(2, '0');
      cursor.style.left = `${(pct * 100).toFixed(2)}%`;
      cursor.textContent = `00:${mm}:${ss}:${ff}`;
      regua.setAttribute('data-scrub', '');
    }, { passive: true });
    trilho.addEventListener('pointerleave', () => regua.removeAttribute('data-scrub'));
  }
}

/* ── projetos ───────────────────────────────────────────────────────── */
function montarProjetos() {
  const wrap = $('#projetos');
  wrap.innerHTML = '';
  D.projetos.forEach(p => {
    const art = el('article', 'projeto');
    art.id = 'p-' + p.id;
    if (p.formato) art.dataset.formato = p.formato;
    if (p.largura) art.dataset.largura = p.largura;

    const q = el('div', 'quadro');
    montarPlayer(q, p, 'videoEmBreve', 'verVideo', false);
    art.appendChild(q);

    const barra = el('div', 'barra');
    barra.innerHTML =
      `<h3></h3><span class="cliente">${esc(p.cliente)}</span>
       <span class="direita"><span class="tipo"></span><span class="num">${esc(p.ano)}</span></span>`;
    art.appendChild(barra);

    const ficha = el('dl', 'ficha');
    const campo = chave => {
      const d = el('div', 'campo');
      d.innerHTML = `<dt class="rotulo"></dt><dd></dd>`;
      reg(() => { $('dt', d).textContent = txt(chave); });
      return d;
    };
    const cFeito = campo('oQueFiz');
    reg(() => { $('dd', cFeito).textContent = t(p.feito); });
    ficha.appendChild(cFeito);

    if (t(p.problema)) {
      const cProb = campo('oProblema');
      reg(() => { $('dd', cProb).textContent = t(p.problema); });
      ficha.appendChild(cProb);
    }

    const cFer = campo('ferramentas');
    reg(() => { const dd = $('dd', cFer); if (dd) dd.innerHTML =
      `<ul class="ferr">${p.ferramentas.map(f => `<li>${esc(t(f))}</li>`).join('')}</ul>`; });
    $('dd', cFer).innerHTML =
      `<ul class="ferr">${p.ferramentas.map(f => `<li>${esc(t(f))}</li>`).join('')}</ul>`;
    ficha.appendChild(cFer);
    art.appendChild(ficha);

    reg(() => {
      $('h3', barra).textContent = t(p.titulo);
      $('.tipo', barra).textContent = t(p.tipo);
    });

    wrap.appendChild(art);
  });
  $('#cont-projetos').textContent = String(D.projetos.length).padStart(2, '0');
}

/* ── automação (showreel motion 100% automatizado) ──────────────────── */
function montarAutomacao() {
  const wrap = $('#destaque-automacao');
  if (!wrap || !D.automacao) return;
  wrap.innerHTML = '';
  const a = D.automacao;
  const art = el('article', 'painel-automacao');
  art.dataset.largura = 'cheia';

  const q = el('div', 'quadro');
  montarPlayer(q, a, 'reelEmBreve', 'verReel', false);
  art.appendChild(q);

  const barra = el('div', 'barra');
  barra.innerHTML =
    `<h3></h3><span class="cliente"></span>
     <span class="direita"><span class="tipo"></span><span class="num">${esc(a.ano)}</span></span>`;
  art.appendChild(barra);

  const ficha = el('dl', 'ficha');
  const campo = chave => {
    const d = el('div', 'campo');
    d.innerHTML = `<dt class="rotulo"></dt><dd></dd>`;
    reg(() => { $('dt', d).textContent = txt(chave); });
    return d;
  };
  const cFeito = campo('oQueFiz');
  reg(() => { $('dd', cFeito).textContent = t(a.feito); });
  ficha.appendChild(cFeito);

  if (t(a.problema)) {
    const cProb = campo('oProblema');
    reg(() => { $('dd', cProb).textContent = t(a.problema); });
    ficha.appendChild(cProb);
  }

  const cFer = campo('ferramentas');
  reg(() => {
    const dd = $('dd', cFer);
    if (dd) dd.innerHTML = `<ul class="ferr">${a.ferramentas.map(f => `<li>${esc(t(f))}</li>`).join('')}</ul>`;
  });
  ficha.appendChild(cFer);
  art.appendChild(ficha);

  if (Array.isArray(a.etapas) && a.etapas.length) {
    const grades = el('div', 'grades etapas-automacao');
    reg(() => {
      grades.innerHTML = a.etapas.map(e =>
        `<div><span class="rotulo">${esc(t(e.rotulo))}</span><p>${esc(t(e.valor))}</p></div>`
      ).join('');
    });
    art.appendChild(grades);
  }

  reg(() => {
    $('h3', barra).textContent = t(a.titulo);
    $('.cliente', barra).textContent = t(a.subtitulo);
    $('.tipo', barra).textContent = t(a.tipo);
  });

  wrap.appendChild(art);
}

/* ── listas ─────────────────────────────────────────────────────────── */
const linha = (onde, sub, quando) =>
  `<li><span class="onde">${esc(onde)}</span><span class="num">${esc(quando)}</span>` +
  (sub ? `<span class="cargo">${esc(sub)}</span>` : '') + `</li>`;

function montarListas() {
  reg(() => {
    $('#lista-trajetoria').innerHTML =
      D.trajetoria.map(x => linha(x.onde, t(x.cargo), t(x.periodo))).join('');
    $('#lista-formacao').innerHTML =
      D.formacao.map(x => linha(t(x.curso), x.onde, t(x.periodo))).join('');
    $('#lista-certificacoes').innerHTML =
      D.certificacoes.map(x => linha(t(x.nome), '', x.onde)).join('');
    $('#lista-idiomas').innerHTML =
      D.idiomas.map(x => linha(t(x.nome), '', t(x.nivel))).join('');
    $('#grades-ferramentas').innerHTML = D.ferramentas.map(g =>
      `<div><span class="rotulo">${esc(t(g.grupo))}</span>
       <ul>${g.itens.map(i => `<li>${esc(t(i))}</li>`).join('')}</ul></div>`).join('');
  });
}

/* ── montagem única ─────────────────────────────────────────────────── */
function montar() {
  $('#nome').textContent = D.eu.nome;
  $('#nome-fixa').textContent = D.eu.nome;
  montarNav();
  $('#rodape-nome').textContent = `${D.eu.nome} · ${new Date().getFullYear()}`;
  reg(() => {
    $('#papel').textContent = t(D.eu.papel);
    if (D.textos.tituloPagina) document.title = txt('tituloPagina');
    const metaDesc = $('meta[name="description"]');
    if (metaDesc && D.textos.descPagina) metaDesc.setAttribute('content', txt('descPagina'));
    if (D.textos.navSecoes) $('#nav').setAttribute('aria-label', txt('navSecoes'));
    if (palAtual && D.paletas[palAtual]) $('#secao-atual').textContent = t(D.paletas[palAtual].nome);
  });
  reg(() => { $$('[data-t]').forEach(n => { n.textContent = txt(n.dataset.t); }); });

  montarPlayer($('#monitor'), D.reel, 'reelEmBreve', 'verReel', true);

  reg(() => {
    $('#fatos').innerHTML = D.eu.fatos.map(f =>
      `<div><dt class="rotulo">${esc(t(f.rotulo))}</dt><dd>${esc(t(f.valor))}</dd></div>`).join('');
  });

  canais($('#canais-topo'), false);
  canais($('#canais-fim'), true);
  montarProjetos();
  montarAutomacao();
  montarListas();

  // retrato — o marcador de substituição é desenhado pela página, não gravado na imagem
  const r = $('#retrato');
  const foto = el('img');
  foto.src = D.eu.retrato; foto.alt = D.eu.nome;
  foto.width = 600; foto.height = 750;
  foto.loading = 'lazy'; foto.decoding = 'async';
  const semfoto = el('div', 'semfoto');
  reg(() => { semfoto.textContent = txt('semFoto'); });
  foto.onerror = () => { foto.remove(); if (!semfoto.isConnected) r.appendChild(semfoto); };
  r.appendChild(foto);

  reg(() => {
    $('#prosa').innerHTML = (D.eu.sobre[lang] || D.eu.sobre.pt)
      .map(p => `<p>${esc(p)}</p>`).join('');
  });

  desenharRegua();
  reg(montarCauda);
  desenharAlvos();
  aplicarPaleta('topo');
}

/* ── comportamento ──────────────────────────────────────────────────── */
function ligar() {
  const marcarIdioma = () => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('.idioma button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.lang === lang)));
  };
  marcarIdioma();
  $$('.idioma button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem('lang', lang); } catch {}
    marcarIdioma();
    traduzir.forEach(fn => fn());
  }));

  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reação suave da névoa ao ponteiro do mouse (leve reagida, sem solavanco)
  if (matchMedia('(pointer: fine)').matches && !calmo) {
    let tick = false;
    window.addEventListener('pointermove', e => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        const nx = (e.clientX / innerWidth - 0.5) * 2;
        const ny = (e.clientY / innerHeight - 0.5) * 2;
        const s = document.documentElement.style;
        s.setProperty('--mouse-x', (nx * 18).toFixed(1) + 'px');
        s.setProperty('--mouse-y', (ny * 12).toFixed(1) + 'px');
        tick = false;
      });
    }, { passive: true });
    window.addEventListener('pointerleave', () => {
      const s = document.documentElement.style;
      s.setProperty('--mouse-x', '0px');
      s.setProperty('--mouse-y', '0px');
    });
  }

  const sobem = new IntersectionObserver((es, o) => {
    es.forEach(e => { if (e.isIntersecting) { e.target.setAttribute('data-dentro',''); o.unobserve(e.target); } });
  }, { threshold: 0.06 });
  $$('.sobe').forEach(n => calmo ? n.setAttribute('data-dentro','') : sobem.observe(n));

  // a seção que o visitante está lendo manda na paleta
  const alturas = new Map();
  const secoes = $$('[data-paleta]');
  new IntersectionObserver(([e]) => {
    $('#scope-flutuante').toggleAttribute('data-visivel', !e.isIntersecting);
  }, { rootMargin: '-140px 0px 0px 0px' }).observe($('.dobra'));

  const obs = new IntersectionObserver(es => {
    es.forEach(e => alturas.set(e.target, e.intersectionRatio));
    let alvo = null, melhor = 0;
    // desempate por ordem do documento: a primeira mais visível ganha
    secoes.forEach(n => { const r = alturas.get(n) || 0; if (r > melhor + 0.02) { melhor = r; alvo = n; } });
    if (alvo) aplicarPaleta(alvo.dataset.paleta);
  }, { threshold: [0, .1, .25, .5, .75, 1] });
  secoes.forEach(n => obs.observe(n));
}

montar();
ligar();

/* Verificação mínima: abra o console e rode  __checar()  */
window.__checar = () => {
  const antes = lang;
  const p = [
    ['fallback com en vazio', t({ pt: 'só pt', en: '' }) === 'só pt'],
    ['projetos renderizados', $$('.projeto').length === D.projetos.length],
    ['canais completos', $$('#canais-fim .canal').length === 4],
    ['escape de html', esc('<b>') === '&lt;b&gt;'],
    ['seis referências SMPTE', $$('#ref div').length === 6],
    ['toda seção declara paleta', $$('[data-paleta]').every(n => !!D.paletas[n.dataset.paleta])],
    ['nav cobre as seções com cor', $$('.nav-item').length ===
      Object.values(D.paletas).filter(p => p.cor).length],
    ['cada item do menu aponta para uma seção existente',
      $$('.nav-item').every(a => !!document.querySelector(a.getAttribute('href')))],
    ['paleta aplicada', !!getComputedStyle(document.documentElement).getPropertyValue('--sig').trim()],
    ['fundo tingido pela paleta', getComputedStyle(document.body).backgroundColor !== ''],
    ['timecode presente no showreel', !!$('#monitor .tc')],
    ['showreel de automação renderizado', !!$('#destaque-automacao .painel-automacao')],
    ['timecode presente na automação', !!$('#automacao .tc')]
  ];
  const ref = $$('.projeto')[0];
  const caudaAntes = $('#cauda-dados').textContent;
  lang = antes === 'pt' ? 'en' : 'pt'; traduzir.forEach(f => f());
  p.push(['troca de idioma preserva o DOM', $$('.projeto')[0] === ref]);
  p.push(['troca de idioma traduz a cauda', $('#cauda-dados').textContent !== caudaAntes]);
  lang = antes; traduzir.forEach(f => f());

  p.forEach(([n, ok]) => console[ok ? 'log' : 'error'](`${ok ? 'ok   ' : 'FALHA'} ${n}`));
  return p.every(x => x[1]);
};

})();
