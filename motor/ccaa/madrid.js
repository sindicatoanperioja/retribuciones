// ============================================================================================================
// MADRID
// Todo lo de esta comunidad está en este archivo. Después de cambiarlo: node motor/montar.js
// Las listas de nueve importes van por cuerpo: 597, 591/598, 596, 590, 592, 594, 595, 511 (Catedráticos), 510 (Inspección).
// ============================================================================================================

// ---- Cargo directivo, euros al mes -----------------------------------------------------------------------
// Corrected 2026-09-21 against ANPE Madrid, "Retribuciones 2026" (febrero 2026): the old values
// (918,17/495,8118 CEIP, 993,77/596,262 IES) matched nothing real — a stale guess. Madrid's real
// Director pay is "módulo fijo (653,57€ CEIP/IES) + 0,63€/alumno matriculado", and Vicedirector/
// Jefe de Estudios/Secretario are the document's own percentage (54% CEIP, 60% IES) of that FULL
// Director figure (fijo+variable) — not tied to tamaño de centro A-F at all, only to enrollment,
// which this engine has no per-profile input for. Modeled here (2026-09-21, a petición del usuario)
// using an assumed alumnado per tipo de centro as a stand-in for real enrollment: IES A=1000,
// B/C/D=700, E/F=400; CEIP A=700, B/C/D=500, E/F=250. Director = 653,57 + 0,63×alumnos; V/JE/S =
// 54%/60% of that Director figure. E.g. IES tipo A: 653,57+0,63×1000=1.283,57 → ×60%=770,14.
// Jefatura de Estudios Adjunta (385,49€) is the one role that's genuinely flat/enrollment-
// independent, unaffected by this assumption. These starting figures are immediately overwritten
// at load by recalcMadridCargoDirectivo() (near COMUNIDADES['Madrid'], below) from
// COMUNIDADES['Madrid'].rules.alumnos — the single source of truth from here on; kept here only so
// this table isn't empty before that runs, and as a readable record of the numbers it produces.
cargosDirectivos('Madrid', { A2:[[0,1094.57,591.07,591.07,385.49,591.07],[0,968.57,523.03,523.03,385.49,523.03],[0,968.57,523.03,523.03,385.49,523.03],[0,968.57,523.03,523.03,385.49,523.03],[0,811.07,437.98,437.98,385.49,437.98],[0,811.07,437.98,437.98,385.49,437.98]],
              A1:[[0,1283.57,770.14,770.14,385.49,770.14],[0,1094.57,656.74,656.74,385.49,656.74],[0,1094.57,656.74,656.74,385.49,656.74],[0,1094.57,656.74,656.74,385.49,656.74],[0,905.57,543.34,543.34,385.49,543.34],[0,905.57,543.34,543.34,385.49,543.34]] });

