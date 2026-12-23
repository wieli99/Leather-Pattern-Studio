# Cotas y ajuste

El zoom y la elección de unidades nunca cambian el tamaño físico de tu patrón. Usa la entrada numérica para dimensiones exactas y el ajuste para alinearte con elementos existentes.

## Introduce dimensiones exactas

Mientras construyes una forma, Tab entra en los campos de dimensión disponibles y selecciona el valor actual, de modo que al escribir lo sustituyes. Escribe un valor y pulsa Intro para confirmar; Esc vuelve al lienzo. Tab y Mayús+Tab recorren los campos de construcción hacia delante y hacia atrás, volviendo al principio o al final sin pasar a otros controles de la página. Cada campo que recibe el foco selecciona su valor actual. Un campo único mantiene el foco y vuelve a seleccionar su valor. Los campos de construcción vacíos quitan su bloqueo. Los valores no válidos no se confirman. El alto de los rectángulos por tres puntos y de las elipses desde el centro admite valores positivos o negativos distintos de cero: el signo elige el lado de los dos primeros puntos. Pulsa Intro para confirmar cualquiera de las dos direcciones.

![Introducción de un ancho y un alto exactos durante la construcción de un rectángulo](/manual/images/construction-dimensions.png)

Mantén Ctrl para mostrar la longitud de los bordes seleccionados. Haz clic en una cota para editarla, o usa Tab cuando los campos estén visibles. Los lados de un rectángulo simple representan su ancho y su alto: si ese valor está [vinculado a una variable](#measurements/reuse-values-with-variables), su etiqueta muestra la fórmula con el resultado debajo, e introducir `{name}` en ella lo vincula. Tab y Mayús+Tab recorren las cotas. Si un campo está fuera de la vista, el lienzo se desplaza para mostrarlo mientras los controles se quedan en su sitio. Intro aplica la edición; Esc sale del campo.

![Lienzo desplazado para mostrar un campo de cota fuera de la pantalla](/manual/images/offscreen-measurement-focus.png)

Elige las unidades en Ajustes. Los campos en pulgadas aceptan valores decimales (`1.375`), fracciones (`3/8`) y fracciones mixtas (`1 3/8`), incluidas coordenadas negativas (`-1 3/8`). Las etiquetas en fracciones se redondean al 1/64 de pulgada más cercano y muestran ≈ cuando son aproximadas. Pon el foco en un campo de dimensión para ver su valor decimal exacto; salir sin cambiarlo conserva la cota guardada. Las áreas usan pulgadas cuadradas decimales. Los ángulos y los factores de redimensionado conservan sus unidades. El ajuste se aplica a las propiedades, las dimensiones de construcción, las transformaciones, las costuras, las guías, las reglas, las coordenadas y los objetos de cota. El texto libre no cambia.

En modo pulgadas, los ajustes de guías y esquinas usan pasos de 1/16 de pulgada normalmente, 1/4 de pulgada con Mayús y 1 pulgada con Ctrl. Alt mantiene su comportamiento habitual de colocación libre o de todas las esquinas. Los pasos de rotación siguen en grados.

## Calcula valores en los campos numéricos

Todos los campos numéricos aceptan `+`, `-`, `*`, `/`, paréntesis, números negativos y notación científica, como `(10+5)*2` o `1e-3`. La multiplicación y la división tienen prioridad sobre la suma y la resta. Los valores se actualizan en directo en cuanto la expresión es válida; la expresión sigue visible mientras escribes. Intro o salir del campo usa el resultado, según el comportamiento de confirmación habitual del campo. Tab sigue recorriendo los campos de construcción; Intro confirma una cota de construcción o la edición de un borde seleccionado.

Las fórmulas de longitud usan la unidad actual del campo: `(2+1)/2` significa 1.5 mm en modo milímetros y 1.5 pulgadas en modo pulgadas. Las fracciones mixtas de pulgada siguen admitiéndose: `(1 1/2)*2` da 3 pulgadas. Las fórmulas también pueden usar [variables del proyecto](#measurements/reuse-values-with-variables) escritas como `{name}`. No se admiten sufijos de unidad ni funciones. Los recuentos siguen exigiendo números enteros, y cada campo conserva sus límites.

Las fórmulas incompletas, la división por cero y los resultados fuera de rango no cambian la última geometría válida. Las entradas no válidas de una herramienta bloquean la confirmación hasta que se corrigen o se descartan. Salir de un campo de propiedad o de ajuste descarta un borrador no válido. Esc mantiene el comportamiento de cancelación habitual del campo. Alt+rueda ajusta el resultado calculado y sustituye la fórmula por un número; ignora los borradores no válidos.

Los valores mostrados y editables ocultan las imprecisiones de coma flotante. El redondeo de visualización nunca cambia la geometría guardada, y poner el foco en un campo sin editarlo conserva su precisión guardada. Las fórmulas que solo contienen números son una entrada temporal: se guarda el número calculado.

![Una fórmula introducida en el paso de la cuadrícula](/manual/images/numeric-formula.png)

## Reutiliza valores con variables

Las variables son valores con nombre que se guardan con el proyecto, como el ancho de una tarjeta o el grosor del cuero. Haz clic en **Variables** en el pie de página para crearlas y editarlas. Escribe un nombre y un valor en la fila vacía de abajo: en cuanto ambos son válidos, la fila se convierte en una variable y aparece una nueva fila vacía debajo. Intro pasa del nombre a su valor y del valor a la fila siguiente. Los nombres usan letras, dígitos y guiones bajos, empiezan por una letra o un guion bajo y distinguen entre mayúsculas y minúsculas. Un cambio de nombre se aplica al pulsar Intro o al salir de la fila, y actualiza todo lo que usa la variable. El pie de página indica cuántas variables tiene el proyecto.

Puedes referirte a una variable de dos maneras:

- `{name}` **vincula** el valor: sigue los cambios posteriores de la variable, por ejemplo `{card_w} + 2*{t}` en Ancho o `tarjetero {marca}` como nombre de objeto.
- `{=name}` **copia el valor actual una sola vez**: `{=card_w}` se escribe como número, y en los nombres y las etiquetas como texto, de modo que los cambios posteriores de la variable no le afectan.

Puedes combinar ambas, como `{card_w} + {=t}`: el ancho sigue entonces a `card_w`, mientras que `t` se escribe como su número actual. Escribir `{` o `{=` muestra bajo el campo las variables que coinciden: los campos numéricos muestran las variables numéricas, mientras que los nombres, las etiquetas y los valores de variables las muestran todas. En los campos que no pueden quedar vinculados, la lista inserta `{=name}`. Sigue escribiendo para acotar la lista, pulsa Flecha abajo o Flecha arriba para resaltar una variable y pulsa Intro o Tab para insertarla, o haz clic en ella. Tab también inserta la única coincidencia restante. Esc cierra la lista. Intro sin ninguna variable resaltada confirma el campo como de costumbre.

El valor determina el tipo de variable:

- Un número o una fórmula, como `86`, `3 1/2` o `{card_w} - 2*{t}`, es un **número**. Una fórmula muestra su resultado debajo. No puede referirse a sí misma, ni directamente ni a través de otras variables. Una fórmula con un nombre desconocido, como `{card_ww} + 2`, se marca como error.
- Todo lo demás, como `Acme` o `Tarjeta 2`, es **texto** y se marca como *texto*. Las variables de texto rellenan `{name}` en los nombres de objeto, los nombres de grupo y las etiquetas de texto. Un valor de texto puede combinar otras variables, como `{marca} {modelo}` o `Pieza {n}`; escribe `{{` y `}}` para llaves literales. Las variables no pueden referirse unas a otras en bucle.

Las variables numéricas son números simples sin unidad. Cada campo las lee en su propia unidad: `{card_w}` con el valor `86` significa 86 mm en modo milímetros y 86 pulgadas en modo pulgadas. Cambiar de unidades no convierte las variables; la barra de estado avisa cuando el proyecto tiene variables numéricas. Los campos ya vinculados a una variable conservan su tamaño, porque cada vínculo recuerda la unidad en la que se escribió. Al poner el foco en un campo así, se muestra su fórmula con esa unidad al lado, como `in`.

Los cambios se aplican mientras escribes. Un valor no válido se marca y no cambia el proyecto; salir de la fila conserva el último valor válido. Las ediciones dentro de una fila forman un solo paso de deshacer, y Esc restaura la fila tal como estaba antes de empezar a editarla. Las teclas de flecha y Alt+rueda cambian los valores numéricos por pasos; los valores de texto no.

### Valores vinculados

Introducir una variable **vincula** el valor, y un cambio posterior de la variable lo actualiza:

- **Propiedades:** aparece un icono de vínculo junto a la etiqueta del campo; al pasar el puntero por el campo se muestra la fórmula, y al poner el foco en él puedes editar la fórmula. Se pueden vincular la posición, el tamaño, el radio, la amplitud, la rotación, el grosor del contorno, el tamaño de flechas e indicadores, el tamaño de fuente, el interlineado, y las secciones y el desfase de las cotas.
- **Campos de construcción:** Ancho, Alto, Radio, Diámetro, Amplitud y Desfase se vinculan a la propiedad correspondiente del objeto nuevo, como el ancho de un rectángulo o de una elipse o la amplitud de un arco. Si el objeto terminado no tiene esa propiedad, la barra de estado indica que el valor se usó una sola vez.
- **Longitudes de borde (Ctrl):** los lados de un rectángulo simple vinculan su ancho o su alto y muestran la fórmula al editarlos.
- **Nombres y etiquetas:** `{name}` siempre muestra el valor actual. Las listas, el lienzo, las vistas previas y la salida de impresión muestran el valor; al editar se vuelve a mostrar `{name}`. Escribe `{{` y `}}` para llaves literales. Un `{name}` desconocido se queda tal como se escribió, y el campo de nombre lo indica. Los cuadros de las etiquetas se ajustan al texto mostrado.

Al cambiar una variable, se actualizan todos los valores vinculados; el cambio y todos los objetos actualizados forman un solo paso de deshacer. Un tamaño de imagen vinculado solo conserva la proporción si el bloqueo de proporciones estaba activo cuando lo vinculaste. Una curva puede vincular su ancho o su alto, o su rotación, pero no ambos. Las etiquetas conservan una posición vinculada cuando cambian su texto o su tamaño. Si un valor nuevo no cabe en un campo vinculado, por ejemplo un ancho inferior a 0.001 mm, el cambio se rechaza y el mensaje indica el objeto y el campo. Los objetos vinculados deben estar desbloqueados para que un cambio de variable pueda actualizarlos.

Un vínculo termina cuando escribes un número simple, usas Alt+rueda o las teclas de flecha en el campo, o cambias esa propiedad directamente, por ejemplo al arrastrar, escalar o mover el objeto. La barra de estado indica qué campo se ha desvinculado. Deshacer restaura el vínculo.

Algunos campos no pueden quedar vinculados: la Longitud y la Dirección de los segmentos de trazado mientras dibujas, las longitudes de borde que no sean los lados de un rectángulo simple, las coordenadas de los vértices, la opacidad, las cantidades de las herramientas, como los valores de mover, rotar, escalar, desfase y matriz, los campos de costura, el paso de la cuadrícula y el movimiento y la rotación en la impresión. Usa ahí `{=name}`; un `{name}` vinculado se rechaza con un mensaje que sugiere `{=name}`. Los campos de los diseños de impresión funcionan igual. Los campos de tamaño de página y de margen de impresión no aceptan variables.

Elimina una variable con la × al final de su fila. Eliminar una variable en uso pide confirmación: **Eliminar y conservar valores** deja cada campo vinculado con su valor actual, sustituye las fórmulas de otras variables por sus resultados y escribe el texto actual en los nombres y las etiquetas.

Usa el botón de chincheta para mantener Variables abierto mientras trabajas en Propiedades o en el lienzo; los atajos de teclado y Tab hacia los campos de construcción siguen funcionando. Haz clic de nuevo en **Variables** para cerrarlo. Mientras una herramienta como Mover, la costura o una matriz está activa, Variables queda en pausa: aplica o cancela antes la herramienta. La edición de una variable se guarda en cuanto sales de su fila, así que una herramienta elegida después parte de los valores nuevos.

Las copias de los diseños de impresión son colocaciones: sus etiquetas muestran los valores actuales de las variables, pero su geometría no sigue a las variables. En los campos de los diseños de impresión, usa `{=name}`.

![Variables abierto junto a un campo Ancho vinculado](/manual/images/variables.png)

## Alinea objetos con el ajuste

Ajustar a la cuadrícula y Ajustar a objetos son controles independientes del pie de página. Ajustar a objetos está activado por defecto y recuerda tu preferencia. Se ajusta a elementos exactos de los objetos, como esquinas, extremos, puntos medios y centros, y también alinea los puntos con los bordes delimitadores según los ejes del mundo y con los centros horizontales y verticales de otros objetos. El objeto de referencia se resalta con un contorno de contraste. Las guías discontinuas se detienen en los límites del objeto de referencia alineados con los ejes del mundo; la alineación con un centro muestra el eje horizontal o vertical correspondiente. El ajuste al punto central del objeto resalta ambos ejes. Unas etiquetas identifican la alineación y el objeto de referencia. Los elementos exactos de los objetos tienen prioridad sobre la alineación, seguidos de Ajustar a la cuadrícula. El paso de la cuadrícula está en Ajustes. Mantén Alt para omitir el ajuste de posición mientras dibujas, mueves o colocas un pivote.

Propiedades muestra las posiciones, las dimensiones, los radios de círculos y arcos, la rotación y los vértices de los trazados. Los radios de formas con transformación afín marcados como local se refieren a las dimensiones locales de la forma. Edita los radios de esquina con la [herramienta Esquinas](#transforms), mediante sus campos de radio de esquina y de todas las esquinas. Los campos de radio de esquina no se muestran en Propiedades.

Ajustar a objetos también ofrece como punto central la posición media de todas las esquinas de un polígono. Los polígonos redondeados usan sus esquinas originales. El ajuste al punto central muestra ambos ejes cuando Ajustar a objetos está activado.

![Ambos ejes centrales resaltados en el rectángulo de referencia](/manual/images/smart-snapping.png)

Mayús restringe los rectángulos por esquinas o desde el centro y las elipses y polígonos por marco a un ancho y un alto iguales. Ajusta a pasos de 45° la dirección de los círculos desde el centro o por diámetro, de los polígonos desde el centro, del primer radio de las elipses desde el centro y del extremo de los arcos por tres puntos. Las curvas ajustan a 45° la dirección de los puntos de anclaje y de los tiradores de control. Los arcos desde el centro ajustan a 45° la dirección de inicio y la amplitud. Las medidas introducidas tienen prioridad. Mayús+rueda sigue cambiando el número de lados de los polígonos.

En los rectángulos por esquinas y desde el centro, mantener Mayús con un lado introducido fija ambos lados en ese valor. Dos lados introducidos conservan sus valores, aunque sean distintos. Pulsar o soltar Mayús actualiza la vista previa al instante. Las dimensiones de un rectángulo desde el centro son el ancho y el alto totales.

Las cotas de los bordes siguen el ángulo del borde con una separación visible. El ancho y el alto de un rectángulo desde el centro se mantienen separados, también justo después de colocar el centro.

![Cotas separadas de un rectángulo desde el centro](/manual/images/center-rectangle-measurements.png)

## Crea y mueve guías

Activa las Reglas de los ejes en Ajustes. Arrastra desde la regla superior para una guía horizontal o desde la regla izquierda para una guía vertical. Con Seleccionar, arrastra una guía para moverla; suéltala sobre una regla para quitarla. Las guías se guardan con el proyecto y admiten deshacer y rehacer. En modo milímetros, la colocación usa pasos de 1 mm, de 10 mm con Ctrl y de 5 mm con Mayús (Ctrl tiene prioridad). Con Ajustar a objetos activado, los elementos exactos de los objetos tienen prioridad sobre la alineación, seguidos de estos pasos. Alt omite tanto el ajuste como los pasos. Ajustar a objetos convierte las guías en objetivos de alineación. Esc cancela el arrastre de una guía.

La coordenada de la guía aparece junto al puntero mientras arrastras y se mantiene dentro del área de dibujo.

Mientras arrastras una guía, el ajuste a objetos resalta la forma de referencia y muestra la alineación y el nombre del objeto junto a la coordenada, por ejemplo «Centro horizontal · Rectángulo 1». Alt borra esta información y omite el ajuste.

![Información de alineación de una guía](/manual/images/guideline-snapping.png)

Los pasos de las guías se actualizan cuando cambian los modificadores sin mover el puntero, también con una herramienta de dibujo seleccionada.

## Cotas persistentes

Elige **Cota** (el icono de regla) bajo Texto en la barra de herramientas, o pulsa **D** con el foco en el lienzo. Haz clic en el punto A y en el punto B, o arrastra de A a B y suelta. Después mueve el puntero en perpendicular a A–B y haz un tercer clic para colocar la línea de cota. La vista previa muestra la distancia directa A–B en las unidades elegidas, con puntas de flecha cerradas y líneas de referencia que llegan hasta los puntos medidos. La línea de cota puede quedar a cualquier lado de los extremos. En las cotas cortas, las puntas de flecha se colocan fuera de los extremos y la etiqueta sobre la línea para que sigan siendo legibles.

Después de elegir B, pulsa Tab para introducir un **Desfase** con signo en las unidades elegidas. Un valor positivo coloca la línea de cota a la izquierda de la dirección de A a B; un valor negativo la coloca al otro lado. Intro confirma la colocación, o haz clic en el lienzo para colocarla con el desfase introducido. Vaciar el campo devuelve el control al puntero. Esc o cambiar de herramienta cancela una cota sin terminar. La herramienta sigue activa tras la colocación para otra cota.

Con Seleccionar, selecciona la anotación por su etiqueta o sus trazos. Propiedades ofrece **Desfase**, la **Distancia** de solo lectura (ambas en las unidades elegidas) y la posición de los extremos en **Coordenadas de los vértices**. Muévela, rótala, aplícale simetría, redimensiónala, duplícala, ocúltala, bloquéala o elimínala como los demás objetos. Deshacer elimina una cota terminada en un solo paso. Las cotas se guardan con el proyecto y se recuperan tras recargar. Sus extremos se quedan donde se colocaron aunque cambien los objetos usados para el ajuste. Las cotas no admiten costuras ni edición de trazado.

Para apartar temporalmente las cotas, pulsa **Mayús+M** con el foco en el lienzo. Todas las cotas desaparecen del lienzo de Modelo y no se pueden seleccionar ni usar para el ajuste allí hasta que vuelvas a pulsar Mayús+M o hagas clic en **Mostrar** junto al aviso **Cotas ocultas** del pie de página. Esto solo cambia la vista: el icono de ojo de cada cota no cambia, no se añade nada al historial de deshacer, el proyecto no se modifica y las cotas vuelven a mostrarse tras recargar.

![Cota persistente con puntas de flecha y propiedades de desfase](/manual/images/persistent-measurement.png)

## Área y apariencia

Selecciona una forma cerrada para ver su **Área (mm² o in²)** de solo lectura en Propiedades, con dos decimales. La medida sigue las esquinas redondeadas, las curvas y las transformaciones, y se actualiza tras las ediciones y al deshacer o rehacer. El zoom no afecta al área. Los trazados abiertos, el texto y las selecciones múltiples no muestran área.

Las formas cerradas también ofrecen **Color de relleno** y **Opacidad del relleno (%)** uno junto a otro en Propiedades. La opacidad va del 0 % (transparente) al 100 %. Estos ajustes solo afectan al interior.

Las formas cerradas ofrecen una lista **Tipo de relleno**: **Sólido**, **Rebajado** (líneas oblicuas de lado a lado), **Encolado** (ondas) y **Calado** (líneas diagonales cruzadas de lado a lado). Las marcas se superponen al relleno e ignoran su opacidad. **Color del contorno** y **Opacidad del contorno (%)** controlan tanto los contornos como las marcas. El espaciado de los motivos es fijo en milímetros. Los controles de contorno también se aplican a los trazados abiertos, al texto y a las cotas.

Los trazados y las formas también ofrecen una lista **Estilo del contorno** bajo **Grosor del contorno (mm)**: **Continuo** (predeterminado), **Discontinuo** o **Punteado**. Los guiones miden 3 mm con huecos de 1.5 mm y los puntos están separados 1 mm; ambos aumentan proporcionalmente en contornos de más de 0.35 mm, y el zoom no los cambia. El estilo se aplica al contorno en el lienzo y en la exportación de impresión; las marcas de relleno, las puntadas y las líneas de corte DXF siguen siendo continuas. El texto, las imágenes, las cotas y los indicadores no ofrecen esta lista.

### Secciones de cota iguales

Una cota empieza con una sola sección. Mayús+rueda o Flecha arriba/abajo cambia el número de 1 a 100 durante la colocación, también mientras eliges el desfase del tercer clic. Cada tramo igual muestra su propia distancia y sus flechas. El número se conserva para las colocaciones siguientes; Propiedades ofrece Secciones y Desfase. Todos los tramos comparten el desfase y forman una sola anotación para deshacer, guardar e imprimir. Rotar o transformar una cota mantiene sus secciones iguales alineadas sobre la misma línea de cota. La Ayuda de la herramienta muestra Flecha arriba/abajo y Mayús+rueda como «Añadir / quitar secciones iguales» durante toda la colocación.
