// ============================================================================================================
// LA RIOJA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corregido 2026-09-29 contra el documento oficial "RETRIBUCIONES 2026 — Personal perteneciente a
// cuerpos docentes no universitarios, incremento 1,5% respecto a las vigentes a 31-12-2025"
// (larioja.org, idMmedia=1698473, el mismo PDF de la Consejería que el usuario ya usó para sueldo/
// destino/específico). Dirección/Jefatura de Estudios/Secretaría se habían quedado con las cifras de
// antes de la subida del 2,5% de 2025 (+1,5% de 2026 encima, ×1,040375 compuesto en total) — solo
// Jefatura de Estudios Adjunta (175,84€) se había actualizado en su momento. Aplicados los importes
// exactos del documento (tablas 1.4.2 Infantil/Primaria y 1.4.3 col. "Institutos de Educación
// Secundaria"). Además, en Infantil/Primaria el documento limita Jefatura de Estudios Adjunta a los
// tipos A/B/C (antes se aplicaba también en D/E/F), Jefatura de Estudios a los tipos A-D (no existe
// en E/F) y Secretaría a los tipos A-E (no existe en F) — ajustado a 0€ donde el documento no la lista.
// "Jefe/a de Estudios Adjunto/a" en Secundaria: 175,84€/mes, importe fijo para todos los tipos A-F
// (el documento no la desglosa por tamaño de centro ahí) — sin cambios.
cargosDirectivos('La Rioja', { A2:[[0,689.40,0,239.85,175.84,239.85],[0,624.07,0,225.41,175.84,225.41],[0,451.61,0,218.16,175.84,218.16],[0,333.89,0,160.26,0,160.26],[0,203.68,0,0,0,124.95],[0,87.93,0,0,0,0]],
                A1:[[0,841.30,0,370.08,175.84,370.08],[0,724.60,0,362.88,175.84,362.88],[0,655.93,0,261.54,175.84,261.54],[0,593.79,0,225.41,175.84,225.41],[0,0,0,0,175.84,0],[0,0,0,0,175.84,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
COMUNIDADES['La Rioja'] = {
  // Corrected 2026-09-19, then reverted the same day at the user's explicit instruction: an earlier
  // pass here set overrides.extraTrienio to [31.74×3, 32.86×6], based on a reading of "Nómina La
  // Rioja (Enero 2026).xlsx" that turned out to be a misdiagnosis — La Rioja's extra trienio is in
  // fact identical to the national Ministry generic (32.96€ for idx3-8), confirmed by the user. No
  // override: this field now simply inherits GENERIC_DATA.extraTrienio like the majority of comunidades.
  overrides: {},
  salaryData: {
    // Corrected 2026-09-19: the original comparativa.xlsx had a real data-entry error here for idx1-6.
    // Verified against the separate individual-payslip file "Nómina La Rioja (Enero 2026).xlsx",
    // sheet Rioja_Sueldo, row 4 ("Complemento Específico General"): B4=815.42 (Maestros, idx0),
    // C4=820.67 (Prof.Sing.FP, idx1-2), D4=837.85 (Secundaria/EOI/Música/ArtesPlasticas, idx3-6),
    // E4=909.64 (Catedráticos, idx7, unchanged). idx8 (Inspección) has no category in that payslip
    // file, so it is intentionally left as-is (1587.19) rather than guessed.
    // Re-checked 2026-09-22 against the official "Tabla de retribuciones 2026" (larioja.org, the one
    // concrete document the user confirmed is the only one that exists): it lists 825.47€ for
    // Secundaria/EOI/Música/ArtesPlásticas (idx3-6), not 837.85€ — but the user confirmed 837.85€ is
    // correct against their own real nómina, i.e. the OFFICIAL DOCUMENT has an error here, not the app.
    // Left at 837.85€ deliberately; do not "fix" this to 825.47€ without new evidence.
    especifico: arr9(815.42,820.67,820.67,837.85,837.85,837.85,837.85,909.64,946.83),
    // Complemento de cargo de Inspector (2026-09-20, a petición del usuario): 666,22€, aparte del
    // específico general de Inspección — mismo patrón que Baleares/Extremadura/Galicia.
    complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,666.22),
    sexenio: {sin:0, s1:74.30, s2:93.73, s3:124.96, s4:171.00, s5:50.32},
    // Corrected 2026-09-22 a petición del usuario: la "Tabla de retribuciones 2026" oficial trae
    // 159,91€ para "Maestro ESO (CPT) (12 mensualidades)" — antes 153,71€ (fuente ANPE, desactualizada).
    adicionalESO: onlyF(159.91),
    jefeDepartamento: arr9(0,87.93,87.93,87.93,87.93,87.93,87.93,87.93,87.93), // ANPE La Rioja, "Jefe de Departamento": 87,93€/mes
    // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
    // usuario): "RETRIBUCIONES 2026" (larioja.org, idMmedia=1698473), apdo. 1.4.4 "Otros puestos
    // singulares" — "Equipos de orientación educativa y atención temprana, Director": 87,93€/mes.
    directorEOEP: fill(87.93),
    // "Carrera profesional" (Grado I / Grado II): importe mensual, distinto según el cuerpo sea A2
    // (597/591/596) o A1 (resto) — como en Asturias, gestionado por el interruptor "Carrera
    // profesional" y por años de antigüedad (Grado I ≥5 años, Grado II ≥11 años). Pagado en las 14
    // pagas (no solo 12), a diferencia de Asturias.
    carreraGradoI: arr9(80.52,80.52,80.52,104.73,104.73,104.73,104.73,104.73,104.73),
    // Grado II: 141,41 y 108,72 €/mes ya incluyen el +12,5 % de 2026 del acuerdo del 13-07-2026 (BOR 15-09-2026;
    // a 1-01-2026 eran 1.759,73 y 1.352,90 €/año). Grado I (1.466,21 y 1.127,32 €/año) sin cambios.
    carreraGradoII: arr9(108.72,108.72,108.72,141.41,141.41,141.41,141.41,141.41,141.41),
  },
  rules: { carreraUmbral1: 5, carreraUmbral2: 11 },
  conceptos(idx, anios, flags, cargo, d, rules){
    const b = trunc(anios/3);
    const carrera = !si(flags.carreraGeneral) ? 0
      : anios > rules.carreraUmbral2 ? d.carreraGradoII[idx]
      : anios > rules.carreraUmbral1 ? d.carreraGradoI[idx] : 0;
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      entera('Complemento específico (general o básico)', d.especifico[idx]),
      entera('Complemento específico singular', d.complementoCargoInspector[idx]),
      entera('Cargo directivo', cargo),
      entera('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      entera('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
      soloMes('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)), // 12 mensualidades
      entera('Sexenios', sexenioStandard(anios, d.sexenio)),
      entera('Carrera profesional (Grado I/II)', carrera), // en las 14 pagas
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['La Rioja'].salaryData.jefeInspeccion = soloInspeccion(634.90);  // Inspector Jefe: singular 1.133,28 - 666,22 (+467,06) y destino 28 frente a 26 (+167,84)

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['La Rioja'] = {
  updated:'2026-09-22', notes:'Carrera profesional: dos grados (I ≥5 años, II ≥11), distinto A2/A1, en las 14 pagas · Complemento de cargo de Inspector aparte · Específico de Secundaria/EOI/Música/Artes: 837,85€ — el documento oficial trae 825,47€, pero es un error del documento (confirmado contra nómina real, no se cambia).',
      fuentes: [
        {label:'Gobierno de La Rioja — Área de Personal Docente', url:'https://www.larioja.org/edu-recursos-humanos/es/area-personal-docente'},
        {label:'Gobierno de La Rioja — Tabla de retribuciones 2026 (documento oficial concreto)', url:'https://www.larioja.org/larioja-client/cm/edu-recursos-humanos/images?idMmedia=1698473'}
      ],
  procedencia: {
    jefeInspeccion:1, // idx: 0 Maestros,1 PTFP,2 MaestrosTAPD,3 Secundaria,4 EOI,5 Música,6 ArtesPlást,7 Catedráticos,8 Inspección
    // Secundaria/EOI/Música/ArtesPlásticas (837,85€): el documento oficial trae 825,47€, pero es un
    // ERROR DEL PROPIO DOCUMENTO — confirmado 2026-09-22 por el usuario contra su nómina real, 837,85€
    // es la cifra correcta. Inspección (946,83€): no tiene categoría propia en el documento, cifra de
    // origen ANPE revisada por el usuario.
    especifico: [1,1,1,2,2,2,2,1,2],
    complementoCargoInspector:1, sexenio:1,
    // Adicional Maestro ESO: corregido 2026-09-22 a petición del usuario al valor oficial del
    // documento, 159,91€ ("Maestro ESO (CPT)"), antes 153,71€ (ANPE, desactualizado).
    adicionalESO:1,
    jefeDepartamento:1,
    // Carrera profesional (Grado I/II): no aparece en el documento oficial (solo cubre sueldo/trienios/
    // destino/específico/sexenios) — cifra de origen ANPE revisada por el usuario 2026-09-22.
    carreraGradoI:1, carreraGradoII:2,
    // Tabla de cargo directivo (Dirección/Jefatura de Estudios/Secretaría): corregida 2026-09-29 contra
    // el documento oficial — estaba sistemáticamente ~4% por debajo (le faltaba la subida del 2,5% de
    // 2025). Ahora coincide cifra a cifra con las tablas 1.4.2/1.4.3 del documento.
    cargoDirectivo:1,
    // directorEOEP (2026-10-01): mismo documento oficial, apdo. 1.4.4 "Otros puestos singulares".
    directorEOEP:1
  },
  observaciones: ["Carrera profesional: dos grados (I desde 5 años, II desde 11), distinto en A2 y A1, en las 14 pagas. El Grado II ya incluye la subida de 2026 ({carreraGradoII.3} € en A1 y {carreraGradoII.0} € en A2).", "Complemento de cargo de Inspector aparte.", "Específico de Secundaria, EOI, Música y Artes: {especifico.3} €. El documento oficial trae 825,47 €, pero es un error del documento (confirmado con una nómina real).", "Cargo directivo en las dos pagas extra.", "Jefe de inspección: Inspector Jefe, +{jefeInspeccion.8} € al mes (+467,06 € de singular y +167,84 € por el destino de nivel 28 frente al 26)."],
  pendientes: [],
};
