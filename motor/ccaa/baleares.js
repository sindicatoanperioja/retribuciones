// ============================================================================================================
// BALEARES (ISLAS)
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corregido 2026-10-01 (auditoría general de cargo directivo, a petición del usuario, contra
// "Retribucions càrrecs directius Centres Públics Any 2026", intranet.caib.es, actualitzat 25/05/2026):
// la estructura ya era correcta (sin Vicedirector, mismo patrón de ceros por tamaño) pero TODA la
// tabla estaba desactualizada un ~1,5% por debajo del documento vigente (ratio motor/doc = 0,9852 en
// absolutamente todas las celdas) — una tabla anterior al incremento de mayo 2026, nunca actualizada.
// "Cap d'Estudis Adjunt" (IES): 189,33€/mes uniforme (antes 186,53€).
cargosDirectivos('Baleares (Islas)', { A2:[[0,0,0,0,0,0],[0,658.17,0,285.74,0,285.74],[0,484.57,0,266.48,0,266.48],[0,362.08,0,199.89,0,199.89],[0,221.63,0,0,0,148.07],[0,107.22,0,0,0,0]],
                        A1:[[0,861.03,0,420.87,189.33,420.87],[0,752.07,0,414.19,189.33,414.19],[0,675.40,0,307.03,189.33,307.03],[0,604.84,0,260.69,189.33,260.69],[0,0,0,210.60,189.33,0],[0,0,0,0,189.33,0]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
COMUNIDADES['Baleares (Islas)'] = {
  // Updated 2026-09-20 from "Retribucions personal docent 2026" (Conselleria d'Educació, actualització
  // 01/09/2026): Complement de Destinació turned out to be the plain Ministry/generic scale (592,11 /
  // 729,14 / 873,38 by nivell) — matches GENERIC_DATA.destino exactly, so the old own-value override
  // (583.36/718.36/860.47, presumably a stale pre-raise figure) is removed rather than updated; Baleares
  // now inherits the generic table like most other comunidades, and the admin UI stops flagging it as a
  // "valor propio".
  salaryData: {
    // 457,75 general (la mayoría de cuerpos) · 519,62 "nivell 26" (Catedráticos, que tiene su propio
    // nivel de destino) · 554,31 (Complement Específic General inspectors) para Inspección — separado
    // 2026-09-20 de "C.Específic Singular Inspector" (994,16€), que ahora es su propio concepto
    // (complementoCargoInspector) en vez de sumarse aquí.
    especifico: arr9(457.75,457.75,457.75,457.75,457.75,457.75,457.75,519.62,554.31),
    complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,994.16),
    sexenio: {s1:69.48, s2:87.64, s3:116.79, s4:159.78, s5:47.06},
    tutoria: arr9(37.27,37.27,37.27,37.27,37.27,37.27,37.27,37.27,0),
    // "1r Cicle d'ESO" in the 2026 document (137,11€) is this same "Adicional Maestro ESO" concept
    // (Maestros impartiendo 1r cicle d'ESO), not a new one — just its updated figure.
    adicionalESO: onlyF(137.11),
    carreraTramo1: arr9(53.32,53.32,53.32,53.32,53.32,53.32,53.32,53.32,78.42),
    carreraTramo2: arr9(81.20,81.20,81.20,81.20,81.20,81.20,81.20,81.20,114.19),
    jefeDepartamento: arr9(0,82.20,82.20,82.20,82.20,82.20,82.20,82.20,0), // ANPE Balears: "Cap de departament / CEP": 82,20€/mes
    // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
    // usuario): "Retribucions càrrecs directius Centres Públics Any 2026" (actualització 25/05/2026),
    // bloc "Altres llocs de treball" — "Professor de secundària Director d'Equip d'Orientació": 82,20€/
    // mes. Nota: coincide exacto con Cap de Departament y Assessor CFP del mismo bloque — podría ser un
    // importe genérico de cargo unipersonal menor más que uno diferenciado para EOEP; se usa igualmente
    // a petición del usuario. Mismo patrón de cuerpos que Cap de Departament (sin 597-Maestros/Inspección).
    directorEOEP: arr9(0,82.20,82.20,82.20,82.20,82.20,82.20,82.20,0),
  },
  rules: {
    // Complemento específico autonómico "carrera" seniority ladder (Carrera funcionarios only).
    // Quien no lleva ningún año como funcionario de carrera (interinos, en prácticas, carrera con <1 año)
    // cobra el importe fijo ceaInterinoFlat; la escala empieza al cumplir 1 año de carrera.
    ceaInterinoFlat: 418.54,
    ceaGe1: 436.02, ceaGe6: 498.81, ceaGe12: 543.77,
    ceaGe18: 560.14, ceaGe24: 534.26, ceaGe30: 619.04,
    tramoUmbral1: 6, tramoUmbral2: 12,
    // Per the 2026 document, each island's real figure is TWO concepts summed: the base
    // "Indemnització Residència" (Mallorca 147,09/132,28 · Menorca+Eivissa share one bracket,
    // 226,72/215,98 · Formentera 298,28/287,53) plus that island's "complement de cobertura"
    // (Menorca 200,00 "difícil" · Eivissa 300,00 "difícil" · Formentera 416,15 "molt difícil",
    // shared with Menorca/Eivissa's higher tier but modeled here as Formentera's since it has no
    // separate "difícil" rate of its own). Mallorca has no cobertura supplement (it's the capital).
    residencia: {
      Mallorca: {A1:147.09, A2:132.28},
      Menorca: {A1:426.72, A2:415.98},
      Ibiza: {A1:526.72, A2:515.98},
      Formentera: {A1:714.43, A2:703.68}
    }
  },
  conceptos(idx, anios, flags, cargo, d, rules){
    const b = trunc(anios/3);
    const funcionario = String(flags.funcionario||'').trim().toLowerCase()==='carrera';
    let cea;
    if (!funcionario || anios<1) cea = rules.ceaInterinoFlat; // la escala cuenta años como funcionario de carrera
    else if (anios>=30) cea = rules.ceaGe30;
    else if (anios>=24) cea = rules.ceaGe24;
    else if (anios>=18) cea = rules.ceaGe18;
    else if (anios>=12) cea = rules.ceaGe12;
    else if (anios>=6) cea = rules.ceaGe6;
    else cea = rules.ceaGe1;
    // La residencia depende solo de la isla elegida. El interruptor de isla no capitalina es de Canarias.
    const isla = rules.residencia[flags.islaBaleares || 'Mallorca'];
    const carrera = !si(flags.carreraGeneral) ? 0
      : anios > rules.tramoUmbral2 ? d.carreraTramo2[idx]
      : anios > rules.tramoUmbral1 ? d.carreraTramo1[idx] : 0;
    // Residencia y Carrera profesional no van en la extra (UGT-SP Balears enumera sus cinco componentes).
    // Hay un litigio abierto sobre la carrera (STEI, septiembre 2026): revisar si hay sentencia.
    return [
      linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
      linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
      entera('Complemento de destino', d.destino[idx]),
      entera('Complemento específico (general o básico)', d.especifico[idx]),
      entera('Complemento específico singular', d.complementoCargoInspector[idx]),
      entera('Complemento específico autonómico (CEA)', cea),
      entera('Cargo directivo', cargo),
      entera('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
      entera('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
      soloMes('Residencia', isla ? isla[groupOf(idx)] : 0),
      entera('Adicional Maestro ESO', importeSi(d.adicionalESO, idx, flags.maestroESO)),
      entera('Tutoría', importeSi(d.tutoria, idx, flags.tutor)),
      entera('Sexenios', sexenioStandard(anios, {sin:0, ...d.sexenio})),
      soloMes('Carrera profesional', carrera),
    ];
  }
};

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Baleares (Islas)'].salaryData.jefeInspeccion = soloInspeccion(0);  // sin cifra: solo hay la del coordinador (+118,64) y el cap no tiene fila

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Baleares (Islas)'] = {
  // Opciones del perfil que solo cuentan en esta comunidad.
  opcionesPropias: ['islaBaleares'],
  updated:'2026-10-01', notes:'Autonómico escalonado por años como funcionario (sin ningún año, importe fijo) · Residencia: base por isla/grupo + cobertura donde aplica (Menorca/Eivissa/Formentera) · Carrera profesional en tramos 1º/2º (distinto para Inspección) · Complemento de cargo de Inspector aparte · Adicional Maestro ESO en la extra · No modelado: ATD, Complement de penositat/perillositat/toxicitat · Cargo directivo actualizado al incremento vigente desde el 25/05/2026 (antes, tabla anterior sin actualizar).',
      fuentes: [
        {label:'Govern de les Illes Balears — Taules retributives 2026 (intranet CAIB)', url:'https://intranet.caib.es/sites/nominadelprofessorat/ca/l/taules_retributives_2026/?mcont=181557'}
      ],
  procedencia: {
    jefeInspeccion:4, especifico:1, complementoCargoInspector:1, sexenio:1, tutoria:1, adicionalESO:1, carreraTramo1:1,
    carreraTramo2:1, jefeDepartamento:1, residencia:1, cea:1, cargoDirectivo:1,
    // directorEOEP (2026-10-01): "Retribucions càrrecs directius Centres Públics Any 2026" (oficial),
    // pero coincide exacto con Cap de Departament — posible importe genérico, no uno diferenciado.
    directorEOEP:1
  },
  observaciones: ["Autonómico escalonado por años como funcionario; sin ningún año, importe fijo.", "Residencia: base por isla y grupo. Difícil cobertura de 200 € en Menorca y 300 € en Ibiza para toda plaza de esas islas; muy difícil cobertura en Formentera.", "Carrera profesional en dos tramos (distinto para Inspección).", "Complemento de cargo de Inspector aparte.", "Adicional Maestro ESO también en la extra.", "Director de EOEP: línea propia de la tabla ({directorEOEP.1} €, Secundaria). Jefe de departamento: PTFP y Maestros de Taller, no Maestros.", "No modelado: ATD y complemento de penosidad, peligrosidad o toxicidad.", "Jefe de inspección: sin importe. La tabla de nómina solo trae el inspector coordinador (1.112,80 €, +118,64 € sobre el inspector) y el cap del departamento no tiene fila."],
  pendientes: [["Formentera: ¿416,15 o 400 €?", "La web usa 416,15 €. El BOIB fija 400 € desde el 01-09-2025 para las plazas de muy difícil cobertura, que son todas las de Formentera."]],
};
