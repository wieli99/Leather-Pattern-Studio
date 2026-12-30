# Transformaciones y herramientas de contorno

1. Selecciona uno o varios objetos compatibles en el lienzo o en Objetos del modelo. Las operaciones de edición siguen desactivadas mientras no haya una selección inicial.
2. Elige Mover (G), Rotar (E) o Redimensionar (S).
3. Arrastra el manipulador o pulsa Tab para introducir valores numéricos.
4. Aplica con Intro, el clic derecho o Aplicar. Esc cancela la vista previa.

## Ejes y pivote
Mover y Redimensionar admiten restricciones a los ejes X/Y. Para un solo objeto, elige los ejes Local o Global. La fila de iconos **Pivote** ofrece **Marco delimitador** (el centro de los límites combinados), **Mediana** (la media de los centros de los objetos, con el mismo peso) y **Personalizado**. Los pivotes automáticos siguen la selección de la vista previa actual. Haz clic en Personalizado o pulsa V y después haz clic para colocar un pivote personalizado; volver a hacer clic en Personalizado o pulsar V lo recoloca. Pasa el puntero por los iconos para ver sus nombres. Esc cancela la colocación y restaura el modo de pivote anterior. Los pivotes personalizados se quedan fijos aunque cambie la selección. Elige Marco delimitador o Mediana para volver a la colocación automática. Cambiar el pivote conserva la geometría pendiente. Las nuevas sesiones de herramienta empiezan con Marco delimitador. Alt omite el ajuste del pivote.

## Rotación
Al arrastrar se rota en pasos de 1°. Ctrl usa 10°, Mayús 5°, y Alt permite una rotación libre. Los ángulos numéricos permiten una entrada exacta.

## Redimensionar
Arrastra para un redimensionado proporcional, usa un tirador de eje para redimensionar en una sola dirección o introduce factores X/Y independientes. Un factor de 1 conserva esa dimensión. Esto también estira los dibujos SVG importados: usa X con Y en 1 para cambiar solo el ancho, o Y con X en 1 para cambiar solo el alto. La casilla de proporciones de Propiedades controla por separado los campos Ancho y Alto.

Las transformaciones siguen siendo vistas previas hasta que se aplican. Las herramientas se abren con sus objetivos iniciales confirmados. Haz clic en el botón **Seleccionar objetos** para volver a elegir los objetivos y después en **Confirmar selección**. Mientras eliges, los manipuladores, la colocación del pivote y Aplicar están desactivados; la vista previa sigue visible. En el lienzo, un clic simple selecciona solo ese objeto y Mayús+clic lo añade o lo quita. Mientras eliges varios objetivos aparece un recordatorio bajo Confirmar selección. Los paneles de objetos mantienen los intervalos con Mayús+clic y la alternancia con Ctrl/⌘+clic. Quitar un objetivo descarta sus ediciones sin aplicar y conserva las ediciones pendientes de los demás objetivos. Los objetos recién seleccionados usan los ajustes de transformación actuales; Esquinas y Recortar empiezan sin ediciones en los objetos recién seleccionados. Cancelar restaura la selección de antes de abrir la herramienta. Aplica o cancela antes de editar las Propiedades.

## Desfase

Selecciona uno o varios contornos y pulsa **O**, o busca **Desfase** con Buscar (**F**). Introduce una distancia con signo o arrastra el contorno de la vista previa para fijarla. Arrastrar una vista previa actualiza el desfase de todos los objetos seleccionados con la misma distancia; al soltar, la vista previa queda para revisarla. Elige esquinas **Vivas** o **Redondeadas**; Vivas es el valor predeterminado. Aplicar, Intro o el clic derecho crea copias de contorno separadas y sin relleno en un solo paso de deshacer. Esc o Cancelar descarta la vista previa. Los objetos originales y sus costuras no cambian; los nuevos desfases quedan seleccionados tras aplicar.

