// ============================================================================================================
// CASTILLA Y LEÓN
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// Castilla y León, revisión completa 2026-09-20 contra la ORDEN PRE/1/2026 (BOCyL 05-01-2026): Adicional
// Maestro ESO corregido a 138,58€ (antes 133,20€, desactualizado); Tutoría ("Función Tutorial", puesto
// singular) fijada en 20€/mes, antes 0€; añadida la tabla de cargo directivo para Centros Rurales
// Agrupados (CRA), que no existía. El campo complementoMejora ("PRODUCTIVIDAD" en el documento) es en
// realidad "Consolidación punto 4º", un importe incondicional de la tabla de mensualidades — no tiene
// nada que ver con carrera profesional, así que se paga siempre (opts.complementoMejoraAlwaysOn),
// dejó de depender del interruptor "Carrera profesional". Carrera profesional (2026-09-20, contra
// csif.es/es/articulo/castillayleon/educacion/83250 y la Ley 7/2019): conectada al cálculo — categorías
// C1-C4 acumulativas a partir de 5/10/16/23 años, EXCLUYENTE con los sexenios (hay que elegir, no se
// suman); esta app paga automáticamente la que sea más alta cuando el interruptor está activo.

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// "Jefatura de Estudios Adjunta": 166,03€/mes uniforme, según ANPE Castilla y León 2026.
cargosDirectivos('Castilla y León', { A2:[[0,650.85,0,226.49,166.03,226.49],[0,589.17,0,212.83,166.03,212.83],[0,426.39,0,205.99,166.03,205.99],[0,315.28,0,151.37,166.03,151.37],[0,192.31,0,0,166.03,118.01],[0,83.08,0,0,166.03,0]],
                       A1:[[0,794.15,0,349.4,166.03,349.4],[0,684.06,0,342.57,166.03,342.57],[0,619.25,0,247,166.03,247],[0,560.58,0,212.83,166.03,212.83],[0,0,0,0,166.03,0],[0,0,0,0,166.03,0]] },
  // ANPE Castilla y León: tabla "Centros Rurales Agrupados (CRA)" — sin tipo A (empieza en B);
  // Jefatura de Estudios Adjunta es 247,08€ uniforme en CRA (frente a 166,03€ en Secundaria/Infantil).
  // Centros Rurales Agrupados
  [[0,0,0,0,247.08,0],[0,670.21,0,293.87,247.08,293.87],[0,507.44,0,287.04,247.08,287.04],[0,396.33,0,232.41,247.08,232.41],[0,273.36,0,0,247.08,199.06],[0,164.13,0,0,247.08,0]]);

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Corrected 2026-09-20 contra la ORDEN PRE/1/2026 (BOCyL 05-01-2026): el "C. COMUNIDAD" de Inspección
// (1.036,51€) estaba lumped — el documento distingue "C. COMUNIDAD" (234,63€, columna Inspectores) del
// complemento por "Desempeño de puestos de Función Inspectora" (801,88€ para "Inspectores de Educación",
// la fila base sin cargo jefe/coordinador), que ahora es su propio complementoCargoInspector
// (234.63+801.88=1036.51, cuadra con el valor previamente lumped).
// Converted from makeStandard() to hand-coded (2026-09-20, at the user's request) to model Castilla y
// León's real "Carrera profesional" mechanism, per la Ley 7/2019 (BOCYL 26/03/2019) and CSIF Educación
// CyL (csif.es/es/articulo/castillayleon/educacion/83250): a teacher must CHOOSE between sexenios and
// carrera profesional — opting into carrera means losing the sexenios entirely, not stacking both.
// Categorías C1-C4 accrue cumulatively (reaching C3 pays C1+C2+C3, same chaining style as sexenios),
// unlocking at 5/10/16/23 años de servicio respectively (rules.carreraTramoUmbral1-4). When "Carrera
// profesional" is on, this app pays whichever total is higher — carrera or sexenios — matching the
// real-world "pasarela" choice (reversible up to 5 times per the same source); the loser is 0€. When
// the toggle is off, sexenios apply as usual, exactly like every other comunidad.
// Checked 2026-09-20 against a second, more detailed UGT/BOCyL infographic of the same ORDEN PRE/1/2026:
// confirmed the "Consolidación punto 4º" name/values and that it's excluded from paga extra (already
// modeled that way); corrected 1º sexenio (70,21€, not 70,22€) and Categoría 3/A1 (523,62€, not
// 523,60€ — its own annual figure, 7.330,68€, only checks out at 523,62×14); "Función Tutorial" (20€)
// no aparecía en este documento (ORDEN PRE/1/2026) y se retiró en su momento — reinstaurada 2026-09-22
// como "Tutoría" a raíz de un acuerdo posterior (julio 2026, ver nota junto a `tutoria` más abajo).
COMUNIDADES['Castilla y León'] = {
  overrides: {},
  salaryData: {
    especifico: arr9(294.2,294.2,294.2,294.2,294.2,294.2,294.2,356.73,391.75),
    // Complemento específico singular (antes "Complemento de cargo de Inspector"): 801,88€.
    complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,801.88),
    especificoAutonomico: arr9(423.45,423.45,423.45,424.79,424.79,424.79,424.79,424.79,234.63),
    // 1º sexenio: 70,22€ según el BOCYL (ORDEN PRE/1/2026, Anexo V, apartado Tercero, pág. 50, leído en
    // imagen); una infografía sindical decía 70,21€.
    sexenio: {sin:0, s1:70.22, s2:88.56, s3:124.87, s4:251.87, s5:144.8},
    // "Tutoría" (2026-09-22, a petición del usuario): reinstaurada — un acuerdo nuevo de julio 2026
    // (CSIF/ANPE/STECyL-i con la Consejería de Educación) crea este complemento por primera vez, vigente
    // desde el 1/09/2026, con subida progresiva por curso: 20€/mes (2026-27), 40€/mes (2027-28), 60€/mes
    // (2028-29). Se usa aquí el importe del primer curso (20€); sin cifra por cuerpo desglosada en la
    // fuente (nota de prensa, no el propio acuerdo/BOCyL), así que se aplica plana a todos los cuerpos
    // docentes salvo Inspección (igual que el resto de comunidades); su tratamiento en paga extra
    // tampoco está confirmado, así que se deja ×12-only (comportamiento por defecto). Pendiente de
    // revisar cuando se publique el texto oficial o suba de tramo.
    tutoria: arr9(20,20,20,20,20,20,20,20,0),
    // Corrected 2026-09-20 against ORDEN PRE/1/2026 (BOCyL 05-01-2026): antes 133,20€, real 138,58€
    // ("Maestros que imparten docencia en 1º y 2º curso de la ESO").
    adicionalESO: onlyF(138.58),
    // "Consolidación punto 4º" (2026-09-20, at the user's request): an unconditional monthly item in
    // the document's own mensualidades table (labelled "PRODUCTIVIDAD" there) — nothing to do with
    // carrera profesional, paid every month regardless of the "Carrera profesional" switch.
    complementoMejora: arr9(25.27,25.27,25.27,27.04,27.04,27.04,27.04,27.04,27.04),
    productividad: fill(0),
    jefeDepartamento: arr9(0,83.08,83.08,83.08,83.08,83.08,83.08,83.08,0), // ANPE Castilla y León: "Jefe de Departamento (Secundaria, FP y Régimen Especial)": 83,08€/mes
    // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
    // usuario): ORDEN PRE/1/2026 (BOCYL), apdo. "Segundo. Dos. Desempeño de puestos de trabajo docentes
    // singulares", pág. 49 — "Director de Equipo de Orientación Educativa de carácter general o
    // específico": 261,66€/mes, cifra única (sin tramos). También trae "Profesor orientador en Equipo de
    // Orientación Educativa" = 178,67€/mes, un puesto distinto (sin dirección), no modelado aquí.
    directorEOEP: arr9(261.66,261.66,261.66,261.66,261.66,261.66,261.66,261.66,0),
    // Tabla real "Carrera profesional" (categorías/tramos C1-C4), Acuerdo de 25/08/2021 (BOCYL
    // 02/09/2021): importe mensual TOTAL de cada categoría (Anexo XIX de la ORDEN PRE/1/2026, pág. 97) — se
    // cobra solo el de la categoría reconocida, NO se suman las anteriores. Corregido 2026-10-02 (auditoría de
    // anomalías): el motor sumaba C1+C2+C3+C4 (1.772€/mes para A1 en C4 en vez de 684,73€), inflando a CyL un
    // +28% en Secundaria con 25 años. Prueba: la tabla de UGT CyL da la misma cifra en "mensual" y "mensual
    // acumulado" para cada categoría.
    // Categoría 3 (A1) corregida 2026-09-20 contra el UGT/BOCyL: 523,62€, no 523,60€ (su propio
    // importe anual, 7.330,68€, solo cuadra con 523,62×14).
    carreraTramoC1: arr9(153.11,153.11,153.11,201.43,201.43,201.43,201.43,201.43,201.43),
    carreraTramoC2: arr9(275.54,275.54,275.54,362.54,362.54,362.54,362.54,362.54,362.54),
    carreraTramoC3: arr9(397.96,397.96,397.96,523.62,523.62,523.62,523.62,523.62,523.62),
    carreraTramoC4: arr9(520.41,520.41,520.41,684.73,684.73,684.73,684.73,684.73,684.73),
  },
  rules: { carreraTramoUmbral1: 5, carreraTramoUmbral2: 10, carreraTramoUmbral3: 16, carreraTramoUmbral4: 23 },
  conceptos(idx, anios, flags, cargo, d, rules){
    const b = trunc(anios/3);
    const sexenios = sexenioStandard(anios, d.sexenio);
    let tramo = 0;
    if (si(flags.carreraGeneral)){
      if (anios >= rules.carreraTramoUmbral4) tramo = d.carreraTramoC4[idx];
      else if (anios >= rules.carreraTramoUmbral3) tramo = d.carreraTramoC3[idx];
      else if (anios >= rules.carreraTramoUmbral2) tramo = d.carreraTramoC2[idx];
      else if (anios >= rules.carreraTramoUmbral1) tramo = d.carreraTramoC1[idx];
    }
    // Carrera profesional y sexenios no se suman: se cobra la mayor de las dos.
    const conCarrera = tramo > sexenios;
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      entera('Complemento específico (general o básico)', d.especifico[idx]),
      entera('Complemento específico singular', d.complementoCargoInspector[idx]),
      entera('Complemento específico autonómico', d.especificoAutonomico[idx]),
      entera('Cargo directivo', cargo),
      entera('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)),
      entera(conCarrera ? 'Carrera profesional' : 'Sexenios', conCarrera ? tramo : sexenios),
      entera('Tutoría', importeSi(d.tutoria, idx, flags.tutor)),
      soloMes('Consolidación punto 4º', d.complementoMejora[idx]), // siempre activa
      entera('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      entera('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
      soloExtra('Productividad', d.productividad[idx]),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Castilla y León'].salaryData.jefeInspeccion = soloInspeccion(279.45);  // jefe provincial tipos B y C: 1.081,33 - 801,88; tipo A +366,70

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Castilla y León'] = {
  updated:'2026-10-02', notes:'Tutoría nueva desde curso 2026-27 (20€, subida progresiva, sin confirmar en la extra) · Carrera profesional: categorías C1-C4 (5/10/16/23 años; se cobra solo el importe de la categoría alcanzada, no se suman), excluyente con sexenios (se cobra la más alta) · CEA y Consolidación punto 4º son complementos distintos · Adicional Maestro ESO en la extra.',
      fuentes: [
        {label:'BOCyL — ORDEN PRE/1/2026, retribuciones del personal (05-01-2026)', url:'https://bocyl.jcyl.es/boletines/2026/01/05/pdf/BOCYL-D-05012026-2-2.pdf'}
      ],
  procedencia: {
    jefeInspeccion:1, especifico:1, complementoCargoInspector:1, especificoAutonomico:1, sexenio:1, adicionalESO:1,
    complementoMejora:1, jefeDepartamento:1, carreraTramoC1:1, carreraTramoC2:1, carreraTramoC3:1,
    carreraTramoC4:1, cargoDirectivo:1, tutoria:4,
    // directorEOEP (2026-10-01): ORDEN PRE/1/2026 (BOCYL), pág. 49.
    directorEOEP:1
  },
  observaciones: ["Tutoría desde el curso 2026-27: 20 €, con subida a 40 y 60 € los dos cursos siguientes.", "Carrera profesional: categorías C1 a C4 (5, 10, 16 y 23 años). Se cobra solo el importe de la categoría alcanzada y es excluyente con los sexenios (se paga la más alta).", "CEA y Consolidación punto 4.º son complementos distintos.", "Adicional Maestro ESO también en la extra.", "Director de EOEP: {directorEOEP.0} €. Jefatura de estudios adjunta: 166,03 €. Ambos también en las extras.", "Jefe de inspección: jefe provincial de tipos B y C, +{jefeInspeccion.8} € sobre el inspector. El tipo A es +366,70 €."],
  pendientes: [["Tutoría: ¿se confirman los 40 y 60 € y se paga en 12 o en 14 pagas?", "Los 20, 40 y 60 € salen del preacuerdo del 27-07-2026 con la Consejería (efectos desde el 01-09-2026, de oficio). No hay texto oficial publicado y ninguna fuente dice si se paga en las extras."]],
  etiquetas: { complementoMejora: 'Consolidación punto 4º' },
  camposOcultos: ['productividad'],
};
