// ============================================================================================================
// PAÍS VASCO
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corregido 2026-09-21 contra el ANEXO I de la "Instrucción sobre retribuciones del personal docente"
// (24-02-2026, Gobierno Vasco). El Anexo clasifica por cuerpo y por tamaño del centro (aulas para
// Maestro/a EG01, alumnos para Profesor/a de ESO EG03) — se mapea sobre los tipos A-F de este modelo:
// A2 = "Maestro/a EG01" (Director/a A-F; "C. Directivos" A-F, que el Anexo aplica por igual a Jefatura
// de Estudios y Secretaría; Vicedirección no existe como tal en la fuente → 0; "Jefe/a de estudios
// adjunto" 262,50€ uniforme). A1 = "Profesor/a de ESO EG03" (solo tipos A-D en la fuente; Jefe/a de
// estudios adjunto 366,57€). LIMITACIONES conocidas: (1) 591-PTFP y 596-Maestros de Taller comparten
// aquí la tabla A2 de Maestros, pero el Anexo les da una tabla propia por alumnos (EG04: Director/a
// 827,46/739,81/692,25/648,08€) — no modelable sin un tercer grupo. (2) 511-Catedráticos comparten la
// tabla A1 de Profesor/a de ESO, pero el Anexo trae una propia (EG02: Director/a 740,99/653,51/606,06/
// 561,93€). (3) "Maestro/a en ESO EG01" tiene otra tabla más (Director/a A 827,46€...). (4) El
// documento prohíbe cobrar a la vez dos conceptos del Anexo (se paga el mayor): lo resuelve la regla
// común resolveSingulares() (ver computeCommunity), igual para todas las comunidades.
cargosDirectivos('País Vasco', { A2:[[0,743.78,0,348.16,262.5,348.16],[0,699.14,0,337.46,262.5,337.46],[0,553.35,0,337.46,262.5,337.46],[0,455.45,0,262.5,262.5,262.5],[0,365.69,0,68.23,262.5,68.23],[0,253.57,0,68.23,262.5,68.23]],
                  A1:[[0,871.06,0,503.44,366.57,503.44],[0,783.42,0,492.85,366.57,492.85],[0,735.86,0,386.89,366.57,386.89],[0,691.7,0,366.57,366.57,366.57],[0,0,0,0,0,0],[0,0,0,0,0,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Corregido 2026-09-21 (a petición del usuario) contra la "Instrucción sobre retribuciones del personal
// docente" (24-02-2026, Gobierno Vasco). Todos los conceptos del documento son "(14)" — 12 mensualidades
// + 2 pagas semestrales — salvo la Diferencia Básica (12). Los importes anteriores procedían del Excel
// original ("SIN ACTUALIZAR") y estaban desfasados.
//  · Complemento de destino: 701,21€ nivel 21 (Maestros/as), 880,09€ nivel 24 (resto de A2 y Secundaria/
//    EOI/Música/Artes Plásticas), 1.083,17€ nivel 26 (Catedráticos e Inspección).
//  · Complemento específico en 3 capas: (a) específico general → `especifico`; (b) capitalización de
//    sexenios → `sexenio` (ver abajo); (c) complejidad docente (2% de los conceptos salariales de 2025, x2,25 en la Instrucción de 25-09-2026,
//    Decreto 252/2025 art. 67) → se modela en `especificoAutonomico` (mismo cálculo 14 pagas, se ve
//    como línea aparte "Complemento específico autonómico"). Filas por cuerpo del documento:
//    (25-09-2026) Maestros 113,44 / Maestros ESO 121,37 / FP (PES-FP, PTFP) 131,49 / Secundaria-EOI-Música-Artes 132,51 /
//    Catedráticos 149,10 / Inspección 179,62 (en febrero eran 50,42 / 53,94 / 58,44 / 58,89 / 66,27 / 79,83).
//  · Trienios: el documento los abona como Antigüedad (43,54 A2 / 53,39 A1) + "Diferencia Básica" (9,19 A2 /
//    10,48 A1, solo 12 pagas). Se suman en un único importe mensual (override de `trienios`) para
//    no tocar la fórmula compartida; la paga extra del trienio (31,74 / 32,96) es la genérica.
//  · Sexenios: el 1º, 4º y 5º se cobran por antigüedad (96,81 / 57,75 / 47,86€) en la escalera normal
//    (`sexenio`, s2=s3=0 porque no existen como sexenios "por años"). El 2º y 3º ("capitalización") se
//    pagan de golpe desde el primer día: 316,77€/mes en total para ambos (una sola fila "2º y 3º" en
//    el documento, código 2108, 4.434,78€ = 316,77×14) — importe CONJUNTO, confirmado por el usuario
//    2026-09-22 (no es por sexenio). Modelado 2026-09-22 (a petición del usuario, "ponlo en la tabla
//    de sexenios, sin sexenio, como en las otras") como `sexenio.sin` — igual que Asturias/Cantabria —
//    en vez de un campo aparte (`sexenioCapitalizacion`): la diferencia es que aquí ese "sin sexenio"
//    debe seguir pagándose SIEMPRE, incluso una vez alcanzado el 1º/4º/5º tramo (no es un valor "hasta
//    el primer sexenio", es una capitalización independiente de los años) — de ahí el flag
//    `sexenioSinPersists: true` más abajo, que hace que `sexenioStandard` sume `sin` como suelo fijo en
//    vez de sustituirlo por la escalera (ver la función).
//  · Tutoría: el Anexo I solo la recoge para Maestro/a EG01 (71,35€, 14 pagas) → resto de cuerpos 0€.
//  · Jefe de departamento: Coordinador/a de ciclo 64,84€ (Maestros), jefe seminario/dpto. 64,29€ (FP) y
//    93,15€ (ESO; también aplicado a Catedráticos). Inspección no tiene equivalente → 0€.
//  · Adicional Maestro ESO: no es una línea aparte en el documento, es que "Maestros/as ESO" pasan a
//    nivel 24 (880,09 vs 701,21 = 178,88€) y su complejidad docente sube de 113,44 a 121,37€ (7,93€) —
//    186,81€/mes en total, y como ambos son (14) se cobra también en la paga extra (adicionalESOInExtra).
COMUNIDADES['País Vasco'] = makeStandard({
  especifico: arr9(704.28,932.57,932.57,797.33,797.33,797.33,797.33,968.51,1656.79),
  especificoAutonomico: arr9(113.44,131.49,131.49,132.51,132.51,132.51,132.51,149.1,179.62),
  sexenio: {sin:316.77, s1:96.81, s2:0, s3:0, s4:57.75, s5:47.86}, // sin = capitalización 2º y 3º (ver nota arriba)
  tutoria: onlyF(71.35),
  adicionalESO: onlyF(186.81),
  complementoMejora: fill(0), productividad: fill(0),
  jefeDepartamento: arr9(0,64.29,64.29,93.15,93.15,93.15,93.15,93.15,0),
}, { overrides: {
    destino: arr9(701.21,880.09,880.09,880.09,880.09,880.09,880.09,1083.17,1083.17),
    trienios: arr9(52.73,52.73,52.73,63.87,63.87,63.87,63.87,63.87,63.87), // Antigüedad + Diferencia Básica
  },
  tutoriaInExtra: true, adicionalESOInExtra: true, sexenioSinPersists: true });

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['País Vasco'].salaryData.jefeInspeccion = soloInspeccion(490.37);  // jefe territorial (Adicional cargo/función); el inspector general es +1.366,93

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['País Vasco'] = {
  updated:'2026-11-02', notes:'Sistema propio: específico incluye "complejidad docente" (campo autonómico) · Sexenios: 2º y 3º capitalizados juntos (316,77€), desde el primer día · Trienios = Antigüedad + Diferencia Básica · Tutoría solo Maestros, también en la extra · Adicional Maestro ESO = subida de nivel de destino + complejidad, también en la extra · Cargo directivo: PTFP/Maestros de Taller y Catedráticos reutilizan tablas de otros cuerpos · No modelado: otros complementos del Anexo I (innovación, orientación, IRALE, Berritzegune...).',
      fuentes: [
        {label:'Gobierno Vasco — Régimen económico del personal docente', url:'https://www.euskadi.eus/gobierno-vasco/-/regimen-economico/'},
        {label:'Instrucción sobre retribuciones del personal docente (25-09-2026)', url:'https://www.euskadi.eus/contenidos/informacion/langile_nominas_servicio/es_def/adjuntos/Instruccion-retribuciones_sep_2026-.pdf'}
      ],
  procedencia: {
    jefeInspeccion:1, // Corregido 2026-09-21 contra la Instrucción 24-02-2026; complejidad docente actualizada 2026-11-02 con la de 25-09-2026.
    // especificoAutonomico = complejidad docente (interpretación de modelado). cargoDirectivo es nivel 1 salvo
    // que PTFP/Maestros de Taller y Catedráticos reutilizan tabla ajena (ver CARGO_RAW).
    destino:1, trienios:1, especifico:1, especificoAutonomico:1, sexenio:1, tutoria:1, adicionalESO:1,
    jefeDepartamento:1, complementoMejora:1, productividad:1, cargoDirectivo:1
  },
  observaciones: ["Sistema propio: el específico incluye la complejidad docente (campo autonómico).", "Sexenios: el 2.º y el 3.º se capitalizan juntos ({sexenio.sin} €) desde el primer día.", "Trienios = antigüedad más diferencia básica.", "Tutoría solo en Maestros, también en la extra.", "Adicional Maestro ESO = subida de nivel de destino más complejidad, también en la extra.", "Cargo directivo: PTFP, Maestros de Taller y Catedráticos reutilizan tablas de otros cuerpos. El Anexo trae tablas propias (EG04: director de 827,46 a 648,08 € y jefe de estudios adjunto 366,57 €; EG02: director de 740,99 a 561,93 €) que no se pueden modelar con la estructura actual.", "No modelado: otros complementos del Anexo I (innovación, orientación, IRALE, Berritzegune...).", "Director de EOEP: no existe. Los equipos de orientación de zona se integraron en los Berritzegunes (Decreto 40/2009); lo más cercano es el director de Berritzegune (583,37 €), y el orientador de centro cobra 71,35 €, equivalente a la tutoría. No se modela.", "Jefe de inspección: jefe territorial, +{jefeInspeccion.8} € en 14 pagas. El inspector general cobra +1.366,93 €."],
  pendientes: [],
  camposOcultos: ['productividad'],
};
