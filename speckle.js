/* TUSGO — textura de speckle nas imagens que imitam tela de ultrassom (regra de 07/12/2026).
   Roda no navegador sobre os SVGs já inseridos na página (questões e aulas):
   - acha as telas de USG: SVG com fundo preto ocupando tudo, ou painel <g> cujo 1º elemento é um retângulo preto;
   - o que é tom de cinza (anatomia) vai para um grupo com filtro de grão + desfoque leve + ganho caindo com a profundidade;
   - o que é colorido ou texto (cálipers, setas, números, Doppler colorido, rótulos) fica por cima, nítido.
   Esquemas de fundo claro (anatomia, fluxogramas) não são tocados. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  let n = 0;
  const hex = c => { let h = c.slice(1); if (h.length === 3) h = h.replace(/./g, x => x + x); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
  function cinza(c) {
    if (c == null) return null;                          // sem atributo: herda
    c = String(c).trim().toLowerCase();
    if (!c || c === "none" || c === "transparent" || c.startsWith("url(")) return true;
    if (/^(black|white|gray|grey|silver)$/.test(c)) return true;
    let rgb = null;
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(c)) rgb = hex(c);
    else { const m = c.match(/^rgba?\(([^)]+)\)/); if (m) rgb = m[1].split(",").slice(0, 3).map(parseFloat); }
    if (!rgb) return false;
    return Math.max(...rgb) - Math.min(...rgb) < 20;
  }
  const NAO_DESENHO = /^(defs|title|desc|style|marker|lineargradient|radialgradient|filter|clippath|mask|pattern|symbol)$/i;
  // separa um nó em [parte cinza, parte colorida]; grupos são divididos mantendo os atributos (transform etc.)
  function separar(el, herF, herS) {
    if (el.nodeType !== 1) return [null, null];
    const tag = el.tagName.toLowerCase();
    if (NAO_DESENHO.test(tag)) return [el, null];
    if (tag === "text" || tag === "tspan") return [null, el];
    const f = el.getAttribute("fill") ?? herF, s = el.getAttribute("stroke") ?? herS;
    if (tag === "g" || tag === "a") {
      const g = el.cloneNode(false), c = el.cloneNode(false);
      [...el.childNodes].forEach(k => { const [a, b] = separar(k, f, s); if (a) g.appendChild(a); if (b) c.appendChild(b); });
      return [g.childNodes.length ? g : null, c.childNodes.length ? c : null];
    }
    const colorido = cinza(f) === false || cinza(s) === false;
    return colorido ? [null, el] : [el, null];
  }
  function defsDe(svg) { let d = svg.querySelector(":scope > defs"); if (!d) { d = document.createElementNS(NS, "defs"); svg.insertBefore(d, svg.firstChild); } return d; }
  function filtro(id, desfoque, freq) {
    return `<filter id="${id}" filterUnits="objectBoundingBox" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="${desfoque}" result="base"/>
      <feTurbulence type="fractalNoise" baseFrequency="${freq} ${2 * freq}" numOctaves="2" seed="3" result="ru"/>
      <feColorMatrix in="ru" type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" result="rg"/>
      <feComponentTransfer in="rg" result="pt">
        <feFuncR type="gamma" amplitude="2.6" exponent="2.4" offset="-0.15"/><feFuncG type="gamma" amplitude="2.6" exponent="2.4" offset="-0.15"/>
        <feFuncB type="gamma" amplitude="2.6" exponent="2.4" offset="-0.15"/><feFuncA type="linear" slope="0" intercept="1"/>
      </feComponentTransfer>
      <feComposite in="base" in2="pt" operator="arithmetic" k1="1.05" k2="0.42" k3="0" k4="0" result="mix"/>
      <feGaussianBlur in="mix" stdDeviation="0.5"/></filter>`;
  }
  const ehPreto = r => r && r.tagName.toLowerCase() === "rect" && /^(#000|#000000|black)$/i.test(r.getAttribute("fill") || "");
  const primeiro = el => [...el.children].find(k => !NAO_DESENHO.test(k.tagName));
  // aplica numa tela: cont = <svg> ou <g>; fundo = retângulo preto que define a área da tela
  function aplicar(svg, cont, fundo) {
    const id = "sp" + (++n), x = +(fundo.getAttribute("x") || 0), y = +(fundo.getAttribute("y") || 0);
    const w = +fundo.getAttribute("width"), h = +fundo.getAttribute("height"), rx = fundo.getAttribute("rx") || 0;
    if (!w || !h) return;
    // Doppler espectral (traçado em fundo quase preto): grão mais fino, sem curva de ganho
    const espectro = !!cont.querySelector('rect[fill="#080808"][width="350"]');
    // escala do grão e do desfoque pelo tamanho da figura (amostra aprovada: 1080 px de largura, desfoque 3,5)
    const vbW = +((svg.getAttribute("viewBox") || "").split(/[\s,]+/)[2]) || 420, k = vbW / 1080;
    const desf = espectro ? 0.8 : Math.max(0.6, 3.5 * k * Math.min(1, w / (0.6 * vbW))), freq = Math.min(0.4, 0.14 / k);
    defsDe(svg).insertAdjacentHTML("beforeend", filtro(id, desf.toFixed(2), freq.toFixed(3)) +
      `<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>` +
      `<clipPath id="${id}c"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/></clipPath>`);
    const tex = document.createElementNS(NS, "g"), cima = document.createElementNS(NS, "g"), clip = document.createElementNS(NS, "g");
    tex.setAttribute("filter", `url(#${id})`); clip.setAttribute("clip-path", `url(#${id}c)`);
    [...cont.childNodes].forEach(k => {
      if (k.nodeType !== 1) return;
      if (NAO_DESENHO.test(k.tagName)) return;               // defs ficam onde estão
      const [a, b] = separar(k, null, null);
      if (a) tex.appendChild(a); if (b) cima.appendChild(b);
      if (k.parentNode === cont) cont.removeChild(k);
    });
    clip.appendChild(tex);
    if (!espectro) clip.insertAdjacentHTML("beforeend", `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}g)"/>`);
    cont.appendChild(clip); cont.appendChild(cima);
    // raster único: a camada texturizada vira uma imagem (cache por conteúdo), para o filtro não ser
    // recalculado a cada nova renderização da tela (pesado no celular); cálipers e textos seguem em vetor
    const outrasDefs = [...svg.querySelectorAll(":scope > defs > :not(filter):not(clipPath):not([id^=sp])")].map(e => e.outerHTML).join("");
    const chave = [x, y, w, h, desf.toFixed(2), freq.toFixed(3), tex.innerHTML].join("|");
    const fonte = `<svg xmlns="${NS}" viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * ESC)}" height="${Math.round(h * ESC)}"><defs>${outrasDefs}${filtro("f", desf.toFixed(2), freq.toFixed(3))}</defs><g filter="url(#f)">${tex.innerHTML}</g></svg>`;
    pedir(chave, fonte, url => {
      if (!tex.isConnected && !tex.parentNode) return;
      const im = document.createElementNS(NS, "image");
      [["x", x], ["y", y], ["width", w], ["height", h], ["preserveAspectRatio", "none"], ["href", url]].forEach(([a, v]) => im.setAttribute(a, v));
      tex.replaceWith(im);
    });
  }
  const ESC = 2.2;                       // resolução do raster (× unidades do viewBox)
  const cache = new Map(), espera = new Map();
  function pedir(chave, fonte, usar) {
    const url = cache.get(chave);
    if (url) return usar(url);           // já pronto: troca antes de pintar
    if (espera.has(chave)) return espera.get(chave).push(usar);
    espera.set(chave, [usar]);
    const fila = () => rasterizar(fonte).then(u => { cache.set(chave, u); (espera.get(chave) || []).forEach(f => f(u)); espera.delete(chave); })
      .catch(() => espera.delete(chave));   // falhou: fica o filtro ao vivo
    (window.requestIdleCallback || (f => setTimeout(f, 30)))(fila, { timeout: 400 });
  }
  function rasterizar(fonte) {
    return new Promise((ok, falha) => {
      const img = new Image();
      img.onload = () => {
        try {
          const cv = document.createElement("canvas"); cv.width = img.width; cv.height = img.height;
          const cx = cv.getContext("2d"); cx.fillStyle = "#000"; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0);
          cv.toBlob(b => b ? ok(URL.createObjectURL(b)) : falha(), "image/jpeg", 0.9);
        } catch (e) { falha(e); }
      };
      img.onerror = falha;
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(fonte);
    });
  }
  function processar(svg) {
    if (svg.hasAttribute("data-sp")) return;
    svg.setAttribute("data-sp", "");
    try {
      const vb = (svg.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number), r = primeiro(svg);
      if (ehPreto(r) && vb.length === 4 && +r.getAttribute("width") >= vb[2] * .95 && +r.getAttribute("height") >= vb[3] * .95) { aplicar(svg, svg, r); return; }
      // painéis "como aparece no exame" dentro das figuras das aulas
      [...svg.querySelectorAll("g")].forEach(g => { const f = primeiro(g); if (ehPreto(f) && !g.closest("[data-sp-tela]")) { g.setAttribute("data-sp-tela", ""); aplicar(svg, g, f); } });
    } catch (e) { console.warn("speckle:", e); }
  }
  const varrer = raiz => (raiz || document).querySelectorAll("svg:not([data-sp])").forEach(processar);
  window.SPECKLE = { varrer, processar };
  const iniciar = () => { const app = document.getElementById("app") || document.body; varrer(app); new MutationObserver(() => varrer(app)).observe(app, { childList: true, subtree: true }); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", iniciar) : iniciar();
})();
