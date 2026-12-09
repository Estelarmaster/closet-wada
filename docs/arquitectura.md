# Arquitectura

Clóset Wada es una **app de una sola página escrita a mano, sin framework ni paso de compilación**. Todo está en `www/index.html`: estilos, datos de Wada, motor de color, interfaz y almacenamiento. El mismo archivo funciona de tres maneras:

| Dónde corre | Cómo guarda | Cómo se detecta |
| --- | --- | --- |
| **APK de Android** (Capacitor) | IndexedDB del celular | `window.Capacitor` existe (`IN_APP`) |
| **Página publicada en claude.ai** (artifact) | Base de datos privada por usuario y almacén de fotos | `window.claude.use('db')` responde |
| **Navegador común** | IndexedDB del navegador | Ninguno de los anteriores |

```
┌──────────────────────────── www/index.html ─────────────────────────────┐
│  <style>   tokens de color, componentes, modo oscuro, movimiento reducido │
│  <script>                                                                 │
│    Datos de Wada (RAW → W, COMBOS)                                         │
│    Motor de color (CIELAB, ΔE2000, k-medias, suggest)        ← docs/motor-de-color.md
│    Estado S  ─────►  render()  ─────►  vistas (Inicio, Combinar…)          │
│        ▲                 └──────────►  renderSheet()  → hojas (SHEETS)     │
│        │                                                                   │
│    Acciones A  ◄──── clic en [data-action] (delegación en document)        │
│        │                                                                   │
│    Store ──► nube (db + assets)  |  IDB (IndexedDB)  ← docs/datos.md       │
└──────────────────────────────────────────────────────────────────────────┘
```

## Orden del archivo

El `<script>` está dividido en secciones marcadas con comentarios `/* ---------- Nombre ---------- */`. En orden:

1. **Datos de Wada:** `RAW` es un arreglo de `[nombre, hex, combinaciones, cmyk]` para los 159 colores. Con él se construyen `W` (colores con Lab y RGB), `COMBOS` (las 348 combinaciones) y `COMBO_BY_NO`.
2. **Color y motor:** `rgbToLab`, `de2000`, `nearest`, `kmeans`, `extractColors`, `dist`, `suggest`.
3. **Ejemplos y estado:** `CATS` (tipos de prenda), `EXAMPLES` (clóset de respaldo dibujado) y el objeto de estado `S`.
4. **Almacenamiento:** `IDB` (envoltorio de IndexedDB) y `Store` (elige nube o dispositivo).
5. **Clóset de prueba:** `loadDemo()` carga `demo-closet.json` y las fotos de `demo/`.
6. **Planchar:** `SHAPES`, `SHAPE_BOX`, `PATTERNS`, `flatSvg()`.
7. **Paleta del día y render:** `todayCombo()`, `applyPalette()`, `render()` y las vistas `viewCloset`, `viewCombine`, `viewSaved`, `viewDict`.
8. **Ideas y Pinterest:** `ideasFor()`, `colorWordEs()`, `pinBtn()`.
9. **Cómo se ve:** editor de foto o planchada y selector de tela.
10. **Pasarela (legado):** funciones `pas*`. Hoy solo se usan para dibujar las miniaturas de "Ver todas".
11. **Fijar y completar:** `pinColor()`, `drComplete()`.
12. **Buscador de Combinar:** `drSearchBar()`, `drSearchHtml()`.
13. **Bienvenida, opiniones y copia de seguridad:** `Onb`, `coachHtml()`, `fbSend()`, `fbLoadAll()`, `buildBackup()`, `deliverBackup()`, `exportBackup()`, `readBackup()`, `runImport()`.
14. **Probador por filas:** `drItems()`, `matchMix()`, `drFoot()`, `mountDress()`, `drApply()`.
15. **Franjas de color:** `DESC` (frase, "Transmite", "Te recuerda a" y "Lúcelo en" para cada color), favoritos y acordeones.
16. **Hojas:** `openSheet`, `closeSheet`, `closeAll`, `renderSheet` y el diccionario `SHEETS`.
17. **Recorte manual:** varita, lazo, pinceles, `autoBackground()`, `despeckle()`, `finishCut()`.
18. **Foto a colores:** `handleFile()`, `saveDraft()`, `saveImagine()`.
19. **Eventos:** el objeto de acciones `A` y los manejadores globales de `click`, `input`, `change` y `keydown`.
20. **Arranque:** `render(); Store.init();`

## Ciclo de la interfaz

### Estado

Todo lo que se ve sale del objeto global `S`. Los campos principales:

