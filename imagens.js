/* Simulado TEGO — imagens das questões (esquemas próprios em SVG, estilo tela de ultrassom; speckle.js dá a textura).
   window.IMG[tema] = { svg, cap } */
(function () {
  const U = window.USG, I = {};
  const add = (tema, svg, cap) => I[tema] = { svg, cap };
  const R = "#e0362c", B = "#2f7fe0", L = "#d6d6d6", F = "#060606";

  // 1 SOP — ovário de volume normal, 9 folículos
  add("Síndrome dos ovários policísticos", U.setor(
    U.elip(205, 160, 110, 68, "#6a6a6a") +
    [[150,140,13],[185,118,12],[232,122,14],[268,150,12],[248,190,13],[203,196,12],[160,180,11],[210,160,10],[282,178,9]].map(([x,y,r]) => U.circ(x,y,r,F)).join("") +
    U.cal(97,160,313,160) + U.txt(28,30,"Ovário direito — TV") + U.txt(28,262,"Vol 7,0 mL · 9 folículos de 3–8 mm")),
    "Ovário direito ao exame transvaginal (o esquerdo é semelhante).");

  // 2 Endométrio fino na pós-menopausa
  add("Sangramento pós-menopausa", U.setor(
    U.UT + `<path d="M80 141 Q200 135 320 141 Q200 147 80 141Z" fill="#d0d0d0"/>` +
    U.cal(205,132,205,150) + U.txt(216,126,"3 mm") + U.txt(28,30,"Útero — corte sagital (TV)") + U.txt(28,262,"Eco endometrial linear, bem visualizado")),
    "Útero em corte sagital, com medida da espessura endometrial.");

  // 3 Mioma FIGO 2 na histerossonografia
  add("Miomas — classificação FIGO", U.setor(
    U.UT + `<path d="M88 140 Q200 92 312 140 Q200 158 88 140Z" fill="${F}" stroke="#cfcfcf" stroke-width="3"/>` +
    U.circ(210,172,44,"#3c3c3c",`stroke="#8c8c8c" stroke-width="2"`) +
    `<path d="M168 156 Q210 118 252 156" stroke="#cfcfcf" stroke-width="3" fill="none"/>` +
    U.num(210,180,1) + U.seta(330,95,262,120) + U.txt(300,86,"soro na cavidade") +
    U.txt(28,30,"Histerossonografia — sagital") + U.txt(28,262,"1: nódulo — 30% intracavitário, 70% intramural")),
    "Histerossonografia: cavidade distendida por soro e nódulo (1).");

  // 4 Adenomiose — vascularização translesional
  add("Adenomiose × mioma", U.setor(
    U.elip(205,145,125,88,"#717171") +
    `<path d="M92 108 Q205 96 318 108 Q205 116 92 108Z" fill="#c4c4c4"/>` +
    [[150,160],[185,185],[240,170],[262,200],[210,214],[290,165]].map(([x,y]) => U.circ(x,y,4,F)).join("") +
    [[170,150],[225,192],[280,188]].map(([x,y]) => U.elip(x,y,6,4,"#b2b2b2")).join("") +
    [[140,118,136,215,R],[175,118,172,228,B],[210,119,212,232,R],[245,118,250,228,B],[280,116,288,212,R]].map(([a,b,c,d,cor]) => `<path d="M${a} ${b} Q${a+6} ${(b+d)/2} ${c} ${d}" stroke="${cor}" stroke-width="3" fill="none"/>`).join("") +
    `<rect x="110" y="112" width="200" height="126" fill="none" stroke="#e6e6e6" stroke-width="1" stroke-dasharray="4 3"/>` +
    U.txt(28,30,"Útero sagital — Doppler colorido") + U.txt(28,262,"Parede posterior espessada (assimetria)")),
    "Útero globoso com lesão na parede posterior, ao Doppler colorido.");

  // 5 Massa anexial multilocular-sólida com ascite
  add("Massa anexial — regras simples IOTA", U.setor(
    `<path d="M70 240 Q210 270 352 236 L366 256 Q210 285 56 258Z" fill="${F}"/>` +
    U.elip(215,165,102,66,F,`stroke="#9a9a9a" stroke-width="3"`) +
    `<path d="M170 101 Q160 150 182 230 M255 104 Q240 160 268 226 M120 150 Q170 170 210 160" stroke="#9a9a9a" stroke-width="3" fill="none"/>` +
    `<path d="M196 230 Q190 205 205 196 Q200 180 222 176 Q236 170 240 186 Q258 192 250 208 Q262 220 248 230Z" fill="#7a7a7a"/>` +
    U.vasos([[214,196,3],[232,190,3],[224,212,3],[242,212,3]],"#ff8a1f") + U.vasos([[208,214,3],[236,200,2.5]]) +
    U.seta(80,212,108,244) + U.txt(40,206,"ascite") + U.num(226,160,1) +
    U.txt(28,30,"Anexo direito — 11 cm") + U.txt(250,30,"1: componente sólido")),
    "Massa anexial direita com componente sólido (1) e líquido livre.");

  // 6 Endometrioma — vidro fosco
  add("Endometrioma", U.setor(
    U.elip(210,150,118,78,"#6a6a6a") +
    U.circ(214,150,62,"#4a4a4a",`stroke="#a8a8a8" stroke-width="2"`) +
    U.circ(118,138,9,F) + U.circ(124,170,7,F) + U.circ(300,170,8,F) +
    U.cal(152,150,276,150) + U.txt(196,142,"42 mm") +
    U.txt(28,30,"Ovário esquerdo — TV") + U.txt(28,262,"Doppler: sem fluxo interno")),
    "Ovário esquerdo com cisto unilocular de conteúdo homogêneo.");

  // 7 Gravidez ectópica
  add("Gravidez ectópica", U.setor(
    U.elip(150,105,78,40,"#707070") + `<path d="M84 105 Q150 101 216 105 Q150 109 84 105Z" fill="#c8c8c8"/>` +
    U.elip(310,160,42,28,"#6a6a6a") + U.circ(298,155,7,F) + U.circ(320,168,6,F) + U.circ(322,148,5,F) +
    U.circ(232,190,18,"#262626",`stroke="#e6e6e6" stroke-width="7"`) +
    `<path d="M150 236 Q210 252 280 238 Q210 262 150 236Z" fill="${F}"/>` +
    U.num(232,190,1) + U.txt(96,70,"útero vazio") + U.txt(290,120,"ovário D") + U.txt(200,270,"líquido",) +
    U.txt(28,30,"TV — β-hCG 1.800")),
    "Útero sem saco gestacional, ovário direito e imagem anexial (1).");

  // 8 Hidrossalpinge — septos incompletos e contas de rosário
  (function () {
    const E = [[125,130,58,30],[214,150,52,32],[300,126,54,28]];
    let s = E.map(([x,y,a,b]) => U.elip(x,y,a,b,F,`stroke="#cfcfcf" stroke-width="4"`)).join("");
    s += E.map(([x,y,a,b]) => U.elip(x,y,a-4,b-4,F)).join("");
    s += `<line x1="176" y1="121" x2="179" y2="138" stroke="#cfcfcf" stroke-width="3"/><line x1="258" y1="160" x2="256" y2="143" stroke="#cfcfcf" stroke-width="3"/>`;
    E.forEach(([cx,cy,a,b]) => [-0.6,-0.2,0.25,0.65].forEach(f => { const x = cx + f*(a-6); const dy = (b-5)*Math.sqrt(1-f*f); s += U.circ(x.toFixed(0),(cy-dy).toFixed(0),3,"#dcdcdc") + U.circ((x+5).toFixed(0),(cy+dy).toFixed(0),3,"#dcdcdc"); }));
    s += U.elip(300,222,38,22,"#6a6a6a") + U.circ(292,220,6,F) + U.circ(310,226,5,F) + U.txt(250,258,"ovário E (separado)");
    s += U.seta(170,80,177,118) + U.txt(120,72,"septo incompleto");
    add("Hidrossalpinge", U.setor(s + U.txt(28,30,"Anexo esquerdo — TV")), "Estrutura tubular anexial esquerda, separada do ovário.");
  })();

  // 9 Torção ovariana
  add("Torção anexial", U.setor(
    U.elip(190,148,84,66,"#858585") + U.anel(190,148,70,52,12,8,F) +
    [26,19,12].map((r,k) => `<path d="M${320-r} 212 A${r} ${r} 0 1 1 ${320+r*0.6} ${212+r*0.8}" stroke="${k%2?B:R}" stroke-width="4" fill="none"/>`).join("") +
    U.circ(320,212,4,R) + U.txt(282,256,"pedículo") +
    U.cal(106,148,274,148) + U.txt(150,140,"ovário E: 52 cm³") +
    U.txt(28,30,"Fossa ilíaca esquerda — Doppler") + U.txt(28,262,"ovário D: 8 cm³")),
    "Ovário esquerdo e seu pedículo vascular ao Doppler colorido.");

  // 10 Útero septado — 3D coronal
  add("Malformações uterinas", U.preto(
    `<path d="M108 58 Q210 52 312 58 Q340 66 332 118 Q314 196 244 238 L234 270 L186 270 L176 238 Q106 196 88 118 Q80 66 108 58Z" fill="#707070"/>` +
    `<path d="M134 80 L286 80 L212 232 Z" fill="#d2d2d2"/>` + `<path d="M190 80 L234 80 L212 158 Z" fill="#707070"/>` +
    U.cal(212,80,212,158) + U.txt(272,124,"16 mm") + U.cal(312,52,312,58) + U.txt(320,50,"3 mm") +
    `<path d="M196 120 L212 158 L228 120" stroke="#ffd400" stroke-width="1.5" fill="none"/>` + U.txt(150,140,"70°") +
    U.txt(14,22,"US 3D — plano coronal")),
    "Reconstrução 3D no plano coronal do útero.");

  // 11 Datação — CCN
  add("Datação da gestação", U.setor(
    U.elip(210,160,115,78,F) +
    U.circ(148,162,27,"#8a8a8a") + `<ellipse cx="218" cy="172" rx="56" ry="24" transform="rotate(10 218 172)" fill="#7c7c7c"/>` +
    `<path d="M262 180 Q284 186 280 200" stroke="#7c7c7c" stroke-width="10" fill="none"/>` +
    U.cal(122,160,278,190,"") + U.txt(150,128,"CCN 41 mm = 11s0d") +
    U.txt(28,30,"Corte sagital mediano")),
    "Embrião em corte sagital mediano com a medida do CCN.");

  // 12 Translucência nucal
  add("Translucência nucal aumentada", U.setor(
    `<path d="M60 120 Q210 60 360 120 L370 236 Q210 260 50 236Z" fill="${F}"/>` +
    U.circ(278,128,48,"#7c7c7c") + U.elip(162,168,74,40,"#727272") +
    `<path d="M292 152 Q250 178 196 186 L196 197 Q252 191 302 166 Z" fill="${F}"/>` +
    `<path d="M302 166 Q252 191 196 197 Q150 201 100 197" stroke="#e6e6e6" stroke-width="3" fill="none"/>` +
    `<path d="M292 152 Q250 178 196 186" stroke="#cfcfcf" stroke-width="2" fill="none"/>` +
    `<line x1="318" y1="104" x2="326" y2="118" stroke="#eeeeee" stroke-width="4"/>` +
    U.cal(232,180,232,194) + U.txt(200,222,"TN 4,0 mm") + U.txt(300,90,"osso nasal") +
    U.txt(28,30,"12s5d — CCN 64 mm")),
    "Perfil fetal no corte sagital mediano, com medida da TN.");

  // 13 Colo curto
  add("Colo curto", U.setor(
    U.elip(330,130,52,70,F) +
    U.elip(205,138,118,40,"#7a7a7a") +
    `<line x1="140" y1="141" x2="278" y2="133" stroke="${L}" stroke-width="3"/>` +
    U.cal(160,140,278,133,"") + U.txt(190,122,"18 mm") +
    U.txt(282,126,"OI") + U.txt(124,160,"OE") + U.txt(312,212,"líquido") +
    U.txt(28,30,"Colo uterino — TV, 22 semanas")),
    "Medida transvaginal do comprimento do colo.");

  // 14 Restrição tardia — ACM com IP baixo
  add("Restrição de crescimento tardia", U.espectro(t => 28 + 58*U.g(t,.1,.045) + 14*U.g(t,.32,.1), {lim:80, rotulo:"ACM — 34 semanas · IP 1,05 · RCP < p5"}),
    "Doppler da artéria cerebral média (a artéria umbilical foi normal).");

  // 15 Diástole reversa na umbilical
  add("Doppler na restrição precoce", U.espectro(U.umb(-24), {lim:100, rotulo:"Artéria umbilical — 29 semanas"}),
    "Doppler espectral da artéria umbilical.");

  // 16 ACM — PVS aumentado
  add("Aloimunização Rh", U.espectro(U.acm(0.7), {lim:80, rotulo:"ACM — 26 semanas · PVS 62 cm/s (1,62 MoM)"}),
    "Doppler da artéria cerebral média com ângulo de insonação próximo de 0°.");

  // 17 Placenta baixa
  add("Placenta baixa", U.setor(
    `<path d="M236 70 L360 150 L380 240 L262 176 Z" fill="${F}"/>` +
    U.elip(160,148,92,36,"#7a7a7a") + `<line x1="80" y1="150" x2="240" y2="146" stroke="${L}" stroke-width="3"/>` +
    `<path d="M256 176 Q320 206 382 246 L376 262 Q310 236 250 196Z" fill="#a4a4a4"/>` +
    U.cal(240,146,252,182) + U.txt(262,172,"") + U.txt(206,206,"12 mm") +
    U.txt(240,136,"OI") + U.txt(300,240,"placenta") + U.txt(300,120,"líquido") +
    U.txt(28,30,"TV — 21 semanas")),
    "Exame transvaginal: borda inferior da placenta e orifício interno (OI).");

  // 18 Acretismo
  add("Espectro do acretismo placentário", U.linear(
    `<rect x="18" y="6" width="384" height="40" fill="#5a5a5a"/>` +
    `<path d="M18 46 H402 V188 Q210 200 18 188Z" fill="#8c8c8c"/>` +
    [[90,100,22,14],[160,140,18,12],[230,92,26,16],[300,135,20,13],[350,90,16,10],[120,165,14,9]].map(([x,y,a,b]) => `<path d="M${x-a} ${y} Q${x-a/2} ${y-b} ${x} ${y-b*0.6} Q${x+a} ${y-b} ${x+a} ${y} Q${x+a/2} ${y+b} ${x} ${y+b*0.7} Q${x-a} ${y+b} ${x-a} ${y}Z" fill="${F}"/>`).join("") +
    `<path d="M18 206 Q210 222 402 206 V274 H18Z" fill="${F}"/>` +
    `<path d="M18 206 Q100 214 160 216 M262 217 Q340 214 402 206" stroke="#e6e6e6" stroke-width="3" fill="none"/>` +
    [[180,R],[196,B],[214,R],[230,B],[246,R]].map(([x,c]) => `<path d="M${x} 176 Q${x+6} 198 ${x-2} 222" stroke="${c}" stroke-width="3" fill="none"/>`).join("") +
    U.txt(30,250,"bexiga") + U.txt(30,30,"Segmento anterior — 31 semanas") + U.num(230,92,1) + U.num(212,206,2)),
    "Segmento inferior anterior e bexiga (1: lacunas; 2: interface com a bexiga).");

  // 19 Gemelar — sinal do T
  add("Gestação gemelar — corionicidade", U.setor(
    U.elip(150,160,66,62,F) + U.elip(272,160,66,62,F) +
    `<line x1="211" y1="104" x2="211" y2="222" stroke="#cfcfcf" stroke-width="1.6"/>` +
    `<path d="M60 222 Q210 232 362 222 L370 250 Q210 262 50 250Z" fill="#a0a0a0"/>` +
    U.elip(140,170,22,12,"#8a8a8a") + U.elip(282,166,22,12,"#8a8a8a") +
    U.seta(256,90,214,212) + U.txt(250,82,"inserção da membrana") +
    U.txt(28,30,"Gemelar — 12 semanas") + U.txt(140,272,"placenta única")),
    "Gestação gemelar de 12 semanas: inserção da membrana na placenta.");

  // 20 Espinha bífida — limão e banana
  add("Espinha bífida aberta", U.preto(
    `<path d="M110 50 C60 50 30 95 30 140 C30 185 60 230 110 230 C142 230 162 216 174 200 Q158 170 184 140 Q158 110 174 80 C162 64 142 50 110 50Z" fill="#2a2a2a" stroke="#e6e6e6" stroke-width="6"/>` +
    `<line x1="40" y1="140" x2="178" y2="140" stroke="#bdbdbd" stroke-width="2"/>` +
    U.elip(78,112,26,13,F,`stroke="#9a9a9a" stroke-width="1.5"`) +
    U.circ(310,140,92,"#2a2a2a",`stroke="#e6e6e6" stroke-width="6"`) +
    `<path d="M262 180 Q310 236 358 180 Q310 214 262 180Z" fill="#c4c4c4"/>` + U.elip(310,100,30,18,"#3a3a3a") +
    U.num(186,140,1) + U.num(310,222,2) + U.txt(14,22,"Crânio — corte transventricular") + U.txt(230,22,"Corte transcerebelar") +
    U.txt(14,268,"1: contorno frontal · 2: cerebelo; cisterna magna ausente")),
    "Morfológico de 21 semanas: cortes transventricular e transcerebelar.");

  window.IMG = I;
})();
