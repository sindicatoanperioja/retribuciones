// ============================================================================================================
// VALENCIA
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corrected 2026-09-21 contra el DOGV oficial (Acuerdo de 27-02-2026, del Consell, DOGV núm. 10312,
// "Taula 2 — Retribucions del personal docent"): los valores anteriores eran de una tabla desactualizada
// (todos por debajo de los actuales, la mayoría ~11-14€, consistente con la subida del RD-ley 14/2025
// de 2026 aún no aplicada) — confirmado cifra a cifra: Dirección/Jefatura de Estudios/Secretaría por
// tipo de centro A-C (D-F no tienen columna A1 en el documento, solo A2; sin Jefatura de Estudios
// Adjunta en ningún tipo, a diferencia de Murcia/La Rioja).
// Corregido 2026-10-01 (auditoría general de cargo directivo, a petición del usuario, imagen de la
// Taula 2 "Retribucions del personal docent", DOGV núm. 10312 bis, pág. 5): Secundaria tipo E tiene
// una fila real "VICEDIRECTOR/A CENTRE E" (códigos 1142/2242/5342) = 217,15€/mes, nunca modelada (el
// resto de cargos de tipo E — Director/Jefatura/Secretaría — sí están correctamente a 0, el documento
// no los contempla; solo falta esta celda puntual).
cargosDirectivos('Valencia', { A2:[[0,788.00,0,512.22,0,512.22],[0,725.03,0,471.29,0,471.29],[0,558.89,0,363.33,0,363.33],[0,445.56,0,289.62,0,289.62],[0,196.23,0,0,0,0],[0,0,0,0,0,0]],
                A1:[[0,934.23,607.28,607.28,0,607.28],[0,821.88,534.22,534.22,0,534.22],[0,755.74,491.25,491.25,0,491.25],[0,0,0,0,0,0],[0,0,217.15,0,0,0],[0,0,0,0,0,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Corrected 2026-09-21 contra el DOGV oficial (Acuerdo de 27-02-2026, del Consell, DOGV núm. 10312,
// "Taula 2 — Retribucions del personal docent"), a petición del usuario ("revisa Valencia, busca
// documentos oficiales"): específico y sexenios eran de una tabla desactualizada, previamente
// señalada como sospechosa en las Observaciones ("posible tabla desactualizada") pero nunca
// verificada — confirmado que la tabla anterior era, en efecto, anterior a la subida del RD-ley
// 14/2025 de 2026 (todos los valores ~11-24€ por debajo de los reales, consistente en toda la
// tabla). Específico base por nivel: A2-21 (Maestros) 737,37€ · A2-24 (PTFP/Maestros TAPD) 738,99€ ·
// A1-24 (Secundaria/EOI/Música/Artes Plásticas) 741,97€ · A1-26 (Catedráticos) 807,18€ · Inspección
// (tabla propia "INSPECTORS/RES A1-28") 1.610,37€.
COMUNIDADES['Valencia'] = makeStandard({
  // Inspección: nivel 28 (1.041,22€) tras el Decreto 10/2026, de 23 de enero (DOGV 10312 bis, Tabla 2, bloque
  // "Inspectors/res A1-28", que lista todos los puestos de inspección).
  especifico: arr9(737.37,738.99,738.99,741.97,741.97,741.97,741.97,807.18,1610.37),
  // Los 682,09€ son el cargo "Inspector/a Gral. Educació" (código 1601), un puesto único: un inspector sin cargo cobra
  // solo el específico base. Los cargos de la tabla (Cap Territorial 511,54; adjunto/secretario/coordinador 403,54)
  // no se modelan.
  complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,0),
  // Sexenios corregidos igual que el específico — tabla "SEXENNIS PERSONAL DOCENT" del mismo DOGV,
  // columna MENSUAL (el incremento propio de cada tramo, no el acumulado): 1r 128,37€ · 2n 135,98€ ·
  // 3r 155,54€ · 4t 169,30€ · 5è 98,42€.
  sexenio: {sin:0, s1:128.37, s2:135.98, s3:155.54, s4:169.30, s5:98.42},
  tutoria: fill(0),
  // "Adicional Maestro ESO" (2026-09-21, revisado a petición del usuario): el DOGV núm. 10312 no lo
  // itemiza como línea propia — no cubre normativa de destino por puesto, solo las tablas retributivas
  // planas. Se mantiene como destino[Secundaria]-destino[Maestros] = 137,03€ porque ese valor exacto
  // ya está confirmado, DOCUMENTADO Y CON NOMBRE OFICIAL en Extremadura (mismo importe): "Complemento
  // Retributivo Nivelador" — el mecanismo nacional que sube el complemento de destino de un/a Maestro/a
  // que imparte 1r/2n ciclo de ESO al nivel de Secundaria (729,14€, nivel 24) en vez de su nivel propio
  // (592,11€, nivel 21). Como Valencia usa el destino genérico del Ministerio sin "valor propio", este
  // mismo mecanismo nacional debería aplicarle igual — no es una coincidencia derivada, es el mismo
  // complemento que Andalucía/Cataluña/Extremadura tienen documentado con idéntico importe (137,03€).
  // Independently reconfirmed 2026-09-21 against ANPE Comunitat Valenciana's own "Calcula tu nómina"
  // card: its "Maestros ESO" row (destino 729,14€) totals exactly 137,03€ more than its "Maestros" row
  // (2.666,03€ vs 2.529,00€) — the same figure, from a third angle. Written as the literal 137.03
  // (not `729.14-592.11`, which is 137.02999999999997 in floating point and was leaking that many
  // decimals into the "Datos particulares" input field) — a petición del usuario.
  adicionalESO: onlyF(137.03),
  // Complemento específico autonómico: +75 €/mes desde septiembre de 2026, primer tramo de los +200 € del Acord global
  // per a l'educació pública de 9-06-2026 (más +75 € en enero de 2027 y +50 € en enero de 2028, aún sin aplicar). No
  // figura en el DOGV 10312 (las tablas son de febrero, anteriores al acuerdo). Se paga en 14 pagas. Inspección no
  // lo recibe (el acuerdo no cita al cuerpo). Complemento de mejora/carrera profesional: Valencia no lo tiene.
  especificoAutonomico: arr9(75,75,75,75,75,75,75,75,0),
  productividad: fill(0),
  // DOGV 10312 bis, Tabla 2: "Cap departament" 84,76€ para Profesores, PTFP y Catedráticos; el Maestro (6531) tiene "-".
  jefeDepartamento: arr9(0,84.76,84.76,84.76,84.76,84.76,84.76,84.76,84.76),
  // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
  // usuario): DOGV núm. 10312 bis (27-02-2026), Tabla 2 "Retribucions del personal docent" — "Director/a
  // de S.P.E." (Servicio Psicopedagógico Escolar, equivalente valenciano del EOEP de sector): 556,35€/mes,
  // mismo importe para los cuatro cuerpos de la tabla (Catedráticos/Secundaria/PTFP/Maestros).
  directorEOEP: fill(556.35),
}, {
  // Sin "valor propio", resolveSalaryData() sustituye `destino` por el del Ministerio y se perdía el nivel 28.
  overrides: { destino: arr9(592.11,729.14,729.14,729.14,729.14,729.14,729.14,873.38,1041.22) },
  // adicionalESOInExtra (2026-09-21, a petición del usuario, "revisa comunidad por comunidad"): la
  // ficha de ANPE C. Valenciana modela esto como una reasignación real del propio Complemento de
  // destino (fila "Maestros ESO" con destino=729,14€, no una línea aparte), y su propia fórmula de
  // paga extra ("Sueldo base + Complemento de destino + Complemento específico + Trienios") no reduce
  // el destino — así que la subida se cobra igual en la extra. No confundir con Tutoría (Valencia no
  // la tiene, tutoria:fill(0)) ni con La Rioja, cuya propia fuente confirma "12 mensualidades" para
  // este mismo concepto — es una comprobación por comunidad, no una regla universal.
  adicionalESOInExtra: true,
});

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Valencia'].salaryData.jefeInspeccion = soloInspeccion(511.54);  // inspector jefe territorial (cap territorial): incremento sobre el específico base

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Valencia'] = {
  updated:'2026-11-04', notes:'Sin tutoría (no existe en Valencia) · Jefatura de Departamento: 84,76€ · Inspección tiene un componente singular aparte del específico general · Complemento específico autonómico: 75 € desde septiembre de 2026 (Inspección no; +75 en enero de 2027 y +50 en enero de 2028 sin aplicar) · Sin carrera profesional/complemento de mejora · Cargo directivo: sin Jefatura de Estudios Adjunta; tipos D-F sin columna de Secundaria (A1), salvo un Vicedirector suelto en tipo E.',
      fuentes: [
        {label:'DOGV núm. 10312 — Acuerdo de 27-02-2026, tablas retributivas de la Generalitat', url:'https://dogv.gva.es/datos/2026/02/27/pdf/2026_6352_es.pdf'},
        {label:'Generalitat: primeros 75 € del acuerdo retributivo docente, en la nómina de septiembre de 2026', url:'https://comunica.gva.es/es/detalle?id=414824835&site=373430869'}
      ],
  procedencia: {
    jefeInspeccion:1, especifico:1, complementoCargoInspector:1, sexenio:1, jefeDepartamento:1, cargoDirectivo:1, adicionalESO:1, especificoAutonomico:1,
    // directorEOEP (2026-10-01): DOGV núm. 10312 bis (27-02-2026), "Director/a de S.P.E.".
    directorEOEP:1
  },
  observaciones: ["Sin tutoría (no existe en Valencia).", "Jefatura de departamento: {jefeDepartamento.1} €, salvo Maestros.", "Inspección: nivel 28 y específico base. Los cargos (Inspector general 682,09 €, jefe territorial 511,54 €, adjunto, secretario y coordinador 403,54 €) no se suman.", "Complemento específico autonómico: 75 € al mes en 14 pagas desde septiembre de 2026 (primer tramo de los 200 € del Acord global del 9-06-2026), sin Inspección. Los 75 € de enero de 2027 y los 50 € de enero de 2028 no están aplicados. Sin carrera profesional ni complemento de mejora.", "Sin jefatura de estudios adjunta: el reglamento de los institutos solo prevé director, vicedirector, jefe de estudios y secretario.", "Tipos D a F sin columna de Secundaria (A1), salvo un vicedirector suelto en tipo E.", "Director de EOEP: {directorEOEP.0} € (director del servicio psicopedagógico escolar).", "Adicional Maestro ESO: {adicionalESO.0} €, la diferencia entre los niveles de destino 24 y 21 de la tabla oficial.", "Jefe de inspección: inspector jefe territorial (cap territorial), +{jefeInspeccion.8} € sobre el específico base de inspector."],
  pendientes: [["Vicedirector en Secundaria tipo E", "La tabla da 217,15 € solo para ese tamaño. Es la única celda de ese tipo con importe."]],
  camposOcultos: ['productividad', 'tutoria'],
};
