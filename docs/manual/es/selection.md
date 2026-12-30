# Selección y edición de curvas

Haz clic en un borde para seleccionar solo ese objeto, aunque ya forme parte de una selección múltiple, o arrastra sobre una zona vacía para seleccionar los contornos totalmente incluidos. Mayús+clic alterna la selección; Mayús+arrastrar añade. Ctrl+clic tiene en cuenta los interiores; Ctrl+arrastrar incluye los contornos que cruzan. Ctrl/⌘+A selecciona todo.

## Selecciona segmentos

Seleccionar segmentos elige partes de contornos en lugar de objetos completos. Pulsa **2**, pulsa **V** o **Mayús+V** con Seleccionar activo, o mantén pulsado el botón Seleccionar y elige **Seleccionar segmentos**; pulsa **1** para volver a Seleccionar objetos. Un segmento es la parte de un contorno comprendida entre cruces con otros contornos visibles, esquinas vivas, extremos abiertos y puntos de anclaje de curva, es decir, las mismas partes que elimina [Recortar](#transforms/trim). Al pasar el puntero se resalta el segmento que hay debajo.

Haz clic en un segmento para seleccionarlo; Mayús+clic añade o quita segmentos. Arrastra sobre una zona vacía para seleccionar los segmentos totalmente incluidos; Ctrl+arrastrar selecciona también los segmentos que cruzan el marco, y Mayús+arrastrar añade a la selección. Ctrl/⌘+A selecciona todos los segmentos de los objetos visibles y desbloqueados. Los objetos ocultos y bloqueados se omiten. Esc vacía la selección; vuelve a pulsarlo para volver a Seleccionar objetos.

Como con los objetos, arrastrar no mueve los segmentos. Pulsa **G** para mover, **E** para rotar, **S** para redimensionar o **M** para aplicar simetría a los segmentos seleccionados con el panel de transformación, el manipulador y el pivote habituales. La transformación desprende los segmentos de sus formas: cada forma se divide en los extremos de los segmentos, y los segmentos pasan a ser objetos separados en el mismo grupo. Esquinas no está disponible para los segmentos. Alt+clic en un contorno inserta un punto de anclaje, que divide el segmento en ese punto. Supr o Retroceso quita los segmentos seleccionados de sus formas. **Separar** (Ctrl/⌘+Mayús+D) los convierte en objetos separados sin moverlos. **Duplicar** (Ctrl/⌘+D) añade copias desplazadas y Ctrl/⌘+C los copia para pegarlos; las formas originales quedan enteras. Cada operación es un paso de deshacer y mantiene Seleccionar segmentos activo con los segmentos resultantes seleccionados. Mientras transformas segmentos, las demás herramientas no están disponibles hasta que apliques o canceles; cambiar entre Mover, Rotar, Redimensionar y Simetría vuelve a empezar desde los segmentos originales, y Esc vuelve a ellos.

Mantén Ctrl para mostrar la longitud de los segmentos. Cuando un segmento cubre un borde recto entero, haz clic en su longitud para editar ese borde como en la selección de objetos.

![Segmentos seleccionados con sus longitudes y las acciones de segmento](/manual/images/segment-selection.png)

## Edita puntos de anclaje y curvas

Alt+clic en un borde que no sea texto inserta un punto de anclaje donde es posible. Selecciona un único trazado para arrastrar sus puntos de anclaje. Puedes mantener Alt pulsado mientras haces clic o arrastras los puntos de anclaje y los tiradores de curva visibles. En las curvas con puntos de control, arrastra los tiradores para dar forma a la curva; un doble clic en un punto de anclaje lo alterna entre vivo y suave. Los botones Viva y Suave también están disponibles en Coordenadas de los vértices.

Mantén Mayús mientras arrastras un punto de anclaje para restringir su movimiento a pasos de 45° desde su posición original, según los ejes del lienzo, incluso en objetos rotados. Pulsa o suelta Mayús durante el arrastre para cambiar la restricción al instante. El ajuste a la cuadrícula o a objetos solo se aplica si conserva esa dirección; Alt lo omite y mantiene la restricción de ángulo. Los tiradores de control de las curvas conservan su comportamiento habitual. La barra de estado de abajo a la izquierda muestra el desplazamiento X/Y con signo desde la posición original del punto de anclaje en las unidades elegidas, con ajuste y restricciones incluidos. Esc cancela la edición.

![Movimiento de un punto de anclaje restringido con Mayús](/manual/images/vertex-snap.png)

Supr o Retroceso elimina la selección cuando el lienzo o una fila de objeto tiene el foco. Mayús+clic en las filas de objetos selecciona un intervalo continuo, y Ctrl/⌘+clic alterna filas individuales para eliminarlas. Mientras cambias el nombre de un objeto, estas teclas editan su nombre. Ctrl/⌘+D duplica la selección. Consulta [transformaciones](#transforms) para mover, rotar o redimensionar.

Los trazados de costura convertidos se pueden seleccionar en el modo Seleccionar para editar su geometría. Alt+clic inserta un punto de anclaje; arrastra los puntos de anclaje o los tiradores de curva para cambiar la forma de la línea. La costura sigue estas ediciones y se mantiene continua en los puntos de anclaje insertados. Abre **Línea de costura** para cambiar los ajustes de costura.

Haz doble clic en un punto de anclaje de una polilínea para hacerlo suave con tiradores; vuelve a hacer doble clic para hacerlo vivo. Mantén Alt mientras arrastras un tirador de curva para moverlo de forma independiente. Arrastrar sin Alt vuelve a hacer simétricos ambos tiradores.

Los rectángulos seleccionados muestran cuatro puntos de anclaje en las esquinas. Arrastrar uno libremente convierte el rectángulo en un polígono cerrado; un doble clic hace suave esa esquina. Las demás esquinas redondeadas conservan su redondeo. Un simple clic deja el rectángulo sin cambios.

## Duplica, copia y pega

Ctrl/⌘+D duplica la selección. Ctrl/⌘+C copia los objetos seleccionados al portapapeles del sistema; Ctrl/⌘+V los pega, costuras incluidas. En Modelo, ambos comandos también funcionan después de que el puntero haya salido del lienzo, usando su última posición en el lienzo. Lleva el puntero a la posición deseada del lienzo antes de pegar para colocar allí las copias. En las pestañas de impresión, mantén el puntero dentro del lienzo para ambos comandos. Cada objeto conserva el desplazamiento que tenía respecto al cursor al copiarlo. Pegar funciona entre pestañas y sesiones y crea un solo paso de deshacer. Termina las ediciones en curso antes de copiar o pegar. Mientras escribes en un campo, copiar y pegar editan su texto.

## Copia la apariencia

Haz clic derecho en un objeto del panel Objetos del modelo para ver **Duplicar**, **Copiar estilo**, **Pegar estilo** y **Cambiar nombre**. Hacer clic derecho en una fila seleccionada mantiene la selección múltiple; si no, selecciona esa fila. Duplicar y Pegar estilo afectan a la selección, mientras que Copiar estilo y Cambiar nombre usan el objeto en el que hiciste clic.

Copiar estilo copia al portapapeles del sistema el color de relleno, su opacidad y el tipo de relleno, así como el color, la opacidad y el estilo del contorno. Ctrl/⌘+V en el lienzo o en una fila de objeto, o Pegar estilo en el menú, lo aplica en un solo paso de deshacer a los objetos seleccionados que tengan un área rellenable. Los trazados abiertos y el texto se omiten. El estilo predeterminado copia el color del tema actual y una opacidad del 5 %, sin el resaltado de selección. Pegar estilo solo aparece después de que Copiar estilo haya guardado un estilo en este editor. Pegar desde el menú usa esa copia guardada sin permiso de lectura del portapapeles. Si la escritura en el portapapeles del sistema está bloqueada, copiar y Ctrl/⌘+V siguen funcionando dentro de este editor. Volver a copiar objetos restablece el pegado normal de objetos.

![Menú contextual de un objeto](/manual/images/object-context-menu.png)

## Oculta y bloquea objetos

Usa los botones de ojo y candado a la derecha de cualquier fila de objeto para ocultarlo o mostrarlo, o bloquearlo o desbloquearlo, sin seleccionarlo antes. Un candado gris relleno indica un objeto o grupo bloqueado localmente; un candado abierto solo se dibuja con contorno. Alternar otro objeto conserva tu selección. Estos botones están desactivados durante los dibujos sin terminar, las ediciones de propiedades y las vistas previas de las herramientas de modificación; aplica o cancela la edición para volver a activarlos. Los objetos ocultos siguen en el panel, pero desaparecen del lienzo, del ajuste y del encuadre. Para encontrar uno, pasa el puntero por su fila, o por la de un grupo que lo contenga; un contorno discontinuo muestra dónde está en el lienzo. Ocultar mantiene la selección. Cuando la fila en la que haces clic forma parte de una selección de varios objetos o grupos, su nuevo estado se aplica a todos los elementos seleccionados, de modo que un solo clic los oculta, muestra, bloquea o desbloquea todos. Alt+clic en un ojo muestra solo la selección (o solo la fila en la que haces clic si no está seleccionada) y oculta todo lo demás, mostrando si hace falta los grupos padre ocultos. Otro Alt+clic en ese ojo, mientras todo lo demás siga oculto, vuelve a mostrar todos los objetos. Cuando algún objeto seleccionado está bloqueado, todas las herramientas de modificación (Mover, Rotar, Redimensionar, Simetría, Esquinas, Unir, Recortar y Línea de costura) están desactivadas. Los objetos bloqueados se pueden seleccionar, copiar y duplicar, pero no se pueden editar ni eliminar hasta desbloquearlos. Los duplicados empiezan desbloqueados. La visibilidad se puede cambiar aunque estén bloqueados. Ambos estados se guardan con el proyecto, y sus cambios se pueden deshacer y rehacer.

![Controles de visibilidad y bloqueo de objetos](/manual/images/object-states.png)

## Grupos de objetos

El panel Objetos del modelo muestra primero el objeto que está más al frente. El botón de carpeta con signo más (**Grupo nuevo**) crea un grupo con todos los objetos y grupos seleccionados. Si no hay nada seleccionado, crea un grupo vacío. **Agrupar selección** en el menú contextual o Ctrl/⌘+G también agrupa la selección. Los grupos pueden contener objetos y otros grupos. Haz clic en el nombre de un grupo para seleccionar su contenido; Ctrl/⌘+clic alterna el grupo; Mayús+clic selecciona un intervalo de filas visibles. Los clics en el lienzo siguen seleccionando objetos individuales.

Los grupos nuevos se abren con el nombre predeterminado seleccionado, de modo que al escribir se sustituye de inmediato. Pulsa Intro para confirmar. Usa la flecha para contraer o desplegar un grupo. Contraer un grupo solo oculta sus filas en el panel. Un doble clic o F2 cambia el nombre de un grupo, con su nombre actual seleccionado para sustituirlo. **Desagrupar** deja su contenido en su sitio. Supr sobre un grupo seleccionado elimina también su contenido; un contenido bloqueado impide la eliminación.

El ojo y el candado de un grupo se aplican a todos sus descendientes. Mostrar o desbloquear un grupo conserva el estado propio de cada hijo. Los iconos de ojo y candado de los hijos siempre muestran su propio estado local. Los controles de los hijos cambian su estado local aunque un antecesor los oculte o bloquee. Un estado heredado sigue vigente hasta que el antecesor se muestra o se desbloquea. Los elementos bloqueados se pueden seguir reorganizando en el panel.

## Reordena y anida objetos

Arrastra una fila de objeto o de grupo para reordenarla. Un contorno discontinuo vacío reserva el espacio de destino mientras las demás filas se apartan. Una vista previa flotante sigue al puntero y muestra un número cuando mueves varios elementos. En las carpetas, el centro de la fila apunta a insertar dentro de ella, aunque esté contraída; el contorno aparece sangrado para mostrar el nivel de destino. Los grupos desplegados muestran sus filas hijas para la inserción; los grupos vacíos ofrecen una zona de destino sin etiqueta. Mientras arrastras, aparece una zona de destino sin etiqueta bajo la lista desplazable de objetos; suelta ahí para mover elementos al nivel superior, aunque todos los objetos estén agrupados. También puedes arrastrar una fila anidada a su margen de sangría izquierdo para moverla al nivel superior. Arrastrar una fila seleccionada mueve juntos los elementos seleccionados. Esc cancela un arrastre. Cada movimiento terminado es un paso de deshacer. Mover un grupo mueve todo su contenido; un grupo no puede contenerse a sí mismo.

![Contorno de destino al reordenar objetos](/manual/images/reorder-objects.png)

Para organizar con el teclado, pon el foco en una fila y usa Alt+Mayús+Flecha arriba/abajo para reordenarla, Alt+Mayús+Flecha derecha para moverla al grupo anterior o Alt+Mayús+Flecha izquierda para sacarla al nivel del padre.

![Grupos de objetos anidados](/manual/images/object-groups.png)

Pasa el puntero por una fila de objeto o de carpeta para ver una vista previa de tamaño medio de su dibujo de origen actual. La vista previa es de solo lectura y se cierra cuando sales de la fila o empiezas a arrastrar.

## Edita resultados compuestos

Unir y las herramientas booleanas pueden producir un único objeto compuesto con un contorno exterior, agujeros o contornos separados. Arrastra sus puntos de anclaje y tiradores con normalidad; un doble clic en un punto de anclaje lo alterna entre vivo y suave. Los campos numéricos de vértices del inspector siguen disponibles para los tipos de trazado originales.

Alt+clic en un contorno inserta un punto de anclaje. Las costuras existentes siguen unidas al borde dividido y a los contornos no modificados, lo que conserva la costura de cada contorno cerrado. Deshacer restaura juntas la geometría y las costuras.

Mantén Ctrl para mostrar una cota en cada borde cúbico; los bordes curvos muestran la longitud de su arco. Desfase (O) también admite objetos compuestos. Cancelar descarta la vista previa del desfase sin cambiar el origen.

![Contorno compuesto con un borde curvo, un agujero y cotas de bordes lógicos](/manual/images/compound-editing.png)
