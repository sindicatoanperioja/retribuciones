// ============================================================================================================
// CANARIAS
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corrected 2026-09-20 contra "RETRIBUCIONES-DOCENTES-2026" (BOCyL... no, Canarias, subida 1,5%
// RD-Ley 14/2025): "J. Estud.Adj" (Secundaria/EOI) YA estaba descrito arriba como 173,21/166,03/
// 128,89/103,14€ por tipo A-D, pero el array nunca reflejaba esos valores (tenía 173,21 fijo en
// todas las filas) — corregido junto con el resto de la tabla (Director/J.Estudios/Secretario/
// Vicedirector), que solo tenía la subida del 1,5% pendiente. Tabla Infantil/Primaria también
// actualizada con la misma subida del 1,5%.
// Corregido 2026-10-01 (auditoría general de cargo directivo, a petición del usuario): en Secundaria
// los IES de Canarias solo se clasifican en tipos A-D ("Tipos Centros Secundaria", documento oficial,
// pág. 2) — tipos E/F no existen ahí, pero Jefatura de Estudios Adjunta se aplicaba igualmente con
// 173,21€ en esos dos tamaños inexistentes. Puesta a 0, igual que el resto de cargos en E/F.
cargosDirectivos('Canarias', { A2:[[0,560.63,230.04,230.04,0,230.04],[0,511.51,220.47,220.47,0,220.47],[0,385.75,206.07,206.07,0,206.07],[0,293.51,0,160.56,0,160.56],[0,198.90,0,0,0,107.85],[0,124.64,0,0,0,0]],
                A1:[[0,706.64,346.39,346.39,173.21,346.39],[0,626.80,332.00,332.00,166.03,332.00],[0,564.46,257.69,257.69,128.89,257.69],[0,514.12,206.18,206.18,103.14,206.18],[0,0,0,0,0,0],[0,0,0,0,0,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Corrected 2026-09-20 contra el documento oficial "Retribuciones 2026 Personal Docente" (subida
// 1,5% RD-Ley 14/2025 de 2 de diciembre): destino, específico, extraEspecifico (78% del específico,
// confirmado exacto célula a célula), residencia y tutoría llevaban la cifra de 2025 sin actualizar.
// Inspección es un caso aparte: su específico salta a 1.733,05€ (tabla propia "Cuerpo Inspectores",
// rango base "Inspector/Nivel 26") — no es solo la subida del 1,5%, es un valor mayor que ya lo incluye
// todo, sin necesidad de separar un complemento de cargo aparte (a diferencia de otras CCAA). El
// "Adicional Maestro ESO" (aquí "Comp. Esp. Primer Ciclo ESO") pasa de 70,34€ a 91,53€.
COMUNIDADES['Canarias'] = {
  overrides: { destino: arr9(600.31,739.26,739.26,739.26,739.26,739.26,739.26,885.42,885.42) },
  salaryData: {
    especifico: arr9(818.45,771.03,771.03,768.72,768.72,768.72,768.72,829.12,1733.05),
    extraEspecifico: arr9(638.39,601.40,601.40,599.60,599.60,599.60,599.60,646.71,1351.78),
    sexenio: {sin:0, s1:55, s2:64, s3:120, s4:180, s5:70},
    sexenioExtra: {s1:42.9, s2:49.92, s3:93.6, s4:140.4, s5:54.6},
    tutoria: arr9(35.53,35.53,35.53,35.53,35.53,35.53,35.53,35.53,0),
    residenciaCapitalina: arr9(146.72,146.72,146.72,163.00,163.00,163.00,163.00,183.39,203.70),
    residenciaNoCapitalina: arr9(488.66,488.66,488.66,542.93,542.93,542.93,542.93,610.80,678.64),
    trieniosResidenciaNoCapitalina: arr9(34.35,34.35,34.35,38.20,38.20,38.20,38.20,42.90,47.69),
    adicionalESO: onlyF(91.53),
    // "Complemento de mejora" / "Carrera profesional" (68,31€, solo Maestros) ELIMINADO 2026-09-21:
    // investigado a petición del usuario contra dos fuentes — el PDF oficial del Gobierno de Canarias
    // (retribuciones-2026-personal-docente.pdf) y la guía sindical STEC-IC "Revisa tu nómina"
    // (stec.es/.../_214.pdf, actualización febrero 2026) — y ninguna de las dos menciona un
    // "complemento de mejora" ni "carrera profesional" en absoluto; el propio código lo tenía oculto
    // del recibo (`hidden:true`) desde antes, señal de que ya se sospechaba sin verificar. Sin fuente
    // que lo respalde, Canarias no tiene carrera profesional modelada (no aparece en la pestaña
    // Análisis); si la Administración la implementa en el futuro, añadir aquí con su fuente real.
    productividad: fill(0),
    jefeDepartamento: arr9(0,71.96,71.96,71.96,71.96,71.96,71.96,71.96,0), // ANPE Canarias: "J. Departamento" (Otros Cargos): 71,96€/mes
    // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
    // usuario): el documento oficial no trae un cargo de "Director", solo "Coord. EOEP" (107,45€/mes,
    // misma tabla "Otros Cargos" que Jefe de Departamento) — se usa como equivalente, a falta de un
    // cargo de Director diferenciado.
    directorEOEP: arr9(107.45,107.45,107.45,107.45,107.45,107.45,107.45,107.45,0),
  },
  rules: {},
  conceptos(idx, anios, flags, cargo, d){
    const b = trunc(anios/3);
    const jefe = importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento);
    const eoep = importeSi(d.directorEOEP, idx, flags.directorEOEP);
    const noCapitalina = si(flags.islaNoCapitalina);
    // En la extra el específico va reducido (extraEspecifico, ~78 %). El Adicional Maestro ESO también:
    // el PDF oficial, tabla "Paga extra", da 709,78 € a Maestros ESO frente a 638,39 € a Maestros; la
    // diferencia (71,39 €) es 91,53 x 0,78 y va dentro de la misma cifra de específico.
    const esoExtra = si(flags.maestroESO) ? 71.39 : 0;
    // Sexenios de la extra: escala reducida al 78 % (guía "Revisa tu nómina", febrero 2026).
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      // Los trienios ordinarios se cobran en todas las islas. El "Trienio I. Menor" de la tabla oficial es
      // un añadido de la indemnización por residencia y va en la línea de Residencia.
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      linea('Complemento específico (general o básico)', d.especifico[idx], d.extraEspecifico[idx] + esoExtra),
      entera('Cargo directivo', cargo),
      entera('Jefe de departamento / coordinación', jefe),
      entera('Director de Equipo de Orientación Educativa (EOEP)', eoep),
      soloMes(noCapitalina ? 'Residencia (isla no capitalina)' : 'Residencia (isla capitalina)',
        noCapitalina ? d.residenciaNoCapitalina[idx] + d.trieniosResidenciaNoCapitalina[idx]*b : d.residenciaCapitalina[idx]),
      soloMes('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)),
      linea('Sexenios', sexenioStandard(anios, d.sexenio), sexenioStandard(anios, {sin:d.sexenio.sin, ...d.sexenioExtra})),
      soloMes('Tutoría', importeSi(d.tutoria, idx, flags.tutor)),
      soloExtra('Productividad', d.productividad[idx]),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Canarias'].salaryData.jefeInspeccion = soloInspeccion(334.62);  // jefe territorial: 75 frente a 68,5 puntos x 25,30 (+164,45) y destino 28 frente a 26 (+170,17)
// Parte de ese incremento que se cobra en cada paga extra.
COMUNIDADES['Canarias'].jefeInspeccionExtra = 0.8919;

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Canarias'] = {
  // Opciones del perfil que solo cuentan en esta comunidad.
  opcionesPropias: ['islaNoCapitalina'],
  updated:'2026-10-01', notes:'Destino y específico propios (no el genérico) · Sexenio: tabla reducida en la paga extra · Inspección: específico propio, muy superior, sin complemento de cargo aparte · Residencia: trienios distintos isla capitalina/no capitalina · J. Estudios Adjunto varía por tamaño de centro, solo existe en Secundaria tipos A-D (no hay tipos E/F ahí).',
      fuentes: [
        {label:'BOC — Decreto 52/2009, jefaturas de la Inspección de Educación (art. 7 y disposición transitoria primera)', url:'https://www.gobiernodecanarias.org/boc/2009/097/003.html'},
        {label:'Gobierno de Canarias — Retribuciones 2026 personal docente (PDF)', url:'https://www.gobiernodecanarias.org/cmsgob1/export/sites/transparencia/temas/institucional-organizativa/retribuciones/retribuciones-personal/personal-funcionario/doc/retribuciones-2026-personal-docente.pdf'}
      ],
  procedencia: {
    jefeInspeccion:4, // idx: 0 Maestros,1 PTFP,2 MaestrosTAPD,3 Secundaria,4 EOI,5 Música,6 ArtesPlást,7 Catedráticos,8 Inspección
    // 592/594/595 (EOI, Música, Artes Plásticas) no tienen fila propia en el PDF: se asimilan a la fila de Secundaria
    // (A1, nivel 24) por grupo y nivel — verificado 2026-10-02, no hay importes distintos para ellos en el documento.
    destino: [1,1,1,1,1,1,1,1,1], especifico: [1,1,1,1,1,1,1,1,1],
    extraEspecifico: [1,1,1,1,1,1,1,1,4],
    sexenio:1, sexenioExtra:1, tutoria:1, residenciaCapitalina:1, residenciaNoCapitalina:1,
    trieniosResidenciaNoCapitalina:1, adicionalESO:1, jefeDepartamento:1, cargoDirectivo:1,
    // directorEOEP (2026-10-01): "Coord. EOEP" (sin cargo de "Director" diferenciado), mismo documento
    // oficial y misma tabla "Otros Cargos" que jefeDepartamento.
    directorEOEP:1
  },
  observaciones: ["Destino y específico propios, no los genéricos.", "Sexenio: tabla reducida (78 %) en la paga extra.", "Inspección: específico propio, muy superior, sin complemento de cargo aparte.", "Residencia: trienios distintos según isla capitalina o no capitalina.", "Jefatura de estudios adjunta: de 173,21 a 103,14 € según el tamaño, solo en Secundaria tipos A a D.", "Director de EOEP: solo figura el coordinador ({directorEOEP.0} €), que se usa como equivalente.", "Jefe de inspección: jefe territorial, +{jefeInspeccion.8} € (164,45 € de específico, 75 puntos frente a 68,5, y 170,17 € por el destino de nivel 28 frente al 26). Cifra deducida de los decretos 136/2002 y 52/2009; en las extras el específico va al 78 %."],
  pendientes: [["¿El cargo directivo se reduce al 78 % en la paga adicional?", "La ley aplica el 78 % al específico y a la formación permanente, y el cargo es un complemento específico, pero ningún documento lo dice. Hoy se paga íntegro."]],
  camposOcultos: ['productividad'],
};
