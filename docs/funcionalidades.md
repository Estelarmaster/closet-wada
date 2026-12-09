# Funcionalidades

Guía de lo que hace la app, pantalla por pantalla. Describe el **Prototipo v0.2** (rama `main`).

La app tiene cuatro pestañas abajo (**Inicio**, **Combinar**, **Colores** y **Guardados**) y un botón **+** central para agregar prendas.

---

## Primera vez: bienvenida

Al abrir la app por primera vez aparece una bienvenida de cuatro pantallas. Se pasa deslizando, con **Siguiente** o con las flechas del teclado, y se puede **Saltar**.

1. **"Tu clóset, en clave de color."** Franjas con la paleta del día y una prenda real encima.
2. **Quién fue Sanzo Wada.** Explica las 348 combinaciones, con tres de ejemplo.
3. **Así funciona.** Tres pasos: fotografiar y recortar, confirmar el color, armar outfits con el pin y ✦.
4. **¿Por dónde empiezas?** Dos opciones:
   - **Registrar mi primera prenda:** abre el menú para agregar prendas.
   - **Explorar con un clóset de ejemplo:** lleva a Combinar con el clóset de ejemplo.

La bienvenida se muestra una sola vez. Se puede volver a ver desde **Combinar › Ajustar › Ver la bienvenida otra vez**.

## Clóset de ejemplo

Mientras el usuario no tenga prendas propias, la app muestra un clóset de ejemplo con **53 prendas reales** recortadas: 20 de arriba, 17 de abajo, 6 pares de zapatos, 4 vestidos, 3 chaquetas y 3 accesorios. Así cualquier persona puede probar el probador sin subir nada.

- En cuanto se registra la primera prenda propia, el ejemplo desaparece.
- Las prendas de ejemplo no se pueden editar ni guardar en outfits. Sí se pueden planchar para ver cómo quedan, pero ese cambio no se guarda.
- Quien ya tiene prendas puede volver a verlo desde **Combinar › Ajustar › Usar clóset de prueba con fotos reales**, sin que su clóset cambie.

---

## Inicio

- **Paleta de hoy.** Cada día la app elige una combinación de Wada de 3 o 4 colores, que también tiñe el color de acento de toda la interfaz.
  - Debajo de la paleta se ve qué prenda del clóset cubre cada color. Si falta alguno, aparece un **+** para imaginar una prenda de ese color.
  - "Ver otra" cambia la paleta y "Vístete con ella" abre la combinación completa.
- **Tu clóset por color.** Una barra con los colores principales del clóset, cada uno con ancho proporcional a la cantidad de prendas. Tocar un color filtra la lista.
- **Buscador.** Busca por nombre, tipo o color, en español o con el nombre de Wada, sin importar las tildes.
- **Filtros por tipo:** Arriba, Abajo, Vestido, Abrigo, Zapatos, Accesorio y Archivadas.
- **Fichas de prenda.** Cada una muestra la foto (o la versión planchada) y una franja con su color de Wada.
  - Primero aparecen las prendas con foto real y después las planchadas o imaginadas.
  - El saludo con el nombre de la persona solo aparece en Inicio.

## Agregar una prenda (+)

El menú tiene tres opciones: **Tomar foto**, **Subir de la galería** e **Imaginar prenda**.

### 1 · Recortar

La app quita el fondo automáticamente al abrir la foto. Después el usuario corrige con:

| Herramienta | Qué hace |
| --- | --- |
| **Varita** | Toca el fondo y se borra todo lo conectado de un color parecido. Tiene control de tolerancia. |
| **Lazo** | Dibuja alrededor de la prenda y se borra todo lo que queda afuera. |
| **Borrar** | Pincel para quitar lo que sobra. |
| **Recuperar** | Pincel para devolver partes de la prenda que se borraron por error. |

También tiene deshacer (hasta 15 pasos) y limpieza de manchas sueltas.

### 2 · Confirmar el color

La app propone hasta tres colores de Wada para la prenda, cada uno con su peso. Para cada color, el usuario puede:

- confirmarlo,
- **elegir otro** desde un buscador con los 159 colores,
- o descartarlo.

Además se elige el tipo de prenda, se le puede dar nombre y se puede marcar como **neutra**. Una prenda neutra combina con todo y nunca bloquea una combinación.

