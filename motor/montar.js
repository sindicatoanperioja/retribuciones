// Junta el motor (nucleo.js más las fichas de ccaa/), lo mete en index.html y pasa la comprobación.
// El bloque marcado de index.html se genera aquí: no se edita a mano.
//   node motor/montar.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const INICIO = '<!-- motor:inicio';
const FIN = '<!-- motor:fin -->';
const raiz = path.join(__dirname, '..');
const rutaApp = path.join(raiz, 'index.html');
const rutaNucleo = path.join(__dirname, 'nucleo.js');
const carpetaFichas = path.join(__dirname, 'ccaa');
const rutaPerfil = path.join(__dirname, 'perfil.js');
const HUECO = '// @fichas\n';
const HUECO_PERFIL = '// @perfil\n';

const leer = ruta => fs.readFileSync(ruta, 'utf8').replace(/\r\n/g, '\n');

// El motor entero: la parte común con las fichas de las comunidades y el perfil del docente en sus huecos.
function motorCompleto() {
  const nucleo = leer(rutaNucleo);
  for (const hueco of [HUECO, HUECO_PERFIL]) if (nucleo.split(hueco).length !== 2) throw new Error('nucleo.js debe tener una sola línea "' + hueco.trim() + '"');
  const fichas = fs.readdirSync(carpetaFichas).filter(f => f.endsWith('.js')).sort()
    .map(f => leer(path.join(carpetaFichas, f)).replace(/\n+$/, '') + '\n').join('\n');
  return nucleo.replace(HUECO, () => fichas).replace(HUECO_PERFIL, () => leer(rutaPerfil));
}

// El motor cargado para usarlo desde node.
function cargarMotor() {
  const m = { exports: {} };
  const g = {};
  new Function('module', 'window', 'global', motorCompleto())(m, g, g);
  return m.exports;
}

function bloques(html) {
  const a = html.indexOf(INICIO), b = html.indexOf(FIN);
  if (a < 0 || b < 0 || b < a || html.indexOf(INICIO, a + 1) >= 0) throw new Error('index.html no tiene un único bloque motor:inicio / motor:fin');
  const abre = html.indexOf('<script>', a) + '<script>'.length;
  const cierra = html.lastIndexOf('</script>', b);
  return { abre, cierra };
}

// El motor tal como debe quedar dentro de index.html (con el salto de línea de index.html).
function motorParaApp(html) {
  const salto = html.includes('\r\n') ? '\r\n' : '\n';
  const codigo = motorCompleto().replace(/\n+$/, '');
  if (codigo.includes('</script')) throw new Error('el motor no puede contener "</script"');
  return ('\n' + codigo + '\n').replace(/\n/g, salto);
}

// El motor que hay ahora dentro de index.html.
function motorDeLaApp(html) {
  const { abre, cierra } = bloques(html);
  return html.slice(abre, cierra);
}

function montar() {
  const html = fs.readFileSync(rutaApp, 'utf8');
  const { abre, cierra } = bloques(html);
  const nuevo = html.slice(0, abre) + motorParaApp(html) + html.slice(cierra);
  if (nuevo !== html) fs.writeFileSync(rutaApp, nuevo);
  return nuevo !== html;
}

module.exports = { motorCompleto, cargarMotor, motorParaApp, motorDeLaApp, montar, rutaApp };

if (require.main === module) {
  console.log(montar() ? 'index.html montado con el motor actual.' : 'index.html ya estaba al día.');
  try {
    execFileSync(process.execPath, [path.join(__dirname, 'comprobar.js'), ...process.argv.slice(2)], { stdio: 'inherit' });
  } catch (e) {
    process.exit(e.status || 1);
  }
}
