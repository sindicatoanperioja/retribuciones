// ============================================================================================================
// CATALUÑA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corrected 2026-09-20 against the official Generalitat spreadsheet (educacio.gencat.cat,
// taules-retributives.xlsx, full "SINGULARS 2026") and confirmed against a third source, CCOO
// Educació's "horaris i retribucions" PDF (ccoo.cat, febrer 2026): A1 (Instituts, tipos A-D) was
// uniformly ~4% below the real 2026 figures; A2 (Escoles, tipos A-F ↔ document's E-J) was
// substantially wrong, not just outdated — Jefatura de Estudios/Secretaría shares Director's rate
// for a given tipo per the document (one combined "Secretari/Cap d'Estudis" figure), unlike the old
// per-role split. Jefatura de Estudios Adjunta (Institutos, tipos A-D) added 2026-09-20: both
// sources list a "Càrrecs directius addicionals" row for Instituts, distinct from but numerically
// identical to Secretari/Cap d'Estudis for the same tipo — that row is this role, previously left at
// 0€ by mistake. Escoles have no equivalent row in either source (only a "Coordinador AFA" stipend
// specific to tipo H, a different, unrelated role), so Jefatura Adjunta stays unmodeled (0€) there.
// Revisado 2026-10-02 (auditoría de anomalías): la etiqueta "Secretari / Cap d'Estudis / Càrrecs directius
// addicionals" (que es la que da la Jefatura de Estudios Adjunta) figura SOLO en la fila Tipus A del xlsx
// oficial (886,11€); las filas B, C y D dicen únicamente "Secretari / Cap d'Estudis". Ningún documento
// consultado (xlsx, DOIGC de òrgans unipersonals, tablas de CGT/CCOO) fija un importe de cap d'estudis
// adjunt para B/C/D — el DOIGC solo dice cuándo un institut lo incorpora (>1.000 alumnos, doble turno, etc.),
// sin importe. Se deja la Adjunta solo en tipo A y a 0€ en B/C/D (antes copiaba la cifra de Secretaría).
cargosDirectivos('Cataluña', { A2:[[0,882.32,0,551.13,0,551.13],[0,833.46,0,522.55,0,522.55],[0,717.29,0,474.53,0,474.53],[0,605.43,0,429.81,0,429.81],[0,422.61,0,0,0,288.45],[0,305.6,0,0,0,0]],
                A1:[[0,1183.48,0,886.11,886.11,886.11],[0,1029.03,0,778.91,0,778.91],[0,881.31,0,671.76,0,671.76],[0,814.79,0,618.73,0,618.73],[0,0,0,0,0,0],[0,0,0,0,0,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Corrected 2026-09-20 against the official Generalitat spreadsheet (educacio.gencat.cat,
// taules-retributives.xlsx, fulls "BASE 2026"/"SINGULARS 2026") and a third source, CCOO Educació's
// "horaris i retribucions" full-table PDF (ccoo.cat, febrer 2026), which independently matches every
// figure below: sueldo base/específico ya coincidían exactos; corregidos los tramos 2º y 5º de
// sexenios ("Estadis"), que la web de ANPE Catalunya tenía con un pequeño error (135,54€ y 145,65€
// reales, no 136,54€/145,85€). Inspección especifico corregido a 720,83€ (el mismo "component
// general" que comparte con el resto de cuerpos, no el valor lumped anterior de 1.002,89€) más su
// propio complementoCargoInspector, 1.476,25€ ("Component singular lloc inspector" — el rango base,
// no coordinador/cap). Inspección destino corregido a 873,38€ (2026-09-20): ni el XLSX oficial ni el
// PDF de CCOO dan una fila de destino propia para Inspección, pero dos fuentes web (Resolució
// EDU/3027/2020, que aprova la RLT de la Inspecció d'Educació) confirman que el cos està classificat
// en grup A1, nivell 26 — el mateix nivell que Catedràtics — no el valor previo de 1.022,22€, que no
// corresponde a ningún nivel real de la escala de destino nacional (nivel 27=995,47€, nivel
// 28=1.041,22€) y rompía el patrón que sigue el resto de comunidades (Inspección siempre comparte
// destino con Catedráticos). Con esta corrección el destino de Cataluña coincide en las 9 columnas
// con GENERIC_DATA.destino, así que se retira el override (era específico solo de la columna
// Inspección) — mismo criterio aplicado antes a Baleares — y la UI deja de marcarlo como "valores
// propios". Tabla de cargo directivo completamente actualizada (ver CARGO_RAW). Añadido el
// "Complement d'indemnització de la Vall d'Aran" como residencia, gated por su propio interruptor
// (75,56€ Mestres / 104,83€ Secundaria+).
COMUNIDADES['Cataluña'] = makeStandard({
  // Tabla oficial 2026. El tramo 2026 (8,5 %) del incremento del 30 % del específico (+59,92 Primaria, +61,27 Secundaria al
  // mes) no se suma: el Acord GOV/88/2026 lo abona en un pago único en la nómina de mayo. Tramos de 2027 (12 %) y 2028 (9,5 %)
  // tampoco aplicados.
  especifico: arr9(704.95,720.83,720.83,720.83,720.83,720.83,720.83,785.45,720.83),
  complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,1476.25),
  especificoAutonomico: fill(0),
  sexenio: {sin:0, s1:128.88, s2:135.54, s3:153.66, s4:166.39, s5:145.65},
  tutoria: arr9(66.56,93.6,93.6,93.6,93.6,93.6,93.6,93.6,0),
  adicionalESO: onlyF(137.03),
  // "Complement de millora del Servei d'Educació de Catalunya" (Acord GOV/205/2026, de 28 de julio, DOGC 30-07-2026): lineal y
  // universal para el personal docente, consolidable, con pagas extraordinarias y efectos desde el 1-01-2026. 2026: 50 €/mes
  // (2027, 2028 y 2029 aún sin aplicar). Inspección no lo recibe.
  complementoMejora: arr9(50,50,50,50,50,50,50,50,0), productividad: fill(0),
  // Director de servicio educativo (EAP, CRP, CREDA, CdA): componente singular de cargo, 528,28 € (tablas oficiales del Departament,
  // hoja SINGULARS 2026, fila "Director grup A (528,28 + 477,13)"). Los 477,13 € restantes son el componente de puesto, que cobra
  // todo el personal del servicio y no se suma.
  directorEOEP: arr9(528.28,528.28,528.28,528.28,528.28,528.28,528.28,528.28,0),
  jefeDepartamento: arr9(0,93.6,93.6,93.6,93.6,93.6,93.6,93.6,93.6), // ANPE Catalunya, "Cap de Departament": 93,60€/mes
  // "Complement d'indemnització de la Vall d'Aran": Mestres 75,56€/mes, Secundaria i resta 104,83€/mes.
  residenciaVallAran: arr9(75.56,75.56,75.56,104.83,104.83,104.83,104.83,104.83,104.83),
}, { overrides: {},
  complementoMejoraAlwaysOn: true, complementoMejoraInExtra: true, complementoMejoraLabel: 'Complement de millora',
  // adicionalESOInExtra (2026-09-21, a petición del usuario, "revisa comunidad por comunidad"): el
  // "1r Cicle d'ESO" catalán es, igual que en Andalucía/Extremadura/Valencia, una compensación por la
  // diferencia entre el Complement de Destinació nivell 21 i nivell 24 (no un plus aparte) — fuentes
  // sindicales confirman que la paga extraordinària es "sou base + triennis + complement de
  // destinació", sin reducir este último, así que la diferencia se cobra también en la extra.
  adicionalESOInExtra: true,
  // tutoriaInExtra (2026-09-22, a petición del usuario, "las tutorías deberían ser iguales para
  // todos" — verificado comunidad por comunidad en vez de uniformar a ciegas): ASPEPC·SPS (secundaria.
  // info/docu/professorat:retribucions:paga1), a partir de una nómina real, confirma que la paga
  // extraordinària catalana incluye el "complement singular (tutoria)" — 93,60€ para tutoría de ESO,
  // la misma cifra ya usada en `tutoria` arriba — a diferencia del supuesto ×12-only por defecto.
  tutoriaInExtra: true,
});

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Cataluña'].salaryData.jefeInspeccion = soloInspeccion(873.15);  // inspector en cap / cap d'Inspecció: +873,15 sobre el singular de inspector

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Cataluña'] = {
  // Opciones del perfil que solo cuentan en esta comunidad.
  opcionesPropias: ['vallAran'],
  updated:'2026-11-04', notes:'Complement de millora: 50 €/mes en 14 pagas (Inspección no) · Complemento de cargo de Inspector aparte · Cap de Departament: 93,60€ · Residencia (Vall d\'Aran) con su propio interruptor · Sin complemento autonómico ni carrera profesional/productividad · Adicional Maestro ESO ("1r Cicle d\'ESO") en la extra.',
      fuentes: [
        {label:'Departament d\'Educació i Formació Professional — Taules de retribució', url:'https://educacio.gencat.cat/ca/arees-actuacio/professors/retribucions/taules-retribucio/'},
        {label:'Govern: creació del complement de millora dels docents (Acord GOV/205/2026, 28-07-2026)', url:'https://govern.cat/salapremsa/notes-premsa/855436/govern-aprova-creacio-del-complement-retributiu-als-docents-pactat-passat-mes-maig'}
      ],
  procedencia: {
    jefeInspeccion:1, especifico: [1,1,1,1,1,1,1,1,4], complementoCargoInspector:1, sexenio:1, tutoria:1, adicionalESO:1,
    jefeDepartamento:1, cargoDirectivo:1, complementoMejora:1
  },
  observaciones: ["Complemento de cargo de Inspector aparte.", "Cap de departament: {jefeDepartamento.1} €.", "Residencia (Vall d'Aran) con su propio interruptor.", "Sin complemento autonómico ni carrera profesional ni productividad (ocultos).", "Adicional Maestro ESO (1r cicle d'ESO) y tutoría también en la extra.", "Jefatura de estudios adjunta: solo en institutos de tipo A (886,11 €); en B, C y D no existe.", "Director de EAP: se usa el componente de cargo de la tabla ({directorEOEP.0} €).", "Subida del específico de 2026 (+8,5 %): no aplicada. El Acord GOV/88/2026 la abona en un pago único en la nómina de mayo (838,89 € en Maestros y 857,79 € en Secundaria al año). No se suma a la nómina mensual y no cita Catedráticos ni Inspección. Los tramos de 2027 (12 %) y 2028 (9,5 %) tampoco están aplicados.", "Complement de millora del Servei d'Educació de Catalunya (Acord GOV/205/2026): ya aplicado, 50 € al mes en 14 pagas desde el 01-01-2026 para el personal docente, Inspección no. Se prevé cobrarlo desde la nómina de octubre, con atrasos. Los importes de 2027, 2028 y 2029 no están aplicados", "Jefe de inspección: inspector en cap, +{jefeInspeccion.8} € sobre el singular de inspector, en 14 pagas."],
  pendientes: [["Director de EAP: ¿528,28 €, 477,13 € o 1.005,41 €?", "La tabla oficial da Director grup A a 1.005,41 €, que suma 528,28 € de cargo y 477,13 € de puesto, este último para todo el personal del servicio. Se usa 528,28 €. No hay una fila propia de director de EAP."], ["Inspección: específico general y nivel de destino", "El Excel oficial solo trae el singular de Inspector (1.476,25 €). Se usa 720,83 € de específico y nivel 26 de destino, sin documento que lo confirme."]],
  // especificoAutonomico/complementoMejora added 2026-09-20 at the user's request: Cataluña has
  // no complemento específico autonómico (CEA) nor a "carrera profesional"/productividad concept
  // at all — both are fill(0) in salaryData, confirmed dead the same way as productividad above.
  camposOcultos: ['productividad', 'especificoAutonomico'],
};
