// ============================================================================================================
// CANTABRIA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corrected 2026-09-19 against the official ANPE Cantabria retribuciones table (anpecantabria.es/
// retribuciones, actualizado 24/07/2026): Dirección tipo B (A2) was 858.75, real figure is 856.75;
// tipo D (A2) was 458.52, real figure is 458.42.
// "Jefe/a de Estudios Adjunto/a": 195,90€/mes (Primaria) y 309,86€/mes (Secundaria), ANPE Cantabria.
cargosDirectivos('Cantabria', { A2:[[0,946.47,0,376.03,195.9,376.03],[0,856.75,0,353.33,195.9,353.33],[0,620.01,0,342.01,195.9,342.01],[0,458.42,0,251.3,195.9,251.3],[0,279.67,0,0,195.9,195.9],[0,120.73,0,0,195.9,0]],
                 A1:[[0,1154.85,580.11,580.11,309.86,580.11],[0,994.72,568.88,568.88,309.86,568.88],[0,900.5,410.05,410.05,309.86,410.05],[0,815.19,353.33,353.33,309.86,353.33],[0,0,0,0,309.86,0],[0,0,0,0,309.86,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Corrected 2026-09-19 against the official ANPE Cantabria retribuciones table (actualizado
// 24/07/2026): every "Complemento específico" figure was 60,23€ below the current official amount
// (875.10→935.33 for Maestros/PES/Secundaria/EOI/Conservatorio/Artes, 940.27→1000.50 for
// Catedráticos) — the source document notes a further raise applies from September's payslip, so
// our master data was simply from before this year's increase. Inspección's new figure (1062.5+
// 60.23=1122.73) is extrapolated from the same flat delta, since the source table doesn't itemize
// Inspección separately — worth double-checking directly if a dedicated reference turns up.
// Corregido 2026-09-19 contra anpecantabria.es/retribuciones: el 5º sexenio de Inspección estaba
// forzado a 0 (s5ExcludeIdx) por un fallo del Excel original — el documento no distingue a Inspección
// del resto de cuerpos para los sexenios, así que se quita esa exclusión.
// Corregido 2026-09-20 a petición del usuario: el "1122,73€" de específico para Inspección era una
// extrapolación (ver historial); el valor real es 1.140,46€ — lo que antes se guardaba como
// "especificoAutonomico" exclusivo de Inspección era en realidad el específico básico mal etiquetado
// (Cantabria no tiene CEA real). Además hay un "complemento de puesto" distinto, 1.062,50€, separado
// como complementoCargoInspector (mismo patrón que Baleares/Extremadura/Galicia/La Rioja).
// Actualizado 2026-10-02 (a petición del usuario) con el "Acuerdo para la Mejora de la Educación de Cantabria"
// (Mesa Sectorial 19-03-2026; BOC núm. 96, 21-05-2026, CVE-2026-4155): (1) +60,23€/mes en el componente general
// del específico desde 01-09-2025 (abonado desde 01-07-2026) — ya estaba incluido (875,10→935,33); (2) +30€/mes
// más desde 01-09-2026 en ese mismo componente general (de ahí 965,33 / 1.030,50 con Catedráticos) — el acuerdo
// prevé otros +30€ en 09-2027, 09-2028 y 01-2029 y los revaloriza con el IPC autonómico, aún no aplicados. NO se
// ha sumado a Inspección (idx8, 1.140,46€): su específico sale de la tabla propia del Servicio de Inspección, no
// del "componente general" de la función pública docente; el acuerdo no dice que le alcance. (3) Nuevos sexenios
// (130h de formación): desde 01-09-2026 el 1º sube a 150€ (los demás tramos suben en 2027-2029: 2º 135€, 3º 135€,
// 4º 170€, 5º 110€ — aún con los importes anteriores) y el "complemento de fomento a la formación" (sin sexenio)
// sube de 35,77€ a 55€. Los sexenios ya reconocidos mejoran de oficio.
COMUNIDADES['Cantabria'] = makeStandard({
  // Inspección: 1.140,46 € de la Resolución de 30-01-2026 más los 60,23 € y 30 € del Acuerdo de mejora = 1.230,69 €.
  especifico: arr9(965.33,965.33,965.33,965.33,965.33,965.33,965.33,1030.5,1230.69),
  complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,1062.50),
  // "sin" (ANPE Cantabria, "Componente de fomento a la formación"): 35,77€/mes, en vez del importe
  // habitual "sin sexenio".
  sexenio: {sin:55, s1:150, s2:92.21, s3:122.88, s4:168.17, s5:49.51},
  tutoria: fill(0),
  adicionalESO: onlyF(144.34),
  complementoMejora: fill(0), productividad: fill(0),
  jefeDepartamento: arr9(0,86.5,86.5,86.5,86.5,86.5,86.5,86.5,86.5), // ANPE Cantabria, "Jefe/a de Departamento": 86,50€/mes
  // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
  // usuario): BOC núm. 25 (06-02-2026), tabla "Equipos de Orientación Educativa y Psicopedagógica,
  // Equipos de Atención Temprana y Aulas de Interculturalidad" — tres tramos por tamaño de equipo:
  // <5 docentes 172,95€/mes · 5-14 docentes 216,17€/mes · ≥15 docentes 259,40€/mes (más un "Director de
  // Equipo de Atención Temprana", 172,95€/mes, no modelado aparte). Sin selector de tamaño de equipo en
  // esta app, se usa el tramo intermedio (5-14 docentes, 216,17€) como aproximación representativa, a
  // petición del usuario — mismo criterio ya usado para Jefatura de Departamento en Madrid.
  directorEOEP: fill(216.17),
}, { overrides: { destino: arr9(623.22,767.49,767.49,767.49,767.49,767.49,767.49,919.32,919.32) },
  // adicionalESOInExtra (2026-09-21, a petición del usuario, "revisa comunidad por comunidad"):
  // fuentes confirman que en Cantabria los maestros en 1er ciclo de ESO cobran el complemento de
  // destino de nivel 24 (767,49€ propio de Cantabria) en vez del nivel 21 (623,22€) — la diferencia,
  // 144,34€, es este mismo "Complemento Retributivo Nivelador" — y que las pagas extraordinarias
  // incluyen "la suma del resto de complementos", sin excepción para este.
  adicionalESOInExtra: true,
});

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Cantabria'].salaryData.jefeInspeccion = soloInspeccion(461.53);  // Inspector Jefe: general +186,52 y singular +275,01

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Cantabria'] = {
  updated:'2026-10-02', notes:'Destino propio · "Sin sexenio" = Componente de fomento a la formación (55€ desde 09/2026) · Acuerdo de mejora (BOC 21-05-2026): +30€/mes en el específico general desde 09/2026 (no a Inspección) y 1º sexenio a 150€; los tramos de 2027-2029 y la revalorización por IPC no están aplicados · Complemento de cargo de Inspector aparte (no hay CEA real) · Adicional Maestro ESO en la extra.',
      fuentes: [
        {label:'BOC — Anuncio de retribuciones del personal docente', url:'https://boc.cantabria.es/boces/verAnuncioAction.do?idAnuBlob=430558'}
      ,
        {label:'BOC núm. 96, 21-05-2026 — Acuerdo para la Mejora de la Educación de Cantabria (mejora retributiva 2025-2029)', url:'https://boc.cantabria.es/boces/verAnuncioAction.do?idAnuBlob=435766'}
      ],
  procedencia: {
    jefeInspeccion:1, destino:1, especifico:1, complementoCargoInspector:1, sexenio:1, adicionalESO:1,
    jefeDepartamento:1, cargoDirectivo:1,
    // directorEOEP (2026-10-01): BOC núm. 25 (06-02-2026) — tramo intermedio de 3, sin selector de
    // tamaño de equipo en esta app.
    directorEOEP:1
  },
  observaciones: ["Destino propio.", "Sin sexenio = componente de fomento de la formación (55 € desde septiembre de 2026).", "Acuerdo de mejora (BOC 21-05-2026): +30 €/mes en el específico general desde septiembre de 2026, también en Inspección, y 1.er sexenio a 150 €.", "Los tramos de 2027 a 2029 (+30 € cada uno, más IPC autonómico) no están aplicados.", "Complemento de cargo de Inspector aparte (no hay CEA real).", "Adicional Maestro ESO también en la extra.", "Director de EOEP según el equipo: 259,40 € desde 15 docentes, 216,17 € de 5 a 14 y 172,95 € con menos de 5. Se usa {directorEOEP.0} €.", "Jefe de inspección: Inspector Jefe, +{jefeInspeccion.8} € (186,52 € en el componente general y 275,01 € en el singular). El jefe del servicio tiene destino de nivel 28, sin importe publicado."],
  pendientes: [],
  camposOcultos: ['productividad', 'tutoria', 'complementoMejora'],
  etiquetaSinSexenio: 'Sin sexenio (Componente de fomento a la formación)',
};
