# Ramas y versiones

Cada rama es una versión completa de la app que se puede probar sola. GitHub Actions compila un APK por cada rama, con el nombre `closet-wada-apk-<rama>`.

```
main ◄──────────────────────────────────────────────┐   ◄ versión de referencia (Prototipo v0.2)
  ├── maniqui ── personaje-3d                       │
  └── muestrario ── combinar-pasarela ── prototipo-v1 ┘  (fusionada en main)
```

| Rama | Qué contiene | Estado |
| --- | --- | --- |
| `main` | Empezó como la versión verde de estilo familiar (tipo Rappi). Desde el 9 de diciembre de 2026 contiene `prototipo-v1` fusionado, más la copia de seguridad, las pruebas automáticas, la firma release y la licencia: **Prototipo v0.2**. | **Versión de referencia** |
| `maniqui` | `main` más un maniquí que muestra el conjunto completo pintado con los colores de cada prenda. | Experimento |
| `personaje-3d` | `maniqui` más un probador 3D con Three.js: un personaje propio que se viste con el outfit, gira con el dedo y cambia de tono de piel. | Experimento |
| `muestrario` | Rediseño centrado en el color: paleta del día que tiñe la app, clóset por color, colores como franjas desplegables con descripciones amigables, favoritos y Pinterest como ícono. | Base del diseño actual |
| `combinar-pasarela` | `muestrario` más el nuevo Combinar (pasarela animada y luego probador por filas), prendas planchadas, clóset de prueba con fotos reales, buscador con filtros y fijar prendas. | Activa |
| `prototipo-v1` | `combinar-pasarela` más la bienvenida para usuarios nuevos, la guía del probador, el botón Opinar y el visor de comentarios para el dueño. **Prototipo v0.1.** | Fusionada en `main` |

## Cómo seguir

1. **Trabajar sobre `main`.** Las ramas nuevas (por ejemplo `fase-2-venta`) salen de `main` y vuelven a `main`.
2. **`maniqui` y `personaje-3d` son experimentos.** Si se retoma el probador visual, conviene portarlo sobre el diseño actual en una rama nueva en vez de fusionarlas, porque parten de la interfaz vieja.
3. **`muestrario`, `combinar-pasarela` y `prototipo-v1` se pueden borrar** cuando quieras, porque su contenido ya está en `main`. Borrarlas también deja de compilar sus APK.

El buscador que escribía al revés ("Imaginar prenda" y "Elegir color de Wada") está corregido en todas las ramas.

## Versión personal "Lado B"

Hubo un prototipo aparte con estética rock de los 80 para uso personal ("Clóset Lado B"). **No está en este repositorio.**

## Historia de la Fase 1

| Commit | Cambio |
| --- | --- |
| `718fa0b` | App Android con Capacitor y compilación automática del APK |
| `0d81061` | Ideas para combinar cada prenda nueva, aunque el clóset esté vacío |
| `c654d42` | Animación de carga y pantalla de bienvenida; APK por cada rama |
| `0ecf33d` | Botón para ver outfits en Pinterest |
| `8bfc0f9` | Interfaz tipo muestrario: paleta del día y clóset por color |
| `d1dba3f` · `2c46920` · `e12e90b` | Colores como franjas, descripciones amigables y favoritos |
| `31ca58e` · `772a3f8` · `a2faedc` | Pasarela animada, prendas planchadas y gancho en la pestaña |
| `4942c5d` | Combinar como probador por filas con "Combinar con Wada" |
| `f27a4b5` · `c0a121d` | Clóset de prueba con 53 prendas reales (CC0) en alta calidad |
| `e6cdbb9` · `25658d3` | La foto original manda sobre la versión planchada |
| `9d0c843` · `298b6f5` | Buscador con filtros, fijar prendas y fondo de color al fijar |
| `1ec410f` | Prototipo v0.1: bienvenida, guía del probador y Opinar |
| `43519b5` | Corrección del texto al revés en los buscadores de color |
| `5a870cb` | `prototipo-v1` fusionada en `main` |
| *v0.2* | Copia de seguridad, pruebas automáticas, firma release y licencia |
