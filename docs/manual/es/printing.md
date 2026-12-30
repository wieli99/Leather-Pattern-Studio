# Diseños de impresión y exportación

Las pestañas de impresión organizan sobre hojas físicas copias vinculadas de los objetos del Modelo, además de texto, cotas, indicadores e imágenes independientes. Empiezan vacías. Un proyecto sin diseños de impresión muestra una pestaña **A4** junto a **Modelo**; selecciónala para crear un diseño A4 con un margen de 10 mm en las unidades del proyecto. El proyecto no cambia hasta que la seleccionas, y la pestaña vuelve a aparecer después de eliminar todos los diseños. Editar un origen en el Modelo actualiza sus copias de impresión vinculadas sin cambiar su posición ni su rotación en la impresión.

## Crea y configura un diseño

Para usar otro formato de papel o varios diseños:

1. Pulsa **+** junto a las pestañas del espacio de trabajo.
2. Elige A5–A0, Letter, Legal, Tabloid o **Personalizado**. El ancho, el alto y el margen personalizados usan las unidades elegidas.
3. Elige milímetros, pulgadas decimales o pulgadas fraccionarias. Elige uno de los iconos de papel vertical u horizontal alineados a la derecha; pasa el puntero por encima para ver sus etiquetas.
4. Pulsa **Crear**. Se permiten formatos de papel repetidos; los nombres automáticos reciben un sufijo numérico. El nombre sigue los cambios de formato hasta que lo editas; un nombre editado se conserva.

Haz clic derecho en una pestaña de impresión y elige **Ajustes del diseño** para cambiar el nombre de la pestaña o su papel, su margen y sus unidades. Cambiar de unidades convierte las dimensiones existentes; nunca escala el dibujo. El margen inicial es de 10 mm. Las dimensiones deben dejar un área imprimible positiva y no pueden superar los 5000 mm. Cada diseño admite hasta 500 páginas. **Eliminar diseño**, en el mismo menú de la pestaña, elimina ese diseño tras confirmarlo; deshacer lo restaura.

![Opciones de orientación vertical y horizontal solo con iconos](/manual/images/print-orientation.png)

Arrastra las pestañas de impresión a la izquierda o a la derecha para reordenarlas. Un contorno discontinuo vacío reserva el destino mientras las pestañas de alrededor se apartan. Una pestaña flotante sigue al puntero. Esc cancela; soltar fuera de la barra de pestañas deja el orden sin cambios. Modelo sigue en primer lugar. El orden se guarda con el proyecto y admite deshacer y rehacer.

![Contorno de destino de una pestaña de impresión](/manual/images/reorder-tabs.png)

## Dibuja directamente en una pestaña de impresión

La barra de herramientas izquierda usa la misma disposición de botones, el mismo estilo de selección y los mismos rótulos de atajos que el Modelo. La impresión mantiene su propio conjunto de herramientas: Seleccionar, Mover, Rotar, Simetría, Alinear y distribuir, Texto, Cotas, Indicadores, Importar imagen, Deshacer, Rehacer y Encuadrar.

Elige **Texto (T)**, **Cotas (D)**, **Indicadores (A)** o **Importar imagen** bajo Alinear y distribuir en la barra de herramientas de impresión. Cotas contiene Cota, Cuadrado testigo y Regla testigo; D y Mayús+D recorren estas variantes. Indicadores contiene Flecha, Punta de flecha y Retícula; A y Mayús+A recorren estas variantes. La colocación, los campos numéricos de construcción (Tab entra en ellos, Intro confirma y vuelve al lienzo), las restricciones con Mayús, la omisión del ajuste con Alt y la cancelación funcionan como en el Modelo. Las cotas usan las unidades de este diseño.

