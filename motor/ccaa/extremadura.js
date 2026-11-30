// ============================================================================================================
// EXTREMADURA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Updated 2026-09-20 from the official document (Junta de Extremadura, 2026): "Jefatura Estudios
// Adjunta" 100,05€/mes (Otros centros) y 161,08€/mes (Secundaria) — sin cambios, ya coincidía.
// Dirección/Jefatura de Estudios/Secretaría por tipo de centro, actualizados.
// Corregido 2026-10-01 (auditoría general de cargo directivo, a petición del usuario, imagen de la
// tabla oficial de Profex): dos errores. (1) Vicedirección NO existe en Extremadura (ni en Secundaria
// ni en "Otros centros") — en Secundaria (A1) estaba duplicando el valor de Jefatura de Estudios en
// vez de estar a 0; corregido. (2) Secundaria tipo E: Secretario tenía 206,50€, pero esa celda está en
// blanco en el documento (solo Jefatura de Estudios tiene cifra en tipo E); puesto a 0.
cargosDirectivos('Extremadura', { A2:[[0,631.48,0,219.75,100.05,219.75],[0,571.62,0,206.50,100.05,206.50],[0,413.70,0,199.88,100.05,199.88],[0,305.90,0,146.86,100.05,146.86],[0,186.59,0,0,100.05,114.51],[0,80.60,0,0,100.05,0]],
                   A1:[[0,770.50,0,338.98,161.08,338.98],[0,663.67,0,332.41,161.08,332.41],[0,600.79,0,239.63,161.08,239.63],[0,543.85,0,206.50,161.08,206.50],[0,0,0,206.50,161.08,0],[0,0,0,0,161.08,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
COMUNIDADES['Extremadura'] = makeStandard({
  // Updated 2026-09-20 from the official "Retribuciones del Personal Docente" (Junta de Extremadura,
  // Acuerdo 13/01/2026): general 544,43€ · Catedráticos 605,09€ · Inspección 639,11€.
  especifico: arr9(544.43,544.43,544.43,544.43,544.43,544.43,544.43,605.09,639.11),
  // Complemento específico singular (antes "Complemento de cargo de Inspector"): 610,22€, de la
  // tabla separada "INSPECCIÓN EDUCATIVA", no forma parte del CEA (ver nota bajo especificoAutonomico).
  complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,610.22),
  // CEA corrected 2026-09-20 at the user's request: 270,29€ is flat for EVERY cuerpo (Maestros/PTFP/
  // TAPD included, not just Secundaria and up) — including Inspección, whose "Inspector/a" figure
  // (above) is its own concept, not part of the CEA.
  // Corrected 2026-09-22 (a petición del usuario, "corrige con lo del documento"): la auditoría de
  // procedencia detectó que el documento oficial ("Retribuciones del Personal Docente 2026", Junta de
  // Extremadura) trae una cifra de CEA propia y distinta para Inspección — 434,85€ — en vez del
  // 270,29€ plano que comparten el resto de cuerpos.
  especificoAutonomico: arr9(270.29,270.29,270.29,270.29,270.29,270.29,270.29,270.29,434.85),
  // Sexenio periods updated to the document's "Complemento Específico por Formación Permanente".
  sexenio: {sin:0, s1:68.14, s2:85.95, s3:114.51, s4:156.67, s5:46.18},
  // "Tutoría ENSEÑANZA SECUNDARIA OBLIGATORIA" — actualizado 2026-09-20 (antes 47,72€).
  tutoria: arr9(0,0,0,49.66,49.66,49.66,49.66,49.66,0),
  // "Maestros en 1er ciclo E.S.O. (Complemento Retributivo Nivelador)" — actualizado 2026-09-20 con
  // el importe fijo del documento (137,03€); coincide exactamente con lo que salía calculado antes
  // como destino[Secundaria]-destino[Maestros], así que el resultado no cambia, pero ahora es el
  // valor real y documentado, no una coincidencia derivada.
  adicionalESO: onlyF(137.03),
  complementoMejora: fill(0), productividad: fill(0),
  jefeDepartamento: arr9(0,80.6,80.6,80.6,80.6,80.6,80.6,80.6,0), // ANPE Extremadura: "Jefatura Departamento" (Secundaria y otros centros): 80,60€/mes
  // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP): tabla oficial de Profex "Retribuciones
  // 2026 (incluido Acuerdo CG 13/01/2026)", página 2, "Otros cargos": Dirección EOEP Maestros 253,88€ y
  // Profesores/Prof. Técnicos 80,60€ (los de 2025, 250,12 y 79,40, más un 1,5 %). Los +80€ del acuerdo van en el
  // específico autonómico y no tocan este complemento.
  directorEOEP: arr9(253.88,80.60,80.60,80.60,80.60,80.60,80.60,80.60,0),
}, {
  // Revisado 2026-09-21 a petición del usuario ("revisa maestro de ESO comunidad por comunidad"): la
  // tabla oficial "Retribuciones del Personal Docente 2026" (Dirección General Personal Docente, Junta
  // de Extremadura) lista un par de columnas "Mensual" / "P.A.C.E." (paga adicional de carácter
  // extraordinario) para cada concepto, y ambas columnas son IGUALES en toda la tabla — incluida
  // Tutoría (49,66€/49,66€) y "Maestros en 1er ciclo E.S.O." (137,03€/137,03€) — a diferencia del
  // supuesto por defecto (×12 solamente) que se aplica al resto de comunidades sin verificar esto.
  tutoriaInExtra: true,
  adicionalESOInExtra: true,
});

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Extremadura'].salaryData.jefeInspeccion = soloInspeccion(355.76);  // jefatura provincial / inspección general: 965,98 - 610,22

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Extremadura'] = {
  updated:'2026-10-01', notes:'Tutoría solo Secundaria y superiores (no Maestros ni Inspección), se cobra en la extra · Adicional Maestro ESO en la extra · CEA plano salvo Inspección (cifra propia, 434,85€) · Complemento de cargo de Inspector aparte del CEA · Sin Vicedirección (no existe ese cargo en Extremadura).',
      fuentes: [
        {label:'Profex (Junta de Extremadura) — Tablas retributivas del personal docente', url:'https://profex.educarex.es/web/personal-docente/regimen-retributivo/tablas-retributivas'}
      ],
  procedencia: {
    jefeInspeccion:1, especifico:1, complementoCargoInspector:1,
    // CEA de Inspección corregido 2026-09-22 a 434,85€ (era 270,29€, igual que el resto de cuerpos) —
    // el documento oficial trae una cifra propia y distinta para Inspección.
    especificoAutonomico:1,
    sexenio:1, tutoria:1, adicionalESO:1, jefeDepartamento:1, cargoDirectivo:1,
    // directorEOEP: tabla de Profex 2026 (Resolución de 16-01-2026, DOE 65 de 7-04-2026), página 2.
    directorEOEP:1
  },
  observaciones: ["Tutoría solo en Secundaria y superiores (no Maestros ni Inspección), también en la extra.", "Adicional Maestro ESO también en la extra.", "CEA plano salvo Inspección ({especificoAutonomico.8} €).", "Complemento de cargo de Inspector aparte del CEA.", "Sin vicedirección (ese cargo no existe en Extremadura).", "Director de EOEP: {directorEOEP.0} € en Maestros y {directorEOEP.1} € en el resto. Jefatura de estudios adjunta: 161,08 € en Secundaria y 100,05 € en otros centros.", "No modelado: secciones bilingües (37,28 €), profesor de CRA (80,59 €), coordinación AFC (57,27 a 113,46 €), asesorías docentes, jefatura de residencia y, en Inspección, jefatura provincial (965,98 €) y adjunta (683,09 €).", "Jefe de inspección: jefatura provincial / inspección general, 965,98 € de singular, +{jefeInspeccion.8} € sobre el inspector."],
  pendientes: [],
  camposOcultos: ['productividad', 'complementoMejora'],
};