// ---- Sueldos y cálculo -----------------------------------------------------------------------------------
// Corrected 2026-09-21 against the official BOCM (Orden de 3 de febrero de 2026, BOCM núm. 33,
// 09-02-2026, Anexo II "Retribuciones complementarias de los funcionarios de cuerpos docentes no
// universitarios"): destino/específico general (incl. Inspección 892,77€ y Catedráticos 858,87€) y
// los 5 tramos de sexenios ya coincidían exactos. El 1.238,73€ de Inspección estaba mal etiquetado
// como "específico autonómico" — corregido 2026-09-21: el documento lo lista bajo "Componente
// singular del complemento específico... puestos de trabajo docentes singulares → Función
// Inspectora" ("Inspectores de Educación", distinto de Jefe/Coordinador de Inspección, que cobran
// más), el mismo patrón que Aragón/Baleares/Cantabria/Cataluña/etc., así que ahora es
// complementoCargoInspector, no especificoAutonomico (Madrid no tiene CEA real).
// Corregidos otros dos errores reales: (1) especifico[idx2] (596-Maestros de Taller de Artes Plásticas y
// Diseño) tenía el importe de Maestros (781,84€) en vez de 798,41€ — el documento agrupa
// explícitamente 591-PTFP/598-Especialistas FP/596-Maestros de Taller en un único importe de
// 798,41€ (A2, nivel 24), no el de 597-Maestros (A2, nivel 21); (2) tutoría de ese mismo grupo
// (idx1/idx2) estaba en 44,15€ (tramo "Infantil/Primaria/Adultos/Especial") en vez de 70,94€ (tramo
// "Secundaria/Bachillerato/FP"), que es el que corresponde a un grupo que trabaja en FP/Artes
// Plásticas de nivel secundario. Jefatura de Departamento (2026-09-21, a petición del usuario): el
// documento la gradúa por nº de miembros del departamento (1-2: 80,30€ · 3-6: 100,09€ · 7-10:
// 143,86€ · +10: 187,65€), pero el motor solo admite un valor fijo por comunidad — el usuario eligió
// usar el tramo intermedio (3-6 miembros, 100,09€) como aproximación representativa en vez de añadir
// un selector nuevo de tamaño de departamento.
// Re-verificado 2026-09-21 contra ANPE Madrid, "Retribuciones 2026" (febrero 2026): confirma exacto
// todo lo anterior. Cargo directivo (ver CARGO_RAW) modelado con el módulo fijo del documento.
COMUNIDADES['Madrid'] = makeStandard({
  especifico: arr9(781.84,798.41,798.41,798.41,798.41,798.41,798.41,858.87,892.77),
  complementoCargoInspector: arr9(0,0,0,0,0,0,0,0,1238.73),
  sexenio: {sin:0, s1:93.28, s2:117.70, s3:156.82, s4:214.64, s5:63.20},
  tutoria: arr9(44.15,70.94,70.94,70.94,70.94,70.94,70.94,70.94,0),
  adicionalESO: onlyF(133.97),
  complementoMejora: fill(0), productividad: fill(0),
  jefeDepartamento: arr9(0,100.09,100.09,100.09,100.09,100.09,100.09,100.09,100.09), // aproximación al tramo "3-6 miembros" del documento, ver nota arriba
  // Director de Equipo de Orientación Educativa y Psicopedagógica (EOEP) (2026-10-01, a petición del
  // usuario): BOCM núm. 33 (09-02-2026), Orden de 3 de febrero de 2026, Anexo II, apdo. "Dos", tabla de
  // puestos de trabajo docentes singulares — dos tramos por tamaño de equipo: <12 profesionales
  // 143,86€/mes · ≥12 profesionales 187,65€/mes. Sin selector de tamaño de equipo en esta app, se usa el
  // tramo inferior (<12) como aproximación representativa, a petición del usuario.
  // Equipos con 12 o más profesionales (BOCM nº 33, 9-2-2026, p. 53): 187,65 €; con menos de 12 serían 143,86 €.
  directorEOEP: fill(187.65),
}, {
  // Alumnado asumido por tipo de centro (2026-09-21, a petición del usuario) — editable en Datos CCAA
  // ("Reglas / parámetros especiales"), alimenta recalcMadridCargoDirectivo() más abajo, que deriva
  // la tabla de cargo directivo real (módulo fijo + 0,63€/alumno) de estos valores en vez de tenerla
  // hardcodeada por separado.
  rules: { alumnos: {
    A2: { A:700, B:500, C:500, D:500, E:250, F:250 },
    A1: { A:1000, B:700, C:700, D:700, E:400, F:400 },
  } },
  // adicionalESOInExtra (2026-09-21, a petición del usuario, "revisa comunidad por comunidad"):
  // fuentes confirman que la paga extraordinaria en Madrid incluye "Sueldo base + Trienios +
  // Complemento de destino + Complemento específico" sin reducir, y que el complemento compensatorio
  // de Maestros en 1º/2º de ESO es, igual que en el resto de comunidades, una diferencia del propio
  // complemento de destino — así que se cobra también en la extra.
  adicionalESOInExtra: true,
  tutoriaInExtra: true,
});