Los objetos nuevos pertenecen solo a la pestaña de impresión activa. Nunca se vinculan ni se sincronizan con el Modelo ni con otra pestaña de impresión. Selecciona un objeto independiente para editar sus Propiedades bajo Páginas en la barra lateral derecha. Haz doble clic en un texto del papel para editarlo; Ctrl/⌘+Intro aplica y Esc cancela. La importación de imágenes usa los mismos formatos y el mismo tamaño inicial relativo a la vista que en el Modelo. Cada creación o edición terminada es un paso de deshacer; cambiar de pestaña cancela una colocación sin terminar.

![Herramientas de texto y de cota en una pestaña de impresión](/manual/images/print-drawing-tools.png)

## Importa y organiza objetos

Ambas listas de objetos se desplazan de forma independiente cuando contienen muchas filas, como la lista de objetos del Modelo. Sus encabezados se quedan encima de las filas que se desplazan.

El panel **Objetos del modelo** muestra la jerarquía de objetos y carpetas de origen. Hacer clic fuera de la lista Objetos del modelo o cambiar de pestaña borra su selección de orígenes. Pulsa **Importar** junto a un objeto o una carpeta. Las importaciones repetidas crean colocaciones vinculadas independientes. Las carpetas importadas conservan su anidamiento y la pertenencia de sus orígenes: lo que se añada en el futuro aparece, y los miembros de origen quitados desaparecen.

Pasa el puntero por un objeto o una carpeta de cualquiera de los paneles Objetos del modelo para previsualizar su dibujo de origen. Arrastra las filas de origen seleccionadas al papel para colocar juntas copias vinculadas, conservando su disposición relativa. Una vista previa de colocación sigue al puntero sobre una hoja; suelta para importarla. Los márgenes de la hoja colocan el dibujo en la posición imprimible más cercana. Soltar fuera del papel no hace nada; Esc o el clic derecho cancela.

![Arrastre de un dibujo de origen sobre una hoja antes de soltar](/manual/images/print-drag-preview.png)

![Vista previa de una carpeta de origen al pasar el puntero](/manual/images/object-hover-preview.png)

![Movimiento de los objetos de impresión seleccionados al final de la lista](/manual/images/reorder-print-objects.png)

## Mueve y rota los objetos de impresión

Selecciona una fila en **Objetos de impresión** o haz clic en un dibujo del papel. Mayús+clic en las filas selecciona un intervalo; Ctrl/⌘+clic alterna filas individuales. Arrastra un marco de selección sobre papel vacío para seleccionar varias colocaciones; Mayús añade a la selección.

- Arrastra el dibujo seleccionado para moverlo; arrastra su anillo de rotación para rotarlo. Suelta para aplicar.
- Selecciona los objetos antes de elegir **Mover (G)** o **Rotar (E)** para usar valores numéricos, tiradores de eje y controles de pivote. Los objetivos se confirman al abrir la herramienta. Haz clic en **Seleccionar objetos** para volver a seleccionar y en **Confirmar selección**. Mientras eliges, los clics en el lienzo sustituyen la selección y Mayús+clic alterna; Mayús+clic en el panel sigue seleccionando un intervalo. Los manipuladores y Aplicar esperan a la confirmación. Las ediciones pendientes de los objetivos que se mantienen se conservan. Pulsa Tab para entrar en los campos. Los valores de movimiento son distancias relativas en las unidades del diseño; la rotación es en grados.
- Usa la fila de iconos **Pivote** común (pasa el puntero por un icono para ver su nombre): **Marco delimitador** centra en los límites combinados, **Mediana** promedia los centros de los objetos con el mismo peso y **Personalizado** inicia la colocación. Vuelve a hacer clic en Personalizado o pulsa **V** para repetir la colocación personalizada; haz clic para colocarlo. Esc restaura el modo de pivote anterior sin descartar la vista previa. Alt omite el ajuste de posición. Las nuevas sesiones de herramienta empiezan con Marco delimitador. Selecciona una carpeta para transformar todo su contenido junto.
- En las vistas previas de las herramientas específicas, Aplicar, Intro o el clic derecho confirma; Esc o Cancelar descarta. Termina la vista previa antes de editar otra cosa.
- Los pasos de rotación son de 1° normalmente, 5° con Mayús, 10° con Ctrl, o libres con Alt.

