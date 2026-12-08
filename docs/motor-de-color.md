# Motor de color

Este documento explica cómo la app pasa de una foto a colores de Wada y de los colores a outfits. Todo el cálculo corre en el dispositivo.

## 1. Datos de Wada

- **159 colores:** cada uno tiene nombre, HEX, CMYK y la lista de combinaciones en las que aparece.
- **348 combinaciones:** de 2, 3 o 4 colores, numeradas del 1 al 348 como en el libro.

Al arrancar, cada color se convierte a **CIELAB** (`W[i].lab`) y se marca como claro u oscuro para elegir el color del texto que va encima. La fuente es [mattdesl/dictionary-of-colour-combinations](https://github.com/mattdesl/dictionary-of-colour-combinations).

## 2. Espacio de color y distancia

- **CIELAB (D65):** `rgbToLab()` linealiza sRGB, lo pasa a XYZ y luego a Lab. Se usa Lab porque las distancias en ese espacio se parecen más a lo que percibe el ojo que las distancias en RGB.
- **Delta E 2000** (`de2000`): mide qué tan distintos se ven dos colores. Como referencia, un ΔE de alrededor de 2 apenas se nota, y por encima de 10 son colores claramente distintos.
- **ΔE76** (`de76`, distancia euclidiana en Lab): se usa solo donde importa la velocidad, en k-medias y en el recorte.

## 3. De la foto a los colores

1. **Carga:** la foto se reduce a 640 px de lado y se calcula el Lab de cada píxel (`labFast`, con tabla precalculada).
2. **Fondo automático** (`autoBackground`): agrupa con k-medias (k = 3) los píxeles del borde y borra, con un relleno por inundación desde los bordes, todo lo conectado que esté a ΔE76 ≤ 16 de esos colores de fondo.
3. **Recorte manual:** varita (relleno por similitud con tolerancia ajustable), lazo y pinceles de borrar o recuperar. Al terminar, `despeckle()` elimina manchas sueltas.
4. **Colores dominantes** (`extractColors` y `clusterColors`):
   - toma solo los píxeles visibles de una copia de 96 px;
   - agrupa con k-medias determinista (k = 4);
   - funde los grupos a menos de ΔE2000 10;
   - descarta los que pesan menos del 8 % y se queda con **hasta 3 colores**, cada uno con su peso.
5. **Asignación a Wada:** cada color se reemplaza por el color de Wada más cercano según ΔE2000 (`nearest`). La app guarda el color medido (`measuredHex`) y la distancia (`de`) para que el usuario vea qué tan parecido es.
6. **Neutro:** una prenda se propone como neutra si su color principal tiene croma menor que 9 o luminosidad L menor que 18. El usuario puede cambiarlo.

## 4. Distancia de una prenda a un color de Wada

```js
dist(prenda, colorWada) = min sobre los colores de la prenda con peso ≥ 0.12 de
                          ΔE2000(colorPrenda, colorWada) + (1 − peso) × 4
```

Un color que ocupa poco de la prenda "cuenta" un poco menos. Los resultados se guardan en caché (`WeakMap`) por prenda.

**Tolerancia `T`:** una prenda "cubre" un color de Wada si `dist ≤ T`. Se ajusta en **Ajustar** entre 8 (muy fiel) y 30 (más opciones); por defecto vale 16.

**Etiqueta de fidelidad** (`fitLabel`), según el puntaje:

| Puntaje | Etiqueta |
| --- | --- |
| ≤ 7 | Muy fiel |
| ≤ 12 | Cercana |
| mayor que 12 | Aproximada |

## 5. Algoritmos de combinación

### `suggest(pool, opts)`: outfits completos

Lo usan la primera carga del probador y la hoja de cada combinación, que la arma con tu ropa.

1. Para cada una de las 348 combinaciones, busca qué prendas cubren alguno de sus colores (las neutras siempre entran).
2. Arma bases de **arriba + abajo** o de **vestido**, con hasta 7 candidatos por tipo.
3. Agrega **chaqueta** y **zapatos** solo si aportan un color que falta.
4. Exige que se cubran **todos** los colores de la combinación.
5. Calcula el puntaje: promedio de ΔE de los colores asignados, más 2.5 por cada prenda neutra, más 6 si ese mismo grupo de prendas se usó en los últimos 7 días.
6. Se queda con el mejor outfit de cada combinación, quita los duplicados y ordena de menor a mayor puntaje.

Si recibe `anchorId`, solo devuelve outfits que incluyan esa prenda.

### `drComplete()`: completar lo fijado

Lo usan el botón ✦ y "Ver todas".

1. Las **prendas fijadas** deben caber en la combinación: `dist ≤ T`, o ser neutras.
2. Para cada fila libre y visible, elige con criterio voraz la prenda que **aporta un color nuevo** de la combinación. Si ninguna lo hace, elige la más cercana.
3. Las filas de saco y accesorio solo se llenan si la prenda encaja.
4. Si la fila de abajo está fijada, en la de arriba no se proponen vestidos. Si hay un vestido, la fila de abajo se omite.
5. Admite que falte **un** color de la combinación, con 4 puntos de penalización.
6. Devuelve hasta 40 outfits sin repetir, ordenados por puntaje.

### `matchMix(prendas)`: revisar lo que armó el usuario

Lo usa el pie del probador. Busca la combinación de Wada que mejor describe las prendas puestas:

- cada prenda con color debe estar a `dist ≤ T` de algún color de la combinación; las neutras pasan;
- se admite que falte un color (y entonces se muestra "Le falta un toque de…");
- si ninguna combinación encaja, el resultado es **Mezcla libre**.

### `ideasFor(prenda)`: ideas para una prenda nueva

Lo usa la hoja que se abre al guardar una prenda. Funciona con el clóset vacío.

1. Busca combinaciones con algún color que la prenda cubra.
2. Reparte los colores que faltan entre los tipos de prenda complementarios. Por ejemplo, para una prenda de arriba: abajo, zapatos y chaqueta. El color más oscuro va abajo.
3. Busca en el clóset prendas que cubran esos colores y prefiere las ideas que ya se pueden armar.

## 6. Otros usos del color

- **`pinColor(prenda)`**, el fondo de una fila fijada: entre los compañeros de combinación del color de la prenda, elige el que más contrasta en luminosidad y tiene más croma, evitando los casi negros y los casi blancos.
- **`inkAmong`**, el texto sobre las franjas de color: elige, entre los compañeros de combinación, el de mayor diferencia de luminosidad. Lo usa si esa diferencia es de al menos 38; si no, usa blanco o negro.
- **`colorWordEs(lab)`**, el nombre en español para Pinterest y el buscador: traduce el Lab a una palabra sencilla (rosado, azul, verde oliva…).
- **`hueKey`**, el orden de las filas del probador: ordena por tono (ángulo en Lab) y deja los neutros al final, de claro a oscuro.

## Limitaciones conocidas

- **Fotos con luz cálida o sombras fuertes** cambian el color medido. Por eso el usuario siempre confirma o corrige el color.
- **Prendas muy pálidas** (blancos, menta, jean claro) tienden a asignarse a grises de Wada como *Neutral Gray*.
- **Estampados complejos:** se reducen a como máximo 3 colores dominantes.
- **Tolerancia alta:** con `T` grande aparecen asignaciones lejanas ("Hace de…"). La interfaz las muestra para que no pasen desapercibidas.
