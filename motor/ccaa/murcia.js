// ============================================================================================================
// MURCIA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corrected 2026-09-21 against CCOO Región de Murcia, "Retribuciones enseñanza" (enero 2026):
// Secundaria (A1) had a real, previously-unmodeled Vicedirección column (621,24/544,01/498,55/
// 457,39€, tipos A-D — CEIP/A2 doesn't have this role) and Jefatura de Estudios Adjunta column
// (459,70/404,85/372,55/343,39€, tipos A-D — same, A1-only). Tipo F's stray Secretaría value
// (240,24€) had no other role populated and doesn't correspond to anything in either source
// (neither lists tipo E/F for Secundaria's cargo directivo at all) — zeroed out as a stale artifact.
// Corregido 2026-10-01 (auditoría general de cargo directivo, a petición del usuario, imagen del
// BORM núm. 291, pág. 33769): Secundaria tipo D, Jefatura de Estudios tenía 450,63€ — una cifra pegada
// directamente del documento sin aplicarle el +1,5% que SÍ se aplicó al resto de la fila D (Vicedirector
// y Secretario ya están en 457,39€, igual que Jefatura de Estudios en A/B/C) — corregido a 457,39€.
cargosDirectivos('Murcia', { A2:[[0,913.32,0,520.74,0,520.74],[0,832.82,0,477.45,0,477.45],[0,646.54,0,377.27,0,377.27],[0,526.98,0,313.01,0,313.01],[0,395.02,0,242.09,0,242.09],[0,204.86,0,0,0,0]],
              A1:[[0,1100.32,621.24,621.24,459.70,621.24],[0,956.65,544.01,544.01,404.85,544.01],[0,872.05,498.55,498.55,372.55,498.55],[0,795.56,457.39,457.39,343.39,457.39],[0,0,0,0,0,0],[0,0,0,0,0,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Corrected 2026-09-21 against two sources: ANPE Murcia "Tus Retribuciones" (actualización enero
// 2026, documentos.anpemurcia.es) and CCOO Región de Murcia "Retribuciones enseñanza" (actualización
// enero 2026, murcia.fe.ccoo.es): sueldo/destino/específico general/productividad fija/sexenios/
// carrera profesional for idx0-7 (Maestros through Catedráticos) all already matched exactly.
// Inspección (idx8) had two real errors: the specific-complement figure only had the "Componente
// General" (463,70€), missing its own "Complemento Específico Singular" (989,90€, CCOO) — the same
// concept every other cuerpo also gets, just at 64,21€ instead. productividadFijaMensual was
// 1.577,58€ (source unknown, unverified), corrected to the real 394,50€. Paga extra's shiftProdFija
// similarly corrected from 1.716,67€ to the real 621,89€ (CCOO, "Productividad semestral: Factor C.
// Específico"). Jefatura de Departamento ("Jefatura Seminario/Jefatura Departamento", CCOO): 147,50€,
// previously 0€/sin dato.
// Split 2026-09-21 (a petición del usuario): "General" y "Específico Singular" eran un solo campo
// combinado (generalEspSingular); ahora son dos campos/líneas separadas — especificoGeneral (369,21€
// para todos salvo Catedráticos 428,60€ e Inspección 463,70€) y especificoSingular (64,21€ "acción
// tutorial" para todos salvo Inspección, que tiene su propio "Complemento Específico Singular" de
// Inspector: 989,90€, muy superior al genérico). La fórmula (base y paga extra) sigue sumando ambos,
// así que el total no cambia — solo se ve el desglose.
// Re-verificado 2026-09-21 contra una TERCERA fuente, esta vez oficial y primaria: BORM núm. 291
// (18-12-2025), Acuerdo de Consejo de Gobierno de 11-12-2025, ANEXO XI "Personal de cuerpos
// docentes" (cifras base 2025, +2,5%; aplicando el +1,5% adicional de 2026 del RD-ley 14/2025 se
// obtienen exactas las cifras ya usadas arriba — confirma especificoGeneral, especificoSingular
// [salvo Inspección, que no aparece desglosado como "singular" ahí sino como su propio "Componente
// del complemento específico" en la función inspectora, mismo valor 463,70/989,90 vía otra vía],
// productividadFijaMensual, shiftDestino, shiftProdFija y carreraProfesional, cifra a cifra). El
// mismo ANEXO trae también la tabla completa de "Paga adicional del complemento específico"
// (graduada por nº de sexenios 0-5), que faltaba por completo — ver pagaAdicionalEspecifico y
// conceptos() más abajo. El resto del BORM (fuera del ANEXO XI) es la subida genérica de
// "Administración General" (grupos A1/A2/C1/C2/E, no cuerpos docentes) — no aporta nada docente-
// específico salvo confirmar la escala genérica de complemento de destino por nivel.
COMUNIDADES['Murcia'] = {
  overrides: {},
  salaryData: {
    especificoGeneral: arr9(369.21,369.21,369.21,369.21,369.21,369.21,369.21,428.60,463.70),
    especificoSingular: arr9(64.21,64.21,64.21,64.21,64.21,64.21,64.21,64.21,989.90),
    productividadFijaMensual: arr9(437.91,444.36,444.36,444.36,444.36,444.36,444.36,447.68,394.50),
    sexenio: {sin:0, s1:70.45, s2:88.89, s3:118.44, s4:162.07, s5:47.38},
    carreraProfesional: arr9(90.26,90.26,90.26,160.6,160.6,160.6,160.6,160.6,160.6),
    adicionalESO: onlyF(139.1),
    // "Productividad semestral" helper tables (paid twice a year, in the paga extra), per cuerpo idx
    // — official CARM names: "factor complemento de destino" and "factor complemento específico":
    shiftDestino: arr9(240.24,295.87,295.87,295.87,295.87,295.87,295.87,354.36,354.36),
    shiftProdFija: arr9(524.07,524.07,524.07,524.07,524.07,524.07,524.07,586.77,621.89),
    jefeDepartamento: arr9(0,147.50,147.50,147.50,147.50,147.50,147.50,147.50,147.50),
    // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
    // usuario): BORM núm. 291 (18-12-2025), Anexo XI, apdo. 2.2 "Desempeño de puestos de trabajo
    // docentes singulares" — "Directores de Equipo del Servicio de Orientación Educativa y
    // Psicopedagógica": Tipo A 446,74€/mes · Tipo B 345,21€/mes (la fuente no define el criterio de
    // clasificación entre tipos). Sin selector en esta app, se usa el Tipo B (más conservador) como
    // tramo representativo, a petición del usuario.
    directorEOEP: fill(350.39), // tipo B (menos de 9 docentes) 2026; el tipo A (9 o más) es 453,44 €
    // "Paga adicional del complemento específico" (2026-09-21, previously undocumented/unmodeled):
    // official CARM figures, graduated by nº de sexenios (0-5), ANEXO XI.4º of the Acuerdo de
    // Consejo de Gobierno de 11-12-2025 (BORM núm. 291, 18-12-2025), ×1.015 for the 2026 RD-ley
    // 14/2025 raise. Three tiers-tables: "general" for idx0-6 (Maestros/PTFP/Secundaria — all
    // identical in the source), "catedraticos" for idx7, "inspeccion" for idx8.
    pagaAdicionalEspecifico: {
      general:      [260.96, 306.00, 362.87, 438.60, 542.28, 572.85],
      catedraticos: [298.98, 344.04, 400.88, 476.64, 580.35, 610.85],
      inspeccion:   [321.44, 366.55, 423.38, 499.14, 602.81, 633.33],
    },
  },
  // carreraMinAnios: umbral real de años de servicio para el Tramo I de la Carrera Profesional
  // (único tramo que existe en la práctica — ver nota junto a carreraProf más abajo). Editable en
  // "Reglas / parámetros especiales", por si la Administración lo cambia.
  // 2026-10-02: la paga extra de Murcia son solo tres bloques enumerados en el BORM (sueldo y trienios, productividad
  // semestral y paga adicional del específico por sexenios): los cargos directivos, el jefe de departamento, el
  // Director de EOEP y la acción tutorial figuran solo como "euros/mes" y no aparecen en ninguna tabla de paga extra,
  // así que se cobran en 12 mensualidades (antes ×14). Es una inferencia por la estructura del Anexo XI, no una
  // frase literal — confirmar con una nómina real de junio con cargo.
  cargoSoloOrdinario: true,
  rules: { carreraMinAnios: 6 },
  conceptos(idx, anios, flags, cargo, d, rules){
    const b = trunc(anios/3);
    // La extra de Murcia no repite el específico ni la productividad del mes: lleva sueldo, trienios y
    // destino más sus tres conceptos propios (BORM, Anexo XI; cuadra al céntimo con el total semestral
    // publicado para los cinco grupos). Cargo, jefatura y dirección de EOEP se cobran en 12 pagas.
    const nSex = Math.min(trunc(anios/6), 5);
    const pagaAdicional = idx === 8 ? d.pagaAdicionalEspecifico.inspeccion
      : idx === 7 ? d.pagaAdicionalEspecifico.catedraticos
      : d.pagaAdicionalEspecifico.general;
    const carrera = (si(flags.carreraGeneral) && anios >= rules.carreraMinAnios) ? d.carreraProfesional[idx] : 0;
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      soloMes('Complemento específico (general o básico)', d.especificoGeneral[idx]),
      soloMes('Complemento específico singular', d.especificoSingular[idx]),
      soloMes('Productividad fija mensual', d.productividadFijaMensual[idx]),
      soloMes('Cargo directivo', cargo),
      soloMes('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      soloMes('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
      soloMes('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)),
      soloMes('Sexenios', sexenioStandard(anios, d.sexenio)),
      soloMes('Carrera profesional (Tramo I)', carrera),
      soloExtra('Productividad semestral (factor destino)', d.shiftDestino[idx]),
      soloExtra('Productividad semestral (factor específico)', d.shiftProdFija[idx]),
      soloExtra('Paga adicional del complemento específico', pagaAdicional[nSex]),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Murcia'].salaryData.jefeInspeccion = soloInspeccion(368.09);  // Jefe de Inspección: 1.357,99 - 989,90 (12 pagas)
// Parte de ese incremento que se cobra en cada paga extra.
COMUNIDADES['Murcia'].jefeInspeccionExtra = 0;

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Murcia'] = {
  updated:'2026-10-01', notes:'Específico general y singular separados; Inspección tiene su propio singular · Paga extra distinta: Productividad semestral + Paga adicional del específico (por sexenios, editable) · Carrera profesional: solo Tramo I, desde 6 años · Cargo directivo, jefe de departamento y director de EOEP solo en 12 mensualidades (no figuran en ninguna tabla de paga extra; sin frase literal, confirmar con nómina de junio) · Vicedirección/Jefatura de Estudios Adjunta solo en Secundaria · No modelado: Vicesecretaría, Educación Especial con Residencia, Adultos, Colegios Rurales Agrupados.',
      fuentes: [
        {label:'BORM — Acuerdo de Consejo de Gobierno, incremento retributivo (18-12-2025)', url:'https://www.carm.es/web/descarga?ALIAS=ARCH&ARCHIVO=2025-6124.pdf&IDCONTENIDO=203579&RASTRO=c313%24m3501%2C3612%2C2711'},
        {label:'ANPE Murcia — Retribuciones (actualización noviembre 2025)', url:'https://documentos.anpemurcia.es/docs/Documentos/Retriuciones/Ret2025-nov.pdf'}
      ],
  // sexenio (2026-09-22, corregido un olvido: ya estaba confirmado por el audit original contra el
  // BORM, solo faltaba añadirlo aquí) — cruzado además contra ANPE Murcia "Retribuciones" (act.
  // noviembre 2025, documentos.anpemurcia.es): esa tabla, más antigua, da los tramos acumulados
  // 67,72/153,16/267,00/422,78/468,69€ — un ~4% por debajo de los del motor (2026, tras el RD-ley
  // 14/2025), consistente con la subida aplicada desde noviembre de 2025; confirma la estructura, la
  // cifra exacta 2026 sigue viniendo del BORM.
  procedencia: {
    jefeInspeccion:1, especificoGeneral:1, especificoSingular:1, productividadFijaMensual:1, carreraProfesional:1,
    adicionalESO:1, jefeDepartamento:1, shiftDestino:1, shiftProdFija:1, pagaAdicionalEspecifico:1,
    cargoDirectivo:1, sexenio:1,
    // directorEOEP (2026-10-01): BORM núm. 291 (18-12-2025), Anexo XI — Tipo B (de 2) sin criterio de
    // clasificación conocido entre tipos, usado como tramo representativo.
    directorEOEP:1
  },
  observaciones: ["Específico general y singular separados; Inspección tiene su propio singular.", "Paga extra distinta: productividad semestral más paga adicional del específico (por sexenios, editable).", "Carrera profesional: solo Tramo I, desde 6 años.", "Cargo directivo, jefe de departamento y director de EOEP solo en 12 mensualidades (no figuran en ninguna tabla de paga extra).", "Vicedirección y jefatura de estudios adjunta: solo en Secundaria.", "Director de EOEP: tipo A (equipos de 9 o más docentes) 453,44 € y tipo B 350,39 €. Se usa el tipo B.", "No modelado: vicesecretaría, educación especial con residencia, adultos y colegios rurales agrupados.", "Jefe de inspección: Jefe de Inspección, +{jefeInspeccion.8} € en 12 pagas, sin repercusión en las extras (oficial de 2025 más el 1,5 %). No se sabe si los +140 € de 2026 al singular de inspección alcanzan a los cargos."],
  pendientes: [["¿El cargo directivo, el jefe de departamento y el director de EOEP se cobran solo en 12 mensualidades?", "La paga extra son tres bloques enumerados en el BORM y estos conceptos no aparecen en ninguno. No hay frase literal; una nómina de junio con cargo lo confirmaría."]],
  etiquetas: { carreraProfesional: 'Carrera profesional (Tramo I)' },
};