## Gestiona copias vinculadas e independientes

- **Ocultar** y **Bloquear** solo afectan a las instancias de impresión. La visibilidad y el bloqueo en el Modelo son independientes.
- El botón de **cadena** situado después de Ocultar y Bloquear desvincula al instante un objeto importado del Modelo y conserva su geometría, dimensiones, textos, imágenes, estilos y costuras actuales. Desvincular una carpeta importada congela todo su subárbol actual y detiene las actualizaciones de pertenencia. Los hijos también se pueden desvincular por separado; su carpeta deja entonces de seguir la pertenencia del Modelo (ver más abajo). El dibujo desprendido sobrevive a los cambios o a la eliminación de su origen en el Modelo.
- Una entrada desvinculada muestra un botón de **cadena rota** desactivado. Su indicación dice «Desvinculado. No se puede volver a vincular; usa Deshacer para restaurar el vínculo.». No existe una acción para volver a vincular; el Deshacer normal restaura el vínculo y Rehacer vuelve a desvincularlo. Desvincular es un paso de deshacer. Las carpetas creadas localmente no tienen botón de cadena.
- Ctrl/⌘+C copia las colocaciones de impresión seleccionadas; Ctrl/⌘+V pega las copias en el puntero y conserva su desplazamiento respecto al puntero en el momento de copiar, igual que en el Modelo. Mantén el puntero sobre el lienzo de impresión y termina antes las ediciones en curso. Todos los objetos y grupos seleccionables se pueden copiar entre el Modelo y las pestañas de impresión, y entre pestañas de impresión. Los objetos de impresión pegados son instantáneas independientes; los objetos del Modelo pegados son objetos independientes normales. Las dimensiones físicas y la apariencia se conservan aunque las pestañas usen unidades distintas.
- Haz clic derecho en una entrada de Objetos de impresión para ver **Duplicar**, **Agrupar** y **Eliminar**. Hacer clic derecho en una entrada seleccionada conserva la selección; hacerlo en otra entrada la selecciona. **Duplicar** conserva el estado vinculado o desvinculado del original, mientras que copiar y pegar siempre crea objetos independientes. **Agrupar** agrupa los elementos hermanos seleccionados.
- Haz doble clic en el nombre de una fila para cambiarle el nombre localmente.
- Arrastra las filas para reordenarlas. Un contorno discontinuo vacío muestra el destino, y las filas de alrededor se apartan. Usa la mitad superior o inferior de una fila de objeto para colocar elementos antes o después de ella; usa el centro de una fila de carpeta para añadirlos dentro. Arrastrar una fila seleccionada mueve juntos los elementos movibles seleccionados en el orden del árbol. Una vista previa flotante muestra el número de elementos movidos. Suelta en la zona delimitada bajo la última fila para añadir un elemento libre al nivel superior. Reordenar dentro de una carpeta importada la mantiene vinculada. Mover filas hacia dentro o hacia fuera de una carpeta importada hace que esa carpeta deje de seguir la pertenencia del Modelo (ver más abajo). Esc cancela. Cada movimiento terminado es un paso de deshacer.
- **Eliminar** quita colocaciones de impresión. Eliminar una carpeta importada entera la quita; las demás importaciones no se ven afectadas.

Una carpeta importada está vinculada entera o miembro a miembro, nunca a medias:

- Mientras una carpeta importada esté intacta, los objetos y subcarpetas que se añaden, cambian o eliminan en su carpeta del Modelo también se añaden, cambian o eliminan en esa importación.
- Eliminar, desvincular o sacar un solo miembro de la carpeta, o meter otra fila en ella, la convierte en una carpeta de impresión normal. Sus objetos restantes siguen vinculados uno a uno y siguen los cambios de geometría, estilo y eliminación, pero los objetos añadidos a la carpeta del Modelo ya no se importan. Las subcarpetas intactas siguen vinculadas como carpetas enteras. La carpeta pierde su botón de cadena. Usa Deshacer para restaurar el vínculo de la carpeta entera.
- Puedes importar una carpeta y cualquiera de sus miembros tantas veces como quieras, incluso un miembro que ya forma parte de una carpeta importada. Cada importación es un vínculo independiente; eliminar o desvincular una importación no afecta a las demás.

