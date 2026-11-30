// ============================================================================================================
// ANDALUCÍA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// "Jefatura de Estudios Adjunta" (Jefatura de Estudios Adjunta column, IES only) per ANPE Andalucía 2026.
// Corrected 2026-09-21 against UGT Servicios Públicos Andalucía, "Retribuciones del profesorado
// andaluz 2026": tipo C (Secundaria, "-20 unidades"/Régimen Especial "-601 alumnos") had "J.
// Estud./Secr. Sección" wrong (200,53€, should be 192,75€ — the document lists it separately from
// A/B) and "J. Estudios Adjunta" wrong (151,32€, should be 0€ — the document marks tipo C with "--"
// for this role, i.e. it doesn't exist there). Tipos D/E/F don't exist for Secundaria in the
// document at all (only A-C) — they previously carried a stray 151,32€ Jefatura Adjunta value with
// no other role populated, now zeroed out entirely.
// Corregido 2026-10-01 (auditoría general de cargo directivo, a petición del usuario, con dos fuentes
// independientes ANPE Andalucía + UGT-SP Andalucía): Jefatura de Estudios y Secretaría de IES estaban
// tomando la columna equivocada — el documento tiene DOS columnas distintas, "Vicedirector/Jefe de
// Estudios/Secretario" (524,39/437,01/350,90€ para A/B/C) y "Jefatura de Estudios/Secretario de
// Sección" (200,53/200,53/192,75€, un rol de sección delegada, no el del centro) — el motor usaba la
// segunda columna para Jefatura de Estudios y Secretaría del centro, cuando debía usar la primera
// (la misma que ya tenía bien Vicedirector). Corregido a 524,39/437,01/350,90€.
cargosDirectivos('Andalucía', { A2:[[0,803.31,0,442.01,0,442.01],[0,703.42,0,355.85,0,355.85],[0,505.11,0,269.68,0,269.68],[0,308.2,0,182.31,0,182.31],[0,208.36,0,0,0,0],[0,0,0,0,0,0]],
                 A1:[[0,994.55,524.39,524.39,151.32,524.39],[0,797.63,437.01,437.01,151.32,437.01],[0,697.7,350.9,350.9,0,350.9],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
COMUNIDADES['Andalucía'] = {
  overrides: {},
  salaryData: {
    especifico: arr9(857.3,881.46,881.46,881.46,881.46,881.46,881.46,881.46,2175.81),
    especificoAutonomico: arr9(0,0,0,0,0,0,0,62.01,0),
    sexenio: {sin:0, s1:85.62, s2:99.51, s3:127.77, s4:162.29, s5:63.4},
    tutoria: arr9(31.97,31.97,31.97,31.97,31.97,31.97,31.97,31.97,0),
    residenciaCapitalina: fill(0), residenciaNoCapitalina: fill(0), trieniosResidenciaNoCapitalina: fill(0),
    // 161,19€ = 137,03 de destino (nivel 24 en vez de 21) + 24,16 de componente básico: tablas 2026 de ANPE Andalucía y UGT-SP;
    // coincide con el complemento compensatorio de maestros de BOJA nº 21 (02-02-2026) para la concertada.
    adicionalESO: onlyF(161.19),
    complementoMejora: fill(0), productividad: fill(0),
    // Decreto 327/2010, art. 95.1: la jefatura se propone entre el profesorado funcionario con destino definitivo en el centro.
    jefeDepartamento: arr9(0,58.57,58.57,58.57,58.57,58.57,58.57,58.57,0), // 58,57€/mes en cualquier centro
    // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
    // usuario): el documento oficial no trae un cargo de "Director", solo "Coordinador/a Equipo de
    // Orientación Educativa" — se usa como equivalente. Fuente: ANPE Andalucía y UGT-SP Andalucía,
    // "Retribuciones del profesorado andaluz 2026" (enero 2026), tabla "Puestos de carácter singular":
    // 1.060,62€/mes (nivel 21, Maestros) / 1.081,92€/mes (nivel 24, PTFP/Maestros TAPD/Secundaria/EOI/
    // Música/Artes Plásticas). Sin cifra propia para Catedráticos (nivel 26) ni Inspección en la fuente.
    directorEOEP: arr9(1060.62,1081.92,1081.92,1081.92,1081.92,1081.92,1081.92,0,0),
  },
  rules: {},
  conceptos(idx, anios, flags, cargo, d){
    const b = trunc(anios/3);
    const eso = importeSi(d.adicionalESO, idx, flags.maestroESO);
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      entera('Complemento específico (general o básico)', d.especifico[idx]),
      entera('Complemento específico autonómico', d.especificoAutonomico[idx]),
      entera('Cargo directivo', cargo),
      entera('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      entera('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
      soloMes('Residencia', si(flags.islaNoCapitalina) ? 0 : d.residenciaCapitalina[idx]),
      // El Adicional Maestro ESO SÍ va en la extra: es el derecho al destino de nivel 24 en vez de 21
      // (Decreto 196/2005, art. 1, y sentencia del Tribunal Supremo), y el destino se paga íntegro.
      entera('Adicional Maestro ESO', eso),
      entera('Tutoría', importeSi(d.tutoria, idx, flags.tutor)),
      entera('Sexenios', sexenioStandard(anios, d.sexenio)),
      soloMes('Complemento de mejora', importeSi(d.complementoMejora, idx, flags.carreraGeneral)),
      soloExtra('Productividad', d.productividad[idx]),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
// Incremento mensual del jefe de inspección sobre un inspector sin cargo (14 pagas salvo JEFE_INSPECCION_EXTRA).
// Se toma la jefatura territorial/provincial (tipos B y C donde hay A/B/C). Detalle y fuentes en Observaciones (Datos CCAA).
COMUNIDADES['Andalucía'].salaryData.jefeInspeccion = soloInspeccion(143.35);  // Servicio de Inspección (nivel 28): 2.319,16 - 2.175,81; deducido de la Jefatura de Málaga 2026

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Andalucía'] = {
  updated:'2026-10-01', notes:'Autonómico: solo Catedráticos · Específico de Inspección: cifra única, no dos partidas sumadas · Adicional Maestro ESO se cobra también en la extra · No modelado: Coordinador de ciclo (CEIP), Itinerancia (CEIP) · Catedráticos de Régimen Especial no cobran el autonómico de Secundaria (agrupados en una sola columna) · Director de Equipo de Orientación: solo existe "Coordinador", usado como equivalente.',
      fuentes: [
        {label:'Junta de Andalucía — Jefatura Provincial de Inspección de Málaga, libre designación (nivel 28, específico 2026)', url:'https://www.juntadeandalucia.es/organismos/transparencia/empleo-publico/administracion-general/provision-puestos/puestos-libre-designacion/detalle/681256.html'},
        {label:'Junta de Andalucía — Plantillas docentes y retribuciones', url:'https://www.juntadeandalucia.es/organismos/desarrolloeducativoyformacionprofesional/consejeria/transparencia/empleo-publico/plantilla-docente-retribuciones.html'}
      ],
  procedencia: {
    jefeInspeccion:4, especifico:3, especificoAutonomico:3, sexenio:3, tutoria:3, adicionalESO:3, jefeDepartamento:3, cargoDirectivo:3,
    // directorEOEP (2026-10-01): "Coordinador/a Equipo de Orientación Educativa" (sin cargo de "Director"
    // diferenciado) — ANPE Andalucía y UGT-SP Andalucía, "Retribuciones del profesorado andaluz 2026".
    directorEOEP:2
  },
  observaciones: ["No hay tabla oficial de 2026 publicada. Las cifras se derivan de la tabla oficial de 2024 (fiscalizada el 10-07-2024) con las subidas del Estado y los Acuerdos del Consejo de Gobierno de 2024 y 2025 (BOJA 150 de 2024 y BOJA 123 de 2025), y coinciden con las tablas de ANPE y UGT-SP de enero de 2026.", "Autonómico: solo Catedráticos.", "Inspección: el específico es una cifra única, no dos partidas sumadas.", "Adicional Maestro ESO: {adicionalESO.0} € (destino de nivel 24 más 24,16 € de específico), también en la extra.", "Jefe de departamento: {jefeDepartamento.1} € en cualquier centro; lo cobran PTFP y Maestros de Taller, no Maestros.", "Jefatura de estudios adjunta: solo en institutos de 20 o más unidades.", "Director de EOEP: solo existe el coordinador ({directorEOEP.1} €), que se usa como equivalente.", "Los Catedráticos de Régimen Especial no cobran el autonómico de Secundaria (van agrupados en una sola columna).", "No modelado: coordinador de ciclo e itinerancia en CEIP.", "Jefe de inspección: Servicio de Inspección (nivel 28), +{jefeInspeccion.8} € sobre el inspector. Cifra deducida de la Jefatura Provincial de Inspección de Málaga (27.829,92 € al año en 2026), porque no hay tabla docente de 2026."],
  pendientes: [["¿Hay tabla oficial de la Junta para 2026?", "La Junta solo publica la tabla de 2024. El factor de subida que reproduce las cifras (1,04547) incluye un 0,5 % más que 1,025 por 1,015 y no se ha podido confirmar su origen. Solo una tabla oficial de 2026 lo resolvería."]],
  camposOcultos: ['residenciaCapitalina', 'residenciaNoCapitalina', 'trieniosResidenciaNoCapitalina', 'productividad', 'complementoMejora'],
  notaReglas: 'Dispone de complemento específico autonómico (complemento nivelador), pero solo para Catedráticos — el resto de cuerpos no lo perciben.',
};