| Campo | Qué guarda |
| --- | --- |
| `tab` | Pestaña activa: `closet`, `combine`, `dict` o `saved` |
| `garments`, `outfits`, `favs` | Datos del usuario, cargados por `Store` |
| `T` | Tolerancia de color en ΔE (8 a 30, por defecto 16) |
| `stack` | Pila de hojas abiertas: `[{type, data}]` |
| `draft` | Prenda en proceso de registro (recorte, colores, cómo se ve) |
| `dr` | Estado del probador: `sel` (prenda elegida por fila), `pin` (filas fijadas), `extra` (filas de saco y accesorio), `cyc` (ciclo de "Combinar con Wada") |
| `dq`, `dcat`, `dcol`, `dsearch` | Buscador de Combinar |
| `lookPref` | `photo` (por defecto) o `flat` |
| `demo` | Clóset de prueba activado a mano |

Algunas preferencias de interfaz (pestaña, tolerancia, vista de colores) se guardan en `localStorage` con la clave `closet-wada-prefs`.

### Render

- `render()` vuelve a dibujar la vista activa completa con `innerHTML` y al final llama a `renderSheet()`. Conserva el foco y el cursor en los buscadores cuyo `id` empieza por `f-`.
- `renderSheet()` dibuja la hoja de arriba de `S.stack` (panel inferior con título y botón Cerrar o Volver). Conserva el foco, la posición del cursor y el desplazamiento.

> **Regla importante:** cualquier casilla de texto que provoque un redibujo al escribir debe conservar la posición del cursor. Si no, el texto se escribe al revés, como pasó con el buscador de "Imaginar prenda" (corregido en `43519b5`).

### Acciones

Los botones declaran `data-action="nombre"`. Un solo manejador de `click` en `document` busca el ancestro con `data-action` y llama a `A[nombre](el, e)`. Los datos extra viajan en atributos `data-*`. Para agregar un comportamiento:

1. Escribe el botón con `data-action="mi-accion"`.
2. Agrega `'mi-accion'(el) { … }` al objeto `A`.
3. Modifica `S` y llama a `render()` o `renderSheet()`.

Las tarjetas con `role="button"` también responden a Enter y Espacio desde el manejador de `keydown`.

### Hojas

`SHEETS` es un diccionario de funciones que devuelven `{ title, body }`: `add`, `draft`, `imagine`, `garment`, `ideas`, `pick`, `color`, `combo`, `pasall`, `pasadj`, `backup`, `feedback` y `fbadmin`. Para abrir una, usa `openSheet('tipo', datos)`. Encima de una hoja se puede abrir otra (por ejemplo, elegir color desde el registro), y "Volver" regresa a la anterior.

### Probador

El probador es la parte con más lógica fuera del render:

- **`mountDress()`** se ejecuta después de cada render de Combinar. Centra la prenda elegida en cada fila, escucha el desplazamiento y confirma la selección cuando la fila se detiene (`drCommit`). Además agrega el arrastre con mouse y el rebote de las filas fijadas.
- **`drApply(outfit)`** pone un outfit en las filas. Si cambian las filas visibles, vuelve a renderizar; si no, desliza cada fila con un escalonado de 110 ms.
- **`drFoot()`** calcula en vivo el pie del probador con `matchMix()`.

## Paleta del día

`todayCombo()` elige, según la fecha, una combinación de 3 o 4 colores. `applyPalette()` toma de ella el color con más croma y luminosidad media y lo usa como acento de toda la app:

- define las variables CSS `--accent`, `--on-accent`, `--accent-soft` y `--pal-strip`;
- cambia el `theme-color` del navegador.

Por eso la app cambia de color cada día.

## App Android

[Capacitor 6](https://capacitorjs.com/) envuelve `www/` en una WebView. La configuración está en `capacitor.config.json`:

- `appId`: `co.estelarmaster.closetwada`
- `appName`: Clóset Wada
- `webDir`: `www`

El permiso de cámara está declarado en `android/app/src/main/AndroidManifest.xml`. La cámara y la galería se abren con `<input type="file" accept="image/*" capture>`, sin plugins.

Los únicos complementos nativos son **Filesystem** y **Share** (`@capacitor/filesystem` y `@capacitor/share`). Los usa la copia de seguridad para escribir el archivo y abrir el menú de compartir de Android. La app los toma de `Capacitor.Plugins`, que existe solo dentro del APK.

## Decisiones de diseño

- **Sin IA para identificar prendas.** El usuario recorta y confirma el color, para que la app no dependa de servicios externos, no tenga costo por uso y se pueda publicar.
- **Un solo archivo sin compilación.** Cualquier cambio se prueba abriendo el archivo; la APK copia `www/` tal cual. El costo es un archivo grande (~240 KB), que conviene dividir en módulos en una fase futura (ver la [hoja de ruta](roadmap.md)).
- **La foto original manda.** Las prendas se muestran con su foto recortada salvo que el usuario elija plancharlas.
- **Accesibilidad básica:** etiquetas ARIA, foco visible, teclado, `prefers-reduced-motion` y modo oscuro.