![Controles de objetos de impresión vinculados y desvinculados](/manual/images/print-unlink.png)

Elige **Simetría (M)** para reflejar las colocaciones seleccionadas. Elige X, Y o un eje diagonal en el panel de la herramienta, o haz clic en un borde recto del dibujo. Los ejes local/global y los controles de pivote funcionan como en el Modelo. Aplicar, Intro o el clic derecho confirma; Esc o Cancelar descarta la vista previa. La simetría afecta a las colocaciones de impresión vinculadas, incluidos el texto y las imágenes, y se conserva al guardar y exportar.

![Herramienta Simetría con la elección de eje y la vista previa del dibujo vinculado](/manual/images/print-mirror.png)

![Menú contextual de un objeto de impresión](/manual/images/print-object-menu.png)

La geometría, las dimensiones, los textos, las imágenes, los estilos y las costuras del origen siguen vinculados hasta que desvinculas una copia de impresión. Mover o rotar un origen en el Modelo no mueve ni rota las colocaciones de impresión existentes. Eliminar un origen elimina sus copias de impresión vinculadas en el mismo paso de deshacer. Deshacer y rehacer son comunes al Modelo y a todas las pestañas de impresión.

Vuelve al Modelo para editar la geometría de origen, redimensionar piezas del patrón o pegar estilos. Las pestañas de impresión ofrecen texto, cotas, indicadores e importación de imágenes para las anotaciones propias de cada página.

![Diseño de impresión con los paneles de orígenes vinculados y de objetos de impresión, reglas en pulgadas, dimensiones, costuras e imágenes](/manual/images/print-layout.png)

![Anillo de rotación en el modo Seleccionar](/manual/images/print-gizmo.png)

![Vista previa de rotación con indicación de grados](/manual/images/print-rotation-readout.png)

## Alinea y distribuye los objetos de impresión