Las distancias positivas amplían los contornos cerrados y las negativas los reducen. En una línea o un trazado abierto, un valor positivo coloca el desfase a la izquierda al recorrerlo de su inicio a su final; uno negativo lo coloca a la derecha. Las distancias usan las unidades elegidas. Se admiten líneas, trazados, curvas, rectángulos, círculos, elipses y arcos. La vista previa debe seguir siendo un contorno válido. Si la distancia produce un resultado colapsado o superpuesto, redúcela o cambia el estilo de esquina antes de aplicar.

Desfase no está disponible cuando la selección contiene texto, imágenes, indicadores, objetos ocultos o bloqueados, o guías que solo son costura. Si un desfase hacia dentro colapsa o no se puede desfasar otro contorno seleccionado, el panel nombra el objeto que falla y Aplicar sigue desactivado. Cambia la distancia o el estilo de esquina para continuar.

Alt+rueda o las teclas de flecha en el campo de distancia saltan el cero al pasar entre valores positivos y negativos. Un cero escrito sigue sin ser válido.

El arrastre sigue Ajustar a la cuadrícula y Ajustar a objetos cuando están activados. Mantén Alt mientras arrastras para omitir el ajuste.

![Vista previa de un desfase hacia dentro y ajustes de distancia](/manual/images/offset.png)

![Vista previa de redimensionado con factores de escala numéricos y controles de pivote](/manual/images/transforms.png)

![Dibujo SVG redimensionado de forma independiente en X y en Y](/manual/images/svg-resize.png)

## Radios de esquina individuales

Selecciona rectángulos o polígonos cerrados de lados rectos y elige Esquinas (B), junto a Mover, Rotar y Redimensionar. Arrastra los puntos hacia dentro para redondear una esquina. Arrastra hacia fuera para reducir el radio a cero y sigue hacia fuera para crear un chaflán recto. Arrastra hacia dentro para invertir la transición. Haz clic en un punto para elegir Redondeo o Chaflán e introducir un radio o una distancia exactos. La distancia del chaflán mide distancias iguales a lo largo de ambos bordes contiguos. Cambiar de estilo conserva los extremos del corte. Los controles Estilo de todas las esquinas y Todas las esquinas están disponibles en cuanto se abre Esquinas y afectan a todos los objetos seleccionados. Con estilos mezclados, elige Redondeo o Chaflán antes de introducir una medida. Hacer clic en un punto añade los controles de la esquina individual bajo los controles generales. Los radios de esquina mostrados siguen las unidades elegidas; la geometría guardada conserva toda su precisión. Los valores usan longitudes locales. En modo milímetros, los pasos predeterminados son de 1 mm, 5 mm con Mayús y 10 mm con Ctrl (Ctrl tiene prioridad).

Alt aplica el tratamiento y la medida actuales a todas las esquinas de la forma elegida y se combina con Mayús o Ctrl. Ajusta varias esquinas en una misma vista previa; Intro, el clic derecho o Aplicar lo confirma todo en un solo paso de deshacer. Esc o Cancelar descarta la vista previa. Las medidas de esquina se detienen en las longitudes de borde disponibles. Ctrl muestra las cotas fuera de esta herramienta. Los trazados abiertos y las curvas no tienen puntos de radio.

![Distancia de chaflán y controles de esquina](/manual/images/corner-chamfer.png)

![Radio de esquina individual, puntos de esquina, cotas de borde y edición numérica exacta](/manual/images/corner-radii.png)

Los ajustes de las herramientas aparecen junto a la barra lateral. Desplázate dentro de los paneles largos para llegar a los controles adicionales.

## Recortar

