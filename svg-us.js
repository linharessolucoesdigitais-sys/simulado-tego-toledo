/* Título USG — desenhos comuns das questões com imagem (esquemas próprios em SVG, estilo tela de ultrassom).
   Usado pelos lotes imagens02.js em diante: window.USG.{setor, linear, preto, seta, num, txt, cal, ...}. */
(function () {
  const DEF = `<defs><marker id="sa" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#ffd400"/></marker></defs>`;
  const abre = `<svg viewBox="0 0 420 280" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="13">${DEF}<rect width="420" height="280" fill="#000"/>`;
  const U = {};
  U.setor = i => `${abre}<path d="M210 6 L22 266 A290 290 0 0 0 398 266 Z" fill="#1e1e1e"/>${i}</svg>`;
  U.linear = i => `${abre}<rect x="18" y="6" width="384" height="268" fill="#1e1e1e"/>${i}</svg>`;
  U.preto = i => `${abre}${i}</svg>`;
  // seta com ponta desenhada (não depende de <marker>, que some quando outra figura da página está oculta)
  U.seta = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), L = 11, W = 0.42;
    const p = (ang) => `${(x2 - L * Math.cos(ang)).toFixed(1)} ${(y2 - L * Math.sin(ang)).toFixed(1)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 8 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 8 * Math.sin(a)).toFixed(1)}" stroke="#ffd400" stroke-width="2.5"/><path d="M${x2} ${y2} L${p(a - W)} L${p(a + W)}Z" fill="#ffd400"/>`;
  };
  U.num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" fill="#ffd400"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#000">${n}</text>`;
  U.txt = (x, y, t, a = "start") => `<text x="${x}" y="${y}" fill="#e8e8e8" font-size="12" text-anchor="${a}">${t}</text>`;
  const mais = (x, y) => `<path d="M${x - 5} ${y}h10M${x} ${y - 5}v10" stroke="#7fd3ff" stroke-width="2"/>`;
  U.cal = (x1, y1, x2, y2, rot) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7fd3ff" stroke-width="1.5" stroke-dasharray="3 3"/>${mais(x1, y1)}${mais(x2, y2)}${rot ? U.txt((x1 + x2) / 2 + 8, (y1 + y2) / 2 - 6, rot) : ""}`;
  U.vasos = (pts, cor = "#e0362c") => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r || 4}" fill="${cor}"/>`).join("");
  U.circ = (x, y, r, cor, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}" ${extra}/>`;
  U.elip = (x, y, rx, ry, cor, extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${cor}" ${extra}/>`;
  // anel de pontos (folículos, alças etc.)
  U.anel = (cx, cy, rx, ry, n, r, cor = "#060606") => Array.from({ length: n }, (_, k) => { const a = k / n * Math.PI * 2; return `<circle cx="${(cx + rx * Math.cos(a)).toFixed(0)}" cy="${(cy + ry * Math.sin(a)).toFixed(0)}" r="${r}" fill="${cor}"/>`; }).join("");
  // pontos espalhados determinísticos (debris, sludge, ecos)
  U.pontos = (x, y, w, h, n, r = 2.4, cor = "#e6e6e6") => Array.from({ length: n }, (_, k) => `<circle cx="${(x + (k * 37.7) % w).toFixed(0)}" cy="${(y + (k * 23.3) % h).toFixed(0)}" r="${r}" fill="${cor}"/>`).join("");
  // útero sagital (TV), ovário, mama, axila, crânio fetal
  U.UT = `<ellipse cx="200" cy="140" rx="135" ry="72" fill="#6f6f6f"/>`;
  U.ENDO = `<path d="M85 142 Q200 124 315 142 Q200 158 85 142Z" fill="#c4c4c4"/>`;
  U.MAMA = `<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="55" fill="#3a3a3a"/><path d="M18 72 Q120 62 210 72 T402 70 V200 H18Z" fill="#8a8a8a"/><rect x="18" y="200" width="384" height="22" fill="#3a3a3a"/><rect x="18" y="222" width="384" height="52" fill="#565656"/><g stroke="#6a6a6a" stroke-width="2"><line x1="18" y1="240" x2="402" y2="236"/><line x1="18" y1="256" x2="402" y2="252"/></g><g stroke="#bdbdbd" stroke-width="1.5"><path d="M60 20 Q70 45 66 72"/><path d="M180 20 Q190 45 186 70"/><path d="M330 20 Q320 45 326 72"/></g>`;
  U.AXILA = `<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="200" fill="#4a4a4a"/><rect x="18" y="217" width="384" height="57" fill="#585858"/>`;
  U.CRANIO = `<ellipse cx="210" cy="140" rx="160" ry="112" fill="#2a2a2a" stroke="#e6e6e6" stroke-width="7"/>`;
  U.FOICE = `<line x1="52" y1="140" x2="368" y2="140" stroke="#bdbdbd" stroke-width="2"/>`;
  // tórax fetal axial (costelas, coluna) e abdome fetal
  U.TORAX = `<circle cx="210" cy="140" r="110" fill="#4a4a4a" stroke="#cfcfcf" stroke-width="3"/><circle cx="210" cy="238" r="12" fill="#e6e6e6"/>`;
  U.ABD = `<circle cx="210" cy="140" r="100" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/><circle cx="210" cy="228" r="12" fill="#e6e6e6"/>`;
  // modo M: linhas horizontais (onduladas = movimento cardíaco; retas = sem atividade)
  U.modoM = (ondula) => `<rect x="20" y="180" width="380" height="94" fill="#0a0a0a" stroke="#333"/>` + [196, 214, 232, 250].map((y, k) => `<path d="M24 ${y} ${Array.from({ length: 38 }, (_, i) => `L${24 + i * 10} ${(y + (ondula ? (i % 2 ? 6 : -6) * (k % 2 ? 1 : -1) : 0)).toFixed(0)}`).join(" ")}" stroke="#cfcfcf" stroke-width="2" fill="none"/>`).join("") + U.txt(26, 176, "modo M");
  // Doppler espectral: f(t) em cm/s, t de 0 a 1 em cada ciclo
  U.g = (t, m, s) => Math.exp(-((t - m) ** 2) / (2 * s * s));
  U.espectro = function (f, o = {}) {
    const lim = o.lim || 100, base = o.base || 150, k = 110 / lim, x0 = 40, x1 = 380, n = o.ciclos || 3, pts = [];
    for (let x = x0; x <= x1; x += 3) pts.push([x, f(((x - x0) / (x1 - x0) * n) % 1)]);
    const Y = v => (base - Math.max(-lim, Math.min(lim, v)) * k).toFixed(1);
    const caminho = s => `M${x0} ${base} ` + pts.map(([x, v]) => `L${x} ${Y(s * v)}`).join(" ") + ` L${x1} ${base}Z`;
    let s = `<path d="${caminho(1)}" fill="#e6e6e6" opacity=".92"/>`;
    if (o.espelho) s += `<path d="${caminho(-1)}" fill="#e6e6e6" opacity=".45"/>`;
    s += `<line x1="${x0}" y1="${base}" x2="${x1 + 6}" y2="${base}" stroke="#7fd3ff" stroke-width="1.2"/>`;
    s += U.txt(392, 44, "+" + lim) + U.txt(392, base + 4, "0") + U.txt(392, 264, "−" + lim) + U.txt(392, 278, "cm/s");
    if (o.rotulo) s += U.txt(44, 24, o.rotulo);
    return U.preto(`<rect x="36" y="38" width="350" height="228" fill="#080808" stroke="#333"/>${s}`);
  };
  U.umb = d => t => t < 0.12 ? d + (90 - d) * (t / 0.12) : d + (90 - d) * Math.pow(1 - (t - 0.12) / 0.88, 1.8);
  U.dv = a => t => 30 + 50 * U.g(t, .2, .07) + 35 * U.g(t, .55, .08) - (30 - a) * U.g(t, .88, .05);
  U.acm = k => t => k * (8 + 80 * U.g(t, .1, .04) + 9 * U.g(t, .3, .08));
  // provas
  U.P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  U.P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  U.P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  // fábrica de questões de um lote
  U.lote = prefixo => { let n = 0; return (dia, area, tema, img, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: prefixo + String(++n).padStart(3, "0"), dia, area, tema, img, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado }); };
  U.fig = s => `<div class="fig">${s}</div>`;
  window.USG = U;
})();
