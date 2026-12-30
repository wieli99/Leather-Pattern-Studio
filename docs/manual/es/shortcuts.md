# Teclado y navegación

Haz clic en el lienzo antes de usar los atajos de una sola letra. Mientras escribes en un campo, las teclas editan su texto. Termina o cancela los dibujos y las vistas previas en curso antes de empezar otra operación. **Ctrl/⌘** significa Control en Windows/Linux y Comando en macOS; los gestos de puntero marcados expresamente con **Ctrl** usan Control.

## Comandos habituales

| Atajo | Acción |
| --- | --- |
| Ctrl/⌘+S | Guardar el proyecto editable |
| Ctrl/⌘+Mayús+S | Guardar en… un destino nuevo (escritorio) |
| Ctrl/⌘+Z / Ctrl/⌘+Mayús+Z | Deshacer / rehacer |
| Ctrl+Y | Atajo adicional para rehacer |
| Ctrl/⌘+A | Seleccionar todos los objetos disponibles |
| Ctrl/⌘+D | Duplicar la selección |
| Ctrl/⌘+C / Ctrl/⌘+V | Copiar / pegar objetos en el puntero (última posición en el lienzo en Modelo); en las pestañas de impresión, mantén el puntero sobre el lienzo |
| Supr / Retroceso | Eliminar los objetos seleccionados desbloqueados |
| F2 en una fila de objeto | Cambiar nombre |
| Ctrl/⌘+G | Agrupar la selección |
| ? | Abrir el manual |
| Ctrl/⌘+Alt+Mayús+P | Recargar sin [complementos](#plugins/if-a-plugin-causes-problems) |
| ⌘+Q (escritorio en macOS) | Salir de la aplicación; pregunta antes de descartar los cambios sin guardar |

Copiar y pegar funciona entre el Modelo y las pestañas de impresión, y entre pestañas del navegador. Los objetos pegados son independientes, incluidas las copias de objetos de impresión vinculados. Después de **Copiar estilo**, Ctrl/⌘+V aplica en su lugar el estilo; vuelve a copiar objetos para volver a pegar objetos. Consulta [selección](#selection).

## Navegación por la vista

| Control | Acción |
| --- | --- |
| Espacio+arrastrar / arrastrar con el botón central | Desplazar la vista |
| Rueda | Desplazar la vista |
| Ctrl/⌘+rueda | Zoom en el puntero |
| F | Buscar herramientas de transformación y de contorno del Modelo |
| Ctrl/⌘+Mayús+F / botón Encuadrar | Encuadrar los objetos del Modelo o las páginas de impresión |
| Mayús+F | Encuadrar la selección del Modelo |
| Mayús+M | Ocultar o mostrar todas las cotas del Modelo (solo la vista; consulta [cotas persistentes](#measurements/persistent-measurements)) |
| Arrastrar con dos dedos / pellizcar | Desplazar y hacer zoom en pantallas táctiles (consulta [teléfonos y tabletas](#workspace/phones-and-tablets)) |

## Dibujo y dimensiones exactas

| Atajo | Acción |
| --- | --- |
| V / Mayús+V | Grupo de herramientas Seleccionar: Seleccionar objetos / Seleccionar segmentos |
| 1 / 2 | Seleccionar objetos / Seleccionar segmentos |
| P / R / C / H | Grupo de herramientas Polilínea / Rectángulo / Círculo / Formas |
| Repetir la letra del grupo / Mayús+letra | Variante siguiente / anterior |
| T | Texto |
| D / Mayús+D | Grupo Cotas, variante siguiente / anterior |
| A / Mayús+A | Grupo Indicadores, variante siguiente / anterior |
| Tab / Mayús+Tab | Entrar en los campos numéricos de construcción o recorrerlos |
| Intro | Confirmar las dimensiones introducidas o terminar un trazado |
| Esc | Salir de la entrada numérica, o cancelar el dibujo y volver a Seleccionar |
| Retroceso mientras dibujas un trazado | Quitar el último punto de anclaje pendiente |
| Flecha arriba / abajo o Mayús+rueda | Cambiar el número de lados de un polígono o de secciones de una cota |
| Mayús mientras dibujas | Restringir proporciones o dirección; consulta [dibujo](#drawing) |
| Alt | Omitir el ajuste de posición |
| Ctrl | Mostrar la longitud de los bordes seleccionados; haz clic en una etiqueta para editarla |

En el texto, Intro inserta una línea, Ctrl/⌘+Intro aplica y Esc cancela. Consulta [entrada numérica](#measurements/enter-exact-dimensions) para el bloqueo de dimensiones y las fracciones.

## Selección y transformaciones

Las herramientas de selección requieren objetos seleccionados compatibles y desbloqueados. Los atajos también funcionan cuando una herramienta de dibujo está inactiva tras completar una forma.

| Control | Acción |
| --- | --- |
| G / E / S / M / B | Mover / Rotar / Redimensionar / Simetría / Esquinas |
| O | Desfasar los contornos seleccionados |
| L | Alinear y distribuir los objetos seleccionados |
| I | Modo de costura (también sin selección) |
| K / J | Recortar / Unir |
| Tab / Mayús+Tab | Entrar en los campos de transformación o recorrerlos |
| X / Y | Restringir el eje de Mover o Redimensionar |
| V durante una transformación o Matriz polar | Colocar o recolocar un pivote Personalizado |
| Intro / clic derecho | Aplicar la transformación o la sesión de herramienta activa |
| Esc | Cancelar primero la colocación del centro; si no, cancelar la vista previa activa |
| Mayús+clic / Mayús+arrastrar | Alternar la selección / añadir los objetos totalmente incluidos |
| Ctrl+clic / Ctrl+arrastrar | Seleccionar por el interior / incluir los contornos que cruzan |
| Mayús mientras arrastras un punto de anclaje | Restringir el movimiento a 45° desde su posición original |
| Alt+clic en un borde | Insertar un punto de anclaje donde es posible |
| Doble clic en un punto de anclaje | Alternar entre vivo y suave donde es posible |
| Alt+arrastrar un tirador de curva | Mover el tirador de forma independiente |

En [Seleccionar segmentos](#selection/select-segments), la selección y la edición se aplican a los segmentos:

| Control | Acción |
| --- | --- |
| Clic / Mayús+clic | Seleccionar un segmento / añadir o quitar uno |
| Arrastrar / Mayús+arrastrar / Ctrl+arrastrar | Seleccionar los segmentos totalmente incluidos / añadirlos / incluir los segmentos que cruzan |
| Ctrl/⌘+A | Seleccionar todos los segmentos |
| G / E / S / M | Mover / rotar / redimensionar / aplicar simetría a los segmentos; se desprenden de sus formas |
| Alt+clic en un contorno | Insertar un punto de anclaje, que divide el segmento |
| Supr / Retroceso | Eliminar segmentos |
| Ctrl/⌘+Mayús+D | Separar los segmentos en objetos propios |
| Ctrl/⌘+D / Ctrl/⌘+C | Duplicar / copiar los segmentos como objetos nuevos |
| Mantener Ctrl | Mostrar la longitud de los segmentos |
| Esc | Vaciar la selección de segmentos y después volver a Seleccionar objetos |

Pasos de rotación: 1° normalmente, 5° con Mayús, 10° con Ctrl, libre con Alt. Pasos de las guías y de las medidas de esquina: 1 mm normalmente, 5 mm con Mayús, 10 mm con Ctrl; en pulgadas, 1/16 de pulgada normalmente, 1/4 de pulgada con Mayús, 1 pulgada con Ctrl. En Esquinas, Alt afecta a todas las esquinas de la forma elegida en lugar de omitir el ajuste.

## Organización de la lista de objetos

| Control | Acción |
| --- | --- |
| Mayús+clic en una fila | Seleccionar un intervalo visible |
| Ctrl/⌘+clic en una fila | Alternar una fila individual |
| Ctrl/⌘+Mayús+clic en una fila | Añadir un intervalo visible |
| Alt+Mayús+Flecha arriba / abajo | Mover la fila con el foco antes / después del elemento hermano |
| Alt+Mayús+Flecha derecha / izquierda | Mover al grupo anterior / fuera del padre |

## Sesiones de costura

| Control | Acción |
| --- | --- |
| Clic en un trazado de costura | Seleccionar su grupo; desde Seleccionar, abrir los ajustes de costura |
| Mayús+clic en un trazado de costura | Añadir o quitar grupos para fusionar o vincular |
| Ctrl+clic en un agujero | Seleccionar un agujero y mostrar sus ajustes de apariencia |
| Ctrl+Mayús+clic en un agujero | Añadir o quitar agujeros individuales |
| Alt+clic en un objeto | Seleccionar todas las costuras de ese objeto |
| Alt+Mayús+clic en un objeto | Añadir todas sus costuras a la selección |
| Mayús al colocar una línea nueva | Fusionar las costuras vecinas compatibles |
| Intro / clic derecho | Aplicar la operación activa; Línea de costura sigue activa |
| Esc | Salir de la edición de agujeros y después cancelar la operación; volver a Seleccionar cuando no hay nada en curso |
| Supr con el foco en el lienzo | Eliminar al instante las costuras seleccionadas (se puede deshacer) |
| Mantener Ctrl | Mostrar los indicadores de vínculos de costura correctos |

Consulta [líneas de costura](#stitching) para los ajustes de la línea, los márgenes y los números de agujeros iguales.

## Diseños de impresión

Los atajos habituales de guardado, historial, copiar y pegar, duplicación, agrupación y eliminación también funcionan en los diseños de impresión. Están disponibles Texto (T), Cotas (D/Mayús+D), Indicadores (A/Mayús+A), Seleccionar (V), Mover (G), Rotar (E), Simetría (M) y Alinear y distribuir (L). Usa el Modelo para editar la geometría de origen y redimensionar.

| Control | Acción |
| --- | --- |
| Teclas de flecha / Mayús+teclas de flecha | Mover uno / diez pasos (1 mm o 1/16 de pulgada por paso) |
| X / Y en Mover | Restringir el eje de movimiento |
| Alt al arrastrar para mover | Omitir el ajuste |
| Alt+clic derecho en una colocación | Voltear localmente de izquierda a derecha |
| Ctrl+Alt+clic derecho en una colocación | Voltear localmente de arriba abajo |
| Ctrl sobre el papel libre | Mostrar los controles y los números de página |
| Ctrl+clic en el papel libre | Alternar la selección de la página |
| Ctrl+arrastrar el papel libre | Mover una página autónoma |
| Esc / clic derecho al mover una página | Cancelar el movimiento de la página |

Supr solo elimina las páginas seleccionadas si están seleccionadas todas las hojas que toca su dibujo. Consulta [páginas y montaje](#printing/pages-and-assembly).

## Ajustes numéricos

Pasa el puntero por un campo numérico editable y usa **Alt+rueda** para aumentar (hacia arriba) o reducir (hacia abajo) su valor en 1. Añade **Mayús** para pasos de 5 o **Ctrl** para pasos de 10 (Ctrl tiene prioridad). Los campos de longitud usan la unidad mostrada, también las pulgadas. El campo recibe el foco y respeta sus límites. Se omiten los campos vacíos, mixtos, no válidos, desactivados y de solo lectura. Se mantiene el comportamiento habitual de Aplicar, Cancelar y deshacer en las ediciones de propiedades.

Los ajustes con la rueda se detienen en los valores mínimo y máximo, aunque un paso mayor los supere. El número de agujeros de costura se detiene en el número que cabe en el trazado actual con el espaciado y los márgenes actuales.

Escribe `{` (vinculada) o `{=` (valor copiado una vez) en un campo numérico, un nombre o una etiqueta para mostrar las [variables](#measurements/reuse-values-with-variables). Mientras se muestra la lista, Flecha abajo y Flecha arriba resaltan una variable, Intro o Tab la insertan y Esc cierra la lista. Alt+rueda y las teclas de flecha sustituyen una fórmula vinculada por un número y terminan el vínculo.

Consulta [fórmulas numéricas](#measurements/calculate-values-in-numeric-fields), [variables](#measurements/reuse-values-with-variables), [sesiones de costura](#stitching) y [selección de herramientas y vistas previas](#transforms) para el comportamiento de cada operación.

## Alinear y distribuir

Pulsa **L** o abre **Alinear y distribuir** con la búsqueda de herramientas **F**. Elige como máximo una disposición Horizontal y una Vertical y después pulsa Intro en el lienzo o haz clic derecho para aplicar; Esc descarta. Hacer clic en una disposición devuelve el foco al lienzo; los botones activados con Intro o Espacio mantienen el foco. Consulta [alinear y distribuir](#transforms/align-and-distribute).

## Calibrar imagen

Abre **Calibrar imagen** con la búsqueda de herramientas **F** con una imagen seleccionada. Haz clic en dos puntos de la imagen; **Mayús** mantiene el segundo punto en pasos de 45° y Esc retrocede un punto. Escribe la distancia conocida y pulsa Intro o haz clic derecho para aplicar; Esc descarta. Consulta [calibrar una imagen importada](#files/calibrate-an-imported-image).

## Matrices

Abre Matriz rectangular o Matriz polar con la búsqueda de herramientas **F**. Elige los extremos o un centro en el lienzo
y revisa la vista previa estable. Mayús+rueda cambia el número activo. Consulta [matrices](#transforms/rectangular-array).

Durante la colocación de puntos: **Mayús** restringe la dirección a 45°, **X/Y** restringe un eje (repítelo para liberarlo)
y **Alt** omite el ajuste a objetos y a la cuadrícula. **V** recoloca el centro de una matriz polar. Las vistas previas del centro siguen al
puntero hasta la confirmación; la matriz confirmada se mantiene estable.

Intro o el clic derecho confirma un punto pendiente; una confirmación aparte durante la revisión crea las copias.
Los botones con el foco mantienen la activación nativa con Intro/Espacio, incluidos Cancelar y las acciones de selección de punto.

## Ayuda de la herramienta contextual

La Ayuda de la herramienta muestra los controles de la operación y la etapa actuales. Pon el foco en un campo numérico para ver sus controles de confirmación, cancelación y ajuste. Intro o Espacio activa el botón que tiene el foco; Intro en el lienzo confirma la operación actual. Durante la selección de puntos u objetos, la confirmación termina esa etapa antes de aplicar la herramienta.
