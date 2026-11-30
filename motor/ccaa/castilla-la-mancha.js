// ============================================================================================================
// CASTILLA LA MANCHA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corrected 2026-09-19 against el boletín oficial ANPE Castilla-La Mancha 2026 (todos los importes
// estaban entre un 4% y un 7% por debajo del documento actual, ver META). Re-verificado 2026-09-21
// contra la Orden 194/2025, de 29 de diciembre (DOCM núm. 3, 07-01-2026), Anexo III, apartado 2.1 —
// documento oficial de la Junta, no sindical: coincide cifra a cifra salvo Dirección de Secundaria
// tipo A (A1), que estaba en 958,93€ — el documento real dice 985,93€ (probable transposición de
// dígitos en la fuente ANPE usada antes); corregido.
cargosDirectivos('Castilla La Mancha', { A2:[[0,885.8,0,607.77,312.54,607.77],[0,835.11,0,558.29,312.54,558.29],[0,688.09,0,508.87,312.54,508.87],[0,563.41,0,437.13,312.54,437.13],[0,450.29,0,380.45,312.54,380.45],[0,333.27,0,0,312.54,0]],
                          A1:[[0,985.93,0,749.83,312.54,749.83],[0,886.61,0,687.26,312.54,687.26],[0,835.39,0,636.98,312.54,636.98],[0,790.05,0,599.33,312.54,599.33],[0,0,0,0,312.54,0],[0,0,0,0,312.54,0]] },
  // Centros Rurales Agrupados
  [[0,968.99,0,690.97,312.54,690.97],[0,918.31,0,641.47,312.54,641.47],[0,771.25,0,592.07,312.54,592.07],[0,646.59,0,520.32,312.54,520.32],[0,533.49,0,463.64,312.54,463.64],[0,416.45,0,0,312.54,0]]);

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Corrected 2026-09-19 against el boletín oficial ANPE Castilla-La Mancha 2026: específico y los 5
// sexenios estaban entre un 4% y un 5% por debajo del importe oficial vigente en todos los cuerpos
// (probablemente una subida de 2026 no reflejada en el Excel original) — corregidos a los importes
// reales. El complemento específico autonómico (JCCM) es, según el documento, el MISMO importe para
// todos los cuerpos sin excepción, incluida Inspección (612,61€) — no hay que combinarlo con nada más.
// Re-verificado 2026-09-21 (a petición del usuario, "busca otra normativa de Castilla la Mancha, esa
// no dice nada") contra la Orden 194/2025, de 29 de diciembre, de la Consejería de Hacienda,
// Administraciones Públicas y Transformación Digital (DOCM núm. 3, 07-01-2026), Anexo III —
// "Conceptos retributivos del personal docente no universitario y del personal docente con función
// inspectora", el documento oficial de la Junta que sí trae cifras reales (a diferencia de la página
// de educacion.castillalamancha.es enlazada antes, que solo tenía dos normas puntuales sin tablas).
// Confirma EXACTO: especifico+especificoAutonomico suman el "componente general" del anexo por cuerpo
// (294,82+612,61=907,43€ Maestros/PTFP/Secundaria; 357,47+612,61=970,08€ Catedráticos;
// 392,55+612,61=1.005,16€ Inspección), complementoCargoInspector ("Inspector/a de Educación",
// 1.095,71€), los 5 tramos de sexenio, adicionalESO ("Complemento de Maestros/as en IES", 143,50€),
// jefeDepartamento (83,24€) y la tabla de cargo directivo CEIP/CRA completa (la de Secundaria tenía un
// error real, ver CARGO_RAW). Añadido como fuente oficial en META (index.html), junto a la página
// original.
COMUNIDADES['Castilla La Mancha'] = makeStandard({
  especifico: arr9(294.82,294.82,294.82,294.82,294.82,294.82,294.82,357.47,392.55),
  // Complemento específico singular (2026-09-20, a petición del usuario; antes "Complemento de cargo
  // de Inspector"): 1.095,71€, aparte del específico y del autonómico — mismo patrón que Aragón/
  // Baleares/Cantabria/Extremadura/Galicia/La Rioja.
  complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,1095.71),
  especificoAutonomico: fill(612.61),
  sexenio: {sin:0, s1:94.46, s2:88.74, s3:118.26, s4:161.82, s5:62.12},
  tutoria: fill(0),
  adicionalESO: onlyF(143.5), // ANPE Castilla-La Mancha: "Maestro/a en IES" (puesto singular)
  complementoMejora: fill(0), productividad: fill(0),
  jefeDepartamento: arr9(0,83.24,83.24,83.24,83.24,83.24,83.24,83.24,0), // ANPE Castilla-La Mancha: "Jefe/a de Departamento": 83,24€/mes
  // "Complemento de Itinerancia": el documento lo escalona por kilómetros recorridos semanalmente
  // (17,65€ de 0-50km hasta 176,59€ de 451km en adelante), no por un importe fijo. Se usa aquí el
  // tramo intermedio "de 151 a 200 km" (70,64€) como valor representativo — no está modelado el
  // escalado real por kilometraje, ver nota en Datos CCAA.
}, { 
  // adicionalESOInExtra (2026-09-21, a petición del usuario, "revisa comunidad por comunidad"):
  // guías sindicales (FeSP-UGT CLM) confirman que "el complemento específico... se incluye en las
  // pagas extraordinarias de junio y diciembre, a diferencia de otros funcionarios" — este "Maestro/a
  // en IES" es, por Decreto 47/2020, un componente singular del específico, así que le aplica la
  // misma regla. Confianza algo menor que en otras comunidades (la fuente confirma la regla general
  // del específico, no cita este componente en concreto por su nombre).
  adicionalESOInExtra: true,
});

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Castilla La Mancha'].salaryData.jefeInspeccion = soloInspeccion(474.17);  // Inspector Central / Jefe de Servicio: 1.569,88 - 1.095,71

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Castilla La Mancha'] = {
  updated:'2026-09-21', notes:'Autonómico (JCCM): mismo importe para todos · Complemento de cargo de Inspector aparte · "Maestro/a en IES" (Adicional ESO) se cobra también en la extra.',
      fuentes: [
        {label:'Educación Castilla-La Mancha — Retribuciones docentes', url:'https://educacion.castillalamancha.es/biblioteca-normativa/retribuciones-docentes'},
        {label:'Orden 194/2025, de 29 de diciembre — DOCM núm. 3, 07-01-2026, Anexo III (retribuciones docentes)', url:'https://docm.jccm.es/portaldocm/descargarArchivo.do?ruta=2026/01/07/pdf/2025_10028.pdf&tipo=rutaDocm'}
      ],
  // Re-verificado 2026-09-21 contra la Orden 194/2025 (DOCM 07-01-2026, Anexo III) — documento oficial
  // de la Junta con cifras reales de 2026, no sindical (ver META.notes).
  procedencia: {
    jefeInspeccion:1, destino:1, especifico:1, complementoCargoInspector:1, especificoAutonomico:1, sexenio:1, adicionalESO:1,
    jefeDepartamento:1, cargoDirectivo:1
  },
  observaciones: ["Autonómico (JCCM): mismo importe para todos.", "Complemento de cargo de Inspector aparte.", "Maestro/a en IES (adicional ESO) también en la extra.", "Jefatura de estudios adjunta: 312,54 € en institutos de cualquier tipo (la Orden la incluye entre los puestos singulares sin distinguir el tamaño del centro).", "Director de EOEP: no existe complemento. El orientador coordina el equipo dentro de su plaza (Decreto 92/2022, art. 18.4); lo más cercano es el coordinador de atención hospitalaria (312,54 €).", "Jefe de inspección: Inspector Central / Jefe de Servicio, 1.569,88 € de complemento singular, +{jefeInspeccion.8} € sobre el inspector. El inspector general llega a 1.752,35 €."],
  pendientes: [],
  camposOcultos: ['productividad', 'tutoria', 'complementoMejora'],
  notaReglas: 'Dispone de complemento específico autonómico, con el mismo importe para todos los cuerpos, incluida Inspección.',
};
