// ============================================================================================================
// GALICIA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
cargosDirectivos('Galicia', { A2:[[0,711.93,0,287.57,0,287.57],[0,650.24,0,273.89,0,273.89],[0,487.48,0,267.07,0,267.07],[0,376.36,0,212.45,0,212.45],[0,0,0,0,0,0],[0,0,0,0,0,0]],
               A1:[[0,855.23,410.45,410.45,0,410.45],[0,745.13,403.68,403.68,0,403.68],[0,680.31,308.04,308.04,0,308.04],[0,621.66,273.89,273.89,0,273.89],[0,0,0,0,0,0],[0,0,0,0,0,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Converted 2026-09-20 from makeStandard() to its own calc() at the user's request: what looked like
// a "Complemento específico autonómico (CEA)" was actually two unrelated concepts wrongly folded into
// that one generic field — 158,16€ is a "Complemento de profesor de FP" (idx1, which also covers the
// 598-PESSFP alias) and 938,38€ is a "Complemento de cargo de Inspector" (idx8), neither of which is a
// real CEA. Also fixed: Tutoría is gated by the "Tutor" toggle like every other comunidad (no longer
// always-on), and Jefe de departamento no longer applies to Inspección (doesn't make sense there).
// Re-verificado 2026-09-22 (a petición del usuario, "busca outra normativa máis recente que a de 2024")
// contra a ORDE do 23 de xaneiro de 2026 (DOG núm. 16, 26-01-2026), Anexo V — "Inspectores/as de
// educación, profesorado dos centros de ensino básico, bacharelato, formación profesional, ensinanzas
// artísticas e idiomas": documento oficial de 2026, sustitúe a fonte de 2024 usada antes. Confirma
// EXACTOS: especifico (779,29/841,81/911,59€, "Compoñente xeral do complemento específico"),
// complementoCargoInspector ("Inspector/a de educación", 938,38€ — a táboa tamén ten tarifas máis
// altas para "Xefe/a provincial"=1.233,28€ e "Coordinador/a de sector"=975,96€, non modeladas, mesmo
// patrón que outras comunidades), tutoria ("Titoría e outras funcións docentes", 66,04€), xefeDepartamento
// (83,00€, listado para IES/CIFP/EOI/CEIP baixo distintos nomes de cargo) e toda a táboa de cargo
// directivo (CARGO_RAW). Sexenios corrixidos 2026-09-22: 2º tramo 115,23€→115,22€ e 3º tramo
// 153,66€→153,67€ (1 céntimo cada un, mesma suma acumulada — o cartel de ANPE Galicia "Retribucións
// 2026", ver abaixo, mostra 115,23/153,66, coincidindo co valor antigo; ante o conflito mantense o
// DOG, fonte oficial primaria, sobre o cartel sindical). adicionalESO e complementoProfesorFP
// confirmados 2026-09-22 contra ANPE Galicia, "Retribucións 2026" (xaneiro 2026,
// documentos.anpegalicia.es/docs/25_26/retribucions_ga_26.pdf) — o Anexo V do DOG non os menciona en
// absoluto, pero este cartel sindical si: "Complemento Mestres ESO" = 118,25€ e "Complemento PTFP" =
// 158,16€, ambos coincidentes exactos cos xa usados polo motor.
COMUNIDADES['Galicia'] = {
  salaryData: {
    especifico: arr9(779.29,779.29,779.29,779.29,779.29,779.29,779.29,841.81,911.59),
    // Complemento específico singular (antes "Complemento de cargo de Inspector"): 938,38€.
    complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,938.38),
    sexenio: {sin:0, s1:89.63, s2:115.22, s3:153.67, s4:217.64, s5:64},
    tutoria: arr9(66.04,66.04,66.04,66.04,66.04,66.04,66.04,66.04,0),
    // 137,03€ = 135,00 de 2025 por 1,015, la regla del punto 6.º del Anexo V de la Orde de 23-01-2026 para lo no itemizado;
    // coincide con CIG, STEG y CSIF (ANPE Galicia traía 118,25€, que no cuadra con ninguna serie).
    adicionalESO: onlyF(137.03),
    // 158,22€ (2026-11-02, a petición del usuario): es la diferencia de sueldo base A1-A2 repartida en 14 pagas,
    // ((1.387,24-1.199,52)*12 + (856,05-874,83)*2)/14, como define el Acordo de la Xunta; coincide con CIG-Ensino.
    // ANPE Galicia trae 158,16€ (6 céntimos menos).
    complementoProfesorFP: arr9(0,158.22,0,0,0,0,0,0,0),
    // ANPE Galicia, "Xefatura de departamento, Coordinacións, ENDL": 83€/mes — no aplica a Inspección.
    jefeDepartamento: arr9(0,83,83,83,83,83,83,83,0),
    // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
    // usuario): DOG, Orde do 23 de xaneiro de 2026, Anexo V, apdo. "Dous: Desempeño de postos de traballo
    // docentes singulares" (confirmado contra ANPE Galicia) — "Membros/as dos equipos de orientación
    // específicos": 410,45€/mes. OJO: es una tarifa PLANA para todo el equipo (no hay una cifra distinta
    // para quien lo dirige) — se usa igualmente a petición del usuario, como lo que cobra quien lo dirige.
    directorEOEP: arr9(410.45,410.45,410.45,410.45,410.45,410.45,410.45,410.45,0),
  },
  conceptos(idx, anios, flags, cargo, d){
    const b = trunc(anios/3);
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      entera('Complemento específico (general o básico)', d.especifico[idx]),
      // El complemento de profesor de FP es del cuerpo 591; el 598 comparte columna y no lo cobra.
      entera('Complemento de profesor de FP', flags.is598 ? 0 : d.complementoProfesorFP[idx]),
      entera('Complemento específico singular', d.complementoCargoInspector[idx]),
      entera('Cargo directivo', cargo),
      entera('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)),
      entera('Sexenios', sexenioStandard(anios, d.sexenio)),
      entera('Tutoría', importeSi(d.tutoria, idx, flags.tutor)),
      soloMes('Complemento de mejora', importeSi(d.complementoMejora, idx, flags.carreraGeneral)),
      entera('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      entera('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Galicia'].salaryData.jefeInspeccion = soloInspeccion(294.90);  // inspector jefe provincial: 1.233,28 - 938,38

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Galicia'] = {
  updated:'2026-11-02', notes:'Sin complemento autonómico (CEA) · Complemento de profesor de FP (solo PTFP) y complemento de cargo de Inspector son conceptos distintos · Xefatura de departamento no aplica a Inspección · Adicional Maestro ESO en la extra (14 mensualidades).',
      fuentes: [
        {label:'Xunta de Galicia — Retribucións do persoal funcionario docente (transparencia)', url:'https://ficheiros-web.xunta.gal/transparencia/retribucions/2024/funcionarios-docentes.pdf'},
        {label:'ORDE do 23 de xaneiro de 2026 — DOG núm. 16, 26-01-2026, Anexo V (retribucións docentes)', url:'https://www.xunta.gal/dog/Publicados/2026/20260126/AnuncioG0597-220126-0002_gl.html'},
        {label:'ANPE Galicia — Retribucións 2026 (xaneiro 2026)', url:'https://documentos.anpegalicia.es/docs/25_26/retribucions_ga_26.pdf'}
      ],
  // Re-verificado 2026-09-22 contra la ORDE do 23-01-2026 (DOG núm. 16, Anexo V) — documento oficial
  // de 2026, sustituye la fuente de 2024 usada antes (ver META.notes). adicionalESO/complementoProfesorFP
  // no están en el Anexo V, pero sí confirmados contra ANPE Galicia "Retribucións 2026" (enero 2026).
  procedencia: {
    jefeInspeccion:1, especifico:1, complementoCargoInspector:1, sexenio:1, tutoria:1, adicionalESO:2,
    complementoProfesorFP:3, jefeDepartamento:1, cargoDirectivo:1,
    // directorEOEP (2026-10-01): DOG, Orde do 23-01-2026, Anexo V — tarifa plana del equipo, sin cifra
    // diferenciada para quien lo dirige.
    directorEOEP:1
  },
  observaciones: ["Sin complemento autonómico (CEA).", "El complemento de profesor de FP (solo PTFP) y el de cargo de Inspector son conceptos distintos.", "Xefatura de departamento: no aplica a Inspección ni a Maestros.", "Director de EOEP: {directorEOEP.0} € para todos los miembros del equipo, sin plus de dirección.", "Jefatura de estudios adjunta: no existe.", "Adicional Maestro ESO: {adicionalESO.0} € (135,00 de 2025 por 1,015, la regla del punto 6.º del Anexo V de la Orde para lo no itemizado; coincide con CIG, STEG y CSIF), también en la extra.", "Complemento de PTFP: {complementoProfesorFP.1} €, la diferencia de sueldo base entre A1 y A2 repartida en 14 pagas. Coincide con CIG y CSIF; ANPE Galicia da 158,16 €.", "Jefe de inspección: inspector jefe provincial, 1.233,28 €, +{jefeInspeccion.8} € sobre el inspector."],
  pendientes: [],
  camposOcultos: ['productividad'],
  notaReglas: 'Excepción: el "Complemento de profesor de FP" es solo para 591-PTFP, no para 598 (que normalmente comparte todos los demás datos con 591).',
};
