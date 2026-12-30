# Archivos, recuperación y uso sin conexión

Guardar abre un diálogo de archivo o descarga un archivo de proyecto, según tu navegador. Una notificación de descarga no garantiza que el archivo haya llegado a tu disco. Abrir acepta archivos de proyecto guardados. Nuevo y Abrir preguntan antes de sustituir un trabajo sin guardar.

La recuperación no se transfiere automáticamente entre navegadores, dispositivos ni direcciones de sitio web. Guarda los proyectos en archivos antes de cambiar y después usa Abrir en el nuevo lugar.

La recuperación se guarda por separado en el almacenamiento del navegador y se ofrece al iniciar. No sustituye a los archivos guardados: tu navegador puede impedir el almacenamiento o borrarlo más adelante.

Los proyectos de versiones anteriores se actualizan al abrirlos. Guarda una copia nueva antes de compartir un proyecto con alguien que use una versión más antigua de la aplicación: las versiones antiguas pueden no abrir los archivos más recientes.

## Trabaja sin conexión

Abre primero la aplicación con conexión y espera a que el editor y sus archivos sin conexión terminen de cargarse. Antes de depender de ella sin conexión a internet, guarda tu proyecto e intenta volver a abrir la aplicación con la red desconectada. El manual y la exportación a PDF, SVG y PNG también están disponibles sin conexión. Si no se vuelve a abrir, conéctate de nuevo y deja que termine la carga con conexión antes de volver a intentarlo.

Abre el manual con **Ayuda (?)** o con el atajo **?** en el lienzo. Una vez cargados los archivos sin conexión, puedes recargar su pestaña y abrir los enlaces de los artículos sin conexión.

Usa el mismo navegador y la misma dirección del sitio web. Borrar los datos del sitio puede eliminar los archivos sin conexión y la recuperación. Guarda los archivos de proyecto fuera del almacenamiento del navegador.

Cuando una actualización de la aplicación ofrezca **Recargar**, guarda tu proyecto antes de aceptarla.

## Guarda y vuelve a abrir un proyecto

Edita el nombre del archivo directamente arriba a la izquierda. El sufijo .leather (y el antiguo sufijo .leather.json) no se muestra en el campo editable; los nombres de archivo guardados lo conservan. Intro confirma el nombre y guarda el proyecto al instante. Hacer clic fuera confirma el nombre sin guardar; Esc cancela. Los nombres vacíos se ignoran. Los nombres sin sufijo .leather o .json reciben .leather. Cambiar el nombre marca el proyecto como no guardado y lo desconecta del archivo anterior en el disco sin modificar este.

Elige **Guardar** (Ctrl/⌘+S). Cuando Guardar abre un diálogo de archivo, elige un destino al guardar por primera vez o tras cambiar el nombre; los guardados siguientes sobrescriben el archivo elegido. Otros navegadores descargan una copia con el nombre de archivo actual. El navegador decide el destino y puede cambiar el nombre de los duplicados. En Firefox, activa **Preguntarte siempre dónde guardar los archivos** en los ajustes de descarga del navegador y después selecciona el archivo existente y confirma que quieres reemplazarlo para no acumular copias. La aplicación no puede pedir el reemplazo en las descargas normales.

«Descarga iniciada» borra el indicador de cambios de la revisión exportada, pero no confirma que se haya escrito en el disco. Conserva el archivo y usa **Abrir** para volver a editarlo. La recuperación del navegador sigue siendo independiente.

![Edición del nombre de archivo del proyecto](/manual/images/rename.png)

## Importa una imagen

Elige **Importar imagen** y selecciona un archivo PNG, JPEG, WebP o SVG. Para un SVG en el espacio de trabajo Modelo, elige **Importar como imagen** en el diálogo y haz clic en **Importar**. La imagen se inserta en el centro de la vista, detrás de los objetos existentes, conservando su proporción. Usa Seleccionar para moverla y los controles de transformación para redimensionarla, rotarla o aplicarle simetría. El inspector ofrece el ancho, el alto y la opacidad de la imagen. El icono de vínculo entre Ancho y Alto en Geometría mantiene por defecto ambas dimensiones proporcionales. Haz clic en él para desvincularlas y editar cada dimensión por separado; vuelve a hacer clic para restaurar la edición proporcional.

