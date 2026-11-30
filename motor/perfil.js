// ============================================================================
// EL PERFIL DEL DOCENTE
// Todo lo que se elige en "Situación profesional" está definido aquí: valores de partida, valores
// válidos, qué opciones cuentan en cada caso y cómo se escribe un perfil para guardarlo, enviarlo en un
// enlace o contarlo en un texto. Cada comunidad declara en su ficha sus opciones propias
// (`opcionesPropias`: isla, Vall d'Aran); en las demás comunidades no cuentan.
// ============================================================================
const PERFIL_BASE = Object.freeze({
  cuerpo: '590-Profesores Enseñanza Secundaria', situacionLaboral: 'interino', jornada: 'completa', anios: 12, irpf: 0.215,
  comunidadRef: 'La Rioja', cargoDirectivo: 'Sin cargo', tablaCargo: 'A1', tipoCentro: 'A',
  carreraGeneral: 'NO', jefeDepartamento: 'NO', tutor: 'NO', maestroESO: 'NO', directorEOEP: 'NO', pagaExtra: 'NO',
  islaNoCapitalina: 'NO', islaBaleares: 'Mallorca', vallAran: 'NO'
});
const SITUACIONES = { clasesPasivas: 'Funcionario Clases Pasivas', ssocial: 'Funcionario Seguridad Social', interino: 'Interino o Laboral' };
const TABLAS_CARGO = { A2: 'CEIP (Infantil/Primaria)', A1: 'IES (Secundaria)', CRA: 'CRA (Colegios Rurales Agrupados)' };
// Interruptores, en el orden en que se cuentan, con su nombre en pantalla.
const INTERRUPTORES = {
  carreraGeneral: 'Carrera profesional', jefeDepartamento: 'Jefe de departamento', tutor: 'Tutor', maestroESO: 'Maestro ESO',
  directorEOEP: 'Director de EOEP', islaNoCapitalina: 'Isla no capitalina', vallAran: "Vall d'Aran", pagaExtra: 'Mes con paga extra'
};
// El cuerpo de Inspección no cobra estos complementos de docente.
const SOLO_DOCENTES = ['jefeDepartamento', 'tutor', 'maestroESO', 'directorEOEP'];
// Valor que tiene una opción propia donde no cuenta.
const OPCIONES_DE_COMUNIDAD = { islaNoCapitalina: 'NO', islaBaleares: 'Mallorca', vallAran: 'NO' };

function opcionesPropias(comunidad){ return (FICHAS[comunidad] || {}).opcionesPropias || []; }
function cargosPosibles(cuerpo){ return cuerpoIndex(cuerpo) === 8 ? ['Sin cargo', JEFE_INSPECCION] : CARGOS; }
function islasPosibles(){ return Object.keys(COMUNIDADES['Baleares (Islas)'].rules.residencia); }

// El perfil que vale para calcular en una comunidad: sin las opciones que allí no cuentan.
function perfilEnComunidad(perfil, comunidad){
  const p = Object.assign({}, perfil);
  const propias = opcionesPropias(comunidad);
  for (const [opcion, neutro] of Object.entries(OPCIONES_DE_COMUNIDAD)) if (!propias.includes(opcion)) p[opcion] = neutro;
  if (cuerpoIndex(p.cuerpo) === 8) for (const opcion of SOLO_DOCENTES) p[opcion] = 'NO';
  return p;
}

// Un perfil completo y válido a partir de cualquier cosa (lo guardado, un enlace): lo que falta o no vale
// toma el valor de partida.
function normalizarPerfil(datos){
  const d = datos || {};
  const p = Object.assign({}, PERFIL_BASE);
  const elegir = (campo, validos) => { if (validos.includes(d[campo])) p[campo] = d[campo]; };
  elegir('cuerpo', CUERPO_SELECT_OPTIONS);
  elegir('situacionLaboral', Object.keys(SITUACIONES));
  elegir('jornada', Object.keys(JORNADA_FACTOR));
  elegir('comunidadRef', COMUNIDAD_ORDER);
  elegir('tablaCargo', Object.keys(TABLAS_CARGO));
  elegir('tipoCentro', TIPOS);
  elegir('islaBaleares', islasPosibles());
  for (const campo of Object.keys(INTERRUPTORES)) elegir(campo, ['SI', 'NO']);
  const numero = (campo, min, max, entero) => {
    const v = d[campo];
    if (typeof v === 'number' && isFinite(v)) p[campo] = Math.min(max, Math.max(min, entero ? Math.round(v) : v));
  };
  numero('anios', 0, 50, true);
  numero('irpf', 0, 0.6, false);
  p.cargoDirectivo = cargosPosibles(p.cuerpo).includes(d.cargoDirectivo) ? d.cargoDirectivo : 'Sin cargo';
  return p;
}