### 3 · Cómo quieres verla

En este paso se ven lado a lado la **Foto recortada** (opción por defecto) y la versión **Planchada**. Si se elige Planchada, el usuario escoge la forma y el patrón (ver [Planchar](#planchar)).

### Al guardar

Se abre **Ideas para combinar**: combinaciones de Wada que funcionan con esa prenda, marcando qué otras prendas del clóset sirven y qué colores faltan. Funciona aunque el clóset esté vacío.

### Imaginar prenda

Permite registrar algo que todavía no se tiene: se elige el tipo, un color de Wada desde el buscador y un nombre. Sirve para ver con qué combinaría antes de comprarlo.

## Planchar

Planchar muestra una prenda en formato de catálogo en vez de la foto. Se configura desde la ficha de la prenda, en **Cómo se ve**.

- **Formas (13):** camiseta, camisa, buzo, chaqueta, pantalón, short, falda, vestido, enterizo, tenis, botas, bolso y gorra. Las que se ofrecen dependen del tipo de prenda.
- **Patrones (7):** liso, rayas, rayas verticales, cuadros, puntos, bloques y **tela de tu foto**. Este último toma un cuadro de la foto, elegido con el dedo, y lo repite en espejo para que no se noten las uniones.
- **Colores:** se usan los colores de Wada confirmados para la prenda.
- **Preferencia general:** **Combinar › Ajustar › Mostrar mis prendas** ofrece "Fotos originales" (por defecto) o "Todas planchadas". Con fotos originales solo se ven planchadas las prendas sin foto y las que el usuario planchó a propósito.

---

## Combinar: el probador

Combinar funciona como un probador por filas: una fila deslizable por cada tipo de prenda, sobre fondo blanco.

- **Filas:** **Arriba**, **Abajo** y **Zapatos** siempre están. **Saco** y **Accesorio** se agregan con los botones "+ Saco" y "+ Accesorio".
- **Vestidos:** si en la fila de arriba se elige un vestido, la fila de abajo se oculta.
- **Deslizar:** cada fila se desliza con el dedo (o arrastrando con el mouse). La prenda del centro es la elegida y las vecinas se ven a los lados, más pálidas. Las prendas de cada fila están ordenadas por color, con los neutros al final.
- **Ficha:** tocar la prenda del centro abre su ficha.
- **Guía:** la primera vez aparece una tarjeta oscura que explica deslizar, fijar y ✦.

### Fijar prendas (📌)

Cada fila tiene un pin a la derecha. Una prenda fijada queda quieta:

- toda la fila se pinta con un color de Wada que complementa la prenda, tomado de sus propias combinaciones;
- las prendas vecinas desaparecen;
- si se intenta deslizar, la prenda se sacude y en el celular vibra brevemente.

Se pueden fijar varias filas a la vez.

### Combinar con Wada (✦)

- **Sin nada fijado:** el botón arma una combinación completa de Wada con el clóset.
- **Con prendas fijadas:** el botón pasa a llamarse **Completar con Wada** y solo cambia las filas libres.

Cada toque muestra la siguiente opción ("Opción 2 de 6"), y las filas llegan con un pequeño escalonado.

### Lo que dice el pie del probador

Debajo de las filas, la app revisa en vivo lo que se armó:

- **"Combinación N.º 190 · Muy fiel"** cuando la mezcla está en el diccionario, con la paleta de Wada en puntos.
- **"Le falta un toque de…"** cuando falta un solo color; sugiere completarlo, por ejemplo con un accesorio.
- **"Mezcla libre"** cuando la mezcla no está en Wada. Igual se puede guardar.
- **Franja:** muestra los colores reales de las prendas puestas.
- **Lista de prendas:** para cada prenda dice el color que cubre. Si su color solo se acerca al de la paleta, dice "Hace de" seguido del color que reemplaza; si es neutra, dice "Neutro".
- **Botones:** **Guardar**, **Pinterest** y **Combinar con Wada (✦)**.

### Barra de búsqueda

Arriba de Combinar hay una barra de búsqueda con dos íconos integrados a la derecha:

- **Ver todas** (con el número de combinaciones posibles): una cuadrícula de miniaturas. Al tocar una, se carga en las filas. Respeta lo fijado.
- **Ajustar:** "¿Qué tan fiel a la paleta de Wada?" (de *Muy fiel* a *Más opciones*), "Mostrar mis prendas", copia de seguridad, clóset de prueba, volver a ver la bienvenida y dar una opinión.

Al tocar la barra se abre el buscador de prendas:

- **Filtros:** por tipo y por color (círculos con los colores del clóset).
- **Prendas puestas:** las que están en el probador se marcan como "Puesta".
- **Probar:** tocar una prenda la pone en su fila.
- **Fijar:** el pin de cada tarjeta la pone en su fila y la fija.

## Colores

Los 159 colores de Wada se muestran como franjas a lo ancho que se despliegan al tocarlas.

- **Cada color tiene:**
  - una frase que lo describe;
  - **Transmite**: la sensación que da;
  - **Te recuerda a**: una imagen que lo evoca;
  - **Lúcelo en**: una prenda sugerida;
  - un acceso a sus combinaciones y otro a Pinterest.
- **Mis favoritos / Todos:** se marca un color con el corazón. Si hay favoritos, la pestaña abre en ellos para no tener que recorrer los 159.
- **Buscador por nombre o por ánimo:** por ejemplo "rosado", "calma" o "verano".
- **Combinaciones:** al abrir una, cada color se despliega como acordeón.

## Guardados

Lista los outfits guardados, con su combinación (o "Mezcla libre") y sus prendas.

- **Lo usé hoy:** anota la fecha en el outfit. Los outfits usados en los últimos 7 días bajan en las sugerencias, para no repetir.
- **Prendas eliminadas:** si una prenda del outfit se eliminó, el outfit lo indica.

## Pinterest

El ícono de Pinterest abre una búsqueda como "outfit azul rojo", con los nombres en español de los colores de la combinación. La app no descarga ni copia imágenes de Pinterest.

## Opinar (testers)

El botón **Opinar** (abajo a la izquierda) abre un formulario corto:

- **Calificación:** con cinco caras.
- **Etiquetas rápidas:** por ejemplo "Me perdí en algún paso" o "Recortar es difícil".
- **Dos preguntas abiertas:** qué gustó y qué mejoraría.

Junto con la opinión se envía la pantalla actual, cuántas prendas tiene la persona y la versión de la app.

- **Dónde se guardan:** en la base de datos de la página web.
- **Quién las lee:** solo el dueño, en **Ajustar › Comentarios de testers**, con nombre, cara, etiquetas y promedio.
- **Si no se puede guardar** (en la APK o para alguien con permiso solo de lectura): la app ofrece enviar la opinión por WhatsApp o copiarla.

## Copia de seguridad

En el APK y en el navegador, el clóset vive solo en ese dispositivo: si se borra la app o se cambia de celular, se pierde. La copia de seguridad lo evita.

- **Dónde está:** en **Combinar › Ajustar › Copia de seguridad** y con el enlace "Copia de seguridad" al final de Inicio.
- **Exportar:** crea un archivo `closet-wada-AAAA-MM-DD.json` con todas las prendas (con sus fotos, reducidas a WebP de hasta 1200 px), los outfits guardados y los colores favoritos.
  - En el celular se abre el menú de compartir de Android, para guardarlo en Drive, Archivos o enviarlo por WhatsApp.
  - En el navegador se descarga.
  - En la página publicada, el navegador pide confirmar la descarga.
- **Importar:** se elige el archivo y la app muestra cuántas prendas y outfits trae antes de agregarlos.
  - Las prendas que ya están no se duplican y nada de lo actual se borra.
  - Los outfits se reconectan con sus prendas.
- **Recordatorio:** en Inicio, si hay 5 prendas o más guardadas solo en el dispositivo y no hay una copia de los últimos 30 días, aparece una nota para hacerla.

## Accesibilidad

- **Teclado:** botones con etiquetas para lectores de pantalla y navegación por teclado (Enter o Espacio en tarjetas, flechas en la bienvenida, Escape para cerrar).
- **Movimiento reducido:** con esa preferencia activada, las animaciones se reemplazan por cambios simples.
- **Modo oscuro:** sigue la configuración del sistema.
