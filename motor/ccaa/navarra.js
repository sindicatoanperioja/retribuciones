// ============================================================================================================
// NAVARRA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corregido 2026-10-01 (a petición del usuario, "revisa Navarra los directores de centro por si pasa
// lo mismo"): los Directores en sí ya coincidían exactos con el DECRETO FORAL 71/2012 (verificado de
// nuevo célula a célula), pero la tabla A2 (CEIP) tenía tres errores reales al leerla visualmente
// contra el documento (apdo. B — "Colegios públicos de educación infantil y primaria"): (1) CEIP no
// tiene Vicedirección en absoluto (ese cargo solo existe en IES/EOI) — la columna estaba rellena con
// los mismos importes de Jefatura de Estudios, un desplazamiento de columna; puesta a 0. (2) Jefatura
// de Estudios solo existe en los 3 tramos más grandes (9-18/19-27/>27 unidades, 15%/17%/17%) — estaba
// extendida también a los tramos D y E (5-8 y 3-4 unidades), que el documento no contempla; puesta a 0
// ahí. (3) Jefatura de Estudios Adjunta SÍ existe en CEIP (mismos 3 tramos y mismo 15%/17%/17% que
// Jefatura de Estudios) pero nunca se había modelado (0€ en los seis tramos); añadida. Secretaría y
// Dirección ya estaban exactas, sin cambios. A1 (IES) ya coincidía exacta en las cuatro columnas
// (Vicedirección sí existe en IES, a diferencia de CEIP) — sin cambios.
cargosDirectivos('Navarra', { A2:[[0,665.07,0,323.04,323.04,323.04],[0,608.07,0,323.04,323.04,323.04],[0,551.08,0,285.03,285.03,285.03],[0,456.05,0,0,0,247.03],[0,361.04,0,0,0,0],[0,228.03,0,0,0,0]],
               A1:[[0,790.56,383.99,383.99,0,383.99],[0,722.8,383.99,383.99,0,383.99],[0,655.04,338.81,338.81,0,338.81],[0,655.04,338.81,338.81,0,338.81],[0,0,0,0,0,0],[0,0,0,0,0,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Re-verificado 2026-09-22 (a petición del usuario) contra "Retribuciones 2026.pdf"
// (educacion.navarra.es, Ley Foral 16/2025 de Presupuestos, art. 19) y cruzado contra la "Guía del
// Profesorado 2026-2027" de ANPE Navarra (documentos.anpenavarra.es), página 10, que trae una tabla
// directa (no en %) con las mismas cifras. El documento oficial solo publica PORCENTAJES sobre el
// "sueldo inicial" docente (1.900,21€ para Maestros/Sect.Sing.FP, 2.258,75€ para Secundaria/
// Catedráticos — ver overrides.sueldoBase), no importes en euros — pero al aplicar esos porcentajes se
// reproducen EXACTAS las cifras que ya usaba el motor, así que quedan confirmadas, no como "sin
// documento": especifico = sueldo inicial × 33,48% (Secundaria, =756,23€), ×39,48% (Catedráticos,
// =891,75€), ×45,17% (Sect.Sing.FP, sobre 1.900,21€, ≈858,32€), ×38,07% (Maestros, sobre 1.900,21€,
// =723,41€ — la guía ANPE redondea a 723,40€, 1 céntimo, irrelevante). "Maestro de ESO" tiene DOS
// componentes en el documento — "C.Específico Doc." = cuantía de Secundaria (756,23€, sustituye la de
// Maestros) + "C.Especial ESO" = 5,45% del sueldo inicial (103,56€) — que sumados dan exactos los
// 859,79€ ya usados; el delta que aplica adicionalESO (136,38€) es 723,41→859,79, matemáticamente
// idéntico a esa descomposición oficial (32,82+103,56=136,38€), así que también queda confirmado.
// ladderMaestros/ladderPES coinciden exactos con la tabla directa de la guía ANPE. Cargo directivo
// (CARGO_RAW['Navarra']) también se reproduce exacto aplicando los porcentajes del Decreto Foral
// 71/2012 (Director/Vicedirector/Jefatura de Estudios/Secretario por tamaño de centro) sobre el mismo
// sueldo inicial — confirmado para la inmensa mayoría de celdas. Específico de Inspección CORREGIDO
// 2026-10-01 (a petición del usuario, "los inspectores de Navarra cobran poco, investiga"): el viejo
// valor (1.087,51€) no reproducía nada del documento y dejaba a Inspección cobrando solo 2.741€/año más
// que Catedráticos — un hueco muy por debajo del de cualquier otra comunidad (9.000-18.000€/año). El
// documento SÍ trae la cifra de Inspección, en su propia sección (no en la tabla "Complemento específico
// docente" de los demás cuerpos), bajo una base legal distinta (Disp. Adic. Cuarta, DF 80/2008): dos
// porcentajes sobre el mismo "sueldo inicial" de Secundaria/Catedráticos (2.258,75€) — "Dedicación
// exclusiva" 55,00% (=1.242,31€) y "Puesto de trabajo" 17,88% (=403,86€). Modelados como dos conceptos
// separados, igual que el resto de comunidades separan "específico general" de "complemento específico
// singular de Inspector": especifico[8]=1.242,31€ (Dedicación exclusiva) + complementoCargoInspector[8]
// =403,86€ (Puesto de trabajo) — total 1.646,18€, que deja el hueco Inspección-Catedráticos en línea con
// el resto de comunidades. Jefe de Departamento sigue en 0€
// pese a que el documento SÍ tiene un porcentaje real (3%/6%/9% del sueldo inicial según nº de
// profesores del departamento, → 67,76€/135,53€/203,29€) — no modelado por falta de un selector de
// tamaño de departamento; pendiente de decidir si añadirlo con un tramo representativo (mismo patrón
// que Madrid).
COMUNIDADES['Navarra'] = {
  // Navarra has its own sueldoBase from the Ministry-generic default (see GENERIC_DATA below), and
  // structurally has NO extraSueldoBase/trienios/extraTrienio concept at all — its calc() computes
  // "extra sueldo base" as literally equal to sueldoBase and has no trienios ladder. Only sueldoBase
  // is ever resolved/overridden for Navarra; genericFields lists just the fields it actually has.
  genericFields: ['sueldoBase', 'muface', 'clasesPasivas'],
  overrides: {
    sueldoBase: arr9(1900.21,1900.21,1900.21,2258.75,2258.75,2258.75,2258.75,2258.75,2258.75)
  },
  salaryData: {
    especifico: arr9(723.41,858.32,858.32,756.23,756.23,756.23,756.23,891.75,1242.31),
    // Complemento específico singular de Inspección ("Puesto de trabajo", 17,88% del sueldo inicial de
    // Secundaria/Catedráticos) — ver nota de cabecera (2026-10-01). Mismo patrón que Aragón/Baleares/
    // Cantabria/Castilla La Mancha/Castilla y León/Cataluña/Extremadura/Galicia/La Rioja/Madrid/Valencia.
    complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,403.86),
    // Corrected 2026-09-19: the official Navarra 2026 table has a distinct, higher "Complemento
    // específico docente" for Maestros que imparten 1º/2º de la ESO (859,79€) vs. plain Maestros
    // (723,40/723,41€) — modeled the same way every other comunidad handles this flag: as an
    // additive delta (859.79-723.41=136.38) on top of the base especifico, only for idx0 (597-
    // Maestros), gated on the "Maestro 1º/2º ESO" selector.
    adicionalESO: onlyF(136.38),
    // Jefe de Departamento (añadido 2026-09-22, a petición del usuario, mismo patrón que Madrid): el
    // documento oficial (Ley Foral 16/2025, art. 19, apdo. "I.- Jefe de departamento didáctico y jefe
    // de departamento de orientación") gradúa este complemento por nº de profesores del departamento —
    // 3% (4-6 profesores), 6% (7-10) ó 9% (más de 10) del "sueldo inicial" docente — sin selector de
    // tamaño de departamento en esta app, se usa el tramo intermedio (7-10 profesores, 6%) como
    // aproximación representativa, igual que Madrid con su Jefatura de Departamento por nº de miembros.
    // Solo aplica a Secundaria y superiores (idx3-7): "departamento didáctico" no existe en Primaria
    // (idx0-2, sin jefeDepartamento) ni en Inspección (idx8) — mismo patrón que Andalucía/Aragón/etc.
    // 6% de 2.258,75€ (sueldo inicial Secundaria/A1) = 135,53€.
    // DF 71/2012, Anexo I y art. 2.6: porcentaje sobre el sueldo inicial del nivel de quien ocupa el puesto; el Anexo no excluye ningún cuerpo.
    // 6 % (7 a 10 profesores): 114,01 € sobre el nivel B (Maestros, 591/598, 596) y 135,53 € sobre el A.
    jefeDepartamento: arr9(0,114.01,114.01,135.53,135.53,135.53,135.53,135.53,0),
    // antigüedad ladder amounts, maestros-side (AB) used for idx 0-2, PES-side (AC) for idx 3-8
    ladderMaestros: {
      5: 24.15, 6.583333: 195.17, 10: 219.32, 13.166667: 390.34, 15: 408.45,
      19.75: 579.47, 20: 597.59, 25: 609.66, 26.333333: 780.68, 30: 792.76,
      32.916667: 963.77, 35: 975.86, 40: 987.93
    },
    ladderPES: {
      5: 24.15, 6.583333: 227.44, 10: 251.59, 13.166667: 454.88, 15: 472.99,
      19.75: 676.28, 20: 694.39, 25: 706.47, 26.333333: 909.75, 30: 921.83,
      32.916667: 1125.12, 35: 1137.21, 40: 1149.27
    },
  },
  rules: {
    thresholds: [5, 6.583333, 10, 13.166667, 15, 19.75, 20, 25, 26.333333, 30, 32.916667, 35, 40]
  },
  conceptos(idx, anios, flags, cargo, d, rules){
    const escala = (idx<=2) ? d.ladderMaestros : d.ladderPES;
    // La antigüedad es el tramo más alto alcanzado.
    const tramo = [...rules.thresholds].sort((a,b)=>b-a).find(t => anios >= t);
    // En Navarra la paga extra repite la mensualidad entera, sueldo base incluido.
    return [
      entera('Sueldo base', d.sueldoBase[idx]),
      entera('Complemento específico (general o básico)', d.especifico[idx]),
      entera('Complemento específico singular', d.complementoCargoInspector ? d.complementoCargoInspector[idx] : 0),
      entera('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)),
      entera('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      entera('Antigüedad (escala de grados/quinquenios)', tramo === undefined ? 0 : escala[tramo]),
      entera('Cargo directivo', cargo),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Navarra'].salaryData.jefeInspeccion = soloInspeccion(0);  // sin cifra: el director del Servicio es puesto de la plantilla general foral

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Navarra'] = {
  updated:'2026-10-01', notes:'Antigüedad por escala de grados y quinquenios (no trienios/sexenios); sin complemento de destino — sueldo base más alto para compensar · Maestro ESO: específico 859,79€ (+136,38€), en las 14 pagas · Jefe de Departamento aproximado al tramo intermedio (documento gradúa 3%/6%/9% por nº de profesores); solo Secundaria y superiores · Inspección: específico y complemento singular propios ("Dedicación exclusiva" + "Puesto de trabajo"), base legal distinta al resto de cuerpos · Cargo directivo en colegios (CEIP): sin Vicedirección (no existe ese cargo ahí); Jefatura de Estudios y su Adjunta solo en los 3 tamaños más grandes.',
      fuentes: [
        {label:'Gobierno de Navarra — Retribuciones (Departamento de Educación)', url:'https://www.educacion.navarra.es/en/web/dpto/informacion-laboral-rrhh/retribuciones'},
        {label:'Gobierno de Navarra — Retribuciones 2026 (documento oficial concreto, porcentajes)', url:'https://www.educacion.navarra.es/documents/27590/43394/Retribuciones+2026.pdf/61881ef7-50fd-b23a-dd27-d1f62331b424'},
        {label:'ANPE Navarra — Guía del Profesorado 2026-2027, pág. 10 (tabla de retribuciones en euros)', url:'https://documentos.anpenavarra.es/GUIA_DOCENTE/GUIA_DOCENTE_ANPE_NAVARRA.pdf#page=10'}
      ],
  // Re-verificado 2026-09-22: el documento oficial da porcentajes sobre el sueldo inicial, no euros —
  // al aplicarlos se reproducen exactas las cifras del motor (ver comentario en engine.js), cruzado
  // además contra la Guía ANPE Navarra pág. 10. jefeDepartamento sigue en 0€, sin modelar pese a que el
  // documento sí tiene una cifra real. Específico de Inspección (idx8) CORREGIDO 2026-10-01 (a petición
  // del usuario, que notó que Inspección cobraba muy poco frente a otras comunidades): el documento sí
  // trae su cifra, en su propia sección ("Dedicación exclusiva" 55% + "Puesto de trabajo" 17,88% del
  // sueldo inicial) — ver comentario detallado en engine.js.
  procedencia: {
    jefeInspeccion:4, sueldoBase:1, ladderMaestros:1, ladderPES:1, especifico:1, complementoCargoInspector:1, adicionalESO:1,
    jefeDepartamento:1, cargoDirectivo:1
  },
  observaciones: ["Antigüedad por escala de grados y quinquenios (no trienios ni sexenios). A los 35 años: {ladderMaestros.35} € en Maestros y {ladderPES.35} € en Secundaria.", "Sin complemento de destino: el sueldo base es más alto para compensar.", "Maestro ESO: específico de 859,79 € (+{adicionalESO.0} €), en las 14 pagas.", "Jefe de departamento: 3 % (4 a 6 profesores), 6 % (7 a 10) o 9 % (más de 10) del sueldo inicial del nivel. Se usa el 6 %: {jefeDepartamento.1} € en PTFP y Maestros de Taller, {jefeDepartamento.3} € en Secundaria. Maestros no lo cobra.", "Inspección: específico y singular propios (dedicación exclusiva 55 % y puesto de trabajo 17,88 %), con base legal distinta al resto de cuerpos.", "Cargo directivo en colegios: sin vicedirección; la jefatura de estudios y su adjunta, solo en los 3 tamaños más grandes.", "Jefatura de estudios adjunta: solo en colegios y conservatorios.", "No modelado: coordinador de programas (20 %), asesor o ayudante de programas (17 %), jefe de departamento adjunto y jefe de actividades externas de FP.", "Director de EOEP: no existe. La orientación está en los departamentos de los centros y en el CREENA (director 20 %, responsable de área 17 %); los coordinadores de equipo del CREENA no tienen porcentaje.", "Jefe de inspección: sin importe. El director del Servicio de Inspección es un puesto de la plantilla general de la Administración foral y no sale en la tabla docente."],
  pendientes: [["¿Existe la jefatura de estudios adjunta en institutos?", "No tiene importe fijo. El Decreto Foral 71/2012 solo la recoge en colegios y conservatorios, y su art. 2.4 dice que los adjuntos no previstos se cuantifican con los criterios del Anexo, sin cifra."]],
};