// ---- Escribir y leer un perfil en una línea ("com=la-rioja&cu=590&anios=12&jefe=1") ----------------
const CLAVES_ENLACE = {
  situacionLaboral: 'sit', jornada: 'jornada', irpf: 'irpf', cargoDirectivo: 'cargo', tablaCargo: 'tabla', tipoCentro: 'centro',
  islaBaleares: 'isla', carreraGeneral: 'carrera', jefeDepartamento: 'jefe', tutor: 'tutor', maestroESO: 'eso', directorEOEP: 'eoep',
  pagaExtra: 'extra', islaNoCapitalina: 'nocap', vallAran: 'aran'
};
function slugPerfil(texto){
  return String(texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
const codigoCuerpo = cuerpo => String(cuerpo).split('-')[0];

function codificarPerfil(perfil){
  const p = normalizarPerfil(perfil);
  const q = new URLSearchParams({ com: slugPerfil(p.comunidadRef), cu: codigoCuerpo(p.cuerpo), anios: String(p.anios) });
  for (const [campo, clave] of Object.entries(CLAVES_ENLACE)){
    if (p[campo] === PERFIL_BASE[campo]) continue;
    q.set(clave, campo in INTERRUPTORES ? (p[campo] === 'SI' ? '1' : '0') : campo === 'cargoDirectivo' ? slugPerfil(p[campo]) : String(p[campo]));
  }
  return q.toString();
}
// Devuelve null si el texto no es un perfil.
function decodificarPerfil(texto){
  const q = new URLSearchParams(String(texto || ''));
  if (!q.has('com') && !q.has('cu')) return null;
  const d = {
    comunidadRef: COMUNIDAD_ORDER.find(c => slugPerfil(c) === q.get('com')),
    cuerpo: CUERPO_SELECT_OPTIONS.find(c => codigoCuerpo(c) === q.get('cu'))
  };
  if (q.has('anios') && q.get('anios') !== '') d.anios = Number(q.get('anios'));
  for (const [campo, clave] of Object.entries(CLAVES_ENLACE)){
    if (!q.has(clave)) continue;
    const v = q.get(clave);
    if (campo in INTERRUPTORES) d[campo] = v === '1' ? 'SI' : 'NO';
    else if (campo === 'irpf') d[campo] = Number(v);
    else if (campo === 'cargoDirectivo') d[campo] = CARGOS.concat(JEFE_INSPECCION).find(c => slugPerfil(c) === v);
    else d[campo] = v;
  }
  return normalizarPerfil(d);
}

// ---- Contar un perfil con palabras -------------------------------------------------------------------
// Las opciones activadas que de verdad cuentan en la comunidad y el cuerpo elegidos.
function opcionesActivas(perfil){
  const p = perfilEnComunidad(perfil, perfil.comunidadRef);
  const lista = Object.entries(INTERRUPTORES).filter(([campo]) => p[campo] === 'SI').map(([, nombre]) => nombre);
  if (opcionesPropias(p.comunidadRef).includes('islaBaleares')) lista.push(p.islaBaleares);
  return lista;
}
// Una línea corta para la barra de perfil plegada.
function resumenPerfil(perfil){
  const partes = [perfil.comunidadRef, codigoCuerpo(perfil.cuerpo), `${perfil.anios} años`];
  if (perfil.jornada !== 'completa') partes.push(`jornada ${perfil.jornada}`);
  if (perfil.cargoDirectivo !== 'Sin cargo') partes.push(perfil.cargoDirectivo);
  const activas = opcionesActivas(perfil);
  if (activas.length) partes.push(activas.join(', '));
  return partes.join(' · ');
}
// El caso entero en texto, para pegarlo en un correo. `r` es el resultado de computeNational.
function textoDelCaso(perfil, r){
  const p = normalizarPerfil(perfil);
  const euros = v => importeEnTexto(v) + ' €';
  const filas = [
    `Nómina estimada en ${p.comunidadRef}`,
    `${p.cuerpo}, ${p.anios} años de servicio, ${SITUACIONES[p.situacionLaboral]}` + (p.jornada !== 'completa' ? `, jornada ${p.jornada}` : '')
  ];
  const extras = [];
  if (p.cargoDirectivo !== 'Sin cargo') extras.push(p.cargoDirectivo
    + (p.cargoDirectivo === JEFE_INSPECCION ? '' : ` (${TABLAS_CARGO[p.tablaCargo]}, tamaño ${p.tipoCentro})`));
  extras.push(...opcionesActivas(p));
  if (extras.length) filas.push(extras.join(', '));
  filas.push('',
    `Bruto anual: ${euros(r.annual)}`,
    `Bruto ${p.pagaExtra === 'SI' ? 'del mes con paga extra' : 'mensual'}: ${euros(r.mensualBruto)}`,
    `Líquido estimado de ese mes, con un ${String(+(p.irpf * 100).toFixed(2)).replace('.', ',')} % de IRPF: ${euros(r.liquido)}`,
    '', 'Cálculo orientativo de ANPE La Rioja con las tablas de 2026.');
  return filas.join('\n');
}
