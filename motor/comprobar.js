// La única comprobación de la app. Revisa el motor que va DENTRO de index.html, que es el que se publica.
//   node motor/comprobar.js              comprueba; sale con código 1 si algo falla
//   node motor/comprobar.js --aceptar    da por buenos los cambios de cifras y actualiza la referencia
//   node motor/comprobar.js --motor ruta/engine.js   comprueba otro archivo del motor (sin mirar index.html)
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');
const { motorParaApp, motorDeLaApp, rutaApp } = require('./montar.js');

const args = process.argv.slice(2);
const ACEPTAR = args.includes('--aceptar');
const rutaOtro = args.includes('--motor') ? args[args.indexOf('--motor') + 1] : null;
const rutaReferencia = path.join(__dirname, 'referencia.json');
const HOY = new Date('2026-12-01');

const findings = {};
const add = (k, m) => { (findings[k] = findings[k] || []).push(m); };

function cargar(codigo) {
  const m = { exports: {} };
  const g = {};
  new Function('module', 'window', 'global', codigo)(m, g, g);
  return m.exports.computeNational ? m.exports : g.SalaryEngine;
}

// ---------- 1. La app publicada lleva el motor actual y su código se puede leer ----------
let E;
if (rutaOtro) {
  E = cargar(fs.readFileSync(rutaOtro, 'utf8'));
} else {
  const html = fs.readFileSync(rutaApp, 'utf8');
  if (motorDeLaApp(html) !== motorParaApp(html)) add('App-sin-montar', 'index.html no lleva el motor actual: ejecuta "node motor/montar.js"');
  let n = 0;
  for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    n++;
    try { new vm.Script(m[1]); } catch (e) { add('App-con-error-de-código', `bloque de script ${n}: ${e.message}`); }
  }
  E = cargar(motorDeLaApp(html));
}

const CCAA = E.COMUNIDAD_ORDER;
const CUERPOS = E.CUERPO_SELECT_OPTIONS;
const CARGOS = E.CARGOS.slice(1);
const short = c => c.split('-')[0];
const base = { cuerpo: '590-Profesores Enseñanza Secundaria', situacionLaboral: 'ssocial', jornada: 'completa', anios: 12, maestroESO: 'NO', tutor: 'NO',
  jefeDepartamento: 'NO', directorEOEP: 'NO', carreraGeneral: 'NO', cargoDirectivo: 'Sin cargo', tipoCentro: 'A', tablaCargo: 'A1',
  islaNoCapitalina: 'NO', islaBaleares: 'Mallorca', vallAran: 'NO', pagaExtra: 'NO', irpf: 0.19 };
const P = o => ({ ...base, ...o });
const calc = (c, p, items) => { try { return E.computeNational(c, p, HOY, items); } catch (e) { return { error: true, message: String(e) }; } };
const suma = arr => arr.reduce((s, v) => s + v, 0);

// ---------- 2. Ningún valor escrito se pierde ----------
for (const v of (E.VALORES_IGNORADOS || [])) add('Valor-escrito-que-no-se-usa', `${v.community} | ${v.field}`);

for (const [c, f] of Object.entries(E.FICHAS || {})) for (const t of f.observaciones || []) {
  if (/\{[A-Za-z]+\.\w+\}/.test(E.textoFicha(c, t))) add('Nota-que-cita-un-dato-que-no-existe', `${c} | ${t.slice(0, 120)}`);
}
for (const c of CCAA) if (!(E.FICHAS || {})[c]) add('Comunidad-sin-ficha', c);