// Deriva la tabla de cargo directivo de Madrid (CARGO_TABLE) a partir de rules.alumnos: Director =
// 653,57€ (módulo fijo) + 0,63€ × alumnos; Vicedirección/Jefatura de Estudios/Secretaría = 54% (CEIP)
// o 60% (IES) de ese importe completo, por ANPE Madrid "Retribuciones 2026"; Jefatura de Estudios
// Adjunta es fija (385,49€), no depende de alumnos. Se llama una vez al cargar (para que CARGO_TABLE
// arranque en sync con rules.alumnos) y de nuevo cada vez que el usuario edita un valor de alumnos.
// OJO (BOCM núm. 33, Anexo II, 2.Uno.A, nota con asterisco): el documento fija un "límite máximo de las cantidades a
// percibir por el nuevo sistema retributivo" de 1.923,22€/mes. Con el alumnado asumido por defecto (máx. 1.000) no
// se alcanza (hace falta >2.015 alumnos), y el texto no aclara si el tope aplica al Director, a los demás cargos o
// a ambos, así que no se aplica aquí; si se editan los alumnos por encima de ese valor, el importe sobrestima.
function recalcMadridCargoDirectivo(){
  const alumnos = COMUNIDADES['Madrid'].rules.alumnos;
  const pct = { A2: 0.54, A1: 0.60 };
  ['A2','A1'].forEach(grp => {
    TIPOS.forEach(tipo => {
      const n = alumnos[grp][tipo] || 0;
      const director = Math.round((653.57 + 0.63*n) * 100) / 100;
      const vjs = Math.round(director * pct[grp] * 100) / 100;
      setCargoTable('Madrid', grp, tipo, 'Dirección', director);
      setCargoTable('Madrid', grp, tipo, 'Vicedirección', vjs);
      setCargoTable('Madrid', grp, tipo, 'Jefatura de Estudios', vjs);
      setCargoTable('Madrid', grp, tipo, 'Secretaría', vjs);
      setCargoTable('Madrid', grp, tipo, 'Jefatura de Estudios Adjunta', 385.49);
    });
  });
}
recalcMadridCargoDirectivo();

// ---- Jefe de inspección: incremento mensual sobre un inspector sin cargo (0 = sin importe documentado) ----
COMUNIDADES['Madrid'].salaryData.jefeInspeccion = soloInspeccion(590.33);  // jefe de inspección tipos B y C: 1.829,06 - 1.238,73; tipo A +754,71

// ---- Ficha: lo que se enseña en Datos CCAA ---------------------------------------------------------------
FICHAS['Madrid'] = {
  updated:'2026-09-21', notes:'Cargo directivo: módulo fijo + 0,63€/alumno + 54%(CEIP)/60%(IES) — alumnado asumido por tamaño, editable · Complemento de cargo de Inspector aparte · Jefatura de Departamento aproximada al tramo intermedio (documento gradúa por nº de miembros) · Adicional Maestro ESO en la extra.',
      fuentes: [
        {label:'BOCM — Orden de retribuciones del personal docente 2026 (3 feb. 2026)', url:'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/02/09/BOCM-20260209-6.PDF'}
      ],
  procedencia: {
    jefeInspeccion:1, especifico:1, complementoCargoInspector:1, sexenio:1, tutoria:1, adicionalESO:1, jefeDepartamento:1,
    cargoDirectivo:1,
    // directorEOEP (2026-10-01): BOCM núm. 33 (09-02-2026), Anexo II — tramo inferior (<12 profesionales)
    // de 2, sin selector de tamaño de equipo en esta app.
    directorEOEP:1
  },
  observaciones: ["Cargo directivo: módulo fijo de 653,57 € más 0,63 € por alumno; vicedirector, jefe de estudios y secretario cobran el 54 % (colegios) o el 60 % (institutos) de esa cifra. El alumnado por tipo de centro es supuesto y editable en Reglas.", "Complemento de cargo de Inspector aparte.", "Jefatura de departamento: 80,30 € (1-2 miembros), {jefeDepartamento.1} € (3-6), 143,86 € (7-10) y 187,65 € (más de 10). Se usa el tramo de 3 a 6.", "Director de EOEP: {directorEOEP.0} € con 12 o más profesionales (143,86 € con menos).", "Adicional Maestro ESO también en la extra.", "No modelado: productividades (bilingüe, inglés avanzado, FP dual, coordinador TIC), coordinador de especialidad (80,30 €) y vicesecretario (47,30 €).", "Jefe de inspección: jefe de inspección de tipos B y C, +{jefeInspeccion.8} € sobre el inspector. El tipo A es +754,71 €; el territorio de cada tipo no está publicado."],
  pendientes: [["Tope de 1.923,22 € al mes", "Aplica al componente del director (fijo más variable) y se alcanza con unos 2.015 alumnos. El BOCM no dice si el 54 % o el 60 % se calcula sobre el importe ya topado."]],
  camposOcultos: ['productividad', 'complementoMejora'],
};
