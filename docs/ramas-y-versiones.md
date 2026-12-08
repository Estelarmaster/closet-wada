# Ramas y versiones

Cada rama es una versión completa de la app que se puede probar sola. GitHub Actions compila un APK por cada rama, con el nombre `closet-wada-apk-<rama>`.

```
main ──┬── maniqui ── personaje-3d
       │
       └── muestrario ── combinar-pasarela ── prototipo-v1   ◄ versión de referencia
```

| Rama | Qué contiene | Estado |
| --- | --- | --- |
| `main` | Primera versión completa con interfaz verde de estilo familiar (tipo Rappi): registro con recorte manual, confirmación de color, combinaciones, guardados, ideas para cada prenda, animación de carga y botón de Pinterest. | Estable, pero desactualizada |
| `maniqui` | `main` más un maniquí que muestra el conjunto completo pintado con los colores de cada prenda. | Experimento |
| `personaje-3d` | `maniqui` más un probador 3D con Three.js: un personaje propio que se viste con el outfit, gira con el dedo y cambia de tono de piel. | Experimento |
| `muestrario` | Rediseño centrado en el color: paleta del día que tiñe la app, clóset por color, colores como franjas desplegables con descripciones amigables, favoritos y Pinterest como ícono. | Base del diseño actual |
| `combinar-pasarela` | `muestrario` más el nuevo Combinar (pasarela animada y luego probador por filas), prendas planchadas, clóset de prueba con fotos reales, buscador con filtros y fijar prendas. | Activa |
| `prototipo-v1` | `combinar-pasarela` más la bienvenida para usuarios nuevos, la guía del probador, el botón Opinar y el visor de comentarios para el dueño. **Prototipo v0.1.** | **Versión de referencia** |

## Recomendación para la siguiente fase

1. **Fusionar `prototipo-v1` en `main`**, para que `main` vuelva a ser la versión de referencia y el README de GitHub coincida con la app.
2. **Dejar `maniqui` y `personaje-3d` como experimentos.** Si se retoma el probador visual, conviene portarlo sobre el diseño actual en una rama nueva en vez de fusionarlas, porque parten de la interfaz vieja.
3. **Retirar `muestrario` y `combinar-pasarela`** una vez fusionado el prototipo, porque su contenido ya está incluido.

## Corrección pendiente en ramas viejas

El buscador de "Imaginar prenda" y el de "Elegir color de Wada" escribían el texto al revés. Está corregido en `combinar-pasarela` y en `prototipo-v1` (commit `43519b5`). Las ramas `main`, `muestrario`, `maniqui` y `personaje-3d` comparten ese código y probablemente tienen el mismo error.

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
