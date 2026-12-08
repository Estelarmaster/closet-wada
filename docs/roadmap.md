# Hoja de ruta

## Fase 1: el clóset ✅ funcional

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

### Para cerrar la Fase 1

Ordenado por prioridad:

1. **Probar con usuarios reales.** Todavía no hay opiniones registradas. Compartir el prototipo con 5 a 10 personas como Colaboradores y revisar sus respuestas en **Ajustar › Comentarios de testers**.
2. **Fusionar `prototipo-v1` en `main`** y corregir el buscador que escribe al revés en las ramas viejas (ver [Ramas y versiones](ramas-y-versiones.md)).
3. **Respaldo del clóset.** En el APK todo vive en el celular: si se pierde o se borra la app, se pierde el clóset. Como mínimo, exportar e importar un archivo `.json` con las fotos.
4. **APK release firmado** para distribuir fuera de pruebas y preparar Google Play. Requiere llave de firma, ícono y pantalla de inicio propios, política de privacidad y ficha de la tienda.
5. **Pruebas automáticas** de los recorridos principales en `tests/`, ejecutadas en GitHub Actions.
6. **Dividir `index.html` en módulos** (datos, motor, interfaz) con un paso de compilación sencillo, antes de que la Fase 2 lo haga crecer más.
7. **Licencia del código:** decidir si el repositorio es privado o abierto, y con qué licencia.

## Fase 2: venta de ropa de segunda mano (propuesta)

**Idea:** vender lo que ya no se usa, aprovechando que cada prenda ya está fotografiada, recortada y con sus colores de Wada.

**Lo que la diferenciaría:** buscar ropa usada **por color y por combinación**. Por ejemplo, "me falta algo *Olive Green* para la combinación 243". Eso conecta la venta con el clóset de cada persona.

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
