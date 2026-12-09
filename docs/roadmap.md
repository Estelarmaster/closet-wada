# Hoja de ruta

## Fase 1: el clóset 🟡 en cierre

**Objetivo:** que una persona pueda registrar su ropa y armar outfits con las combinaciones de Sanzo Wada, sin depender de servicios externos.

### Hecho

- [x] Registro de prendas con foto, recorte manual (varita, lazo y pinceles) y confirmación del color de Wada.
- [x] Prendas imaginadas (lo que aún no se tiene).
- [x] Motor de combinaciones con CIELAB y ΔE2000 sobre las 348 combinaciones.
- [x] Ideas para cada prenda nueva, aunque el clóset esté vacío.
- [x] Probador por filas: deslizar, fijar una o varias prendas y completar con Wada.
- [x] Revisión en vivo de la mezcla: "Muy fiel", "Le falta un toque de…" o "Mezcla libre".
- [x] Buscador de prendas con filtros por tipo y color.
- [x] Prendas planchadas en formato de catálogo, como opción.
- [x] 159 colores con descripciones amigables, favoritos y búsqueda por ánimo.
- [x] Outfits guardados y "Lo usé hoy" para no repetir.
- [x] Pinterest como fuente de inspiración, sin copiar imágenes.
- [x] Bienvenida, guía del probador y clóset de ejemplo con 53 prendas reales.
- [x] Botón Opinar y visor de comentarios para el dueño.
- [x] APK automático por rama en GitHub Actions.

### Tareas de cierre

| # | Tarea | Estado |
| --- | --- | --- |
| 1 | Probar con 5 a 10 usuarios reales | ⏳ **Pendiente: depende de ti.** Ver [Prueba con usuarios](guia-testers.md) |
| 2 | Fusionar `prototipo-v1` en `main` y corregir las ramas viejas | ✅ Hecho (9 dic 2026) |
| 3 | Copia de seguridad: exportar e importar el clóset | ✅ Hecho en v0.2 |
| 4 | APK release firmado para Google Play | 🟡 Flujo listo; falta crear la llave y subirla como secreto. Ver [Publicar en Google Play](publicar-en-google-play.md) |
| 5 | Pruebas automáticas en GitHub Actions | ✅ Hecho: 7 recorridos con Playwright |
| 6 | Dividir `index.html` en módulos | ➡️ Movida al inicio de la Fase 2 |
| 7 | Licencia del código | ✅ Todos los derechos reservados ([LICENSE](../LICENSE)) |

**La Fase 1 se da por cerrada** cuando al menos 5 personas hayan registrado prendas propias y armado un outfit, sin problemas que lo impidan (ver la [guía](guia-testers.md#cuándo-dar-la-fase-1-por-cerrada)).

## Fase 2: venta de ropa de segunda mano (propuesta)

**Idea:** vender lo que ya no se usa, aprovechando que cada prenda ya está fotografiada, recortada y con sus colores de Wada.

**Lo que la diferenciaría:** buscar ropa usada **por color y por combinación**. Por ejemplo, "me falta algo *Olive Green* para la combinación 243". Eso conecta la venta con el clóset de cada persona.

### Primer paso técnico

**Dividir `index.html` en módulos** (datos, motor de color, interfaz, almacenamiento) con un paso de compilación sencillo que siga generando un solo archivo para `www/`. Las pruebas automáticas permiten hacerlo sin romper nada.

### Primer alcance posible

- **Publicar en venta** una prenda del clóset con un toque: reutiliza la foto, el tipo y los colores. Solo faltan precio, talla, estado y ciudad.
- **Explorar** prendas en venta filtradas por color de Wada, tipo y talla.
- **"Completa tu paleta":** sugerir prendas en venta que cubren el color que falta en el probador ("Le falta un toque de…").
- **Contacto entre comprador y vendedor:** para el primer piloto puede bastar un enlace a WhatsApp, en lugar de chat y pagos propios.

### Decisiones abiertas

| Tema | Opciones |
| --- | --- |
| Backend | Seguir con la base de datos de la página publicada (prototipo) o pasar a un backend propio (por ejemplo Supabase o Firebase) con cuentas de usuario |
| Cuentas | Hoy el APK no tiene cuentas. Vender exige identidad, perfil y reputación |
| Pagos | Contacto directo al principio, o una pasarela colombiana más adelante |
| Envíos | Entrega en persona por ciudad, o integración con transportadoras |
| Legal | Términos de uso, tratamiento de datos personales (Ley 1581 de 2012 en Colombia) y reglas sobre lo que se puede vender |
| Moderación | Revisión de publicaciones y reportes de usuarios |

## Más adelante (ideas registradas)

- **Comunidad de outfits por combinación:** que los usuarios compartan cómo se ven con una combinación de Wada, como referencia en lugar de contratar modelos.
- **Probador visual:** retomar el maniquí o el personaje 3D (ramas `maniqui` y `personaje-3d`) sobre el diseño actual.
- **Versión personal "Lado B"** con estética rock de los 80.