// ---------- 3. Cada nómina cuadra: año, mes, paga extra y sus líneas ----------
const SWITCHES_TODOS = { maestroESO: 'SI', tutor: 'SI', jefeDepartamento: 'SI', directorEOEP: 'SI', carreraGeneral: 'SI' };
const OPCIONES = [
  {}, { carreraGeneral: 'SI' }, SWITCHES_TODOS, { situacionLaboral: 'interino', carreraGeneral: 'SI' }, { jornada: '1/3', ...SWITCHES_TODOS },
  { islaNoCapitalina: 'SI' }, { islaBaleares: 'Ibiza' }, { islaBaleares: 'Menorca', islaNoCapitalina: 'SI' }, { islaBaleares: 'Formentera', ...SWITCHES_TODOS }, { vallAran: 'SI' },
];
const perfiles = [];
for (const cu of CUERPOS) {
  for (const anios of [0, 1, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 15, 18, 20, 24, 25, 26, 30, 33, 36, 40]) for (const o of OPCIONES) perfiles.push(P({ cuerpo: cu, anios, ...o }));
  const cargos = short(cu) === '510' ? [E.JEFE_INSPECCION] : CARGOS.filter(c => c !== E.JEFE_INSPECCION);
  for (const cargoDirectivo of cargos) for (const tipoCentro of E.TIPOS) for (const tablaCargo of ['A1', 'A2']) for (const anios of [0, 12])
    perfiles.push(P({ cuerpo: cu, anios, cargoDirectivo, tipoCentro, tablaCargo }));
}
let revisadas = 0;
for (const c of CCAA) for (const p of perfiles) {
  const r = calc(c, p, true);
  const donde = () => `${c} | ${short(p.cuerpo)} | ${p.anios} años | ${JSON.stringify(Object.fromEntries(Object.entries(p).filter(([k, v]) => k !== 'cuerpo' && k !== 'anios' && v !== base[k])))}`;
  if (r.error) { add('Error-al-calcular', `${donde()} | ${r.message || r.error}`); continue; }
  revisadas++;
  if (['annual', 'mensualBruto', 'liquido', 'pagaExtraTotal'].some(k => !isFinite(r[k]))) { add('Cifra-no-válida', donde()); continue; }
  const dif = r.annual - (r.mensualBruto * 12 + r.pagaExtraTotal * 2);
  if (Math.abs(dif) > 0.2) add('El-año-no-es-12-meses-más-2-extras', `${donde()} | dif ${dif.toFixed(2)}`);
  const difMes = r.mensualBruto - suma(E.lineasDelMes(r.items).map(l => l.monthly));
  if (Math.abs(difMes) > 0.1) add('Las-líneas-no-suman-el-mes', `${donde()} | dif ${difMes.toFixed(2)}`);
  const difX = r.pagaExtraTotal - suma(E.lineasDeLaExtra(r.items).map(l => l.monthly));
  if (Math.abs(difX) > 0.1) add('Las-líneas-no-suman-la-extra', `${donde()} | dif ${difX.toFixed(2)}`);
  if (r.items.some(l => l.monthly < -0.005 || l.extra < -0.005)) add('Línea-negativa', donde());
  if (r.pagaExtraTotal < -0.01) add('Paga-extra-negativa', donde());
  if (r.liquido > r.mensualBruto + 0.01) add('Líquido-mayor-que-bruto', donde());
  for (const k of ['cuotasMuface', 'derechosPasivos', 'cotizContingencias', 'cotizDesempleo', 'cotizFP', 'cotizMei', 'retencionIRPF'])
    if (r[k] > 0.005) add('Deducción-que-suma', `${donde()} | ${k}`);
}

// ---------- 4. Las opciones de una comunidad no cambian el sueldo de otra ----------
// (Andalucía lee el interruptor de isla, pero su residencia es cero.)
const SOLO_DE = { islaNoCapitalina: ['SI', 'Canarias'], islaBaleares: ['Ibiza', 'Baleares (Islas)'], vallAran: ['SI', 'Cataluña'] };
for (const [opcion, [valor, duena]] of Object.entries(SOLO_DE)) for (const c of CCAA) {
  if (c === duena) continue;
  for (const cu of CUERPOS) {
    const a = calc(c, P({ cuerpo: cu }), true), b = calc(c, P({ cuerpo: cu, [opcion]: valor }), true);
    if (Math.abs(a.annual - b.annual) > 0.01 || Math.abs(a.mensualBruto - b.mensualBruto) > 0.01) add('Una-opción-ajena-cambia-el-sueldo', `${c} | ${opcion} (es de ${duena})`);
  }
}

