// ============================================================================================================
// CEUTA Y MELILLA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corregido 2026-09-21 contra CSIF "Retribuciones docentes 2026" (Ceuta y Melilla) — segunda fuente,
// cruzada contra la propia tabla de ANPE Melilla de 2022 (única con cifras de Ceuta/Melilla que ANPE
// ha publicado: no tiene tabla 2026, solo pensiones): los 8 importes de cargo directivo de 2022
// escalan al alza EXACTAMENTE ×1,1196 hasta llegar a los de CSIF 2026 (comprobado cifra a cifra en
// Dirección y Jefatura de Estudios/Secretaría, primaria y secundaria) — confirma que la tabla CSIF es
// fiable para cargo directivo (a diferencia de su específico, marcado "orientativo" en el propio
// documento y con una relación entre cuerpos que no cuadra con la de ANPE 2022, no aplicado). Añadida
// también Jefatura de Estudios Adjunta (164,25€, solo IES tipos A-D — antes en 0€, sin fuente).
cargosDirectivos('Ceuta y Melilla', { A2:[[0,643.85,0,224.06,0,224.06],[0,582.85,0,210.56,0,210.56],[0,421.81,0,203.78,0,203.78],[0,311.89,0,149.73,0,149.73],[0,0,0,0,0,0],[0,0,0,0,0,0]],
                       A1:[[0,785.63,0,345.64,164.25,345.64],[0,676.74,0,338.93,164.25,338.93],[0,612.59,0,244.34,164.25,244.34],[0,554.54,0,210.56,164.25,210.56],[0,0,0,0,0,0],[0,0,0,0,0,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
COMUNIDADES['Ceuta y Melilla'] = {
  overrides: {},
  salaryData: {
    // Complemento específico general: componente general de la Resolución de 2-1-2009 (BOE-A-2009-71, Anexo VIII 1.º: Maestros
    // y PTFP 391,57; Profesores 388,79; Catedráticos 440,72; Inspección 469,79) por 1,1915, el mismo factor que reproduce los
    // cargos de CSIF 2026. Da 466,6 € en Maestros, que coincide con ANPE Melilla 2022 por 1,1196 (467,25) y con UGT 2024 al día.
    // UGT indica que baja con la antigüedad (hasta unos 50 €) sin detallar cómo.
    especifico: arr9(466.56,466.56,466.56,463.24,463.24,463.24,463.24,525.11,559.75),
    // Complemento singular de Inspector: 522,18 € de 2009 por 1,1915.
    complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,622.18),
    // Director de Equipo del Servicio de Orientación Educativa y Psicopedagógica (BOE-A-2009-71, Anexo VIII 2.º Dos): Maestro
    // orientador 217,21 € y Profesor de Secundaria o PTFP 68,93 €, por 1,1915.
    directorEOEP: arr9(258.80,82.13,82.13,82.13,82.13,82.13,82.13,82.13,0),
    sexenio: {sin:0, s1:69.49, s2:87.67, s3:116.79, s4:159.78, s5:47.08},
    tutoria: arr9(50.09,50.09,50.09,63.23,63.23,63.23,63.23,63.23,63.23),
    trieniosResidencia: arr9(50.91,50.91,50.91,66.76,66.76,66.76,66.76,66.76,66.76),
    // Residencia — encontrada 2026-09-22 (a petición del usuario, "necesitamos encontrar documentos
    // oficiales de Ceuta y Melilla") una fuente oficial real para este concepto concreto: BOE-A-2007-
    // 12762 (Resolución de 21-06-2007, Acuerdo de Consejo de Ministros de 27-04-2007, en aplicación del
    // Real Decreto-ley 11/2006), que fija la "indemnización por residencia" ANUAL para el personal del
    // sector público estatal en Ceuta y Melilla: Grupo A (docentes A1) = 10.136,40€/año = 844,70€/mes;
    // Grupo B (docentes A2) = 7.545,36€/año = 628,78€/mes (importes de 2007, revisables "con las
    // correspondientes actualizaciones de las sucesivas Leyes de Presupuestos" — sin revisión propia
    // desde entonces, confirmado por noticias de julio 2026 sobre el nuevo acuerdo marco que excluye a
    // Ceuta y Melilla de la última subida). Los valores actuales del motor escalan EXACTAMENTE por el
    // mismo factor desde esa base 2007 en ambos grupos (1.102,57/844,70=1,30532 para A1;
    // 820,76/628,78=1,30532 para A2 — coincidencia hasta la 5ª cifra decimal, imposible por azar),
    // confirmando que derivan correctamente de esa indemnización 2007 acumulando las subidas anuales
    // generales. trieniosResidencia sigue sin una fuente tan precisa (su base es un Acuerdo de 2004
    // distinto, no verificado con el mismo detalle).
    residencia: arr9(820.76,820.76,820.76,1102.57,1102.57,1102.57,1102.57,1102.57,1102.57),
    adicionalESO: onlyF(134.43),
    productividad: fill(0),
    // Jefe de Departamento (2026-09-21, corregido a petición del usuario): antes 0€ ("no source figure
    // yet"). La única cifra que ANPE Melilla ha publicado es de 2022 (73,40€, en una tabla que no tiene
    // versión 2026 — solo pensiones). Escalada con el mismo factor ×1,1196 que reconstruye exactamente
    // los 8 importes de cargo directivo de CSIF 2026 a partir de sus equivalentes de ANPE 2022 (ver
    // CARGO_RAW arriba) — 82,18€. Es una estimación por escalado, no una cifra 2026 observada
    // directamente; sustituir en cuanto aparezca una fuente 2026 real.
    jefeDepartamento: arr9(0,82.18,82.18,82.18,82.18,82.18,82.18,82.18,82.18),
  },
  rules: {},
  conceptos(idx, anios, flags, cargo, d){
    const b = trunc(anios/3);
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      entera('Complemento específico (general o básico)', d.especifico[idx]),
      entera('Complemento específico singular', d.complementoCargoInspector ? d.complementoCargoInspector[idx] : 0),
      soloMes('Residencia', d.residencia[idx]),
      soloMes('Trienios de residencia', d.trieniosResidencia[idx]*b),
      entera('Cargo directivo', cargo),
      entera('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      entera('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
      entera('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)),
      entera('Sexenios', sexenioStandard(anios, d.sexenio)),
      entera('Tutoría', importeSi(d.tutoria, idx, flags.tutor)),
      soloExtra('Productividad', d.productividad[idx]),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Ceuta y Melilla'].salaryData.jefeInspeccion = soloInspeccion(276.48);  // estimación: jefe provincial tipos B y C de 2009 (754,22 - 522,18 = 232,04) x 1,1915, el factor del singular de inspector

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Ceuta y Melilla'] = {
  updated:'2026-10-02', notes:'Sin tabla oficial 2026: las cifras singulares (específico, cargos, sexenios, tutoría, Maestro ESO, jefe de dpto.) son las de la Resolución de 2-1-2009 (BOE-A-2009-71, Anexo VIII, personal no transferido en Ceuta y Melilla) puestas al día ×1,19, el mismo factor que el complemento de destino de 2009 a 2026 · Específico general: componente de 2009 por 1,1915 (baja con la antigüedad según UGT, sin detalle) · Residencia en 12 mensualidades, sin repercusión en pagas extra (según las tablas oficiales de la indemnización; importe 2026 extrapolado de la base de 2007/2017, sin tabla oficial 2026); trienios de residencia propios · Adicional Maestro ESO en la extra · Jefatura de Estudios Adjunta solo en IES · Cargo directivo, específico de Catedráticos/Inspección, su componente singular y Jefe de Departamento son cifras escaladas, sin tabla oficial propia (ver bordes en Datos particulares) · Sin complemento de mejora/carrera profesional.',
      fuentes: [
        {label:'Ministerio de Educación, FP y Deportes — Profesorado de Ceuta y Melilla', url:'https://www.educacionfpydeportes.gob.es/contenidos/profesorado/profesorado-ceuta-melilla.html'},
        {label:'BOE-A-2007-12762 — Indemnización por residencia en Ceuta y Melilla (base vigente)', url:'https://www.boe.es/buscar/doc.php?id=BOE-A-2007-12762'}
      ,
        {label:'BOE-A-2009-71 — Resolución de 2-1-2009 (Secretaría de Estado de Hacienda y Presupuestos): retribuciones del personal no transferido, Anexo VIII (Ceuta y Melilla) y Anexo XV (residencia)', url:'https://www.boe.es/buscar/doc.php?id=BOE-A-2009-71'}
      ],
  // residencia confirmada 2026-09-22 contra BOE-A-2007-12762 (indemnización por residencia, base 2007,
  // sin revisión propia desde entonces) — ver comentario detallado en engine.js.
  procedencia: {
    jefeInspeccion:4, especifico: [3,3,3,3,3,3,3,4,4], complementoCargoInspector:4, cargoDirectivo:3, jefeDepartamento:4,
    residencia:1
  },
  observaciones: ["Sin tabla oficial 2026: las cifras singulares (cargos, sexenios, tutoría, Maestro ESO y jefe de departamento) son las de la Resolución de 2-1-2009 (BOE-A-2009-71, Anexo VIII) puestas al día por 1,19, el mismo factor que el complemento de destino.", "Específico general: componente de 2009 por 1,1915. Inspección con singular de {complementoCargoInspector.8} €.", "Residencia en 12 mensualidades, sin repercusión en las extras. Importe 2026 extrapolado; trienios de residencia propios.", "Adicional Maestro ESO también en la extra.", "Jefatura de estudios adjunta: solo en IES (164,25 €).", "Director de EOEP: {directorEOEP.0} € en Maestros y {directorEOEP.1} € en el resto.", "Cargo directivo, específico de Catedráticos e Inspección y jefe de departamento son cifras escaladas, sin tabla oficial propia (ver los bordes de color en Datos particulares).", "Sin complemento de mejora ni carrera profesional.", "No modelado: vicesecretario, colegios de tipos E y F y coordinador de especialidad.", "Jefe de inspección: jefe provincial de tipos B y C, +{jefeInspeccion.8} €. Estimación escalando la diferencia de 2009 del BOE (754,22 € frente a 522,18 €, +232,04 €) por 1,1915, igual que el singular de inspector; no hay tabla de 2026."],
  pendientes: [["Específico de Maestros, PTFP y Secundaria", "Se usa el importe inicial: el componente general de la resolución de 2009 por 1,1915 (466,56 € en Maestros). UGT dice que baja con la antigüedad hasta unos 50 €, sin que ningún texto oficial explique cómo. Conviene una nómina real de un docente con trienios."], ["Residencia en 2026", "Los 820,76 € (A2) y 1.102,57 € (A1) salen de la tabla de UGT de 2025 con las subidas de 2,5 % y 1,5 %. No hay tabla oficial de 2026 y la subida reciente de la residencia (Orden PJC/683/2026) solo afecta a Baleares. Se pagan en 12 mensualidades. Una nómina o tabla de la Dirección Provincial lo cerraría."]],
  camposOcultos: ['productividad'],
};
