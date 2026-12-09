# Modelo de datos y almacenamiento

## Dónde se guarda cada cosa

| Dato | APK y navegador | Página publicada en claude.ai |
| --- | --- | --- |
| Prendas y outfits | IndexedDB `closet-wada`, almacén `kv`, clave `data` | `data/users/<id>/closet/garments` y `…/outfits` |
| Fotos recortadas | IndexedDB, almacén `photos`; se referencian como `local:<clave>` | Almacén de archivos de la página (`assets`), servido en `/_blob/<id>` |
| Colores favoritos | Dentro de `data` | `data/users/<id>/closet/prefs/colores` |
| Bienvenida vista | `localStorage` `closet-wada-onboarded` | Lo anterior y además `…/prefs/app` |
| Guía del probador vista | `localStorage` `closet-wada-coach` | Igual |
| Preferencias de interfaz | `localStorage` `closet-wada-prefs` | Igual |
| Fecha de la última copia de seguridad | `localStorage` `closet-wada-lastbackup` | Igual |
| Opiniones de testers | No se guardan: se ofrece WhatsApp o copiar | `feedback/<id del tester>` |

Si IndexedDB no está disponible, la app usa `localStorage` (`closet-wada-data`) como respaldo, con mucho menos espacio.

En la página publicada, **si la persona no tiene permiso de escritura** (solo lectura), la app trabaja en modo local en su navegador en lugar de fallar al guardar.

> **Privacidad:** los datos bajo `data/users/<id>/` son privados de cada persona; ni siquiera el dueño de la página los ve. Las opiniones solo las puede leer el dueño, y cada tester solo puede escribir la suya.

## Prenda (`garment`)

```jsonc
{
  "id": "g…",                 // lo asigna el almacenamiento
  "name": "Camisa Salvia Blue",
  "category": "top",          // top | bottom | dress | outer | shoes | acc
  "imagined": false,          // true si se registró con "Imaginar prenda"
  "cutout": true,             // la foto viene recortada (fondo transparente)
  "colors": [                 // hasta 3, ordenados por peso
    {
      "wada": 120,            // índice del color de Wada (0–158)
      "lab": [68.1, -2.3, -14.6],
      "hex": "#97acc8",
      "measuredHex": "#93a9c2",  // color medido en la foto (null si se eligió a mano)
      "weight": 0.71,         // proporción de la prenda (suma 1)
      "de": 3.4,              // ΔE2000 entre lo medido y Wada
      "manual": false         // true si el usuario lo eligió o corrigió
    }
  ],
  "neutral": false,           // combina con todo
  "assetId": "…",             // foto: id del almacén o "local:<clave>"
  "thumb": "data:image/jpeg;base64,…",  // miniatura (160 o 240 px)
  "createdAt": 1791549667865,
  "archived": false,
  "look": {                   // cómo se ve (opcional)
    "mode": "photo",          // photo | flat
    "chosen": false,          // true solo si el usuario eligió plancharla
    "shape": "camisa",        // ver SHAPES
    "pattern": "liso",        // liso | rayas-h | rayas-v | cuadros | puntos | bloques | tela
    "fabric": null,           // data URL del cuadro de tela (patrón "tela")
    "fabricSize": null
  }
}
```

Una prenda imaginada no tiene foto (`assetId` y `thumb` en `null`) y siempre se muestra planchada.

## Outfit guardado (`outfit`)

```jsonc
{
  "id": "o…",
  "comboNo": 190,             // número de la combinación de Wada; 0 = mezcla libre
  "garmentIds": ["g1", "g2", "g3"],
  "createdAt": 1791549667865,
  "wornAt": ["2026-10-09"]    // fechas de "Lo usé hoy" (las últimas 30)
}
```

## Opinión de tester (`feedback/<id>`)

```jsonc
{
  "entries": [                // las últimas 30 opiniones de esa persona
    {
      "at": 1791549667865,
      "rate": 4,              // 1–5, 0 si no calificó
      "tags": ["Fácil de usar"],
      "good": "…", "better": "…",
      "tab": "combine", "prendas": 12, "ejemplo": false,
      "app": "Prototipo v0.1", "apk": false
    }
  ],
  "updatedAt": 1791549667865
}
```

Reglas de acceso declaradas en la página: `feedback` se lee y se escribe solo como dueño; `feedback/{self}` se lee y se escribe con nivel *interact*. Por eso los testers deben recibir la página compartida como **Colaboradores**.

## Copia de seguridad (`closet-wada-AAAA-MM-DD.json`)

```jsonc
{
  "app": "closet-wada",        // la importación rechaza cualquier otro archivo
  "schema": 1,
  "version": "Prototipo v0.2",
  "exportedAt": "2026-12-09T12:00:00.000Z",
  "garments": [ { /* prenda sin assetId */ "photo": "data:image/webp;base64,…" } ],
  "outfits": [ /* outfits tal como se guardan */ ],
  "favs": [ 12, 48 ]
}
```

- **Fotos:** cada prenda lleva su foto como data URL, en WebP de hasta 1200 px. Las prendas imaginadas llevan `photo: null`.
- **Al importar:** la foto se vuelve a subir al almacenamiento del destino, la prenda recibe un `id` nuevo y los outfits se reconectan con un mapa de `id` viejo a nuevo.
- **Sin duplicados:** una prenda se considera repetida si coincide su `id`, o su `createdAt` y su `name`.

## Clóset de ejemplo (`www/demo-closet.json`)

Es un arreglo de 53 prendas con la forma `{ name, category, shape, colors, neutral, thumb }`. En este caso `thumb` es la ruta relativa a la foto recortada (`demo/gNN.webp`, 800 px aproximadamente, con transparencia). Al cargarse se convierten en prendas de solo lectura con `demo: true` y `example: true`.

Los colores se calcularon con el mismo método de la app y se corrigieron a mano en zapatos y gorros, donde el recorte automático tomaba colores del piso.

## Migraciones

Las prendas y los outfits guardados no tienen esquema versionado. Los campos nuevos son opcionales y el código los trata como ausentes: `look`, `chosen` y `favs` se agregaron así. La copia de seguridad sí lleva `schema: 1`. Para cambios que rompan el formato de los datos guardados, conviene agregar un campo `schema` también ahí antes de la Fase 2.
