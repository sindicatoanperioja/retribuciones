# Cómo se cambia la app

## Dónde se escribe cada cosa

- Todo lo de una comunidad está en su ficha, `motor/ccaa/<comunidad>.js`: cargos directivos, sueldos, cálculo, jefe de inspección y lo que enseña «Datos CCAA» (fecha, notas, fuentes, marcos de procedencia, observaciones y dudas).
- Lo que elige el docente está en `motor/perfil.js`: valores de partida y válidos, enlace del caso y resumen. La app está publicada en abierto en https://sindicatoanperioja.github.io/retribuciones/ y cada `git push` la actualiza. Una opción que solo cuente en una comunidad se declara en su ficha, en `opcionesPropias`.
- Lo común a todas (datos del Ministerio, plantilla, sumas, cotizaciones) está en `motor/nucleo.js`. `motor/engine.js` solo sirve para cargar el motor desde node.
- La pantalla se escribe en `index.html`, fuera del bloque marcado `motor:inicio` / `motor:fin`. Ese bloque se genera solo; lo que se edite dentro se pierde.
- En las observaciones no se copian importes de la ficha: se escribe `{campo.columna}`, por ejemplo `{jefeInspeccion.8} €` o `{sexenio.sin} €`, y la app pone la cifra.

## Subida de enero

1. Los sueldos, trienios y destino comunes se cambian en `GENERIC_DATA` (`nucleo.js`). Las comunidades con cifra propia la tienen en `overrides`, en su ficha.
2. Después, ficha a ficha: importes, `updated`, fuentes, procedencia y observaciones.
3. Tras cada ficha, `node motor/montar.js` y revisar que solo cambia esa comunidad antes de aceptar.

## Cómo se escribe un concepto

La nómina de cada comunidad es una lista: la función `conceptos()`. Cada concepto se escribe una sola vez, con lo que se cobra al mes y en cada paga extra:

- `entera('Nombre', importe)` si va en las 14 pagas.
- `soloMes('Nombre', importe)` si no va en la extra.
- `soloExtra('Nombre', importe)` si solo va en la extra.
- `linea('Nombre', mes, extra)` si el importe de la extra es distinto.

El año, el mes y la paga extra se suman solos en `computeCommunity()`. La pantalla usa `lineasDelMes()` y `lineasDeLaExtra()` y no hace cuentas de nómina.

## Después de cualquier cambio

```
node motor/montar.js
```

Copia el motor dentro de `index.html` y pasa la comprobación. Si el cambio mueve alguna nómina, la comprobación falla y enseña el antes y el ahora por comunidad. Cuando los cambios sean justo los que se buscaban:

```
node motor/comprobar.js --aceptar
```

y se guarda `motor/referencia.json` en el mismo commit. Si aparece una comunidad que no se quería tocar, no se acepta: algo está mal.

El gancho `.githooks/pre-commit` ejecuta la comprobación antes de cada commit y lo detiene si falla. En una copia nueva del repositorio se activa con `git config core.hooksPath .githooks`.

## Qué mira la comprobación

1. `index.html` lleva el motor actual y su código se puede leer.
2. Ningún valor escrito en una comunidad se sustituye sin avisar.
3. En cada nómina, el año es 12 meses más 2 extras y las líneas suman los totales.
4. Las opciones de una comunidad (isla, Vall d'Aran) no cambian el sueldo de otra.
5. Reglas generales: la antigüedad y los interruptores no bajan el sueldo, el orden entre cuerpos, los complementos singulares no se suman.
6. Las cifras confirmadas de `motor/verificadas.json`, cada una con su fuente y fecha.
7. La foto de referencia (`motor/referencia.json`).

La foto de referencia solo dice que nada ha cambiado sin verse. No demuestra que una cifra sea correcta. Para eso está `verificadas.json`: cada vez que se confirme un importe con un documento, conviene añadirlo ahí.

## Lo que no se sube

El repositorio y la web son públicos y cada `git push` los actualiza. Los documentos (`documentacion/`, cualquier Excel o PDF) y las comprobaciones antiguas contra el Excel original (`motor/historico/`) se quedan solo en el equipo; `.gitignore` los deja fuera. No añadirlos a la fuerza.