Recortar solo cambia los objetos seleccionados; los contornos visibles no seleccionados siguen aportando límites de cruce. Elige el icono de tijeras para activar Recortar, o pulsa **K** con el foco en el lienzo. Elige los objetivos con Seleccionar objetos si hace falta. El icono sigue resaltado mientras Recortar está activo; Esc quita el resaltado. Pasa el puntero por un contorno para resaltar la parte que se eliminará con un trazo rosa grueso y un halo de contraste. Haz clic para previsualizar la eliminación de esa parte entre esquinas o cruces. Haz varios cortes y después usa Aplicar, Intro o el clic derecho para guardarlos en un solo paso de deshacer. Cancelar o Esc descarta todos los cortes y sale de Recortar. También se pueden recortar curvas, círculos, elipses, arcos y esquinas redondeadas. Los cortes se detienen en los cruces, los extremos abiertos o las esquinas vivas; los puntos de anclaje de las Curvas y de las Curvas con puntos de control también detienen los cortes, incluidos los suaves. En los demás contornos, las uniones suaves y las costuras de cierre no detienen un corte. Hacer clic en un círculo o una elipse aislados lo elimina por completo. Recortar cambia a Seleccionar; Aplicar y Cancelar dejan Seleccionar activo. Las curvas conservadas siguen siendo editables; las curvas interpoladas pasan a ser curvas con puntos de control tras el recorte. Para mover, rotar, redimensionar, aplicar simetría, separar o copiar esas partes en lugar de eliminarlas, usa [Seleccionar segmentos](#selection/select-segments).

![Parte curva resaltada para recortarla entre cruces](/manual/images/trim.png)

## Simetría

Selecciona objetos y elige Simetría (M), junto a Redimensionar. Haz clic en una línea de eje X, Y, +45° o −45° del lienzo para reflejar la selección respecto a ella pasando por el pivote. Al pasar el puntero se resaltan los ejes y los bordes rectos que se pueden elegir. Activar la herramienta no cambia la geometría hasta que haces clic en un objetivo. La ventana emergente conserva la lista desplegable de ejes Local/Global. X refleja respecto al eje X e invierte Y. Usa los ejes Global/Local y el selector de Pivote como en las demás transformaciones.

Haz clic en un segmento recto de un contorno para usar su recta de apoyo infinita. Los objetos seleccionados pueden aportar el borde de referencia. Las curvas no pueden aportar un eje. Aplicar, Intro o el clic derecho sustituye la selección en un solo paso de deshacer; Cancelar o Esc descarta la vista previa.

## Alinear y distribuir

Selecciona dos o más objetos y pulsa **L**, o elige **Alinear y distribuir** con Buscar (**F**). Añádelo a favoritos para acceder con un clic. **Relativo a** fija con qué se alinean los objetos: los límites de la **Selección** (el valor predeterminado), o un objeto de referencia que se queda en su sitio: **Primero seleccionado**, **Último seleccionado**, **El más grande** o **El más pequeño**.

El panel tiene una columna **Horizontal** y otra **Vertical**. Elige como máximo un botón en cada una para combinarlas, por ejemplo centrar horizontalmente mientras igualas los espacios verticales. Otro botón de la misma columna sustituye esa elección; el botón seleccionado la anula.

- **Alinear** alinea los bordes izquierdos, los centros o los bordes derechos, o bien los bordes superiores, los centros o los bordes inferiores.
- **Distribuir centros** espacia uniformemente los centros de los objetos. **Igualar espacios** hace iguales los espacios entre los objetos. Ambos necesitan tres objetos o más y dejan en su sitio los dos objetos más exteriores. Los espacios iguales mantienen fijos los objetos que llegan más lejos y no están disponibles cuando los objetos son demasiado anchos para caber uno junto a otro entre ellos.
- **Espacios** elige cómo espacia **Igualar espacios** los objetos. **Igual** reparte el espacio existente entre los objetos exteriores. **Exacto** coloca los objetos a un **Espacio** fijo entre sí, en su orden a lo largo del eje; cero los pone uno contra otro. El objeto de referencia se queda en su sitio o, relativo a la selección, el objeto que empieza primero a lo largo del eje. Los espacios exactos necesitan dos objetos o más y también separan los objetos que se superponen.

La vista previa siempre se calcula a partir de las posiciones originales, así que cambiar una elección o la referencia nunca parte de una vista previa anterior. Las posiciones usan los ejes del mundo y los límites exteriores de cada objeto. Aplicar, Intro en el lienzo o el clic derecho mueve los objetos en un solo paso de deshacer. Cancelar o Esc descarta la vista previa, igual que Deshacer o Rehacer con el panel abierto.

Un grupo seleccionado se mueve como un solo objeto, y las costuras siguen a su pieza. Los objetos bloqueados u ocultos no se pueden alinear. Usa **Seleccionar objetos** para cambiar los objetivos; los clics en el lienzo no los cambian mientras el panel está abierto. Alinear y distribuir también funciona en las pestañas de impresión; consulta [alinear y distribuir objetos de impresión](#printing/align-and-distribute-print-objects).

![Panel Alinear y distribuir con una vista previa horizontal y vertical combinada](/manual/images/align-distribute.png)

## Unir

Unir está siempre visible junto a las demás herramientas de selección. Selecciona un objeto compatible para empezar y después elige otros objetos en el lienzo o en Objetos del modelo. Unir fusiona contornos cerrados, incluidas formas redondeadas, círculos, elipses y curvas cerradas. Los resultados pueden contener agujeros y piezas separadas dentro de un mismo objeto compuesto. Una unión que mezcla contornos de corte DXF con capas de relleno SVG solo visuales exige que el resultado sea una sola pieza conectada. En los trazados rectos abiertos, toda la selección debe formar un único trazado sin ramificaciones con extremos coincidentes. No se admiten el texto, las selecciones que mezclan contornos abiertos y cerrados, los contornos que se cortan a sí mismos, los objetos bloqueados u ocultos ni los objetos con costuras o transferencias de costura activas.

Elige Unir o pulsa **J** con el foco en el lienzo en el modo Seleccionar para abrir sus selectores. Elige otros objetos para previsualizar el resultado y después usa Aplicar, Intro en el lienzo o el clic derecho para guardar un solo paso de deshacer. Cancelar o Esc restaura los objetos originales. El objeto seleccionado que está más al fondo es el objetivo inicial; el resultado conserva el nombre y la apariencia del objetivo. Los resultados de contornos cerrados son trazados compuestos con puntos de anclaje y tiradores de curva editables; los trazados rectos abiertos siguen siendo polilíneas.

Unir también puede conectar dos o más objetos Curva y Curva con puntos de control por sus extremos coincidentes. Selecciona solo curvas que formen una única cadena abierta sin ramificaciones. El resultado es una Curva con puntos de control que conserva los segmentos existentes y cualquier esquina en una unión; no los suaviza. Las curvas pueden invertirse automáticamente. Los cruces interiores no son conexiones. En la unión de trazados abiertos no se admiten bucles cerrados, ramificaciones ni curvas mezcladas con objetos rectos. En cambio, las curvas cerradas, los círculos, las elipses y los arcos de círculo completo pueden participar en la fusión de contornos cerrados.

![Curvas conectadas en la vista previa de Unir, con solo Unir resaltado y los controles Aplicar/Cancelar](/manual/images/merge.png)

## Restar, Intersecar y Excluir

Estas herramientas aparecen junto a Unir y actúan sobre contornos cerrados. Admiten curvas, esquinas redondeadas, agujeros y piezas desconectadas. Los trazados abiertos y los contornos que se cortan a sí mismos no pueden participar. Quita las costuras y las transferencias de costura activas antes de usar un objeto de origen.

- **Restar** quita todos los demás objetos seleccionados del objeto seleccionado que está más al fondo en el orden de dibujo.
- **Intersecar** conserva el área común a todos los operandos.
- **Excluir** conserva las áreas cubiertas por un número impar de operandos (o exclusivo).

Con un solo objeto seleccionado, elige Restar y después usa **Seleccionar objetos que restar** para elegir los objetos de corte haciendo clic en sus contornos o interiores en el lienzo, o en sus nombres en el panel de objetos. Los objetos de corte aparecen en rojo en Objetos del modelo. Los botones de selección muestran recuentos; usa el lienzo o el panel de objetos de la derecha para cambiar los objetos seleccionados. Vuelve a hacer clic en un objeto de corte elegido mientras su selector está activo para excluirlo. **Seleccionar objetivo** te permite elegir otra base; la base anterior pasa a ser un operando más. El selector activo usa un fondo y un borde de acento. Unir, Restar, Intersecar y Excluir muestran el recordatorio de Mayús+clic mientras su selector de varios objetos está activo; se oculta mientras eliges el Objetivo único. Los clics normales también alternan los operandos booleanos. Vuelve a hacer clic en el botón para dejar de elegir. La vista previa sigue visible y Aplicar sigue disponible siempre que los operandos actuales sean válidos. Elegir un objetivo activa el selector de los demás objetos. Elegir otros objetos mantiene visible la vista previa en directo. Los mismos selectores están disponibles para Unir (incluidos los trazados abiertos), Intersecar y Excluir.

Revisa la vista previa antes de usar Aplicar, Intro o el clic derecho. Un resultado vacío válido se indica de forma explícita: aplicarlo elimina todos los objetos de entrada. Los errores desactivan Aplicar. Cancelar o Esc restaura los objetos originales y la selección. Aplicar consume los operandos y crea un solo paso de deshacer; Deshacer y Rehacer restauran la operación completa.

Tab y Mayús+Tab pasan de un control a otro. Intro o Espacio activa el botón que tiene el foco, incluidos los botones de selección; Intro en el lienzo o el clic derecho aplica una vista previa válida. Esc cancela desde el lienzo, las opciones o el panel de objetos. Aplicar y Cancelar devuelven el foco al lienzo. No se añaden nuevos atajos globales; Unir mantiene J.

Los resultados siguen siendo editables: arrastra los puntos de anclaje y los tiradores de sus contornos, usa las transformaciones, Recortar, Desfase o une una costura a un contorno concreto. Los contornos separados nunca forman un tramo de costura continuo. Los proyectos guardados y las exportaciones de impresión conservan los agujeros.

![Vista previa de Restar con un objeto de corte rojo y los controles de los operandos](/manual/images/boolean-subtract.png)

Recortar exige que cada objetivo sea un contorno compatible; el texto, los indicadores y las cotas no pueden ser objetivos. Línea de costura está desactivada cuando solo hay texto seleccionado y sigue disponible para los contornos compatibles en una selección mixta. Las selecciones bloqueadas mantienen estas herramientas desactivadas.

En modo pulgadas, los pasos de distancia de guías y esquinas son de 1/16 de pulgada normalmente, 1/4 de pulgada con Mayús y 1 pulgada con Ctrl. Consulta [Cotas y ajuste](#measurements) para la entrada de fracciones. Los pasos de rotación siguen en grados.


## Copiar a lo largo de un trazado

Selecciona un objeto y elige **Copiar a lo largo de un trazado**. Usa **Seleccionar origen** y **Seleccionar trazado** para elegir objetos en el lienzo o en Objetos del modelo. El trazado puede ser un trazado abierto o un único contorno cerrado. Su inicio y su dirección guardados determinan la colocación; coloca el origen respecto a ese inicio antes de usar la herramienta.

Elige **Espaciado** para distancias fijas o **Número** para una cantidad de copias nuevas. El número excluye el original y acepta enteros de 1 a 1000; el espaciado debe ser de al menos 0.01 mm. Las teclas de flecha y Alt+rueda respetan estos límites. Los trazados abiertos incluyen el extremo final en el modo Número; los contornos cerrados reparten las copias alrededor del bucle sin duplicar la costura de cierre. **Rotar con el trazado** gira cada copia alrededor de su propio centro a medida que el trazado se curva. Los centros de las copias quedan en las mismas posiciones con esta opción activada o desactivada; se conserva el desplazamiento del origen respecto al inicio del trazado. Desactívala para conservar la orientación original.

Revisa la vista previa y elige **Aplicar**, pulsa Intro en el lienzo o haz clic derecho. Esc o **Cancelar** descarta la vista previa. Aplicar crea un solo paso de deshacer y conserva el origen y el trazado. Se admiten hasta 1000 copias. Las copias conservan el estilo del origen y las costuras asociadas.

![Vista previa y ajustes de Copiar a lo largo de un trazado](/manual/images/copy-along-path.png)

## Matriz rectangular

Elige **Matriz rectangular** en la búsqueda de herramientas (**F**). Mueve el puntero para previsualizar la primera dirección
y haz clic para confirmar el **extremo 1**. X/Y restringen esa dirección. La matriz empieza con ocho elementos
y una fila. Los recuentos incluyen el original.

**Extensión** mide desde el original hasta el último elemento; **Espaciado** mide entre puntos correspondientes
de elementos contiguos. Cambiar Número conserva la extensión o el espaciado elegidos; cambiar de modo
conserva la disposición. Usa **Seleccionar el extremo 1** para recolocarlo.

Para una segunda dirección, elige **Seleccionar el extremo 2**, mueve el puntero y haz clic. Esto activa una
segunda repetición. La dirección predeterminada es perpendicular; elegir otro extremo permite cuadrículas inclinadas.
Edita **Distancia 2** y **Filas** para valores exactos. Esc durante la recolocación restaura la matriz confirmada.

![Controles y vista previa de la matriz rectangular](/manual/images/rectangular-array.png)

## Matriz polar

Elige **Matriz polar** y pasa el puntero por el lienzo para previsualizar copias alrededor de un **punto central** candidato ajustado.
Haz clic para confirmar el centro. El patrón inicial contiene ocho elementos en 360°. Mover el puntero
después deja la matriz estable. **Seleccionar el punto central** o **V** vuelve a abrir la colocación; Esc restaura
el centro anterior.

**Total** divide Grados entre Número, también en amplitudes parciales. Por ejemplo, 180° con cuatro elementos los coloca
en 0°, 45°, 90° y 135°. **Espaciado** fija el ángulo entre elementos. Cambiar de modo conserva la
disposición. Los ángulos positivos giran en sentido horario en el lienzo; los negativos invierten el sentido.
**Rotar las copias** controla si su orientación gira con su posición. Solo se crea un anillo.

![Controles y vista previa de la matriz polar](/manual/images/radial-array.png)

En ambas herramientas, **Mayús+rueda sobre el lienzo** cambia Número, o Filas mientras eliges el extremo 2.
Alt+rueda sobre los campos numéricos mantiene el ajuste numérico habitual. Espacio o arrastrar con el botón central desplaza la vista y
Ctrl/⌘+rueda hace zoom. Intro o el clic derecho confirma un selector de punto activo; otro Intro o clic derecho
durante la revisión, o **Aplicar**, crea copias independientes en un solo paso de deshacer. **Cancelar** descarta la sesión.
El selector de objetos cambia los orígenes. Se permiten como máximo 1000 colocaciones nuevas.

Durante la colocación de puntos de cualquiera de las dos matrices, **Mayús** ajusta la dirección desde el centro de la selección a pasos de 45°.
**X/Y** restringe un eje (pulsa de nuevo la misma tecla para liberarlo); **Alt** omite el ajuste a objetos y a la cuadrícula
y mantiene esas restricciones de dirección. Los cambios de modificadores actualizan la vista previa sin mover el ratón.
La Ayuda de la herramienta muestra los atajos de la etapa actual.

Intro sobre un botón con el foco activa ese botón, incluidos **Cancelar** y los controles de selección de punto.
Intro en un campo numérico confirma un punto pendiente o aplica la matriz revisada.
