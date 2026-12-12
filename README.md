# Clóset Wada

**Tu clóset, en clave de color.** Clóset Wada es una app para fotografiar tu ropa, recortar cada prenda, confirmar su color y armar outfits con las 348 combinaciones del *Dictionary of Color Combinations* de Sanzo Wada.

La app no depende de servicios de inteligencia artificial ni de servidores propios: el recorte, la detección de color y el motor de combinaciones corren en el propio dispositivo. Funciona como APK de Android (con Capacitor) y como página web.

> **Estado:** Fase 1 (el clóset) en cierre. La versión de referencia es el **Prototipo v0.2**, en la rama `main`. Ver [Hoja de ruta](docs/roadmap.md).

---

## Qué hace

| | |
| --- | --- |
| **Registrar prendas** | Toma o sube una foto, recorta la prenda con varita, lazo y pinceles, y confirma el color de Wada que la app propone. |
| **Planchar** | Muestra una prenda en formato de catálogo (13 formas y 7 patrones) en vez de la foto, si el usuario lo prefiere. |
| **Combinar** | Probador por filas al estilo *Dress Me*: desliza cada tipo de prenda, fija las que te gustan y toca ✦ para que Wada complete el resto. |
| **Buscar** | Buscador de prendas por nombre, tipo o color, con filtros por categoría y por color. |
| **Colores** | Los 159 colores de Wada como franjas desplegables, con descripciones amigables, favoritos y búsqueda por estado de ánimo. |
| **Guardados** | Outfits guardados y registro de "lo usé hoy" para no repetir. |
| **Ideas** | Sugerencias para cada prenda nueva, aunque el clóset esté vacío. |
| **Pinterest** | Abre una búsqueda de outfits con los colores de una combinación (sin copiar imágenes). |
| **Usuarios nuevos** | Bienvenida de 4 pantallas, guía del probador y un clóset de ejemplo con 53 prendas reales. |
| **Opiniones** | Botón "Opinar" para que los testers califiquen la app y dejen comentarios. |
| **Copia de seguridad** | Exporta el clóset completo, con fotos, a un archivo y lo importa en otro celular o navegador. |

La guía completa, pantalla por pantalla, está en [docs/funcionalidades.md](docs/funcionalidades.md).

## Probar la app

**APK de Android (sin instalar nada en el computador)**

1. En este repositorio, abre la pestaña **Actions** y entra a la ejecución más reciente de **Compilar APK** para la rama que quieras. Se compila sola con cada cambio, en todas las ramas, siempre que pasen las pruebas.
2. En la sección **Artifacts**, descarga `closet-wada-apk-<rama>`. Es un `.zip` con `app-debug.apk`.
3. Pasa el `.apk` al celular y ábrelo. Android pedirá permitir la instalación desde esa fuente.

**En el navegador**

```bash
cd www
python3 -m http.server 8000
# abre http://localhost:8000
```

En el navegador las prendas se guardan solo en ese navegador (IndexedDB).

## Desarrollo rápido

Requisitos para compilar el APK en tu equipo: Node.js 20, JDK 17 y Android SDK (o Android Studio).

```bash
npm ci
npx cap sync android
npm run apk          # genera android/app/build/outputs/apk/debug/app-debug.apk
npm test             # pruebas automáticas con Playwright
```

Toda la app vive en `www/index.html` (HTML, CSS y JavaScript en un solo archivo, con los datos de Wada incluidos). Detalles en [docs/desarrollo.md](docs/desarrollo.md).

## Estructura

| Ruta | Contenido |
| --- | --- |
| `www/index.html` | La app completa |
| `www/demo-closet.json`, `www/demo/` | Clóset de ejemplo: 53 prendas reales recortadas (WebP) y sus colores |
| `android/` | Proyecto Android generado por Capacitor (`co.estelarmaster.closetwada`) |
| `tests/`, `playwright.config.js` | Pruebas automáticas de los recorridos principales |
| `.github/workflows/apk.yml` | Pruebas y compilación del APK en GitHub Actions; versión firmada si existe la llave |
| `docs/` | Documentación del proyecto |

## Documentación

| Documento | Para qué sirve |
| --- | --- |
| [Funcionalidades](docs/funcionalidades.md) | Qué hace cada pantalla y cada flujo |
| [Arquitectura](docs/arquitectura.md) | Cómo está organizado el código: estado, render, hojas, acciones y almacenamiento |
| [Motor de color](docs/motor-de-color.md) | CIELAB, Delta E 2000, extracción de colores y algoritmos de combinación |
| [Modelo de datos](docs/datos.md) | Qué se guarda, dónde y con qué forma |
| [Desarrollo](docs/desarrollo.md) | Correr, probar, compilar y convenciones del código |
| [Ramas y versiones](docs/ramas-y-versiones.md) | Qué contiene cada rama y cuál usar como base |
| [Hoja de ruta](docs/roadmap.md) | Estado de la Fase 1, pendientes y propuesta para la Fase 2 |
| [Prueba con usuarios](docs/guia-testers.md) | Invitación, tareas para observar y criterio de cierre de la Fase 1 |
| [Publicar en Google Play](docs/publicar-en-google-play.md) | Crear la llave de firma, compilar la versión release y requisitos de la tienda |

## Créditos y licencias de terceros

- **Colores y combinaciones:** datos del libro *A Dictionary of Color Combinations* de Sanzo Wada (1883–1967), publicado por Seigensha. Se usa el conjunto de datos [mattdesl/dictionary-of-colour-combinations](https://github.com/mattdesl/dictionary-of-colour-combinations) (licencia MIT), basado en el trabajo de [dblodorn/sanzo-wada](https://github.com/dblodorn/sanzo-wada).
- **Fotos del clóset de ejemplo:** [clothing-dataset-small](https://github.com/alexeygrigorev/clothing-dataset-small) de Alexey Grigorev (licencia CC0 1.0). Las fotos se recortaron y se ajustaron de tamaño para la app.
- **App Android:** [Capacitor](https://capacitorjs.com/) 6, con sus complementos Filesystem y Share (licencia MIT).

## Licencia

© 2026 Joshua David Bobadilla Diaz (Estelarmaster). **Todos los derechos reservados.** El código se publica solo para consulta; no se permite copiarlo, modificarlo ni usarlo sin autorización. Ver [LICENSE](LICENSE).