// ---------- 4b. El perfil del docente ----------
{
  const usadas = new Set(CCAA.flatMap(x => E.opcionesPropias(x)));
  for (const opcion of Object.keys(SOLO_DE)) if (!usadas.has(opcion)) add('Opción-de-comunidad-sin-dueña', opcion);
  const casos = [{}];
  for (const cu of CUERPOS) for (const com of CCAA) casos.push({ cuerpo: cu, comunidadRef: com, anios: 25, irpf: 0.175, jornada: '2/3', situacionLaboral: 'clasesPasivas',
    cargoDirectivo: E.cargosPosibles(cu)[1], tablaCargo: 'CRA', tipoCentro: 'D', ...SWITCHES_TODOS, pagaExtra: 'SI', islaNoCapitalina: 'SI', vallAran: 'SI', islaBaleares: 'Menorca' });
  for (const datos of casos) {
    const p = E.normalizarPerfil(datos);
    const vuelta = E.decodificarPerfil(E.codificarPerfil(p));
    const distinto = Object.keys(p).filter(k => p[k] !== (vuelta || {})[k]);
    if (distinto.length) { add('Un-perfil-no-vuelve-igual-del-enlace', `${p.comunidadRef} | ${short(p.cuerpo)} | ${distinto.join(', ')}`); break; }
    // El enlace, leído como lo lee la app, y sin caracteres que corten un enlace al pegarlo en un mensaje.
    const enlace = E.enlaceDelCaso(p);
    const leido = E.decodificarPerfil(decodeURIComponent(enlace.split('#perfil=')[1]));
    if (!leido || Object.keys(p).some(k => p[k] !== leido[k])) { add('El-enlace-no-abre-el-mismo-caso', `${p.comunidadRef} | ${short(p.cuerpo)}`); break; }
    if (!/^https:\/\/[A-Za-z0-9.\/#=&%_-]+$/.test(enlace)) { add('Enlace-con-caracteres-que-lo-cortan', enlace); break; }
    if (/undefined|NaN|null/.test(E.resumenPerfil(p))) add('Resumen-con-huecos', `${p.comunidadRef} | ${short(p.cuerpo)}`);
  }
  const basura = E.normalizarPerfil({ cuerpo: 'x', anios: 999, irpf: 'mucho', comunidadRef: 'Narnia', cargoDirectivo: 'Rey', tutor: 'quizá' });
  if (basura.anios !== 50 || basura.comunidadRef !== E.PERFIL_BASE.comunidadRef || basura.cargoDirectivo !== 'Sin cargo' || basura.tutor !== 'NO' || basura.irpf !== E.PERFIL_BASE.irpf)
    add('Un-perfil-roto-no-se-arregla', JSON.stringify(basura));
  if (E.decodificarPerfil('hola') !== null || E.decodificarPerfil(null) !== null) add('Un-texto-cualquiera-se-lee-como-perfil', '');
}

// ---------- 5. Reglas que siempre deben cumplirse ----------
for (const c of CCAA) for (const cu of CUERPOS) {
  let prev = -1;
  for (let anios = 0; anios <= 40; anios++) {
    const v = calc(c, P({ cuerpo: cu, anios })).annual;
    if (prev >= 0 && v < prev - 0.01) add('Baja-con-la-antigüedad', `${c} | ${short(cu)} | ${anios - 1} a ${anios} años`);
    prev = v;
  }
  for (const anios of [0, 8, 15, 28]) {
    const r0 = calc(c, P({ cuerpo: cu, anios })).annual;
    for (const sw of Object.keys(SWITCHES_TODOS)) if (calc(c, P({ cuerpo: cu, anios, [sw]: 'SI' })).annual < r0 - 0.01) add('Un-interruptor-baja-el-sueldo', `${c} | ${short(cu)} | ${anios} años | ${sw}`);
  }
}
for (const c of CCAA) for (const cu of ['597-Maestros', '590-Profesores Enseñanza Secundaria']) for (const cargoDirectivo of CARGOS) {
  if (cargoDirectivo === E.JEFE_INSPECCION) continue;
  let prev = Infinity;
  for (const tipoCentro of E.TIPOS) {
    const v = calc(c, P({ cuerpo: cu, cargoDirectivo, tipoCentro })).annual;
    if (v > prev + 0.01) add('El-cargo-paga-más-en-un-centro-menor', `${c} | ${short(cu)} | ${cargoDirectivo} | tipo ${tipoCentro}`);
    prev = v;
  }
}
for (const c of CCAA) for (const anios of [0, 12, 25]) {
  const g = cuerpo => calc(c, P({ cuerpo, anios })).annual;
  const insp = g('510-Inspección'), cat = g('511-Catedráticos'), sec = g('590-Profesores Enseñanza Secundaria'), mae = g('597-Maestros'), ptfp = g('591-Profesores Técnicos de Formación Profesional');
  if (insp < cat || cat < sec || sec < mae || ptfp > sec + 1) add('Orden-entre-cuerpos', `${c} | ${anios} años`);
}
for (const c of CCAA) {
  const a = calc(c, P({})).annual;
  if (c !== 'Baleares (Islas)' && ['interino', 'clasesPasivas'].some(s => Math.abs(calc(c, P({ situacionLaboral: s })).annual - a) > 0.01)) add('El-bruto-cambia-con-la-situación-laboral', c);
  // Cargo, jefatura de departamento y dirección de equipo de orientación: solo se cobra el mayor.
  const mas = o => calc(c, P(o)).annual - a;
  const uno = [{ cargoDirectivo: 'Director' }, { jefeDepartamento: 'SI' }, { directorEOEP: 'SI' }];
  if (mas(Object.assign({}, ...uno)) > Math.max(...uno.map(mas)) + 0.01) add('Los-complementos-singulares-se-suman', c);
  const r0 = calc(c, P({ cuerpo: '510-Inspección' })).annual;
  if (Math.abs(calc(c, P({ cuerpo: '510-Inspección', tutor: 'SI', jefeDepartamento: 'SI', directorEOEP: 'SI', maestroESO: 'SI' })).annual - r0) > 0.01) add('Inspección-cambia-con-interruptores-de-docente', c);
}

// ---------- 6. Cifras confirmadas con su fuente ----------
const verificadas = JSON.parse(fs.readFileSync(path.join(__dirname, 'verificadas.json'), 'utf8'));
for (const v of verificadas) {
  const r = calc(v.comunidad, P(v.perfil), true);
  for (const [linea, esperado] of Object.entries(v.lineas)) {
    const it = (r.items || []).find(i => i.label === linea);
    const real = it ? it.monthly : undefined;
    if (real === undefined || Math.abs(real - esperado) > 0.005) add('Cifra-confirmada-que-ya-no-sale', `${v.titulo} | ${linea}: sale ${real}, debía ser ${esperado} (${v.fuente})`);
  }
}

// ---------- 7. Foto de referencia: ninguna nómina cambia sin que se vea ----------
function foto() {
  const out = {};
  const variantes = { normal: {}, todo: SWITCHES_TODOS, media: { jornada: '1/2', carreraGeneral: 'SI' }, interino: { situacionLaboral: 'interino' },
    islas: { islaNoCapitalina: 'SI', islaBaleares: 'Ibiza', vallAran: 'SI', carreraGeneral: 'SI' } };
  const huella = r => {
    const texto = lineas => lineas.map(l => `${l.label}=${l.monthly.toFixed(2)}`).sort().join(';');
    return crypto.createHash('sha1').update(texto(E.lineasDelMes(r.items)) + '|' + texto(E.lineasDeLaExtra(r.items))).digest('hex').slice(0, 8);
  };
  const anota = (c, nombre, p) => {
    const r = calc(c, p, true);
    out[`${c} | ${nombre}`] = r.error ? 'error' : `anual ${r.annual.toFixed(2)} · mes ${r.mensualBruto.toFixed(2)} · extra ${r.pagaExtraTotal.toFixed(2)} · líneas ${huella(r)}`;
  };
  for (const c of CCAA) for (const cu of CUERPOS) {
    for (const anios of [0, 5, 6, 12, 25, 36]) for (const [n, o] of Object.entries(variantes)) anota(c, `${short(cu)} | ${anios} años | ${n}`, P({ cuerpo: cu, anios, ...o }));
    const cargos = short(cu) === '510' ? [E.JEFE_INSPECCION] : CARGOS.filter(x => x !== E.JEFE_INSPECCION);
    for (const cargoDirectivo of cargos) for (const tipoCentro of ['A', 'D']) anota(c, `${short(cu)} | ${cargoDirectivo} tipo ${tipoCentro}`, P({ cuerpo: cu, cargoDirectivo, tipoCentro }));
  }
  return out;
}
const actual = foto();
const escribir = o => fs.writeFileSync(rutaReferencia, '{\n' + Object.entries(o).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
const anterior = fs.existsSync(rutaReferencia) ? JSON.parse(fs.readFileSync(rutaReferencia, 'utf8')) : null;
const cambios = anterior ? [...new Set([...Object.keys(anterior), ...Object.keys(actual)])].filter(k => anterior[k] !== actual[k]) : [];
if (cambios.length) {
  const porCCAA = {};
  cambios.forEach(k => { const c = k.split(' | ')[0]; (porCCAA[c] = porCCAA[c] || []).push(k); });
  console.log(`\nNóminas de referencia que cambian: ${cambios.length}`);
  for (const [c, ks] of Object.entries(porCCAA)) {
    console.log(`  ${c}: ${ks.length}`);
    for (const k of ks.slice(0, 3)) console.log(`     ${k.slice(c.length + 3)}\n        antes: ${anterior[k]}\n        ahora: ${actual[k]}`);
  }
}

// ---------- Resultado ----------
let total = 0;
for (const [k, arr] of Object.entries(findings)) {
  total += arr.length;
  console.log(`\n=== ${k} (${arr.length}) ===`);
  arr.slice(0, 8).forEach(m => console.log('  ' + m));
  if (arr.length > 8) console.log(`  ... y ${arr.length - 8} más`);
}
console.log(`\nNóminas revisadas: ${revisadas} · cifras confirmadas: ${verificadas.length} · nóminas de referencia: ${Object.keys(actual).length}`);
if (total) { console.log(`FALLA: ${total} incidencias. No publicar.`); process.exit(1); }
if (!rutaOtro && (ACEPTAR || !anterior)) { escribir(actual); console.log(anterior ? 'Cambios aceptados: referencia actualizada.' : 'Referencia creada.'); }
else if (cambios.length) { console.log('FALLA: hay cifras distintas de la referencia. Si son las que querías cambiar: node motor/comprobar.js --aceptar'); process.exit(1); }
console.log('BIEN: todo cuadra.');
