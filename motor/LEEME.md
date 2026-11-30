# Cómo se cambia la app

## Dónde se escribe cada cosa

- El motor (cifras y cálculo) se escribe solo en `motor/engine.js`.
- La pantalla se escribe en `index.html`, fuera del bloque marcado `motor:inicio` / `motor:fin`. Ese bloque se genera solo; lo que se edite dentro se pierde.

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

## Comprobaciones antiguas

`motor/historico/` guarda las que comparaban con el Excel original (`comparativa.xlsx`). La app se ha apartado de él a propósito en muchos puntos, así que ya no sirven para decidir si algo está bien.
