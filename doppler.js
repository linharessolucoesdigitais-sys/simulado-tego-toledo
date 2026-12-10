/* Simulado TEGO — 20 questões de Doppler obstétrico (área "DP"), com imagens próprias em SVG.
   Acrescenta as questões em window.BANCO_DP e as imagens em window.IMG. */
(function () {
  const U = window.USG, IMG = window.IMG, F = "#060606", R = "#e0362c", B = "#2f7fe0";
  const img = (tema, svg, cap) => IMG[tema] = { svg, cap };
  const Q = [];
  const q = (tema, enun, alts, com) => Q.push({ area: "DP", tema, enun, alts: alts.map(([t, ok, e]) => ({ t, ok, e })), com });

  /* ---------- imagens ---------- */
  const uterina = (base, pico, notch) => t => base + pico * U.g(t, .12, .045) + notch * U.g(t, .3, .05) + (base * .4) * U.g(t, .6, .25);
  img("Artérias uterinas no 1º trimestre", U.espectro(uterina(12, 90, 24), { lim: 120, rotulo: "Artéria uterina D — 12s3d · IP 2,62 (média D/E 2,58)" }), "Doppler da artéria uterina direita, por via transabdominal.");
  img("Artérias uterinas no 2º trimestre", U.espectro(uterina(24, 80, 30), { lim: 120, rotulo: "Artéria uterina E — 23 semanas · incisura protodiastólica" }), "Doppler da artéria uterina esquerda (a direita tem aspecto semelhante).");
  img("Artéria umbilical — técnica", U.setor(
    `<path d="M118 118 C150 190 190 210 230 160 S300 110 330 190 S350 240 360 240" stroke="${R}" stroke-width="9" fill="none"/>` +
    `<path d="M106 122 C138 202 186 222 230 172 S292 122 322 202 S342 252 352 250" stroke="${B}" stroke-width="7" fill="none"/>` +
    U.elip(110,92,62,40,"#6c6c6c") + U.txt(82,92,"abdome fetal") +
    `<rect x="300" y="236" width="90" height="30" fill="#9a9a9a"/>` + U.txt(310,256,"placenta") +
    U.num(228,138,1) + U.num(102,150,2) + U.num(372,222,3) + U.txt(28,30,"Cordão umbilical — Doppler colorido")),
    "Pontos possíveis para a amostra de Doppler no cordão: 1, 2 e 3.");
  img("Diástole zero na umbilical", U.espectro(t => t < .12 ? 90 * t / .12 : t < .6 ? 90 * Math.pow(1 - (t - .12) / .48, 2.2) : 0, { lim: 100, rotulo: "Artéria umbilical — 33 semanas" }), "Doppler espectral da artéria umbilical (alça livre).");
  img("Ducto venoso alterado", U.espectro(U.dv(-16), { lim: 100, rotulo: "Ducto venoso — 28 semanas" }), "Doppler espectral do ducto venoso.");
  img("Ducto venoso — técnica", U.setor(
    U.elip(210,150,150,92,"#5e5e5e") + U.circ(330,150,30,"#4a4a4a") +
    `<path d="M80 205 Q150 170 205 150" stroke="${R}" stroke-width="11" fill="none"/>` +
    `<path d="M205 150 L262 118" stroke="#ffd84a" stroke-width="5"/><path d="M215 145 L240 131" stroke="#7fe8ff" stroke-width="5"/>` +
    `<path d="M262 118 Q290 104 312 108" stroke="${B}" stroke-width="10" fill="none"/>` +
    U.num(140,198,1) + U.num(234,150,2) + U.num(306,86,3) + U.txt(28,30,"Abdome fetal — sagital, Doppler colorido") + U.txt(28,262,"1: veia umbilical · 3: junto ao átrio")),
    "Corte sagital do tronco fetal com Doppler colorido.");
  img("Artéria cerebral média — técnica", U.preto(
    `<ellipse cx="210" cy="140" rx="160" ry="112" fill="#2a2a2a" stroke="#e6e6e6" stroke-width="7"/>` +
    U.elip(210,140,26,20,"#4a4a4a") +
    `<path d="M196 128 Q150 112 92 70" stroke="${R}" stroke-width="7" fill="none"/><path d="M224 128 Q270 112 330 72" stroke="${R}" stroke-width="7" fill="none"/>` +
    `<path d="M196 152 Q206 168 224 152" stroke="${R}" stroke-width="5" fill="none"/>` +
    U.num(170,104,1) + U.num(104,62,2) + U.seta(300,262,236,154) + U.txt(306,272,"polígono de Willis") +
    U.txt(14,22,"Crânio fetal — axial, Doppler colorido")),
    "Corte axial do crânio com o polígono de Willis (1 e 2 indicam pontos da ACM).");
  img("Relação cérebro-placentária", U.espectro(t => 22 + 60 * U.g(t, .1, .045) + 12 * U.g(t, .32, .1), { lim: 80, rotulo: "ACM — 37 semanas · IP 1,20" }), "Doppler da ACM (o IP da artéria umbilical foi 1,25).");
  img("Anemia por parvovírus", U.espectro(U.acm(0.63), { lim: 80, rotulo: "ACM — 24 semanas · PVS 55 cm/s" }), "Doppler da artéria cerebral média com ângulo próximo de 0°.");
  img("PVS da ACM no termo", U.espectro(U.acm(0.94), { lim: 120, rotulo: "ACM — 36 semanas · PVS 83 cm/s (1,55 MoM)" }), "Doppler da ACM em gestante aloimunizada.");
  img("TAPS", U.espectro(U.acm(0.68), { lim: 80, rotulo: "ACM feto A — 28 semanas · PVS 1,60 MoM" }), "Doppler da ACM do feto A (no feto B, PVS de 0,80 MoM).");
  img("Restrição seletiva em monocoriônicos", U.espectro(t => { const k = Math.min(3, Math.floor(t * 4)), u = t * 4 - k; return U.umb([6, -14, 2, -18][k])(u); }, { lim: 100, ciclos: 1, rotulo: "Artéria umbilical — feto menor, 24 semanas" }), "Doppler da artéria umbilical do feto menor.");
  img("Pulsação da veia umbilical", U.espectro(t => 18 - 13 * U.g(t, .82, .06), { lim: 40, rotulo: "Veia umbilical (alça livre) — 29 semanas" }), "Doppler da veia umbilical numa alça livre do cordão.");
  img("Constrição do ducto arterioso", U.espectro(t => 46 + 140 * U.g(t, .16, .07) + 20 * U.g(t, .4, .12), { lim: 200, rotulo: "Ducto arterioso — 30 semanas · S 190 · D 46 cm/s · IP 1,5" }), "Doppler do ducto arterioso no corte dos três vasos.");
  img("Fisiologia das artérias uterinas", U.espectro(uterina(42, 58, 0), { lim: 120, rotulo: "Artéria uterina — 32 semanas · IP 0,68" }), "Doppler de artéria uterina no terceiro trimestre.");
  img("Índices Doppler", U.espectro(t => t < .12 ? 15 + 45 * (t / .12) : 15 + 45 * Math.pow(1 - (t - .12) / .88, 1.8), { lim: 80, rotulo: "S = 60 cm/s · D = 15 cm/s · Vmédia = 30 cm/s" }), "Doppler espectral com as velocidades medidas.");
  img("Segurança — embrião", U.setor(
    U.elip(210,92,64,42,F) + U.elip(214,100,22,11,"#8a8a8a") + U.circ(244,84,8,"#000",`stroke="#cfcfcf" stroke-width="2"`) +
    `<line x1="214" y1="8" x2="214" y2="176" stroke="#7fd3ff" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    U.modoM(true) + U.txt(28,30,"7 semanas — saco gestacional")),
    "Embrião de 7 semanas, com registro da atividade cardíaca.");
  img("Regurgitação tricúspide no 1º trimestre", U.espectro(t => 34 * U.g(t, .1, .05) + 48 * U.g(t, .28, .05) - 96 * U.g(t, .65, .11), { lim: 120, rotulo: "Valva tricúspide — 12s4d" }).replace("</svg>",`<g font-size="11" fill="#ffd400"><text x="47" y="110">E</text><text x="68" y="96">A</text></g>` +`<path d="M81 254 V262 H152 V254" stroke="#7fd3ff" stroke-width="1.5" fill="none"/><text x="116" y="276" fill="#7fd3ff" font-size="11" text-anchor="middle">sístole: do fim de A até a próxima E</text>` +`<path d="M84 246 H148" stroke="#ffd400" stroke-width="2" stroke-dasharray="4 3"/><text x="152" y="250" fill="#ffd400" font-size="11">jato</text>` + "</svg>"), "Doppler pulsado sobre a valva tricúspide, no corte de quatro câmaras.");
  img("Ducto venoso no 1º trimestre", U.espectro(U.dv(-12), { lim: 80, rotulo: "Ducto venoso — 12s6d · CCN 68 mm" }), "Doppler do ducto venoso no rastreamento do primeiro trimestre.");
  // aliasing: picos cortados no topo da escala (+50) e as pontas rebatidas a partir da borda de baixo (−50)
  (function () {
    const lim = 50, base = 150, k = 110 / lim, x0 = 40, x1 = 380, n = 3;
    const f = t => U.umb(22)(t) * 0.8;            // pico real ~72 cm/s, diástole ~18 cm/s
    const Y = v => (base - v * k).toFixed(1), fundo = base + 110;
    let topo = `M${x0} ${base}`, pontas = "";
    let aberta = false, seg = "";
    for (let x = x0; x <= x1; x += 2) {
      const v = f(((x - x0) / (x1 - x0) * n) % 1);
      topo += ` L${x} ${Y(Math.min(v, lim))}`;
      if (v > lim) { if (!aberta) { seg = `M${x} ${fundo}`; aberta = true; } seg += ` L${x} ${Y(v - 2 * lim)}`; }
      else if (aberta) { pontas += seg + ` L${x} ${fundo}Z`; aberta = false; }
    }
    topo += ` L${x1} ${base}Z`;
    const s = `<rect x="36" y="38" width="350" height="228" fill="#080808" stroke="#333"/>` +
      `<path d="${topo}" fill="#e6e6e6" opacity=".92"/><path d="${pontas}" fill="#e6e6e6" opacity=".92"/>` +
      `<line x1="${x0}" y1="${base}" x2="${x1 + 6}" y2="${base}" stroke="#7fd3ff" stroke-width="1.2"/>` +
      U.txt(392, 44, "+50") + U.txt(392, base + 4, "0") + U.txt(392, 264, "−50") + U.txt(392, 278, "cm/s") + U.txt(44, 24, "Artéria umbilical — escala ±50 cm/s") +
      U.seta(212, 172, 168, 44) + U.txt(216, 178, "pico cortado no topo") +
      U.seta(212, 204, 180, 236) + U.txt(216, 206, "ponta do pico surge embaixo");
    img("Aliasing", U.preto(s), "Doppler da artéria umbilical com a configuração atual do aparelho.");
  })();

  /* ---------- questões ---------- */
  q("Artérias uterinas no 1º trimestre",
    "Primigesta de 34 anos, com 12 semanas e 3 dias, faz rastreamento combinado de pré-eclâmpsia (história, pressão arterial média, Doppler das artérias uterinas e PlGF). O IP médio das artérias uterinas está acima do percentil 95, e o risco calculado de pré-eclâmpsia pré-termo é de 1:45. A conduta indicada é:",
    [["Ácido acetilsalicílico 150 mg à noite, iniciado agora e mantido até 36 semanas.", 1, "O estudo ASPRE mostrou que o AAS 150 mg à noite, começado entre 11 e 14 semanas em gestantes com risco de 1:100 ou maior, reduz em cerca de 60% a pré-eclâmpsia pré-termo (e em cerca de 80% a que leva ao parto antes de 34 semanas). O ideal é começar antes de 16 semanas."],
     ["Repetir o Doppler com 20 a 24 semanas e só então decidir pelo AAS.", 0, "O benefício do AAS depende de começar cedo, antes de 16 semanas, quando a invasão trofoblástica ainda está em curso. Esperar o segundo trimestre faz perder a janela de prevenção."],
     ["AAS 100 mg apenas se houver hipertensão crônica associada.", 0, "A indicação vem do risco calculado, não só dos fatores clínicos. A dose de 150 mg é a testada no ASPRE; doses menores parecem menos eficazes em gestantes com IMC maior."],
     ["Heparina de baixo peso molecular profilática até o parto.", 0, "A heparina não previne pré-eclâmpsia em gestantes sem trombofilia ou síndrome antifosfolípide. A prevenção de primeira linha é o AAS."],
     ["Interromper a gestação no termo precoce, com 37 semanas, sem outra medida.", 0, "O rastreamento positivo indica risco, não doença. A conduta é preventiva (AAS), com vigilância de pressão e crescimento, e não antecipar o parto de rotina."]],
    "IP das uterinas acima do percentil 95 ou risco de 1:100 ou maior: AAS 150 mg à noite, de antes de 16 semanas até 36 semanas.");

  q("Artérias uterinas no 2º trimestre",
    "No morfológico de 23 semanas de uma gestante sem rastreamento no primeiro trimestre, o Doppler mostra incisura protodiastólica bilateral nas artérias uterinas e IP médio de 1,75 (acima do percentil 95). A biometria e o líquido amniótico são normais. A interpretação e a conduta mais adequadas são:",
    [["Achado fisiológico nessa idade gestacional, sem necessidade de seguimento.", 0, "A incisura pode ser fisiológica no primeiro trimestre, mas tende a desaparecer até 24 a 26 semanas. Incisura bilateral com IP acima do percentil 95 em 23 semanas reflete invasão trofoblástica inadequada."],
     ["Risco aumentado de pré-eclâmpsia e restrição de crescimento; intensificar a vigilância de pressão arterial, proteinúria, crescimento fetal e Doppler.", 1, "O IP elevado no segundo trimestre identifica gestantes com maior risco de pré-eclâmpsia precoce, restrição de crescimento e descolamento de placenta. O valor preditivo positivo é modesto, então a conduta é vigilância mais próxima (por exemplo, ultrassom de crescimento e Doppler a cada 2 a 4 semanas, e controle de pressão)."],
     ["Iniciar AAS agora, com a mesma eficácia de quando começado no primeiro trimestre.", 0, "O efeito do AAS é demonstrado quando começa antes de 16 semanas. Iniciar com 23 semanas não tem benefício comprovado na mesma magnitude."],
     ["Indica hipóxia fetal e exige interromper a gestação após o corticoide.", 0, "O Doppler das uterinas avalia a circulação materna da placenta, não a oxigenação do feto. Com biometria normal, não há indicação de parto."],
     ["Só tem valor se a incisura for do lado da placenta; do lado oposto, deve ser ignorada.", 0, "Usa-se o IP médio das duas artérias uterinas, porque a artéria do lado da placenta tende a ter resistência menor. Ignorar um dos lados reduz o desempenho do teste."]],
    "IP médio das uterinas acima do percentil 95 no segundo trimestre indica mais risco de pré-eclâmpsia e restrição. Vigilância; o AAS só tem benefício se começar antes de 16 semanas.");

  q("Artéria umbilical — técnica",
    "Na avaliação do Doppler da artéria umbilical de um feto de 30 semanas, o aparelho pode amostrar o cordão em diferentes pontos, como mostra a imagem. Em qual ponto o IP deve ser medido, e o que acontece se for medido nos outros?",
    [["Em 1 (alça livre). Junto à inserção abdominal (2) o IP fica mais alto, e junto à placenta (3) fica mais baixo.", 1, "O padrão é a alça livre, porque a impedância muda ao longo do cordão: é maior perto do feto e menor perto da placenta. Medir em 2 pode sugerir falsamente um IP alterado; medir em 3 pode mascarar um IP aumentado. Use ângulo menor que 30°, feto sem movimentos respiratórios e 3 a 10 ondas uniformes."],
     ["Em 2 (inserção abdominal), onde o IP é mais baixo e mais reprodutível.", 0, "Junto à inserção abdominal a resistência é maior, não menor. Esse local é usado para diástole ausente ou reversa só quando é difícil identificar a alça livre, e com valores de referência próprios."],
     ["Em 3 (inserção placentária), que reflete melhor a resistência placentária.", 0, "Perto da placenta o IP é o mais baixo do cordão e pode parecer normal mesmo com placentação comprometida. Não é o ponto de referência."],
     ["Em qualquer ponto, pois o IP é igual em todo o trajeto do cordão.", 0, "O IP varia ao longo do cordão. Por isso as curvas de referência foram construídas na alça livre."],
     ["Em 1, mas com ângulo de insonação de 60° e correção de ângulo, como nas artérias periféricas.", 0, "O local está certo, mas a técnica não. O IP é uma razão e depende pouco do ângulo, mas recomenda-se ângulo o mais próximo possível de 0° (menor que 30°) para obter boas ondas."]],
    "Artéria umbilical: alça livre, ângulo menor que 30°, feto em repouso. O IP é maior junto ao feto e menor junto à placenta.");

  q("Diástole zero na umbilical",
    "Gestante de 33 semanas com restrição de crescimento fetal (PFE abaixo do percentil 3). O Doppler da artéria umbilical está na imagem. O ducto venoso tem IP normal e a cardiotocografia é reativa. A conduta mais adequada é:",
    [["Manter acompanhamento ambulatorial semanal até 37 semanas.", 0, "Diástole ausente na artéria umbilical indica insuficiência placentária grave, com maior risco de acidose e óbito. Não é compatível com conduta ambulatorial até o termo."],
     ["Internar, completar o corticoide e programar o parto, de preferência por cesárea, nesta idade gestacional.", 1, "A imagem mostra diástole ausente (velocidade zero no fim da diástole). Pelas diretrizes da ISUOG, com diástole ausente o parto é indicado a partir de cerca de 32 semanas, após o corticoide, que se faz até 34 semanas. Como o feto tolera mal as contrações, a cesárea costuma ser a via preferida."],
     ["Repetir o Doppler em 2 semanas: diástole ausente só indica parto se o ducto venoso também se alterar.", 0, "Antes de 30 a 32 semanas, espera-se o ducto venoso ou a cardiotocografia se alterarem para tentar ganhar maturidade. Com 33 semanas, o risco de manter a gestação supera o da prematuridade."],
     ["Indução do parto com ocitocina, para evitar cesárea.", 0, "Com diástole ausente, a chance de sofrimento fetal durante a indução é alta. A cesárea eletiva é mais segura nesse cenário."],
     ["Corticoide e alta, com retorno em 1 semana.", 0, "O corticoide é parte da conduta, mas a alta não. É preciso internar para vigilância e programar o parto."]],
    "Artéria umbilical com diástole ausente: parto a partir de cerca de 32 semanas. Com diástole reversa: a partir de cerca de 30 semanas. Sempre após o corticoide, com cesárea preferida.");

  q("Ducto venoso alterado",
    "Feto com restrição de crescimento precoce, com 28 semanas. A artéria umbilical tem diástole reversa e o Doppler do ducto venoso está na imagem. A cardiotocografia computadorizada mostra variabilidade de curto prazo no limite inferior. Sobre esse achado, é correto afirmar:",
    [["É um achado precoce, que costuma preceder em semanas a alteração da artéria umbilical.", 0, "Na restrição precoce, a sequência típica é: artéria umbilical, depois ACM, depois ducto venoso. A alteração do ducto venoso é tardia e reflete descompensação cardíaca."],
     ["A onda a reversa reflete aumento da pressão venosa central e acidemia; está indicado o parto após o corticoide, se possível, com magnésio para neuroproteção.", 1, "A onda a ausente ou reversa no ducto venoso é o marcador Doppler mais forte de risco de óbito fetal a curto prazo. O estudo TRUFFLE apoiou a indicação de parto com base no ducto venoso (onda a no zero ou abaixo) ou na cardiotocografia computadorizada. Abaixo de 32 semanas, associa-se sulfato de magnésio para neuroproteção."],
     ["O ducto venoso só tem valor no primeiro trimestre, no rastreamento de aneuploidias.", 0, "O ducto venoso é usado nos dois contextos: no primeiro trimestre como marcador de aneuploidia e cardiopatia, e no segundo e terceiro trimestres para monitorar a descompensação na restrição de crescimento."],
     ["O padrão é normal; a onda a negativa corresponde à contração atrial fisiológica.", 0, "A onda a corresponde à contração atrial, mas no feto normal o fluxo continua anterógrado (positivo) nesse momento. Fluxo reverso indica disfunção cardíaca ou pós-carga elevada."],
     ["A conduta é aguardar até 32 semanas, pois o ducto venoso não muda o prognóstico.", 0, "A alteração do ducto venoso muda muito o prognóstico: o risco de óbito em poucos dias é alto. Esperar seria inadequado."]],
    "Onda a ausente ou reversa no ducto venoso: risco iminente de óbito. Parto após o corticoide, se possível, com magnésio abaixo de 32 semanas.");

  q("Ducto venoso — técnica",
    "Sobre a técnica para avaliar o ducto venoso no terceiro trimestre, usando a imagem como referência, assinale a alternativa correta:",
    [["Colocar a amostra em 1 (veia umbilical intra-abdominal), onde o fluxo é contínuo e mais fácil de obter.", 0, "A veia umbilical tem fluxo contínuo e não reflete as ondas do ciclo cardíaco como o ducto venoso. Amostrar ali registra o vaso errado."],
     ["Colocar a amostra em 2 (istmo do ducto venoso), onde o Doppler colorido mostra aliasing, com ângulo menor que 30° e volume de amostra pequeno.", 1, "O ducto venoso começa na veia umbilical, como um segmento estreito (istmo), onde a velocidade aumenta bruscamente. Por isso aparece aliasing no colorido, que ajuda a localizá-lo. O corte é sagital mediano ou transverso oblíquo do abdome, com feto em repouso, ângulo baixo e amostra pequena para não contaminar com vasos vizinhos."],
     ["Colocar a amostra em 3 (junto ao átrio direito), onde as ondas são mais amplas.", 0, "Perto da desembocadura, a onda se mistura com a da veia cava inferior e das veias hepáticas, e a onda a pode parecer reversa sem ser (falso-positivo)."],
     ["Usar ângulo de 60° e corrigir o ângulo, para medir a velocidade real.", 0, "O ducto venoso é avaliado pelo índice de pulsatilidade para veias e pela onda a. Recomenda-se ângulo próximo de 0°, sempre menor que 30°."],
     ["Fazer a medida durante os movimentos respiratórios fetais, que facilitam a visualização da onda a.", 0, "Os movimentos respiratórios alteram muito as ondas venosas e podem simular onda a reversa. A medida deve ser feita com o feto em apneia."]],
    "Ducto venoso: istmo (aliasing no colorido), ângulo menor que 30°, amostra pequena, feto em apneia. Cuidado com a contaminação pela veia cava ou pelas veias hepáticas.");

  q("Artéria cerebral média — técnica",
    "Para medir o pico de velocidade sistólica (PVS) da artéria cerebral média na suspeita de anemia fetal, assinale a técnica correta:",
    [["Corte axial do crânio no nível do polígono de Willis, amostra no terço proximal da ACM (ponto 1), ângulo próximo de 0°, sem correção de ângulo, e feto em repouso.", 1, "Essa é a técnica padronizada (Mari et al.). O PVS diminui ao longo do vaso, então medir longe da origem subestima a velocidade. Como é uma medida de velocidade absoluta, o ângulo precisa ser próximo de 0°. Usa-se o maior pico de várias ondas uniformes, sem pressionar a cabeça do feto com o transdutor."],
     ["Amostra no terço distal da ACM (ponto 2), onde o vaso é mais retilíneo.", 0, "No terço distal o PVS é menor, o que subestima a anemia e pode gerar falsos-negativos."],
     ["Qualquer segmento da ACM, com ângulo de 60° e correção de ângulo no aparelho.", 0, "A correção de ângulo grande introduz erro na medida de velocidade absoluta. O ideal é alinhar o vaso para insonar com ângulo próximo de 0°."],
     ["Medir durante os movimentos respiratórios, pois aumentam a velocidade e a sensibilidade.", 0, "Movimentos respiratórios e movimentos fetais alteram a velocidade e geram resultados falsos. A medida deve ser feita com o feto em repouso."],
     ["Usar a ACM mais próxima do transdutor e comprimir bem o abdome materno para melhorar a imagem.", 0, "A ACM mais próxima costuma ser a mais fácil, mas comprimir a cabeça fetal com o transdutor pode alterar a hemodinâmica cerebral e a velocidade. A pressão deve ser mínima."]],
    "PVS da ACM: polígono de Willis, terço proximal, ângulo próximo de 0° sem correção, feto em repouso. Anemia se o valor for maior que 1,5 MoM.");

  q("Relação cérebro-placentária",
    "Gestante de 37 semanas com peso fetal estimado no percentil 8. O IP da artéria umbilical é de 1,25 (normal) e o IP da ACM está na imagem. O percentil 5 da relação cérebro-placentária (RCP) nessa idade gestacional é de cerca de 1,1. Assinale a alternativa correta:",
    [["RCP = 1,25 ÷ 1,20 = 1,04, valor normal porque é maior que 1.", 0, "A fórmula está invertida: a RCP é o IP da ACM dividido pelo IP da artéria umbilical. Além disso, o ponto de corte depende da idade gestacional (percentil 5), não do número 1."],
     ["RCP = 1,20 ÷ 1,25 = 0,96, abaixo do percentil 5; somada ao PFE abaixo do percentil 10, caracteriza restrição de crescimento tardia.", 1, "RCP = IP da ACM ÷ IP da artéria umbilical = 0,96, abaixo do percentil 5. Reflete redistribuição do fluxo para o cérebro (vasodilatação cerebral), mesmo com a artéria umbilical normal. Pelo Delphi, PFE abaixo do percentil 10 com RCP abaixo do percentil 5 já define restrição tardia, e o parto é recomendado por volta de 37 a 38 semanas."],
     ["A RCP não tem valor depois de 34 semanas; deve-se usar só a artéria umbilical.", 0, "É o contrário: na restrição tardia a artéria umbilical costuma ser normal, e a RCP (ou o IP da ACM) é o que detecta a hipóxia crônica. É justamente no fim da gestação que a RCP é mais útil."],
     ["RCP baixa indica aumento da resistência cerebral e deve ser tratada com repouso.", 0, "RCP baixa reflete queda da resistência cerebral (vasodilatação) e/ou aumento da resistência placentária. Repouso não muda o quadro."],
     ["A RCP baixa indica parto imediato por cesárea, qualquer que seja a idade gestacional.", 0, "Na restrição tardia, a RCP baixa orienta a vigilância e o parto a termo (37 a 38 semanas). Ela não indica cesárea por si só; a indução é possível com monitorização contínua."]],
    "RCP = IP da ACM ÷ IP da umbilical. Abaixo do percentil 5 indica redistribuição. Com PFE abaixo do percentil 10, define restrição tardia (Delphi).");

  q("Anemia por parvovírus",
    "Gestante com 24 semanas e quadro viral recente, com IgM positiva para parvovírus B19. A ultrassonografia mostra ascite fetal, derrame pericárdico e cardiomegalia. O PVS da ACM está na imagem; a mediana para 24 semanas é de cerca de 30 cm/s. A conduta é:",
    [["Conduta expectante, pois a infecção por parvovírus regride espontaneamente na maioria dos casos.", 0, "Muitos fetos expostos não se infectam ou têm anemia leve, mas um feto hidrópico com PVS de cerca de 1,8 MoM tem anemia grave. Sem tratamento, a mortalidade é alta."],
     ["Cordocentese com transfusão intrauterina de hemácias, com plaquetas disponíveis.", 1, "PVS de 55 cm/s, cerca de 1,8 MoM (acima de 1,5 MoM), com hidropisia indica anemia grave por aplasia eritroide. A transfusão intrauterina reduz muito a mortalidade. O parvovírus também pode causar plaquetopenia grave, por isso convém ter plaquetas disponíveis no procedimento (risco de sangramento no local da punção)."],
     ["Imunoglobulina humana endovenosa materna como tratamento principal.", 0, "A imunoglobulina não demonstrou benefício no tratamento da anemia fetal por parvovírus. O tratamento eficaz é a transfusão intrauterina."],
     ["Interromper a gestação por cesárea após o corticoide.", 0, "Com 24 semanas, um feto hidrópico e anêmico tem prognóstico muito ruim se nascer. O tratamento intrauterino é preferível."],
     ["Antiviral materno (aciclovir) por 14 dias e repetir o Doppler.", 0, "Não há antiviral eficaz contra o parvovírus B19. O aciclovir age em herpesvírus."]],
    "Parvovírus com hidropisia e PVS acima de 1,5 MoM: transfusão intrauterina, com plaquetas disponíveis. Seguir com PVS semanal por 8 a 12 semanas após a infecção.");

  q("PVS da ACM no termo",
    "Gestante aloimunizada (anti-D), acompanhada com Doppler semanal, está com 36 semanas e 1 dia. O PVS da ACM é de 1,55 MoM (imagem), sem sinais de hidropisia. A conduta mais adequada é:",
    [["Transfusão intrauterina imediata, pois o PVS está acima de 1,5 MoM.", 0, "A partir de cerca de 35 semanas, a taxa de falsos-positivos do PVS aumenta, e o risco da cordocentese passa a superar o benefício. Nessa idade, a transfusão intrauterina costuma ser substituída pelo parto."],
     ["Programar o parto, com equipe neonatal preparada para avaliar hemoglobina e bilirrubina e eventualmente fazer exsanguineotransfusão.", 1, "Depois de 35 semanas, o PVS perde especificidade, e o risco da transfusão intrauterina não compensa diante da maturidade fetal. Recomenda-se o parto, com o recém-nascido avaliado logo (hemoglobina, bilirrubina, Coombs direto) e tratado com fototerapia ou exsanguineotransfusão, se necessário."],
     ["Repetir o Doppler em 2 semanas e manter a gestação até 40 semanas.", 0, "Na aloimunização com sinal de anemia, não se espera até 40 semanas. O parto é recomendado entre 37 e 38 semanas mesmo sem alterações, e antes se o PVS subir."],
     ["Imunoglobulina anti-D para neutralizar os anticorpos maternos.", 0, "A imunoglobulina anti-D só serve para prevenir a sensibilização. Não tem efeito em gestantes já aloimunizadas."],
     ["Corticoide para maturação pulmonar e repetir o PVS em 48 horas para confirmar.", 0, "Com 36 semanas, o corticoide não é indicado de rotina, e repetir o exame não muda a conduta: o feto já está maduro e o parto resolve o problema com segurança."]],
    "PVS da ACM acima de 1,5 MoM antes de cerca de 35 semanas: cordocentese e transfusão. Depois disso: parto, por causa dos falsos-positivos e do risco do procedimento.");

  q("TAPS",
    "Gestação gemelar monocoriônica diamniótica de 28 semanas, sem procedimentos anteriores. O PVS da ACM do feto A é de 1,60 MoM (imagem) e o do feto B é de 0,80 MoM. Os maiores bolsões verticais de líquido amniótico são de 4 cm e 5 cm, e a placenta do feto A é mais ecogênica e espessa que a do B. O diagnóstico é:",
    [["Síndrome de transfusão feto-fetal (TFF) estágio I de Quintero.", 0, "A TFF exige discordância de líquido: maior bolsão de 2 cm ou menos no doador e de 8 cm ou mais no receptor (antes de 20 semanas; mais de 10 cm depois). Com 4 e 5 cm, não há TFF."],
     ["Sequência anemia-policitemia (TAPS) espontânea, com o feto A anêmico (doador) e o B policitêmico (receptor).", 1, "A TAPS ocorre por anastomoses arteriovenosas muito finas, que passam só hemácias, sem desequilíbrio de volume, e por isso sem discordância de líquido. O diagnóstico pré-natal é feito por PVS acima de 1,5 MoM no doador e abaixo de 1,0 MoM no receptor, ou por diferença de PVS de 0,5 MoM ou mais. A placenta do doador anêmico fica hidrópica e ecogênica. Pode ser espontânea (3 a 5%) ou após laser."],
     ["Restrição de crescimento seletiva tipo II.", 0, "A restrição seletiva é definida pelo peso de um dos fetos abaixo do percentil 10 e pela discordância de peso. O tipo II se caracteriza por diástole ausente ou reversa persistente na umbilical do feto menor. O enunciado trata de discordância de PVS."],
     ["Aloimunização materna afetando apenas o feto A.", 0, "Na aloimunização os anticorpos atravessam para os dois fetos, que compartilham o mesmo genótipo nos monocoriônicos. O padrão de um anêmico e outro policitêmico é típico de TAPS."],
     ["Achado normal: diferenças de PVS são esperadas em gêmeos.", 0, "Diferença de PVS de 0,5 MoM ou mais, com um valor acima de 1,5 MoM, não é variação normal. É o critério diagnóstico de TAPS."]],
    "TAPS: PVS do doador acima de 1,5 MoM e do receptor abaixo de 1,0 MoM (ou diferença de 0,5 MoM ou mais), sem discordância de líquido. Monocoriônicos: PVS da ACM a cada 2 semanas a partir de 16 semanas.");

  q("Restrição seletiva em monocoriônicos",
    "Gestação monocoriônica diamniótica de 24 semanas. O feto menor tem peso estimado abaixo do percentil 3, com discordância de peso de 32%; o líquido é normal nos dois sacos. A imagem mostra o Doppler da artéria umbilical do feto menor, com ciclos que alternam diástole positiva, ausente e reversa no mesmo registro. Pela classificação de Gratacós, trata-se de:",
    [["Restrição seletiva tipo I.", 0, "No tipo I, o Doppler da artéria umbilical do feto menor tem diástole positiva. É o tipo de melhor prognóstico."],
     ["Restrição seletiva tipo II.", 0, "No tipo II, a diástole fica ausente ou reversa de forma persistente em todos os ciclos. O prognóstico é ruim para o feto menor, com deterioração previsível."],
     ["Restrição seletiva tipo III.", 1, "O tipo III tem fluxo diastólico ausente ou reverso intermitente: o padrão muda de forma cíclica no mesmo registro, por uma anastomose arterioarterial grande na placenta. Tem risco de óbito súbito imprevisível do feto menor e de lesão neurológica do maior, por episódios agudos de transfusão."],
     ["Sequência TRAP (gêmeo acárdico).", 0, "Na sequência TRAP, um dos gêmeos é acárdico e perfundido de forma reversa pelo outro (feto bomba). O enunciado descreve dois fetos estruturalmente normais com discordância de peso."],
     ["TFF estágio II.", 0, "A TFF exige discordância de líquido (oligoâmnio e polidrâmnio), e o estágio II é a bexiga do doador não visível. Aqui o líquido é normal nos dois sacos."]],
    "Gratacós: tipo I com diástole positiva; tipo II com diástole ausente ou reversa persistente; tipo III com diástole ausente ou reversa intermitente (anastomose arterioarterial e risco de óbito súbito).");

  q("Pulsação da veia umbilical",
    "Feto de 29 semanas com restrição de crescimento grave. O Doppler mostra artéria umbilical com diástole reversa, ducto venoso com onda a reversa e o traçado da veia umbilical numa alça livre, como na imagem (com o feto em apneia). Sobre esse traçado, é correto afirmar:",
    [["É o padrão normal da veia umbilical em qualquer idade gestacional.", 0, "Fluxo venoso umbilical pulsátil é normal só no primeiro trimestre (até cerca de 12 a 13 semanas) e durante os movimentos respiratórios. No segundo e no terceiro trimestres, com o feto em apneia, o normal é fluxo contínuo."],
     ["As pulsações na veia umbilical indicam pressão venosa central muito elevada e são um sinal tardio de descompensação cardíaca.", 1, "Quando a pressão no átrio direito sobe muito, a onda de contração atrial passa pelo ducto venoso e chega à veia umbilical, que fica pulsátil. Na restrição de crescimento, é sinal muito tardio, associado a acidemia e alto risco de óbito. Também aparece na hidropisia e na insuficiência cardíaca fetal."],
     ["Indica anemia fetal e é o melhor parâmetro para indicar transfusão.", 0, "O parâmetro para anemia é o PVS da ACM. As pulsações venosas podem aparecer na anemia com hidropisia, mas não são o critério."],
     ["É um artefato do Doppler colorido e deve ser desconsiderado.", 0, "Com o feto em apneia e técnica adequada, pulsação na veia umbilical é um achado real e grave."],
     ["É sinal precoce da restrição e costuma preceder a alteração da artéria umbilical.", 0, "A sequência habitual é: artéria umbilical, ACM, ducto venoso e, por último, pulsação da veia umbilical. É um dos últimos sinais."]],
    "Pulsação da veia umbilical depois do primeiro trimestre, com o feto em apneia, indica pressão venosa central muito elevada. É sinal tardio de descompensação.");

  q("Constrição do ducto arterioso",
    "Gestante de 30 semanas em uso de indometacina há 5 dias como tocolítico. O Doppler do ducto arterioso mostra velocidade sistólica de 190 cm/s, diastólica de 46 cm/s e IP de 1,5 (imagem). Há regurgitação tricúspide leve. A conduta adequada é:",
    [["Manter a indometacina, pois as velocidades altas no ducto são esperadas no terceiro trimestre.", 0, "As velocidades aumentam um pouco com a idade gestacional, mas IP abaixo de 1,9 com diastólica acima de cerca de 30 a 35 cm/s caracteriza constrição. Manter o anti-inflamatório pode causar fechamento do ducto e hipertensão pulmonar."],
     ["Suspender a indometacina e reavaliar o ducto e o coração fetal em 24 a 48 horas.", 1, "Os AINEs inibem as prostaglandinas que mantêm o ducto aberto, e o efeito aumenta com a idade gestacional (sobretudo após 27 a 32 semanas). Os critérios de constrição são IP menor que 1,9, sistólica acima de 140 cm/s e diastólica acima de 30 a 35 cm/s. Ao suspender a droga, a constrição costuma regredir em 24 a 72 horas. A regurgitação tricúspide indica sobrecarga do ventrículo direito."],
     ["Indicar o parto imediato por cesárea.", 0, "A constrição causada por medicamento costuma ser reversível com a suspensão. Não há indicação de parto prematuro."],
     ["Associar outro AINE em dose menor para manter a tocólise.", 0, "Qualquer AINE pode causar constrição do ducto. Se a tocólise for necessária, usa-se outra classe, como nifedipina ou atosibano."],
     ["Iniciar digoxina materna para tratar a insuficiência cardíaca fetal.", 0, "O tratamento é remover a causa (o AINE). A digoxina não está indicada para constrição do ducto."]],
    "AINE na gestação: risco de constrição do ducto (IP menor que 1,9 e diastólica alta) e de oligoâmnio. Suspender e reavaliar; evitar após 30 a 32 semanas.");

  q("Fisiologia das artérias uterinas",
    "Sobre o Doppler das artérias uterinas na gestação normal, assinale a alternativa correta:",
    [["O IP aumenta progressivamente ao longo da gestação, acompanhando o crescimento da placenta.", 0, "É o contrário: o IP diminui ao longo da gestação, porque a resistência vascular placentária materna cai."],
     ["O IP diminui ao longo da gestação, pela invasão trofoblástica que transforma as artérias espiraladas em vasos de baixa resistência, e a incisura protodiastólica tende a desaparecer até 24 a 26 semanas.", 1, "As duas ondas de invasão trofoblástica (primeiro trimestre e 14 a 20 semanas) remodelam as artérias espiraladas, que perdem a camada muscular. Isso reduz a impedância, aumenta a diástole e faz desaparecer a incisura. A imagem mostra o padrão de baixa resistência do terceiro trimestre."],
     ["A incisura protodiastólica é sempre patológica, mesmo no primeiro trimestre.", 0, "No primeiro trimestre, a incisura está presente na maioria das gestações normais, pois a remodelação ainda não terminou. Ela é considerada anormal quando persiste no segundo trimestre."],
     ["A artéria uterina deve ser amostrada dentro da placenta, nos vasos espiralados.", 0, "A técnica padrão amostra a artéria uterina junto ao istmo ou ao cruzamento aparente com a artéria ilíaca externa. Os vasos dentro da placenta têm outro padrão de onda."],
     ["Considera-se apenas a artéria do lado oposto à placenta, que tem resistência maior.", 0, "Usa-se o IP médio das duas artérias, porque a lateralidade da placenta influencia os valores de cada lado."]],
    "A gestação normal tem IP das uterinas em queda e perde a incisura até 24 a 26 semanas. Usa-se o IP médio direito e esquerdo.");

  q("Índices Doppler",
    "Na imagem, um traçado Doppler mostra velocidade sistólica máxima (S) de 60 cm/s, diastólica final (D) de 15 cm/s e média das velocidades máximas no ciclo de 30 cm/s. Os valores do índice de pulsatilidade (IP), do índice de resistência (IR) e da relação S/D são, respectivamente:",
    [["IP 1,5; IR 0,75; S/D 4,0.", 1, "IP = (S − D) ÷ velocidade média = 45 ÷ 30 = 1,5. IR = (S − D) ÷ S = 45 ÷ 60 = 0,75. S/D = 60 ÷ 15 = 4,0. O IP é o mais usado em obstetrícia porque continua calculável quando a diástole é zero ou reversa (o IR seria 1 e a S/D seria infinita) e reflete toda a forma da onda."],
     ["IP 0,75; IR 1,5; S/D 4,0.", 0, "Os valores do IP e do IR foram trocados. O IR nunca passa de 1 quando a diástole é positiva, porque é (S − D) ÷ S."],
     ["IP 2,0; IR 0,75; S/D 4,0.", 0, "O IP de 2,0 sairia de S ÷ velocidade média (60 ÷ 30), e a fórmula correta usa S − D no numerador."],
     ["IP 1,5; IR 0,25; S/D 0,25.", 0, "O IR de 0,25 e a S/D de 0,25 corresponderiam a D ÷ S, ou seja, a razões invertidas."],
     ["IP 1,5; IR 0,75; S/D 3,0.", 0, "A S/D é 60 ÷ 15 = 4,0. O valor 3,0 não corresponde a nenhuma razão correta com esses dados."]],
    "IP = (S − D) ÷ média; IR = (S − D) ÷ S; S/D. O IP é preferido porque funciona com diástole zero ou reversa.");

  q("Segurança — embrião",
    "Gestante com 7 semanas faz ultrassonografia transvaginal para confirmar a vitalidade. Embrião de 9 mm com atividade cardíaca visível. Pelas recomendações de segurança (ISUOG e WFUMB), a melhor forma de documentar e medir a frequência cardíaca embrionária é:",
    [["Doppler pulsado sobre o coração embrionário, por ser mais preciso.", 0, "O Doppler pulsado concentra energia num ponto pequeno, com maior potencial de aquecimento (índice térmico mais alto). Não deve ser usado de rotina no período embrionário."],
     ["Modo M, mantendo o índice térmico baixo (até 1,0) e o tempo de exposição o mais curto possível.", 1, "O modo M documenta a atividade cardíaca e permite medir a frequência com exposição acústica muito menor que a do Doppler pulsado. Pelo princípio ALARA, usa-se a menor energia e o menor tempo necessários, acompanhando o índice térmico (de tecido mole até 10 semanas; ósseo depois). A imagem mostra o registro em modo M."],
     ["Doppler colorido contínuo por vários minutos, para observar o fluxo.", 0, "O Doppler colorido também aumenta a exposição. Usá-lo por tempo prolongado sem indicação contraria o princípio ALARA."],
     ["Doppler pulsado de rotina, desde que o índice mecânico seja menor que 1,9.", 0, "O índice mecânico relaciona-se a efeitos não térmicos (cavitação), mais relevantes onde há gás. No embrião, a preocupação principal é o aquecimento, e o Doppler pulsado de rotina não é recomendado."],
     ["Não registrar a atividade cardíaca antes de 10 semanas, por risco de malformação.", 0, "Documentar a atividade cardíaca é parte essencial do exame. Com modo M e baixa energia, o exame é seguro."]],
    "Embrião: atividade cardíaca pelo modo M, sem Doppler pulsado de rotina. Princípio ALARA, índice térmico até 1,0, exposição curta.");

  q("Regurgitação tricúspide no 1º trimestre",
    "Na ultrassonografia de 12 semanas e 4 dias, o Doppler pulsado sobre a valva tricúspide, no corte de quatro câmaras, mostra o traçado da imagem: jato abaixo da linha de base durante a sístole, com velocidade de 95 cm/s e duração de mais da metade da sístole. Sobre esse achado, é correto afirmar:",
    [["Qualquer jato reverso, mesmo breve, define regurgitação tricúspide.", 0, "Jatos breves, que ocupam só o início da sístole (menos da metade do intervalo entre o fim da onda A e a onda E seguinte), costumam ser artefato do fechamento da valva ou da aorta e da artéria pulmonar. Pelo critério da FMF, o jato deve ocupar pelo menos metade da sístole e ter velocidade acima de 60 cm/s."],
     ["É regurgitação tricúspide pelos critérios da FMF (pelo menos metade da sístole e velocidade acima de 60 cm/s), associada a maior risco de trissomia 21 e de cardiopatia.", 1, "\"Pelo menos metade da sístole\" quer dizer: o jato reverso precisa durar pelo menos 50% do tempo em que a valva tricúspide fica fechada. No traçado, a sístole é o intervalo entre o fim da onda A (contração atrial) e o início da onda E seguinte, quando a valva volta a abrir. O jato abaixo da linha de base tem de ocupar pelo menos metade desse intervalo; um jato que dura só o começo da sístole, curto e logo após o fechamento da valva, costuma ser artefato do próprio fechamento ou contaminação da aorta ou da artéria pulmonar. A regurgitação tricúspide aparece em cerca de 1% dos fetos euploides, em cerca de 55% dos fetos com trissomia 21 e em cerca de 30% dos com cardiopatias graves. Incluída no rastreamento combinado, melhora a detecção e reduz os falsos-positivos. Técnica: corte apical de quatro câmaras, amostra de 2 a 3 mm sobre a valva e ângulo menor que 30°."],
     ["O critério de velocidade é acima de 120 cm/s; abaixo disso é fisiológico.", 0, "O ponto de corte da FMF é 60 cm/s. Velocidades acima de 80 cm/s podem vir da aorta ou da artéria pulmonar, se a amostra não estiver bem posicionada."],
     ["Pode ser diagnosticada pelo Doppler colorido, sem Doppler pulsado.", 0, "No primeiro trimestre, o colorido ajuda a localizar o jato, mas o diagnóstico exige Doppler pulsado para medir a velocidade e a duração."],
     ["É sinônimo de cardiopatia estrutural e dispensa avaliar o cariótipo.", 0, "A maioria dos fetos com regurgitação tricúspide isolada tem coração normal. O achado ajusta o risco de aneuploidia e indica ecocardiografia fetal, mas não é diagnóstico."]],
    "Regurgitação tricúspide no primeiro trimestre (FMF): jato reverso que ocupa pelo menos metade da sístole (do fim da onda A ao início da onda E seguinte) e com velocidade acima de 60 cm/s. Ajusta o risco de trissomia 21 e indica ecocardiografia.");

  q("Ducto venoso no 1º trimestre",
    "Gestante de 30 anos com 12 semanas e 6 dias. A TN mede 2,1 mm e o osso nasal está presente. O Doppler do ducto venoso está na imagem. O risco combinado foi intermediário, e a biópsia de vilo corial mostrou microarray normal. A conduta mais adequada é:",
    [["Alta do acompanhamento especializado, pois o cariótipo normal exclui qualquer anomalia.", 0, "A onda a reversa no ducto venoso com cariótipo normal continua associada a cardiopatias congênitas e a pior desfecho gestacional. É preciso continuar investigando."],
     ["Ecocardiografia fetal (precoce ou com 18 a 22 semanas) e morfológico detalhado, pelo risco aumentado de cardiopatia.", 1, "A onda a ausente ou reversa no primeiro trimestre ocorre em cerca de 3% dos euploides, em cerca de 65% dos fetos com trissomia 21 e em parte relevante das cardiopatias graves. Com microarray normal, o achado ainda triplica o risco de defeito cardíaco, então se indica ecocardiografia fetal. Se a avaliação for normal, o prognóstico é bom."],
     ["Repetir o Doppler do ducto venoso a cada semana até 20 semanas.", 0, "O ducto venoso costuma normalizar no segundo trimestre, mesmo com cardiopatia. Repetir o Doppler não substitui a avaliação anatômica do coração."],
     ["Interromper a gestação, pois a onda a reversa indica óbito fetal iminente.", 0, "No primeiro trimestre, a onda a reversa é um marcador de risco, não sinal de descompensação. Esse significado de gravidade vale para a restrição de crescimento no terceiro trimestre, não para o primeiro."],
     ["Iniciar AAS, pois a onda a reversa indica risco de pré-eclâmpsia.", 0, "O AAS é indicado pelo rastreamento de pré-eclâmpsia (IP das uterinas, pressão arterial, PlGF e história). O ducto venoso fetal não entra nesse cálculo."]],
    "Ducto venoso com onda a reversa no primeiro trimestre: mais risco de aneuploidia e cardiopatia. Com cariótipo normal, fazer ecocardiografia fetal.");

  q("Aliasing",
    "Ao registrar o Doppler da artéria umbilical, o médico obtém o traçado da imagem: os picos sistólicos ficam cortados no alto da escala e as pontas reaparecem na parte de baixo da tela. Para corrigir esse artefato, ele deve:",
    [["Aumentar o ganho do Doppler.", 0, "O ganho controla a intensidade do sinal exibido. Aumentá-lo não resolve o aliasing e ainda pode criar ruído e espelhamento."],
     ["Aumentar a escala de velocidade (PRF) e/ou baixar a linha de base.", 1, "A imagem mostra aliasing: quando o desvio Doppler supera o limite de Nyquist (PRF ÷ 2), o pico se dobra e aparece do outro lado da linha de base. Corrige-se aumentando a PRF (escala de velocidade) ou baixando a linha de base. Também ajudam um transdutor de frequência menor ou um ângulo maior, mas o ângulo deve continuar abaixo de 30° na artéria umbilical."],
     ["Reduzir a escala de velocidade (PRF), para ver melhor a diástole.", 0, "Reduzir a PRF baixa o limite de Nyquist e piora o aliasing. Só serve para vasos de fluxo lento."],
     ["Aumentar o filtro de parede.", 0, "O filtro de parede elimina as velocidades baixas junto à linha de base. Não corrige o aliasing e pode apagar a diástole, simulando falsamente diástole ausente, um erro grave na artéria umbilical."],
     ["Aumentar o volume de amostra para incluir a veia umbilical.", 0, "Volume de amostra maior inclui outros vasos e alarga o espectro, sem resolver o aliasing."]],
    "Aliasing: o desvio Doppler passou do limite de Nyquist (PRF ÷ 2). Aumentar a escala (PRF) ou baixar a linha de base. Filtro de parede alto pode simular diástole zero.");

  window.BANCO_DP = Q;
})();
