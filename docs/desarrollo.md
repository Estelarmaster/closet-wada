# Desarrollo

## Requisitos

| Para | Necesitas |
| --- | --- |
| Editar y probar en el navegador | Un editor y cualquier servidor estático (Python 3 sirve) |
| Compilar el APK en tu equipo | Node.js 20, JDK 17 y Android SDK (o Android Studio) |
| Compilar el APK sin instalar nada | Solo subir los cambios a GitHub: lo hace GitHub Actions |

## Correr en el navegador

```bash
cd www
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Hace falta un servidor (no basta con abrir el archivo con doble clic) porque la app carga `demo-closet.json` y las fotos de `demo/` con `fetch`.

En el navegador la app guarda en IndexedDB. Para empezar de cero, borra los datos del sitio desde las herramientas del navegador. También sirve abrir una ventana privada.

**Atajos útiles en la consola:**

```js
localStorage.removeItem('closet-wada-onboarded'); location.reload();  // ver otra vez la bienvenida
localStorage.removeItem('closet-wada-coach');                           // ver otra vez la guía del probador
A['demo-on']();                                                         // forzar el clóset de prueba
```

## Compilar el APK

**En GitHub (recomendado).** El flujo `.github/workflows/apk.yml` se ejecuta con cada `push` a **cualquier rama** y también a mano con *Run workflow*. Instala Node 20 y JDK 17, ejecuta `npx cap sync android` y `./gradlew assembleDebug`. Luego publica el artefacto `closet-wada-apk-<rama>` con `app-debug.apk` adentro. Tarda unos 5 minutos.

**En tu equipo:**

```bash
npm ci
npm run apk            # = cap sync android && cd android && ./gradlew assembleDebug
# APK en android/app/build/outputs/apk/debug/app-debug.apk

npx cap open android   # alternativa: abrir en Android Studio
```

Cada vez que cambies `www/`, ejecuta `npx cap sync android` (el script `apk` ya lo hace) para copiar la web al proyecto Android.

> El APK `debug` sirve para pruebas y para compartir con testers. Para Google Play hace falta un APK o AAB **release firmado** con una llave propia. Ver [Hoja de ruta](roadmap.md).

## Convenciones del código

- **Un solo archivo.** Todo vive en `www/index.html`. Busca las secciones por su comentario `/* ---------- … ---------- */` (ver [Arquitectura](arquitectura.md)).
- **Textos en español de Colombia**, tuteando, sin tecnicismos para el usuario. "ΔE" solo aparece en el código; en la interfaz se habla de "qué tan fiel a la paleta".
- **Acciones por `data-action`.** No pongas `onclick` en los elementos; agrega la acción al objeto `A`.
- **Casillas que redibujan al escribir:** su `id` debe empezar por `f-` si están en una vista, o la hoja debe conservar el cursor (ya lo hace `renderSheet`).
- **Colores de la interfaz:** usa las variables CSS (`--ink`, `--paper`, `--surface`, `--accent`, `--line`, `--muted`…) y no colores fijos, para que funcionen el modo oscuro y la paleta del día.
- **Animaciones:** toda animación nueva necesita su versión con `@media (prefers-reduced-motion: reduce)`.
- **Accesibilidad:** botones reales (`<button>`) o `role="button"` con `tabindex="0"`, `aria-label` en los íconos y `aria-pressed` en los interruptores.
- **Datos que crecen:** campos nuevos opcionales y tolerantes a ausencia (ver [Modelo de datos](datos.md#migraciones)).

## Cómo se probó hasta ahora

No hay pruebas automáticas en el repositorio. Cada cambio se verificó con **Playwright** (Chromium sin interfaz, con viewport de celular de 390 × 844) sirviendo `www/` con `python3 -m http.server`. Los scripts:

- recorrían los flujos (bienvenida, registrar una prenda con una foto generada, recortar, confirmar colores, planchar, fijar, buscar, opinar);
- tomaban capturas en modo claro y oscuro;
- revisaban que no hubiera errores de JavaScript en la consola.

Para la siguiente fase se recomienda guardar esos recorridos como pruebas en `tests/` y correrlos en el mismo flujo de GitHub Actions antes de compilar el APK.

Recorrido mínimo para probar a mano antes de publicar:

1. Abrir con datos borrados: aparece la bienvenida y luego el clóset de ejemplo.
2. Registrar una prenda: foto, recorte, confirmar colores, elegir tipo, foto o planchada, y guardar. Al guardar aparecen las ideas.
3. En Combinar: deslizar filas, fijar una prenda, tocar ✦ dos veces y guardar el outfit.
4. Buscar "azul" en Combinar y en Inicio; buscar "calma" en Colores; escribir en "Imaginar prenda" y comprobar que el texto no sale al revés.
5. En Guardados, tocar "Lo usé hoy".
6. Repetir en modo oscuro y con movimiento reducido.

## Publicar una versión para testers

La vista previa web del prototipo se publica como página privada en claude.ai, y el dueño la comparte desde su menú *Compartir*. Los testers deben entrar como **Colaboradores** para que sus prendas y opiniones se guarden en la nube. En el APK las opiniones se envían por WhatsApp.

Al publicar una versión nueva, actualiza `APP_VERSION` en `www/index.html` (hoy `Prototipo v0.1`). Esa versión aparece en Ajustar y en cada opinión recibida.
