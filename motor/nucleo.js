// ============================================================================
// ANPE Comparativa de Retribuciones Docentes — calculation engine
// Ported cell-by-cell from comparativa.xlsx (sheets Retribuciones + Nómina mensual)
// Column order for cuerpo docente arrays (index 0..8) = F..N in Retribuciones:
//   0:597-Maestros 1:591-PTFP 2:596-MaestrosTAPD 3:590-Secundaria 4:592-EOI
//   5:594-Musica/ArtesEsc 6:595-ArtesPlasticas 7:511-Catedraticos 8:510-Inspeccion
//
// Recurring pattern — "Complemento de cargo de Inspector": several comunidades' official documents
// pay Inspección a distinct "cargo"/"singular inspector" rate ON TOP OF whatever específico/autonómico
// rate it shares structurally with every other cuerpo, rather than one flat combined number. Modeled
// as its own field, `complementoCargoInspector` (an arr9 with a real figure only at idx 8), added
// alongside especifico/especificoAutonomico in the annual formula and shown as its own line item —
// NOT summed into either of those fields, even though early drafts of a few comunidades did that
// before being split out (2026-09-20, at the user's request, since it's a genuinely different concept
// each time, not a variant of específico or autonómico). Generically supported in makeStandard();
// hand-coded comunidades (Aragón, Baleares, Galicia, La Rioja) read/push it directly in their own
// calc(). Confirmed so far in: Baleares (994,16€, "C.Específic Singular Inspector"), Extremadura
// (610,22€, "Inspector/a" de la tabla de Inspección Educativa), Galicia (938,38€, "Complemento de
// cargo de Inspector"), La Rioja (666,22€), Aragón (850,18€, "puesto de inspector" — not reduced to
// 90% in paga extra, unlike específico/sexenio there), Cantabria (1.062,50€, "complemento de puesto" —
// this also revealed that Cantabria's old especificoAutonomico=1140,46€ exclusive to Inspección wasn't
// a real CEA at all, just its específico básico mislabeled; removed), Castilla La Mancha (1.095,71€,
// aparte del específico y del autonómico JCCM). Checked and RULED OUT for Andalucía (2026-09-20):
// its 2.175,81€ específico de Inspección is confirmed, from the actual document, to be one single real
// figure — not two partidas summed. Castilla y León (801,88€, "Desempeño de puestos de Función
// Inspectora" — Inspectores de Educación, la fila base sin cargo de jefe provincial/coordinador —
// separado de su C. COMUNIDAD, que quedaba en 234,63€, no en el 1.036,51€ lumped anterior). Asturias
// remains unconfirmed (its source PDF is a scanned image this session's tooling can't render/OCR);
// worth checking against a text-extractable copy if one turns up.
//
// ============================================================================
(function(global){
'use strict';

const CUERPOS = [
  '597-Maestros',
  '591-Profesores Técnicos de Formación Profesional',
  '596-Maestros de Taller de Artes Plásticas y Diseño',
  '590-Profesores Enseñanza Secundaria',
  '592-Profesores de Escuelas Oficiales de Idiomas',
  '594-Profesores de Música y Artes Escénicas',
  '595-Profesores de Artes Plásticas y Diseño',
  '511-Catedráticos',
  '510-Inspección'
];
// 598-Profesores especialistas en sectores singulares de FP (short code 598-PESSFP) is a real,
// distinct cuerpo docente the user wants selectable, but is paid IDENTICALLY to 591-PTFP/596-MaestrosTAPD
// in every community ("trátalo igual que 591 y 596"). Rather than widening every 9-element salaryData
// array to 10 (touching arr9()/calc()/etc. across all 18 communities — real regression risk for zero
// behavioral difference), it is modeled as a pure NAME ALIAS onto index 1, the same physical data slot
// 591/596 already share. cuerpoIndex() resolves it to idx 1 exactly like the other two; nothing else in
// the engine (calc(), arr9 data, groupOf) ever needs to know a 10th cuerpo "exists".
// The FULL descriptive name (following the same naming pattern as every other cuerpo in CUERPOS) is the
// actual selectable dropdown value/string that CUERPO_ALIASES keys on; CUERPO_598_SHORT ("598-PESSFP",
// no hyphen between PES and SFP) is only used in compact contexts, e.g. the admin-tab merged-column header.
const CUERPO_598_LABEL = '598-Profesores especialistas en sectores singulares de FP';
const CUERPO_598_SHORT = '598-PESSFP';
const CUERPO_ALIASES = { [CUERPO_598_LABEL]: 1 };
// Combined list for UI selects that must offer 598 as its own distinct option, ordered by código de
// especialidad ascending (510, 511, 590, 591, 592, 594, 595, 596, 597, 598) — independent of the
// internal 0..8 salaryData/CUERPOS index scheme, which stays completely untouched below.
const CUERPO_SELECT_OPTIONS = [
  CUERPOS[8], CUERPOS[7], CUERPOS[3], CUERPOS[1], CUERPOS[4],
  CUERPOS[5], CUERPOS[6], CUERPOS[2], CUERPOS[0], CUERPO_598_LABEL
];
const GROUP_A2_IDX = new Set([0,1,2]); // 597,591,596 (and alias 598) => A2 ; rest => A1
function groupOf(idx){ return GROUP_A2_IDX.has(idx) ? 'A2' : 'A1'; }
// Lets the profile explicitly pick which cargo-directivo table (CEIP/IES/CRA) applies, overriding
// the cuerpo-derived default — e.g. a Maestro working in an IES, or any cuerpo working in a CRA.
// Falls back to the automatic groupOf() mapping when no override is given, or the requested table
// doesn't exist for this comunidad (most only have CEIP/IES, not CRA).
function resolveCargoGroup(community, idx, override){
  const table = CARGO_TABLE[community];
  if (override && table && table[override]) return override;
  return groupOf(idx);
}
function cuerpoIndex(name){
  const i = CUERPOS.indexOf(name);
  if (i !== -1) return i;
  return Object.prototype.hasOwnProperty.call(CUERPO_ALIASES, name) ? CUERPO_ALIASES[name] : -1;
}
function trunc(x){ return Math.trunc(x); }
function si(flag){ return String(flag||'').trim().toLowerCase() === 'si' || String(flag||'').trim().toLowerCase() === 's'; }
// Normalizes the 3-way "Situación Laboral" field to one of 'clasesPasivas' | 'ssocial' | 'interino'.
// Accepts either the internal UI value keys or the human-readable Spanish labels; anything
// unrecognized (including the old binary field's absence) defaults to 'ssocial', the most common
// modern regime.
function normSituacion(v){
  const s = String(v||'').trim().toLowerCase();
  if (s === 'clasespasivas' || s === 'clases pasivas' || s === 'funcionario clases pasivas') return 'clasesPasivas';
  if (s === 'interino' || s === 'laboral' || s === 'interino o laboral') return 'interino';
  return 'ssocial';
}

// generic "standard 16-community" sexenio staircase: tiers use INT(anios/6); "sin" only fires
// below the first tier (k===0). Corrected 2026-09-19 at the user's request for Cantabria (the only
// community with a nonzero sexenio.sin=35,77€ — every other community has sin:0, so this change is
// a no-op for them): the ORIGINAL master Excel additively kept "sin sexenio" in the total even once
// real sexenio tiers (s1, s2, ...) had accrued (source formula literally fires whenever
// INT(anios/3)<6, i.e. any años<18, regardless of the separate INT(anios/6) tier check) — verified
// against ground_truth_fixture.json (anios=8/14 cases previously matched that inherited quirk to the
// cent). The user confirmed Cantabria's real payroll does NOT do this: once a sexenio tier applies,
// "sin sexenio" stops being paid. This intentionally diverges validate.js for Cantabria at anios 6-17
// (case3/case4), the same kind of deliberate correction already applied to La Rioja elsewhere.
// sinPersists (2026-09-22, País Vasco): the one genuine exception to the Cantabria correction above —
// País Vasco's "sin sexenio" is not a placeholder for "no sexenio yet", it's a real, unconditional
// capitalización (2º y 3º sexenio, paid flat from day one regardless of años de servicio) that must
// keep being paid ON TOP of the ladder once real tramos accrue, not replaced by it. Every other
// comunidad omits this 3rd argument (default false), so their "sin" keeps the Cantabria-corrected
// cutoff-at-first-tier behavior untouched.
function sexenioStandard(anios, t, sinPersists){
  const k = trunc(anios/6);
  const floor = sinPersists ? t.sin : 0;
  if (k > 0 && k < 2) return floor + t.s1;
  if (k > 1 && k < 3) return floor + t.s1+t.s2;
  if (k > 2 && k < 4) return floor + t.s1+t.s2+t.s3;
  if (k > 3 && k < 5) return floor + t.s1+t.s2+t.s3+t.s4;
  if (k > 4) return floor + t.s1+t.s2+t.s3+t.s4+t.s5;
  return t.sin;
}

// ============================================================================
// UNA NÓMINA ES UNA LISTA DE CONCEPTOS. Cada comunidad define conceptos() y escribe cada uno UNA vez:
// lo que se cobra en cada una de las 12 mensualidades (`monthly`) y en cada una de las 2 pagas extra
// (`extra`). El mes, la paga extra y el año salen de sumar esa lista, en computeCommunity().
//   linea(nombre, mes, extra)   importe distinto en el mes y en la extra
//   entera(nombre, importe)     lo mismo en las 14 pagas
//   soloMes(nombre, importe)    no va en la paga extra
//   soloExtra(nombre, importe)  solo en la paga extra
// ============================================================================
function linea(label, mes, extra, extraLabel){
  const l = { label, monthly: mes || 0, extra: extra || 0 };
  if (extraLabel) l.extraLabel = extraLabel;
  return l;
}
function entera(label, importe){ return linea(label, importe, importe); }
function soloMes(label, importe){ return linea(label, importe, 0); }
function soloExtra(label, importe){ return linea(label, 0, importe); }
// El importe de la columna idx si la opción del perfil está activada; 0 si no, o si el concepto no existe.
function importeSi(tabla, idx, opcion){ return (tabla && si(opcion)) ? (tabla[idx] || 0) : 0; }
// Las dos vistas de una nómina que usa la pantalla.
function lineasDelMes(items){ return (items || []).filter(l => Math.abs(l.monthly) >= 0.005); }
function lineasDeLaExtra(items){
  return (items || []).filter(l => Math.abs(l.extra) >= 0.005).map(l => ({ label: l.extraLabel || l.label, monthly: l.extra }));
}

function arr9(v0,v1,v2,v3,v4,v5,v6,v7,v8){ return [v0,v1,v2,v3,v4,v5,v6,v7,v8]; }
function flat(F,rest){ return [F,rest,rest,rest,rest,rest,rest,rest,rest]; } // F literal, rest same
function fill(v){ return [v,v,v,v,v,v,v,v,v]; }
function onlyF(v){ return [v,0,0,0,0,0,0,0,0]; }

// ----------------------------------------------------------------------------
// CARGO DIRECTIVO lookup matrices (Nómina mensual!row29 INDEX/MATCH per community).
// Filled in as extraction completes; "Sin cargo" is always 0 so defaults are correct
// even before every matrix is populated. Structure: { A1:{tipo:{cargo:valor}}, A2:{...} }
// ----------------------------------------------------------------------------
const CARGOS = ['Sin cargo','Dirección','Vicedirección','Jefatura de Estudios','Jefatura de Estudios Adjunta','Secretaría'];
const TIPOS = ['A','B','C','D','E','F'];
function emptyCargoTable(){
  const mk = () => { const o={}; TIPOS.forEach(t=>{ o[t]={}; CARGOS.forEach(c=>o[t][c]=0); }); return o; };
  return { A1: mk(), A2: mk() };
}
const CARGO_TABLE = {}; // community -> table; populated below via setCargoTable() once data lands

// A few comunidades (so far, Castilla-La Mancha) publish a THIRD cargo-directivo table for Colegios
// Rurales Agrupados (CRA) alongside the usual CEIP/IES ones — same row order as CARGO_RAW.

const CARGO_ERROR = '__EXCEL_ERROR__'; // sentinel: original workbook itself errors (#REF!/#VALOR!) for this combo
// Per-cell custom message for a CARGO_ERROR sentinel, keyed 'community|grupo|tipo|cargo'; falls back
// to a generic message in computeCommunity() when no entry exists here.
const CARGO_ERROR_MESSAGES = {};

// Raw cargo-directivo matrices extracted verbatim from Retribuciones!Q..AA per community.
// Row order A..F (tipo de centro); each row = [SinCargo, Direccion, Vicedireccion, JefaturaEstudios, Secretaria]

// Corrected 2026-09-19: this app used to force a CARGO_ERROR for Cantabria's grupo A2 whenever tipo
// de centro !== 'A', on the theory that the "Nómina mensual" sheet's own live MATCH/INDEX formula for
// cargo directivo restricts its lookup range to a single row (Q197:Q197 / R197:V197) and therefore
// errors for any other tipo. Re-checked directly against the "Retribuciones" sheet (rows 195-202,
// columns Q-V): that sheet's OWN cargo-directivo table — the one this app's CARGO_RAW actually reads,
// and the one the validated ANNUAL formula uses — has complete, real, non-error numbers for every
// tipo A-F (a normal descending-by-school-size progression: 946.47/858.75/620.01/458.52/279.67/
// 120.73 €). The #REF!/#N/A only ever affected a separate, narrower lookup formula on the "Nómina
// mensual" sheet, which this app's engine never reads from at all (it always computes cargoAmt from
// the Retribuciones-sourced CARGO_RAW table). Forcing an error here was therefore over-cautious, not
// a defect in the underlying data — removed; Cantabria's A2 tipos B-F now return their real values.
// Cada ficha registra aquí su tabla de cargo directivo: filas por tipo de centro (A a F) y, en cada fila,
// un importe por cargo en el orden de CARGOS. `cra` es la tabla de Centros Rurales Agrupados, si la hay.
function cargosDirectivos(comunidad, tablas, cra){
  const t = emptyCargoTable();
  ['A2','A1'].forEach(grp=>{
    TIPOS.forEach((tipo,i)=>{
      CARGOS.forEach((cargo,j)=>{ t[grp][tipo][cargo] = tablas[grp][i][j]; });
    });
  });
  if (cra){
    t.CRA = {};
    TIPOS.forEach((tipo,i)=>{ t.CRA[tipo] = {}; CARGOS.forEach((cargo,j)=>{ t.CRA[tipo][cargo] = cra[i][j]; }); });
  }
  CARGO_TABLE[comunidad] = t;
}

// ============================================================================
// GENERIC (Ministerio de Educación) DATA
// Six fields — sueldoBase, extraSueldoBase, trienios, extraTrienio, muface, clasesPasivas — are set
// nationally and shared by every community unless that community's own `overrides` object supplies
// a different array for a given field (currently only Navarra, for `sueldoBase`). `genericFields`
// on a community definition lists which of these six fields actually apply to it structurally
// (all six for every community except Navarra, which has no extraSueldoBase/trienios/extraTrienio
// concept at all — see its calc()); defaults to GENERIC_FIELDS when not specified.
// ============================================================================
// "destino" joined the Ministry-generic fields 2026-09-19, at the user's request: 11 of the 18
// comunidades already shared the exact same "Complemento de destino" figures (the unmodified
// Ministry scale) with no override of their own — unifying it here just makes that existing fact
// explicit and editable in one place. The comunidades that DO pay a different destino (currently
// Asturias, Canarias, Cantabria, País Vasco — Baleares and Cataluña were removed from this list on
// 2026-09-20 once their real figures turned out to match GENERIC_DATA.destino exactly) keep their
// real figures via `overrides.destino` on their own definitions below — same numbers as before, now
// represented as a "valor propio" override instead of a hardcoded array. Navarra has no destino
// concept at all and is intentionally excluded via its own narrower `genericFields` list.
// Orden de visualización fijado 2026-09-22 a petición del usuario: sueldo base, destino, trienios,
// luego sus dos versiones "paga extra" juntas, y las deducciones (MUFACE/clases pasivas) al final —
// mismo orden en el Ministerio y en "Datos genéricos" de cada comunidad (ambos leen este mismo array).
const GENERIC_FIELDS = ['sueldoBase','destino','trienios','extraSueldoBase','extraTrienio','muface','clasesPasivas'];
const GENERIC_DATA = {
  sueldoBase:      arr9(1199.52,1199.52,1199.52,1387.24,1387.24,1387.24,1387.24,1387.24,1387.24),
  extraSueldoBase: arr9(874.83,874.83,874.83,856.05,856.05,856.05,856.05,856.05,856.05),
  trienios:        arr9(43.54,43.54,43.54,53.39,53.39,53.39,53.39,53.39,53.39),
  extraTrienio:    arr9(31.74,31.74,31.74,32.96,32.96,32.96,32.96,32.96,32.96),
  destino:         arr9(592.11,729.14,729.14,729.14,729.14,729.14,729.14,873.38,873.38),
  muface:          arr9(-40.68,-40.68,-40.68,-51.68,-51.68,-51.68,-51.68,-51.68,-51.68),
  clasesPasivas:   arr9(92.9,92.9,92.9,118.04,118.04,118.04,118.04,118.04,118.04)
};

// Social Security contribution rates (worker's share) used by computeNational() below — kept as a
// mutable object (not inline literals) so the admin UI can expose them as editable Ministry fields.
// Values are fractions (0.047 = 4,70%), not percentages.
const SS_RATES = {
  contingenciasGeneral: 0.047,   // Contingencias Comunes — Funcionario Seguridad Social e Interino/Laboral
  contingenciasSSocial: 0.0445,  // Contingencias Comunes — tipo reducido, "Funcionario Seguridad Social"
  desempleo: 0.0155,             // Solo Interino/Laboral (sustituciones)
  formacionProfesional: 0.001,   // Solo Interino/Laboral
  mei: 0.0015                    // Funcionario Seguridad Social e Interino/Laboral (no Clases Pasivas)
};

// ============================================================================
// COMMUNITY DEFINITIONS
// Each: { salaryData: {...9-value arrays...}, rules: {...editable magic numbers...},
//         overrides: {field: [9 values]} (per-community overrides of GENERIC_DATA fields),
//         genericFields: [...] (optional; which GENERIC_FIELDS this community structurally has),
//         calc(anios, flags, cargoDirectivoAmount) => annual gross }
// flags = { maestroESO, tutor, islaNoCapitalina, funcionario, islaBaleares }
// ============================================================================
const COMUNIDADES = {};

// ============================================================================
// GENERIC DATA resolution: merges GENERIC_DATA with each community's own `overrides` into that
// community's live `salaryData` object, in place, for the six shared fields. Called once at load
// time (below) and again by the admin UI (via setOverride / a direct GENERIC_DATA edit) whenever
// generic values or overrides change, so def.salaryData stays the single source of truth that
// calc()/computeCommunity() already read from — no parallel state, no changes to calc() itself.
// ============================================================================
// Las notas de las fichas no copian importes: escriben {campo.columna} y se rellena con el dato de la
// ficha, así no se quedan atrasadas. Ejemplo: "{jefeInspeccion.8} €". Si el dato no existe, el texto se
// deja tal cual y la comprobación falla.
function textoFicha(community, texto){
  const datos = (COMUNIDADES[community] || {}).salaryData || {};
  return String(texto).replace(/\{([A-Za-z]+)\.(\w+)\}/g, (todo, campo, columna) => {
    const v = datos[campo] ? datos[campo][columna] : undefined;
    if (typeof v !== 'number') return todo;
    const [entero, decimales] = v.toFixed(2).split('.');
    return entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + decimales;
  });
}
function resolveSalaryData(community){
  const def = COMUNIDADES[community];
  if (!def) return;
  const overrides = def.overrides || {};
  const fields = def.genericFields || GENERIC_FIELDS;
  fields.forEach(f => {
    def.salaryData[f] = (overrides[f] || GENERIC_DATA[f]).slice();
  });
}
function resolveAllSalaryData(){
  for (const community of Object.keys(COMUNIDADES)) resolveSalaryData(community);
}
// field must be one of GENERIC_FIELDS and applicable to the community (see genericFields above).
function getOverride(community, field){
  const def = COMUNIDADES[community];
  if (!def || !def.overrides) return null;
  return def.overrides[field] || null;
}
function setOverride(community, field, arrayOrNull){
  const def = COMUNIDADES[community];
  if (!def) return;
  if (!def.overrides) def.overrides = {};
  if (arrayOrNull){
    def.overrides[field] = arrayOrNull.slice();
  } else {
    delete def.overrides[field];
  }
  resolveSalaryData(community);
}
function setGenericData(field, array){
  GENERIC_DATA[field] = array.slice();
  resolveAllSalaryData();
}

// ---------- Generic "standard" community factory (Cantabria, CLM, CyL, Cataluña, Extremadura,
//            Madrid, Valencia, País Vasco share this skeleton) ----------
function makeStandard(sd, opts){
  opts = opts||{};
  return {
    overrides: opts.overrides||{},
    salaryData: sd,
    rules: opts.rules||{},
    conceptos(idx, anios, flags, cargo, d){
      const b = trunc(anios/3);
      const sexTable = (opts.s5ExcludeIdx && opts.s5ExcludeIdx.includes(idx))
        ? { ...d.sexenio, s5: 0 } : d.sexenio;
      const tutoria = d.tutoria && (opts.tutorAlwaysOn || si(flags.tutor)) ? d.tutoria[idx] : 0;
      const mejora = d.complementoMejora && (opts.complementoMejoraAlwaysOn || si(flags.carreraGeneral)) ? d.complementoMejora[idx] : 0;
      const eso = importeSi(d.adicionalESO, idx, flags.maestroESO);
      // Cada comunidad decide con sus opciones qué conceptos entran en las dos pagas extra.
      const segun = (enExtra, label, mes) => enExtra ? entera(label, mes) : soloMes(label, mes);
      return [
        linea('Sueldo base', d.sueldoBase[idx], d.extraSueldoBase[idx]),
        linea('Trienios', d.trienios[idx]*b, d.extraTrienio[idx]*b),
        entera('Complemento de destino', d.destino[idx]),
        entera('Complemento específico (general o básico)', d.especifico[idx]),
        entera('Complemento específico singular', d.complementoCargoInspector ? d.complementoCargoInspector[idx] : 0),
        entera('Complemento específico autonómico', d.especificoAutonomico ? d.especificoAutonomico[idx] : 0),
        entera('Cargo directivo', cargo),
        segun(opts.adicionalESOInExtra, 'Adicional Maestro ESO', eso),
        entera('Sexenios', sexenioStandard(anios, sexTable, opts.sexenioSinPersists)),
        segun(opts.tutoriaInExtra, 'Tutoría', tutoria),
        segun(opts.complementoMejoraInExtra, opts.complementoMejoraLabel || 'Complemento de mejora', mejora),
        entera('Jefe de departamento / coordinación', importeSi(d.jefeDepartamento, idx, flags.jefeDepartamento)),
        entera('Director de Equipo de Orientación Educativa (EOEP)', importeSi(d.directorEOEP, idx, flags.directorEOEP)),
        soloMes('Residencia (Vall d\'Aran)', importeSi(d.residenciaVallAran, idx, flags.vallAran)),
        soloExtra('Productividad', d.productividad ? d.productividad[idx] : 0),
      ];
    }
  };
}

// El incremento del jefe de inspección, que solo existe en la columna de Inspección.
function soloInspeccion(v){ return arr9(0,0,0,0,0,0,0,0,v); }
// Lo que cada comunidad enseña en Datos CCAA: fecha, notas, fuentes, procedencia, observaciones y dudas.
const FICHAS = {};

// ============================================================================
// FICHAS DE LAS COMUNIDADES (motor/ccaa/*.js). montar.js las coloca aquí.
// ============================================================================
// @fichas

// Un valor escrito en la ficha de una comunidad y distinto del que se va a usar significa que se ha
// olvidado ponerlo en `overrides`: se anota aquí y la comprobación (comprobar.js) falla.
const VALORES_IGNORADOS = [];
for (const [community, def] of Object.entries(COMUNIDADES)) {
  for (const f of (def.genericFields || GENERIC_FIELDS)) {
    const escrito = def.salaryData[f];
    const usado = (def.overrides || {})[f] || GENERIC_DATA[f];
    if (escrito && String(escrito) !== String(usado)) VALORES_IGNORADOS.push({ community, field: f, escrito, usado });
  }
}
resolveAllSalaryData();

// ============================================================================
// NATIONAL layer (Nómina mensual): MUFACE/SS split, monthly, líquido, comparisons
// ============================================================================
const COMUNIDAD_ORDER = ['Andalucía','Aragón','Asturias','Baleares (Islas)','Canarias','Cantabria',
  'Castilla La Mancha','Castilla y León','Cataluña','Extremadura','Galicia','La Rioja','Madrid',
  'Murcia','Valencia','Ceuta y Melilla','País Vasco','Navarra'];

// Una fila de tipo de centro "no existe" cuando todos sus cargos están a 0 — el propio dato de
// origen (p. ej. Baleares CEIP tipo A: sin colegios de ese tamaño en esa comunidad) en vez de un hueco
// real. Un CARGO_ERROR sigue contando como "existe" (el hueco es un error de fórmula del Excel
// original a mostrar tal cual, no un tamaño inexistente).
function tipoRowIsEmpty(table, tipo){
  return !table[tipo] || CARGOS.every(c => table[tipo][c] === 0);
}
// Busca el tipo de centro real más cercano al pedido, en distancia dentro de TIPOS ('A'..'F'),
// probando primero el tamaño inmediatamente más pequeño (2026-09-23/24, a petición del usuario:
// "Baleares no tiene colegios tipo A. Cuando pase esto, busca el más cercano que tenga, en este caso
// pone el sueldo del B" — "cámbialo en todos los lados, es así, olvídate del Excel": aplicado en el
// propio motor, no solo en un cálculo puntual, para que Su nómina/Compara Nómina/Análisis lo reflejen
// todos por igual, aunque eso signifique apartarse del 0€ que el Excel original devolvía para un
// tamaño de centro que esa comunidad simplemente no tiene).
function nearestAvailableTipo(table, tipoCentro){
  const i0 = TIPOS.indexOf(tipoCentro);
  if (i0 === -1) return tipoCentro;
  for (let d = 1; d < TIPOS.length; d++){
    const up = i0 + d, down = i0 - d;
    if (up < TIPOS.length && !tipoRowIsEmpty(table, TIPOS[up])) return TIPOS[up];
    if (down >= 0 && !tipoRowIsEmpty(table, TIPOS[down])) return TIPOS[down];
  }
  return tipoCentro;
}
function getCargoAmount(community, groupAG, tipoCentro, cargo){
  const t = CARGO_TABLE[community];
  if (!t) return 0;
  const table = t[groupAG];
  if (!table) return 0;
  const tipo = tipoRowIsEmpty(table, tipoCentro) ? nearestAvailableTipo(table, tipoCentro) : tipoCentro;
  if (!table[tipo]) return 0;
  const v = table[tipo][cargo];
  if (v === CARGO_ERROR) return CARGO_ERROR;
  return (typeof v === 'number') ? v : 0;
}
function setCargoTable(community, groupAG, tipoCentro, cargo, value){
  if (!CARGO_TABLE[community]) CARGO_TABLE[community] = emptyCargoTable();
  CARGO_TABLE[community][groupAG][tipoCentro][cargo] = value;
}

// Complementos singulares por cargo — regla común a TODAS las comunidades (2026-09-22, indicada por el
// usuario): el Complemento de cargo de Inspector, el Cargo directivo (Dirección/Jefatura/Secretaría...), el
// Jefe de departamento/coordinación y (2026-10-01, misma regla aplicada al nuevo complemento) la Dirección
// de Equipo de Orientación Educativa y Psicopedagógica (EOEP) NO se solapan; solo se cobra el de mayor
// importe — nadie dirige un centro, un departamento Y un EOEP de zona a la vez. Se aplica aquí, de forma
// central, en vez de en cada calc(): devuelve el cargoAmt efectivo, las banderas de jefe de departamento y
// de director de EOEP a usar, y una copia de salaryData con el complemento de Inspector a 0 si pierde. En
// caso de empate se conserva primero el cargo directivo, luego el de Inspector, luego el jefe de dpto. y
// por último el director de EOEP (no cambia el total, solo cuál se muestra). No cubre los "singulares" con
// otro nombre de campo (p. ej. Murcia `especificoSingular`, que forma parte de su específico y no es un
// complemento de cargo).
function resolveSingulares(def, idx, jefeFlag, cargoAmt, eoepFlag){
  const d = def.salaryData;
  const jefeAmt = (d.jefeDepartamento && si(jefeFlag)) ? (d.jefeDepartamento[idx] || 0) : 0;
  const inspAmt = d.complementoCargoInspector ? (d.complementoCargoInspector[idx] || 0) : 0;
  const eoepAmt = (d.directorEOEP && si(eoepFlag)) ? (d.directorEOEP[idx] || 0) : 0;
  const cargo = cargoAmt || 0;
  const max = Math.max(cargo, jefeAmt, inspAmt, eoepAmt);
  const keep = cargo >= max ? 'cargo' : (inspAmt >= max ? 'inspector' : (jefeAmt >= max ? 'jefe' : 'eoep'));
  const dropInsp = inspAmt > 0 && keep !== 'inspector';
  return {
    cargoAmt: keep === 'cargo' ? cargoAmt : 0,
    jefeFlag: (jefeAmt > 0 && keep !== 'jefe') ? 'NO' : jefeFlag,
    eoepFlag: (eoepAmt > 0 && keep !== 'eoep') ? 'NO' : eoepFlag,
    sd: dropInsp ? Object.assign({}, d, { complementoCargoInspector: d.complementoCargoInspector.map(() => 0) }) : d,
    keep
  };
}
// Jefe de inspección (2026-11-09, a petición del usuario): cargo propio del cuerpo de Inspección (510), que se elige
// en el selector de Cargo directivo. El importe de cada comunidad es el INCREMENTO mensual sobre lo que cobra un
// inspector sin cargo (ver JEFE_INSPECCION_DATA al final del motor) y se paga en 14 pagas. Solo cuenta para el cuerpo 510.
const JEFE_INSPECCION = 'Jefe de inspección';
function jefeInspeccionAmount(def, idx, profile){
  if (idx !== 8 || !profile || profile.cargoDirectivo !== JEFE_INSPECCION) return 0;
  const a = def.salaryData && def.salaryData.jefeInspeccion;
  return (a && a[idx]) || 0;
}
// Pagas extra del jefe de inspección respecto a la mensualidad: Aragón (def.rules.reduccionPagaExtra, 0,9), Murcia (solo 12
// pagas) y Canarias (el específico va al 78 % y el destino completo). Cada ficha lo declara en `jefeInspeccionExtra`.

function jefeInspeccionExtraFactor(community, def){
  if (def.jefeInspeccionExtra !== undefined) return def.jefeInspeccionExtra;
  const f = def.rules && def.rules.reduccionPagaExtra;
  return (typeof f === 'number') ? f : 1;
}
// Tipo de jornada (2026-11-04, a petición del usuario): "completa" (por defecto), 2/3, 1/2 o 1/3. Todos los
// conceptos de la nómina (sueldo, complementos, trienios, sexenios, pagas extra, cargos) y las cuotas de
// MUFACE y Derechos Pasivos se multiplican por el mismo factor. Un perfil sin `jornada` cuenta como completa.
const JORNADA_FACTOR = { 'completa': 1, '2/3': 2/3, '1/2': 1/2, '1/3': 1/3 };
function jornadaFactor(profile){
  const k = profile && profile.jornada !== undefined ? JORNADA_FACTOR[profile.jornada] : 1;
  return (typeof k === 'number') ? k : 1;
}
function scaleItems(items, k){
  if (k === 1) return items;
  return items.map(it => Object.assign({}, it, { monthly: it.monthly * k, extra: it.extra * k }));
}
// Baleares' calc() reads flags.funcionario==='carrera' to gate its seniority-scaled autonomous
// complement — a structurally different concept from the national 3-way "Situación Laboral" field
// (it means "not an interino/prácticas hire"). Anything other than Interino/Laboral counts as "carrera".
function buildFlags(profile){
  const situFlag = normSituacion(profile.situacionLaboral);
  // Inspección (idx 8) no puede ser tutor/a, jefe/a de departamento, director/a de EOEP ni maestro/a de 1º-2º
  // de ESO: esos interruptores no le suman nada (antes, en comunidades sin complemento de cargo de Inspector
  // como Asturias o Murcia, un Inspector con "Jefe de departamento" activado cobraba +83€/+148€ al mes).
  if (cuerpoIndex(profile.cuerpo) === 8){
    profile = Object.assign({}, profile, { tutor:'NO', jefeDepartamento:'NO', directorEOEP:'NO', maestroESO:'NO' });
  }
  return {
    maestroESO: profile.maestroESO, tutor: profile.tutor,
    islaNoCapitalina: profile.islaNoCapitalina, funcionario: situFlag === 'interino' ? 'interino' : 'carrera',
    islaBaleares: profile.islaBaleares, vallAran: profile.vallAran, jefeDepartamento: profile.jefeDepartamento,
    carreraGeneral: profile.carreraGeneral, directorEOEP: profile.directorEOEP,
    // 598-PESSFP is normally a pure alias onto idx1 (591/596's data slot, see CUERPO_ALIASES above),
    // but Galicia's "Complemento de profesor de FP" is a genuine exception: it applies to 591 only,
    // not to 598 despite sharing the same idx — see Galicia's calc().
    is598: profile.cuerpo === CUERPO_598_LABEL
  };
}
// La nómina de una comunidad para un perfil. Es el único sitio donde salen los totales:
//   mes = suma de lo mensual · paga extra = suma de lo de cada extra · año = 12 meses + 2 extras.
function computeCommunity(community, profile){
  const def = COMUNIDADES[community];
  if (!def) throw new Error('Unknown community '+community);
  const idx = cuerpoIndex(profile.cuerpo);
  const grp = resolveCargoGroup(community, idx, profile.tablaCargo);
  const cargoAmtRaw = getCargoAmount(community, grp, profile.tipoCentro, profile.cargoDirectivo);
  if (cargoAmtRaw === CARGO_ERROR){
    const key = `${community}|${grp}|${profile.tipoCentro}|${profile.cargoDirectivo}`;
    const message = CARGO_ERROR_MESSAGES[key] ||
      'Dato no disponible en el Excel original (error de fórmula heredado) para esta combinación de tipo de centro y cargo directivo en ' + community + '.';
    return { error: true, message };
  }
  // El cuerpo de Inspección no cobra cargo directivo; su jefatura va aparte, más abajo.
  const cargoAmt = (idx === 8) ? 0 : cargoAmtRaw;
  const flags = buildFlags(profile);
  const sing = resolveSingulares(def, idx, flags.jefeDepartamento, cargoAmt, flags.directorEOEP);
  flags.jefeDepartamento = sing.jefeFlag;
  flags.directorEOEP = sing.eoepFlag;
  let items = def.conceptos(idx, profile.anios, flags, sing.cargoAmt || 0, sing.sd, def.rules)
    .filter(l => l.monthly || l.extra);
  const jefeInsp = jefeInspeccionAmount(def, idx, profile);
  if (jefeInsp > 0) items.push(linea(JEFE_INSPECCION, jefeInsp, jefeInsp * jefeInspeccionExtraFactor(community, def)));
  const k = jornadaFactor(profile);
  items = scaleItems(items, k);
  const mensualBruto = items.reduce((s, l) => s + l.monthly, 0);
  const pagaExtraTotal = items.reduce((s, l) => s + l.extra, 0);
  const annual = mensualBruto * 12 + pagaExtraTotal * 2;
  return { annual, mensualBruto, pagaExtraTotal, items,
    muface: def.salaryData.muface[idx] * k, clasesPasivas: def.salaryData.clasesPasivas[idx] * k };
}

// National MUFACE/Derechos Pasivos/Seguridad Social + IRPF + líquido, uniform across all 18
// communities. Extracted cell-by-cell from the real individual payslip file "Nómina La Rioja
// (Enero 2026).xlsx" (a national civil-service payroll rule, not La-Rioja-specific — applied
// uniformly here exactly like MUFACE/Derechos Pasivos already are):
//   F15 Cuotas Muface                        = 0 si Interino/Laboral; si no, la cuota MUFACE de la
//                                               comunidad (la pagan tanto Clases Pasivas como S.Social)
//   F16 Derechos Pasivos                     = 0 salvo Situación = Clases Pasivas, entonces la cifra
//                                               de Derechos Pasivos/Clases Pasivas de la comunidad
//   F17 Cotización SS Contingencias Comunes  = 0 si Clases Pasivas; 4,45% de la base mensual si
//                                               S.Social; 4,7% de la base mensual si Interino/Laboral
//   F18 Cotización SS Desempleo y FP         = 0 salvo Interino/Laboral, entonces 1,65% de la base
//   F20 Cotización M.E.I.                    = 0 si Clases Pasivas; 0,15% de la base si S.Social o
//                                               Interino/Laboral
// "base mensual" reuses the exact same annual/12 base the old binary interino branch already used.
function computeNational(community, profile, today, wantItems){
  const r = computeCommunity(community, profile);
  if (r.error) return r;
  const { annual, muface, clasesPasivas, items, pagaExtraTotal } = r;
  const situ = normSituacion(profile.situacionLaboral);
  const pagaExtra = si(profile.pagaExtra);
  const baseCotizSS = annual/12;
  const cuotasMuface = (situ === 'interino') ? 0 : (pagaExtra ? 2*muface : muface);
  const derechosPasivos = (situ === 'clasesPasivas') ? (pagaExtra ? -2*clasesPasivas : -clasesPasivas) : 0;
  // Tipos oficiales de cotización 2026 (BOE, Orden PJC/297/2026, de 30 de marzo, "de cotización a la
  // Seguridad Social... para el ejercicio 2026") — verificados 2026-09-19, sustituyen a los tipos
  // aproximados heredados del Excel maestro (que usaba un 4,82% sin separar Contingencias de MEI, y
  // 1,55% de Desempleo, que es el tipo de contrato INDEFINIDO en vez del temporal que corresponde a
  // un interino docente):
  //  - Contingencias Comunes, cuota obrera Régimen General: 4,70% — igual para "Funcionario Seguridad
  //    Social" e "Interino o Laboral". No existe un tipo reducido oficial verificado específico para
  //    el colectivo MUFACE-Seguridad-Social (funcionario MUFACE que cotiza a la Seguridad Social para
  //    pensiones en vez de Clases Pasivas): su protección por pensiones es la del Régimen General, así
  //    que se le aplica el mismo 4,70% que a cualquier otro trabajador de ese régimen.
  //  - MEI (Mecanismo de Equidad Intergeneracional): 0,15% — aplica a Funcionario S.Social e Interino,
  //    no a Clases Pasivas (su pensión no depende de la Seguridad Social).
  //  - Desempleo: 1,60% — tipo de CONTRATO TEMPORAL (el que corresponde a un interino docente), no el
  //    1,55% de contrato indefinido que usaba el Excel maestro. Solo Interino/Laboral.
  //  - Formación Profesional: 0,10% — sin cambios respecto al Excel maestro (ya era el tipo oficial
  //    correcto). Solo Interino/Laboral.
  // Corregido 2026-09-19: para "Funcionario Seguridad Social" (MUFACE + RGSS a efectos de pensión,
  // NO Clases Pasivas), el tipo de Contingencias Comunes NO es el general del Régimen General (4,70%):
  // verificado por el usuario (4,45%, pendiente de confirmación oficial final) y corroborado por fuentes
  // independientes (guías sindicales/gestorías citan 4,476%–4,51% para funcionariado docente de RGSS
  // post-2011, todas en ese rango) — se usa 4,45% a falta de confirmación oficial más precisa. Para
  // Desempleo, el usuario confirma que las SUSTITUCIONES (el tipo de contrato temporal habitual de un
  // interino docente) cotizan al 1,55%, no al 1,60% general de contrato temporal.
  const cotizContingencias = (situ === 'clasesPasivas') ? 0
    : (situ === 'ssocial') ? -baseCotizSS*SS_RATES.contingenciasSSocial
    : -baseCotizSS*SS_RATES.contingenciasGeneral;
  const cotizDesempleo = (situ === 'interino') ? -baseCotizSS*SS_RATES.desempleo : 0;
  const cotizFP = (situ === 'interino') ? -baseCotizSS*SS_RATES.formacionProfesional : 0;
  const cotizMei = (situ === 'clasesPasivas') ? 0 : -baseCotizSS*SS_RATES.mei;
  // SUELDO BRUTO MENSUAL: ordinary monthly gross, plus (when "Nómina con Paga Extraordinaria" is
  // "SI") the extra payment for that month — matching the real Excel's monthly display, which is
  // NOT simply annual/12 (verified against expected_monthly in ground_truth_fixture.json).
  const mensualBruto = r.mensualBruto + (pagaExtra ? pagaExtraTotal : 0);
  const irpfPct = (typeof profile.irpf === 'number') ? profile.irpf : 0.24;
  const retencionIRPF = -mensualBruto*irpfPct;
  const totalGastos = cuotasMuface+derechosPasivos+cotizContingencias+cotizDesempleo+cotizFP+cotizMei+retencionIRPF;
  const liquido = mensualBruto + totalGastos;
  return { annual, mensualBruto, pagaExtraTotal, liquido, muface, clasesPasivas,
    cuotasMuface, derechosPasivos, cotizContingencias, cotizDesempleo, cotizFP, cotizMei,
    retencionIRPF, items: wantItems ? items : undefined };
}

function computeAll(profile, today, wantItems){
  const out = {};
  for (const c of COMUNIDAD_ORDER) out[c] = computeNational(c, profile, today, wantItems);
  return out;
}

// ---------- JEFE DE INSPECCIÓN ----------
// Incremento mensual (14 pagas) sobre el inspector sin cargo, por comunidad. 0 = sin importe documentado.

global.SalaryEngine = {
  CUERPOS, CUERPO_ORDER: CUERPOS, CUERPO_SELECT_OPTIONS, CUERPO_ALIASES, CUERPO_598_LABEL, CUERPO_598_SHORT, COMUNIDADES, COMUNIDAD_ORDER, CARGOS, TIPOS,
  CARGO_TABLE, setCargoTable, getCargoAmount, emptyCargoTable,
  groupOf, cuerpoIndex, computeCommunity, computeNational, computeAll, normSituacion, resolveSingulares,
  buildFlags, lineasDelMes, lineasDeLaExtra, jornadaFactor, JEFE_INSPECCION,
  GENERIC_DATA, GENERIC_FIELDS, SS_RATES, getOverride, setOverride, setGenericData,
  resolveSalaryData, resolveAllSalaryData, recalcMadridCargoDirectivo, VALORES_IGNORADOS, FICHAS, textoFicha
};
if (typeof module !== 'undefined') module.exports = global.SalaryEngine;

})(typeof window !== 'undefined' ? window : global);