Selecciona colocaciones o grupos y elige **Alinear y distribuir (L)** en la barra de herramientas de impresión. El panel es igual que [Alinear y distribuir](#transforms/align-and-distribute) en el Modelo: elige como máximo una disposición horizontal y una vertical, una referencia **Relativo a** y **Espacios** Igual o Exacto. Un grupo seleccionado se mueve como un solo objeto. Las posiciones usan las unidades del diseño y los límites exteriores de cada colocación; las costuras unidas no ensanchan su pieza.

Mientras el panel está abierto, los arrastres en el lienzo no mueven el dibujo y no hay pivote. Aplicar, Intro o el clic derecho mueve las colocaciones en un solo paso de deshacer; Esc o Cancelar descarta la vista previa, y V vuelve a Seleccionar. Relativo a y Espacios son comunes con el Modelo.

## Páginas y montaje

Las hojas blancas representan el papel físico; unas líneas discontinuas interiores muestran las áreas imprimibles. Unos márgenes grises separan las hojas en pantalla y no añaden distancia al dibujo. Mantén **Ctrl** para mostrar controles **+** en los bordes libres y haz clic en uno para añadir una hoja vecina en blanco.

El dibujo que cruza un límite imprimible se recorta sobre las hojas contiguas, que se añaden automáticamente tras una colocación o una edición del origen. Unos medios rombos coincidentes se sitúan dentro de cada pieza de patrón cerrada, en la unión de las páginas. Recorta los márgenes contiguos por las guías discontinuas, haz coincidir las mitades para formar rombos completos y une los bordes con cinta adhesiva. Las marcas quedan en la pieza después de recortar el papel sobrante. Unos identificadores de pares de páginas coincidentes se colocan apartados de las puntas de los rombos y distinguen las uniones; las etiquetas se omiten cuando falta espacio o un contorno cóncavo invade su zona. Las piezas que solo tocan una unión de páginas no reciben ningún conector. Los tramos estrechos reciben rombos más pequeños; los tramos muy pequeños y los trazados abiertos no reciben ningún conector automático. La sección Páginas es una lista de solo lectura de las hojas y los objetos que contienen. Un objeto que abarca varias hojas aparece bajo cada una de ellas.

![Rombos de montaje dentro de una pieza de patrón de cuatro hojas](/manual/images/print-assembly.png)

Mantén **Ctrl** para mostrar los iconos + para añadir páginas, los botones para eliminar páginas y los números de página (de arriba a la izquierda a abajo a la derecha, saltando las celdas vacías). Ctrl+clic en el papel libre alterna la selección de la página; los objetos que están delante tienen prioridad. Supr/Retroceso elimina las páginas seleccionadas y sus objetos, pero se niega si un objeto afectado aparece también en una página no seleccionada. Selecciona todas las páginas que contienen ese objeto para eliminarlo. Eliminar todas las hojas deja una hoja vacía.

El botón de eliminar quita su página y su dibujo con las mismas restricciones sobre dibujos que abarcan varias páginas que Supr/Retroceso.

Arrastra con Ctrl el papel libre para mover una página y su contenido. Una página que contiene un objeto que abarca varias páginas no se puede mover. Suelta sobre un borde de inserción: la inserción horizontal empuja esa fila contigua hacia la derecha, la vertical empuja esa columna contigua hacia abajo. Los arrastres pequeños conservan la posición original. El hueco de origen se cierra dentro de su fila o columna contigua; los huecos existentes y las hojas no relacionadas se quedan en su sitio. La inserción también se rechaza si dividiera un dibujo compartido. La hoja de destino aparece como un contorno discontinuo vacío, las hojas desplazadas muestran su nueva posición y una miniatura flotante de la página sigue al puntero. Mantén Ctrl y empieza sobre papel en blanco del lienzo, no en la lista de solo lectura Páginas. La disposición propuesta se previsualiza antes de soltar; Esc o el clic derecho cancela.

![Contorno de destino de una página durante un arrastre con Ctrl](/manual/images/reorder-pages.png)

![Selección de páginas con Ctrl y numeración temporal](/manual/images/print-page-selection.png)

Las pestañas de impresión nuevas encuadran y centran todas las hojas. Volver a una pestaña restaura su vista. Los ajustes de las herramientas se abren arriba a la izquierda, junto a las herramientas. Ajustar a la cuadrícula también alinea el centro de los dibujos con el centro de las páginas y muestra guías de alineación; Alt omite el ajuste. Alt+clic derecho voltea de izquierda a derecha la colocación en la que haces clic según sus ejes locales; añade Ctrl para voltearla de arriba abajo.

La rueda desplaza la vista en vertical; el desplazamiento horizontal del panel táctil la desplaza en horizontal. Ctrl/⌘+rueda hace zoom alrededor del puntero, y Espacio+arrastrar desplaza la vista. El icono **Encuadrar** (un rectángulo dentro de cuatro esquinas de encuadre) bajo Rehacer muestra todas las hojas. Sin dibujo, Encuadrar o Ctrl/⌘+Mayús+F restaura la vista predeterminada centrada en la página. Deshacer y Rehacer usan los mismos botones de flecha que en el Modelo, bajo un separador. El ajuste del movimiento se puede desactivar bajo el lienzo; Alt lo omite temporalmente. Las dimensiones de impresión, las cotas y las etiquetas de los testigos de tamaño usan las unidades del diseño, aunque el Modelo use otras unidades. El texto libre no cambia.

## Vista previa y exportación

1. Activa la pestaña de impresión y pulsa **Exportar** en el encabezado.
2. Elige **PDF**, **SVG**, **PNG (300 PPP)** o **DXF (capas de corte)**.
3. Revisa la vista previa generada, que no es editable. Usa Página anterior/siguiente y Zoom de la vista previa.
4. Pulsa **Exportar** para descargar el archivo generado. La aplicación de escritorio pregunta en su lugar dónde guardarlo, empezando donde se exportó el proyecto la última vez; consulta [Aplicación de escritorio](#files/desktop-application).

El PDF contiene todas las hojas como páginas vectoriales, con las imágenes incrustadas. SVG y PNG producen un archivo por hoja; varias hojas se empaquetan como archivos numerados en un ZIP. Las páginas siguen el orden de izquierda a derecha y después de arriba abajo, incluidas las páginas en blanco añadidas a propósito. El SVG incluye las dimensiones físicas en milímetros y una fuente de impresión incrustada; el PNG incluye metadatos de resolución de 300 PPP.

![Vista previa del PDF generado con la elección de formato y la navegación entre páginas](/manual/images/print-preview.png)

Imprime el PDF a **Tamaño real / 100 %** y desactiva «Ajustar a la página». Comprueba un testigo de tamaño impreso con una regla antes de cortar el material. El zoom de la vista previa del navegador no cambia las dimensiones exportadas. Un papel muy grande puede superar los límites de memoria para la imagen de mapa de bits; elige PDF o SVG si la generación del PNG lo indica.

La exportación y la vista previa del PDF funcionan sin conexión una vez completada la caché. Consulta [Archivos, recuperación y uso sin conexión](#files).

### DXF para software de corte

DXF descarga un único dibujo continuo a tamaño real en milímetros, dividido en capas de colores que el software de corte puede asignar a operaciones distintas. Marca las capas que quieres incluir junto al formato:

- **Contornos de corte** (capa `CUT`, roja): contornos de las piezas y zonas de calado.
- **Agujeros de costura** (capa `STITCH_HOLES`, azul): cada agujero de costura con su tamaño y ángulo impresos. Los agujeros redondos son círculos; los franceses, japoneses y planos son contornos cerrados.
- **Marcas** (capa `MARKINGS`, verde): contornos de las zonas de rebajado y encolado, y contornos discontinuos o punteados como las líneas de doblez, para marcar o grabar.

![Exportación DXF con las capas de corte, de agujeros de costura y de marcas](/manual/images/print-dxf-layers.png)

El archivo enumera primero las marcas, después los agujeros de costura y después los contornos de corte; dentro de cada capa, los contornos interiores, como los calados, van antes que el contorno que los rodea. Así, el software que sigue el orden del archivo termina el trabajo interior antes de liberar una pieza. Todos los archivos de un diseño comparten el mismo origen sean cuales sean las capas marcadas, de modo que los archivos separados de agujeros y de corte siguen alineados. Las entidades toman el color de su capa, así que cambiar el color de una capa en tu software de corte cambia el de su contenido. Si no se puede calcular un tramo de costura, el diálogo nombra la pieza y la exportación continúa sin ese tramo. Los contornos completos cruzan los límites del papel sin recortarse; se omiten los márgenes del papel, los márgenes en pantalla y las marcas de montaje. La colocación, la rotación, la simetría y las copias repetidas se conservan. Se omiten el texto, las imágenes, las cotas, los indicadores y los motivos de relleno. La vista previa muestra cada capa en su color sobre fondo blanco. Si las capas elegidas no contienen nada, el diálogo lo indica y Exportar sigue desactivado.

Las curvas se exportan como segmentos rectos muy próximos. Los contornos cerrados, incluidas las curvas cerradas y los arcos de círculo completo, siguen cerrados; los trazados abiertos siguen abiertos. Los contornos o diseños excesivamente complejos dan un error de exportación en lugar de reducir la precisión. Importa en milímetros si tu software de corte no detecta las unidades. Comprueba una dimensión conocida después de importar. Organiza las piezas y configura la compensación del corte, el orden de corte y los ajustes de la máquina en tu software de corte. La exportación DXF no anida las piezas ni quita las copias superpuestas.
