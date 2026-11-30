// ============================================================================================================
// ARAGÓN
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// "Jefatura de Estudios Adjunta": 223,81€/mes (IES/FP), según ANPE Aragón.
// Corregido 2026-10-01 (auditoría general de cargo directivo, a petición del usuario, contra
// Tablas_retribuciones_docentes_2026.xlsx, hoja "mensuales"): dos errores. (1) Jefatura de Estudios
// Adjunta se aplicaba también en CEIP (todos los tamaños A-F), pero el documento la sitúa solo bajo
// "Centros de Educación Secundaria/Formación Profesional" — sin equivalente en Primaria; puesta a 0
// en CEIP. (2) Secretario en IES tipo E tenía 286,88€, pero esa celda del documento (K75) corresponde
// solo a Jefatura de Estudios (fila 69) — la celda de Secretario tipo E está vacía; puesta a 0.
cargosDirectivos('Aragón', { A2:[[0,737.14,0,305.31,0,305.31],[0,667.27,0,286.88,0,286.88],[0,482.88,0,277.7,0,277.7],[0,367.22,0,204.03,0,204.03],[0,269.62,0,0,0,171.78],[0,171.91,0,0,0,0]],
              A1:[[0,899.46,459.72,459.72,223.81,459.72],[0,774.74,454.5,454.5,223.81,454.5],[0,701.3,332.96,332.96,223.81,332.96],[0,634.87,286.88,286.88,223.81,286.88],[0,0,0,286.88,223.81,0],[0,0,0,0,223.81,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
COMUNIDADES['Aragón'] = {
  overrides: {},
  salaryData: {
    // Corregido 2026-09-19 contra ANPE Aragón 2026: PTFP/Maestros TAPD (idx1-2) estaba en 740,23€,
    // el documento indica 746,39€ (confirmado también vía su "paga adicional = 90% del específico":
    // 746,39×0,9=671,75€, coincide exacto con el documento).
    especifico: arr9(740.23,746.39,746.39,756.22,756.22,756.22,756.22,762.09,808.69),
    // Complemento de cargo de Inspector ("puesto de inspector", 2026-09-20 a petición del usuario):
    // 850,18€, aparte del específico general — mismo patrón que Baleares/Cantabria/Extremadura/
    // Galicia/La Rioja. No se ve afectado por la reducción al 90% en paga extra (esa solo aplica al
    // específico y al sexenio, ver rules.reduccionPagaExtra).
    complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,850.18),
    sexenio: {sin:0, s1:96.53, s2:114.53, s3:143.73, s4:162.77, s5:60.09},
    tutoria: fill(0), // ANPE Aragón: aún no se cobra, pero se confirma que se empezará a cobrar — importe pendiente de conocer
    // Confirmado 2026-09-21, revisado a petición del usuario ("revisa Maestro ESO comunidad por
    // comunidad"): a diferencia de la mayoría, Aragón NO paga esto en ninguna de sus dos pagas
    // extraordinarias. El documento ANPE Aragón "RETRIBUCIONES (MENSUALES) — PAGAS EXTRAS Y
    // ADICIONALES" es explícito y exhaustivo sobre qué incluye cada una: la "paga extra" es
    // literalmente solo "sueldo base + trienios + complemento de destino", y la "paga adicional" es
    // "complemento específico (90%) + sexenios (90%)" — ninguna de las dos menciona el complemento de
    // Maestro en ESO en absoluto. Se deja ×12-only, a diferencia de Andalucía/Asturias/Baleares/
    // Cantabria/Castilla La Mancha/Castilla y León/Cataluña/Extremadura/Galicia/Madrid/Valencia/Ceuta
    // y Melilla (todas confirmadas SÍ lo pagan en la extra) y de La Rioja (confirmado por el usuario,
    // "12 mensualidades").
    adicionalESO: onlyF(139.7),
    complementoMejora: fill(0), productividad: fill(0),
    jefeDepartamento: arr9(0,83.69,83.69,83.69,83.69,83.69,83.69,83.69,83.69), // ANPE Aragón: "Jefe de Departamento/Seminario/División, Coordinador de Especialidad": 83,69€/mes
    // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
    // usuario): tabla oficial "Tablas_retribuciones_docentes_2026.xlsx", apdo. B.2 "Desempeño de puestos
    // de trabajo docentes singulares" — "Maestro orientador/Director de Equipo..." (597-Maestros):
    // 352,71€/mes; "Profesor de Enseñanza Secundaria o Profesores Técnicos de FP, Director de Equipo...":
    // 111,95€/mes (resto de cuerpos salvo Inspección, sin cifra propia en la fuente).
    directorEOEP: arr9(352.71,111.95,111.95,111.95,111.95,111.95,111.95,111.95,0),
  },
  // Corrected 2026-09-19 at the user's request: no hay complemento específico autonómico en Aragón,
  // ni una tabla de sexenios independiente para la paga extra. Lo que ocurre de verdad es que la paga
  // extra reduce AL 90% tanto el complemento específico como el sexenio del mes ordinario — un único
  // factor, no dos conceptos distintos — verificado comprobando que la antigua tabla sexenioExtra
  // equivale a sexenio × 0,9 en los 5 tramos (96,53×0,9=86,88 ✓, 114,53×0,9=103,08 ✓,
  // 143,73×0,9=129,36 ✓, 162,77×0,9=146,49 ✓, 60,09×0,9=54,08 ✓). Modelado ahora como parámetro
  // editable (antes hardcodeado como especificoAutonomicoFactor + una tabla sexenioExtra separada).
  // 2026-10-02: la hoja "adicional" del xlsx oficial de Aragón (Tablas_retribuciones_docentes_2026.xlsx) trae TAMBIÉN el
  // cargo directivo (Director/Vicedirector/Jefe de estudios/Secretario), el jefe de departamento, el Director de EOEP
  // y el complemento de Inspector al 90% en las dos pagas adicionales (p. ej. Director IES A 809,51 frente a 899,46),
  // no solo el específico y los sexenios: antes el motor los pagaba íntegros (×14) y daba el de Inspector "sin reducción".
  cargoReducidoEnExtra: true,
  rules: { reduccionPagaExtra: 0.9 },
  conceptos(idx, anios, flags, cargo, d, rules){
    const b = trunc(anios/3);
    // En las extras, el específico, el singular, los sexenios y los cargos van al 90 %.
    const r90 = rules.reduccionPagaExtra;
    const reducida = (label, mes) => linea(label, mes, mes*r90);
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      linea('Complemento específico (general o básico)', d.especifico[idx], d.especifico[idx]*r90,
        'Complemento específico (general o básico, reducido al 90%)'),
      reducida('Complemento específico singular', d.complementoCargoInspector[idx]),
      reducida('Cargo directivo', cargo),
      reducida('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      reducida('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
      soloMes('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)),
      reducida('Sexenios', sexenioStandard(anios, d.sexenio)),
      soloMes('Tutoría', importeSi(d.tutoria, idx, flags.tutor)),
      soloMes('Complemento de mejora', importeSi(d.complementoMejora, idx, flags.carreraGeneral)),
      soloExtra('Productividad', d.productividad[idx]),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Aragón'].salaryData.jefeInspeccion = soloInspeccion(281.72);  // jefe provincial tipos B y C: 1.131,90 - 850,18 (12 pagas; extras al 90 %); tipo A +369,65

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Aragón'] = {
  updated:'2026-10-01', notes:'Paga extra: específico y sexenio reducidos al 90% (parámetro editable) · Complemento de cargo de Inspector aparte, sin esa reducción · Tutoría: aún no se cobra, oculta de Datos particulares · Adicional Maestro ESO: NO se cobra en la extra (excepción, junto con La Rioja) · Jefatura de Estudios Adjunta solo existe en Secundaria/FP, no en CEIP · En las dos pagas adicionales, cargo directivo, jefe de departamento, director de EOEP y complemento de Inspector también al 90% (hoja "adicional" del xlsx oficial).',
      fuentes: [
        {label:'Gobierno de Aragón — Personal funcionario docente (transparencia)', url:'https://www.aragon.es/transparencia/administracion-personal/personal-funcionario-docente'}
      ],
  procedencia: {
    jefeInspeccion:1, especifico:1, complementoCargoInspector:1, sexenio:1, adicionalESO:1, jefeDepartamento:1, cargoDirectivo:1,
    tutoria:4,
    // directorEOEP (2026-10-01): tabla oficial "Tablas_retribuciones_docentes_2026.xlsx".
    directorEOEP:1
  },
  observaciones: ["Paga extra: específico y sexenio reducidos al 90 % (parámetro editable).", "En las dos pagas adicionales también van al 90 % el cargo directivo, el jefe de departamento, el director de EOEP y el complemento de Inspector (hoja adicional del xlsx oficial).", "Complemento de cargo de Inspector aparte.", "Tutoría: aún no se cobra, oculta en Datos particulares (en pausa).", "Adicional Maestro ESO: no se cobra en la extra (excepción, junto con La Rioja).", "Jefatura de estudios adjunta: solo en Secundaria y FP, no en CEIP.", "Complemento fondos adicionales (168,36 € al año): no aplicado (en pausa).", "Jefe de inspección: jefe provincial de tipos B y C, +{jefeInspeccion.8} € al mes en 12 pagas y +253,55 € en cada paga adicional (90 %). El tipo A es +369,65 €; qué provincia es cada tipo no está comprobado."],
  pendientes: [],
  camposOcultos: ['productividad', 'complementoMejora', 'tutoria'],
};