Usa el panel de objetos para reordenar, ocultar o bloquear las imágenes. Las imágenes se incrustan en los proyectos guardados y en la recuperación, y siguen disponibles sin conexión. El límite total de un proyecto es de 10 MB; se rechazan las importaciones individuales de más de 7 MB. Usa los [diseños de impresión y la exportación](#printing) para organizar copias vinculadas o importar una imagen independiente directamente en una pestaña de impresión, y exportar páginas a tamaño real.

![Imagen importada seleccionada con los controles de dimensiones y opacidad](/manual/images/image-import.png)

Un SVG importado como imagen se mantiene nítido al redimensionarlo y se selecciona como un solo objeto. Usa archivos SVG autónomos: las imágenes externas, las fuentes y otros recursos vinculados no se admiten para el uso sin conexión.

![SVG importado como objeto de imagen](/manual/images/svg-import.png)

## Calibra una imagen importada

Un escaneo o una foto importados empiezan con un tamaño arbitrario. Para calcarlos a escala real, selecciona la imagen y abre **Calibrar imagen** con la búsqueda de herramientas **F**. Haz clic en dos puntos de la imagen cuya distancia real conozcas, como los extremos de una regla en la foto. Se rechazan los puntos situados fuera de la imagen, y Mayús mantiene el segundo punto en un múltiplo de 45° respecto al primero. Esc mientras eliges el segundo punto vuelve al primero.

Introduce la distancia real en **Distancia conocida**; el campo recibe el foco en cuanto se han elegido ambos puntos. La vista previa escala la imagen de forma uniforme alrededor del primer punto, así que lo que esté alineado allí se queda en su sitio. **Medida** muestra la distancia en la imagen antes de escalarla, y **Escala** muestra el cambio resultante. Usa **Elegir el punto 1** o **Elegir el punto 2** para volver a colocar un punto; Esc vuelve al punto anterior. Pulsa Intro o haz clic derecho para aplicar en un solo paso de deshacer, o elige **Cancelar** (Esc) para dejar la imagen sin cambios.

La calibración necesita una sola imagen visible y desbloqueada. Si la posición o el tamaño de la imagen están vinculados a una variable, desvincúlalos primero. Para una escala precisa, haz zoom antes de elegir los puntos y elige puntos alejados entre sí.

![Calibración de una imagen a partir de dos puntos y una distancia conocida](/manual/images/image-calibration.png)

Los diseños de impresión y sus vínculos se incluyen en los proyectos guardados y en la recuperación. La pestaña Modelo es el origen de la geometría; exportar un diseño de impresión no guarda el proyecto. La exportación a PDF, SVG y PNG funciona sin conexión una vez instalada la caché de producción.

## Importación SVG editable

Elige **Importar imagen** en el espacio de trabajo Modelo y selecciona un SVG. Deja seleccionado **Convertir en geometría editable** y revisa la vista previa de la geometría, las dimensiones del dibujo, las dimensiones de la página SVG y los avisos. Elige **Importar** para añadir en el centro de la vista, a tamaño real, un grupo con el nombre del archivo, o **Cancelar** (Esc) para dejar el proyecto sin cambios. Un solo Deshacer quita toda la importación. Los objetos existentes se quedan en el proyecto.

**Detectar líneas de costura** empieza marcado para cada SVG. Las marcas resaltadas se convierten en costuras independientes y editables. La exportación DXF coloca las costuras nativas en la capa Agujeros de costura. Desactiva la detección para conservar las marcas originales como contornos de corte DXF. La detección de costuras busca coincidencias dentro de cada grupo de origen y deja disponibles para editar las marcas dudosas.

![Revisión de una importación SVG editable](/manual/images/editable-svg-import.png)

Los trazados, líneas, polilíneas, polígonos, rectángulos (incluidas las esquinas redondeadas), círculos y elipses se convierten en contornos editables. Se conservan los grupos, los nombres, la colocación relativa y las transformaciones. Los trazados abiertos con trazo conservan su línea central abierta. Un único trazado abierto sin trazo pero con relleno se convierte en un contorno abierto. En los trazados con varios subtrazados, el importador calcula el límite relleno según la regla de relleno SVG, incluidos los subtrazados que el relleno cierra de forma implícita. Se omiten los trazados sin trazo y sin área rellena. Los subtrazados abiertos cuyos extremos coinciden se omiten con un aviso, porque el modelo de documento de LPS considera cerrados los extremos coincidentes. Selecciona un contorno en la lista de objetos para editarlo, usa Redimensionar para cambiar sus dimensiones y añade costuras LPS con las herramientas de costura habituales. Las curvas cúbicas y cuadráticas conservan su geometría; los arcos elípticos se convierten en curvas cúbicas con un error geométrico inferior a 0.01 mm. Las exportaciones SVG no restauran las costuras LPS ni los metadatos del proyecto. Los SVG de páginas de impresión recortadas pueden omitir su dibujo; usa el SVG del dibujo original, o abre el proyecto .leather original para conservar toda la información de LPS.

Las unidades físicas (mm, cm, pulgadas, puntos y picas), el viewBox y la correspondencia de proporciones determinan la escala. Las dimensiones en píxeles y sin unidad usan 96 píxeles por pulgada. Una dimensión de página que falte se deduce de la proporción del viewBox cuando se indica la otra dimensión; si no, se usan las dimensiones del viewBox o la ventana gráfica predeterminada. No se admiten las longitudes en porcentaje. Comprueba una dimensión conocida antes de producir un patrón. Las dimensiones del dibujo describen la geometría importada; la página SVG puede ser mayor. Los grosores de trazo siguen las líneas centrales de los trazados y no se amplían a contornos de corte. Se admiten los rellenos sólidos, los trazos sólidos y la opacidad; los remates de línea, las uniones, los guiones y el aspecto de los trazos transformados de forma no uniforme pueden diferir.

Se admiten los atributos de presentación, los estilos de pintura en línea y las reglas incrustadas con selectores de clase simples. Para los valores CSS efectivos que usan escapes, variables o revert-layer, simplifica la hoja de estilos o elige **Importar como imagen**. Escribe la opacidad como número o porcentaje. Para las expresiones de opacidad CSS como `calc()`, usa **Importar como imagen** o sustituye la expresión por su valor. La importación editable requiere atributos SVG para la geometría, las dimensiones y las transformaciones. Si un CSS en línea o incrustado define esas propiedades, usa **Importar como imagen** o convierte esos estilos en atributos SVG antes de importar. Para un origen de transformación personalizado, integra la transformación en el dibujo o elige **Importar como imagen**. El importador reconoce los alias de espacios de nombres de Adobe y puede usar el dibujo de respaldo de las exportaciones de Illustrator. No se admiten las hojas de estilos externas, el texto, las imágenes, las instancias use, los marcadores, los degradados, los motivos, los scripts ni las ventanas gráficas SVG anidadas. Los avisos indican el contenido omitido. La importación editable omite los objetos afectados por recortes, máscaras o filtros. Si una hoja de estilos incrustada define esos efectos, la visibilidad o la pintura en una regla que el importador no puede interpretar, elige **Importar como imagen** o simplifica la hoja de estilos. Los contornos sin pintura visible se omiten del proyecto editable. El límite de la página SVG no recorta la geometría. Los trazados y polígonos solo con relleno se normalizan en sus límites rellenos. Se omiten los contornos sin trazo y sin área rellena. Si la conversión editable indica un borde de contorno compartido, combina esos límites en el dibujo de origen o elige **Importar como imagen**. También se normalizan los rellenos compuestos visibles con la regla nonzero y los rellenos que dependen de trazados con trazo cerrados de forma implícita. Cuando un trazado también tiene trazos visibles, su relleno y sus contornos de trazo originales se agrupan como objetos editables separados. La exportación DXF usa los contornos de trazo originales y omite el relleno visual generado. Los objetos normales que solo tienen relleno se siguen exportando como contornos de corte. Un servidor de pintura ausente o externo usa su valor de respaldo declarado, o no aporta pintura si no se indica ninguno. Una pintura no admitida puede convertirse en un contorno sin relleno cuando el origen tiene un área rellena o un trazo visible. Importar imagen sigue disponible para los dibujos de referencia.

La importación editable lee archivos SVG en UTF-8, UTF-16, ISO-8859-1 y Windows-1252. Las codificaciones no admitidas y las secuencias de bytes no válidas impiden la importación editable. Los archivos están limitados a 10 MiB, 100 niveles de recorrido SVG, 10 000 objetos importados y 100 000 segmentos convertidos en total. Una importación editable puede conservar hasta 61 grupos anidados, porque el proyecto guardado añade un grupo con el nombre del archivo. Si la conversión supera esta profundidad, reduce el anidamiento de los grupos o elige **Importar como imagen**. Cada contorno está limitado a 10 000 puntos o segmentos. La normalización de los límites de relleno está limitada a 5000 segmentos de entrada por contorno normalizado. Una geometría no válida o un cambio en el proyecto durante la importación impide la inserción. Si no queda ninguna geometría admitida, Importar está desactivado.

Los proyectos guardados usan el formato 25 para conservar las [variables del proyecto](#measurements/reuse-values-with-variables) y los campos vinculados. Los proyectos con formato 24 o anterior se pueden seguir abriendo. Usa una versión compatible con el formato 25 para volver a abrir los proyectos guardados con esta versión.

## Aplicación de escritorio

El editor de escritorio usa los mismos controles que el sitio web. Los proyectos nuevos usan `.leather`, que contiene JSON; los proyectos `.leather.json` y `.json` existentes siguen siendo legibles. Abrir y Guardar usan los diálogos del sistema operativo. El primer guardado de un proyecto nuevo pide un nombre y un destino. Cambiar el nombre desconecta el archivo anterior sin modificarlo; el siguiente Guardar vuelve a preguntar, empezando en la carpeta de ese archivo. **Guardar en…** (Ctrl/⌘+Mayús+S) siempre pide un destino, y los guardados siguientes van al archivo nuevo. La exportación usa un diálogo de guardado para el PDF, SVG, PNG, DXF o ZIP generado. Empieza donde se exportó por última vez el proyecto abierto en esta sesión; si no, en la carpeta del archivo del proyecto; si no, en la [carpeta de proyectos](#files/use-a-projects-folder-on-the-desktop). El manual va incluido y se abre en una ventana aparte de la aplicación sin conexión de red.

La aplicación de escritorio consulta GitHub automáticamente una vez cada vez que se inicia. Una versión compatible más reciente genera una notificación; las comprobaciones en segundo plano sin conexión o fallidas no interrumpen la edición. Abre **Ajustes → Buscar actualizaciones** para volver a comprobarlo manualmente. Cuando hay una actualización disponible, **Abrir la versión en GitHub** abre tu navegador. Guarda tu proyecto, cierra la aplicación e instala el paquete para tu sistema y tu procesador. Los paquetes Flatpak para Linux deben reinstalarse para actualizarse; no ofrecen un repositorio de actualización automática. La recuperación del navegador y la de escritorio son independientes.

Cerrar el editor de escritorio o elegir la acción Salir del sistema operativo (incluido ⌘+Q en macOS) con cambios sin guardar pregunta si quieres descartarlos. **OK** descarta los cambios y cierra el editor; **Cancelar** deja el editor abierto. Guarda primero para conservar tus cambios. El cierre está bloqueado mientras se realiza una operación con archivos.

## Usa una carpeta de proyectos en el escritorio

Una carpeta de proyectos es una carpeta que eliges como lugar para tus proyectos, por ejemplo una que Syncthing, Dropbox, OneDrive, iCloud Drive u Obsidian Sync mantengan sincronizada entre tus dispositivos. La aplicación solo lee y escribe archivos normales en ella; el servicio de sincronización los copia entre los dispositivos.

Abre **Ajustes** y haz clic en el botón de lápiz bajo **Carpeta de proyectos** para elegir una carpeta. Ajustes solo muestra el nombre de la carpeta; pasa el puntero por encima para ver la ruta completa. Vuelve a hacer clic en el lápiz para elegir otra carpeta, o en **×** para dejar de usarla. Quitar la carpeta no cambia ninguno de sus archivos.

![Controles de la carpeta de proyectos y de las actualizaciones en Ajustes, con el tema Alto contraste](/manual/images/desktop-updates.png)

Con una carpeta de proyectos definida:

- **Abrir** muestra los proyectos de la carpeta y de sus subcarpetas hasta cuatro niveles, del más reciente al más antiguo. Escribe en **Filtrar proyectos** para acotar la lista por nombre o subcarpeta y después haz clic en un proyecto o pulsa Intro para abrir la primera coincidencia. Se omiten las carpetas ocultas como `.obsidian` y `.trash`. **Otra ubicación…** abre el diálogo habitual para los archivos que están en otro lugar.
- Los diálogos Guardar, Guardar en… y Abrir empiezan en la carpeta de proyectos, salvo que el proyecto ya tenga un archivo en otra carpeta.
- La exportación empieza en la carpeta de proyectos hasta que el proyecto se haya guardado o exportado.

![Explorador de proyectos que muestra la carpeta de proyectos](/manual/images/project-browser.png)

Las carpetas muy grandes solo se muestran en parte. Elige una carpeta más pequeña, como una subcarpeta de tu bóveda, para ver todos los proyectos. Si la carpeta está en una unidad desconectada o se ha movido o eliminado, Ajustes indica **Carpeta no disponible**; vuelve a conectar la unidad o elige de nuevo la carpeta.

## Servicios de sincronización

Los servicios de sincronización funcionan con independencia de esta aplicación, así que un cambio solo aparece en otro dispositivo después de que el servicio lo haya transferido. Espera a que termine antes de abrir el proyecto en el otro dispositivo.

Con Obsidian Sync, activa **Sync all other types** en **Settings → Sync** en cada dispositivo, porque si no los archivos `.leather` no se sincronizan. Obsidian Sync solo transfiere archivos mientras Obsidian está abierto. El plan Standard sincroniza archivos de hasta 5 MB, mientras que los proyectos con imágenes incrustadas pueden llegar a 10 MB; los proyectos más grandes necesitan el plan Plus u otro servicio de sincronización.

## Archivos modificados en otro dispositivo

Antes de guardar encima de un archivo, la aplicación de escritorio comprueba si el archivo ha cambiado o ha desaparecido desde que lo abriste o lo guardaste por última vez, por ejemplo porque un servicio de sincronización ha traído una versión de otro dispositivo. Esta comprobación se aplica a todos los archivos de la aplicación de escritorio, no solo a los de una carpeta de proyectos. Una reescritura con un contenido idéntico no cuenta como cambio.

Si el archivo ha cambiado, Guardar pregunta qué versión conservar:

- **Conservar ambas (guardar una copia)** guarda tu versión junto al original como `Nombre (conflicto AAAA-MM-DD HH.MM.SS).leather` y continúa con la copia. Si ese nombre ya existe, se añade un número.
- **Sobrescribir con mi versión** reemplaza el archivo en el disco.
- **Recargar desde el disco** descarta tus cambios sin guardar y abre el archivo tal como está ahora. Nuevo y Abrir preguntan primero si tienes cambios sin guardar.
- **Cancelar** mantiene tus cambios sin guardar.

![Aviso al guardar un archivo modificado en el disco](/manual/images/save-conflict.png)

Si el archivo se ha movido o eliminado, elige **Guardarlo de nuevo aquí** para volver a crearlo, **Guardar en…** para elegir otro destino o **Cancelar**.

Mientras la ventana tiene el foco, la aplicación también comprueba el archivo abierto cada pocos segundos y cuando vuelves a la ventana. Un aviso indica que el archivo se ha actualizado en el disco, con **Recargar** para abrir la nueva versión, o que ya no está en el disco.
