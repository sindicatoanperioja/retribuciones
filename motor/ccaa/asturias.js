// ============================================================================================================
// ASTURIAS
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// "Jefe/a de Estudios Adjunto/a": 203,49€/mes, importe fijo — confirmado por ANPE Asturias como
// exclusivo de "Centros de Enseñanza Secundaria, FP y Asimilados" (grupo A1), no existe en CEIP.
cargosDirectivos('Asturias', { A2:[[0,665.59,0,276.41,0,276.41],[0,603.93,0,262.76,0,262.76],[0,441.18,0,255.97,0,255.97],[0,330.12,0,0,0,188.85],[0,0,0,0,0,0],[0,0,0,0,0,0]],
                A1:[[0,808.85,0,424.37,203.49,424.37],[0,698.77,0,417.52,203.49,417.52],[0,633.94,0,303.18,203.49,303.18],[0,0,0,0,203.49,0],[0,0,0,0,203.49,0],[0,0,0,0,203.49,0]] },
  // ANPE Asturias: tabla "Colegios Rurales Agrupados" — sin tipo A (empieza en B); mismos importes
  // que "Centros de Educación Permanente de Adultos" en el mismo documento.
  // Centros Rurales Agrupados
  [[0,0,0,0,0,0],[0,603.93,0,262.76,0,262.76],[0,441.18,0,255.97,0,255.97],[0,330.12,0,0,0,188.85],[0,0,0,0,0,0],[0,0,0,0,0,0]]);

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
COMUNIDADES['Asturias'] = {
  overrides: { destino: arr9(598.09,736.54,736.54,736.54,736.54,736.54,736.54,882.19,882.19) },
  salaryData: {
    especifico: arr9(708.37,708.37,708.37,708.37,708.37,708.37,708.37,770.9,1725.48),
    // "sin" (ANPE Asturias, "Complemento Personal Transitorio"): 113,85€/mes, lo cobra quien todavía
    // no tiene ningún sexenio, en vez de la escala habitual — no es un extra aparte, es el propio
    // importe "sin sexenio" de esta comunidad.
    sexenio: {sin:113.85, s1:120.17, s2:88.42, s3:117.87, s4:161.35, s5:47.46},
    tutoria: fill(0),
    adicionalESO: onlyF(138.45),
    evalDocenteA: arr9(164.68,164.68,164.68,257.3,257.3,257.3,257.3,257.3,257.3),
    evalDocenteB: arr9(329.36,329.36,329.36,514.6,514.6,514.6,514.6,514.6,514.6),
    // ANPE Asturias, "Jefe de Departamento": 82,95€/mes — listed under "Centros de Enseñanza
    // Secundaria, FP y Asimilados" specifically, so modeled as A1-group-only (idx3-8), matching how
    // "jefatura de departamento" doesn't structurally exist in Infantil/Primaria centres.
    jefeDepartamento: arr9(0,82.95,82.95,82.95,82.95,82.95,82.95,82.95,82.95), // BOPA 132 (10-07-2026), Anexo V.3.2: sin restricción por cuerpo
    // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
    // usuario): BOPA núm. 132 (10-07-2026), Acuerdo de 6-7-2026, Anexo V.3.2.b, bloque "Equipos del
    // Servicio de Orientación Educativa y Psicopedagógica" — "Director": 276,48€/mes, cifra única (sin
    // tramos por cuerpo ni por tamaño de equipo en la fuente). Sin cifra para Inspección.
    directorEOEP: arr9(276.48,276.48,276.48,276.48,276.48,276.48,276.48,276.48,0),
  },
  rules: { tramoAminAnios: 5, tramoBminAnios: 10 },
  conceptos(idx, anios, flags, cargo, d, rules){
    const b = trunc(anios/3);
    const evalDocente = !si(flags.carreraGeneral) ? 0
      : anios >= rules.tramoBminAnios ? d.evalDocenteB[idx]
      : anios >= rules.tramoAminAnios ? d.evalDocenteA[idx] : 0;
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      entera('Complemento específico (general o básico)', d.especifico[idx]),
      entera('Cargo directivo', cargo),
      entera('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      entera('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
      // Se cobra también en la extra: catorce mensualidades iguales.
      entera('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)),
      entera(trunc(anios/6) === 0 ? 'Complemento Personal Transitorio' : 'Sexenios', sexenioStandard(anios, d.sexenio)),
      // No va en la extra: es el complemento de productividad (ANPE Asturias: la extra lleva el 100 % de
      // los específicos "excepto el de productividad").
      soloMes('Evaluación Docente / Carrera Profesional', evalDocente),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Asturias'].salaryData.jefeInspeccion = soloInspeccion(241.36);  // Inspector Jefe de Distrito: 1.160,91 - 919,55

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Asturias'] = {
  updated:'2026-09-21', notes:'Destino propio · "Sin sexenio" = Complemento Personal Transitorio (113,85€) · Carrera profesional = Evaluación Docente por tramos (A ≥5 años, B ≥10) · Adicional Maestro ESO se cobra también en la extra.',
      fuentes: [
        {label:'BOPA — Resolución de retribuciones del personal docente 2026', url:'https://miprincipado.asturias.es/bopa/2026/07/10/2026-05918.pdf'}
      ],
  procedencia: {
    jefeInspeccion:1, destino:1, especifico:1, sexenio:1, adicionalESO:1, evalDocenteA:1, evalDocenteB:1, jefeDepartamento:1,
    cargoDirectivo:1,
    // directorEOEP (2026-10-01): BOPA núm. 132 (10-07-2026), Anexo V.3.2.b.
    directorEOEP:1
  },
  observaciones: ["Destino propio.", "Sin sexenio = complemento personal transitorio ({sexenio.sin} €).", "Carrera profesional = evaluación docente por tramos (A desde 5 años, B desde 10).", "Adicional Maestro ESO también en la extra.", "Jefe de departamento: {jefeDepartamento.1} € para todos los cuerpos salvo Maestros.", "Director de EOEP: {directorEOEP.0} €. Jefatura de estudios adjunta: 203,49 €, sin tramos por tamaño.", "Jefe de inspección: Inspector Jefe de Distrito (mismo importe que el adjunto y el coordinador de área), +{jefeInspeccion.8} € sobre el inspector. No hay un jefe de servicio con cifra propia."],
  pendientes: [],
  camposOcultos: ['tutoria'],
  etiquetaSinSexenio: 'Sin sexenio (Complemento Personal Transitorio)',
};
