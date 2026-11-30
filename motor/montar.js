// Monta index.html a partir de motor/engine.js y pasa la comprobación.
// El motor se escribe SOLO en motor/engine.js; el bloque marcado de index.html se genera aquí.
//   node motor/montar.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const INICIO = '<!-- motor:inicio';
const FIN = '<!-- motor:fin -->';
const raiz = path.join(__dirname, '..');
const rutaApp = path.join(raiz, 'index.html');
const rutaMotor = path.join(__dirname, 'engine.js');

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
  const codigo = fs.readFileSync(rutaMotor, 'utf8').replace(/\r\n/g, '\n').replace(/\n+$/, '');
  if (codigo.includes('</script')) throw new Error('engine.js no puede contener "</script"');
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

module.exports = { motorParaApp, motorDeLaApp, montar, rutaApp, rutaMotor };

if (require.main === module) {
  console.log(montar() ? 'index.html montado con el motor actual.' : 'index.html ya estaba al día.');
  try {
    execFileSync(process.execPath, [path.join(__dirname, 'comprobar.js'), ...process.argv.slice(2)], { stdio: 'inherit' });
  } catch (e) {
    process.exit(e.status || 1);
  }
}
