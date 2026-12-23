# Líneas de costura

## Barra de herramientas y opciones

Elige **Línea de costura** (el borde redondeado con marcas de puntada retranqueadas que giran con la costura) encima de Texto en la barra de herramientas principal, o pulsa **I** con el foco en el lienzo. La fila inferior central contiene entonces las herramientas de costura en lugar de Mover, Rotar y las demás herramientas de transformación. Pasa el puntero por una herramienta para ver su nombre y sus instrucciones. Las herramientas no disponibles se quedan en su sitio y explican qué selección necesitan.

Selecciona una herramienta para mostrar sus ajustes en el pequeño cuadro de opciones junto a la barra lateral. **Aplicar** y **Cancelar** se quedan en ese cuadro. Aplicar, Intro o el clic derecho confirma la operación activa en un solo paso de deshacer. Cancelar descarta su vista previa. Ambos vuelven a la selección dentro del modo de costura; haz clic en una línea o elige **Colocar o editar costura** para volver a abrir los ajustes de la línea.

**Cambiar de herramienta descarta los cambios sin aplicar**, igual que con Mover y Rotar. Aplica antes de cambiar si quieres conservar la vista previa. Hacer clic en la herramienta ya activa la conserva. Esc sale primero de la edición de agujeros individuales, después cancela la operación y, cuando no hay nada en curso, vuelve a Seleccionar. Los ajustes no válidos mantienen la vista previa disponible para corregirla.

![Barra de herramientas de costura con las opciones contextuales de Vincular y Aplicar/Cancelar](/manual/images/stitch-toolbar.png)

| Herramienta | Función y opciones |
| --- | --- |
| Colocar o editar costura | Colocar líneas y editar el tipo, el tamaño, el espaciado, el retranqueo, la alineación, los márgenes y el número |
| Continuar tramo | Continuar la sección seleccionada; ajustar el espacio, el número, el espaciado y el margen final |
| Transferir costura | Colocar la costura seleccionada en piezas receptoras con un original flotante |
| Vincular / Desvincular | Previsualizar el añadido o la eliminación de relaciones de comprobación del número de agujeros |
| Fusionar | Previsualizar la unión de líneas conectadas en el orden de selección con los ajustes de la primera línea |
| Dividir | Previsualizar la separación de todos los bordes o la división en una unión elegida |
| Convertir en línea de costura | Previsualizar la conversión del trazado seleccionado sin costura |

La gestión de preajustes está junto a ellos. Desprender y Quitar transferencia están junto a sus registros de transferencia individuales.

## Coloca y selecciona costuras

1. Activa Línea de costura y elige los ajustes de línea que quieras.
2. Pasa el puntero por un borde para previsualizar la costura. En los trazados abiertos, apunta al lado deseado. Las piezas cerradas se cosen por dentro. Cada borde, segmento de curva y esquina redondeada es un objetivo independiente; los círculos y las elipses usan todo su perímetro.
3. Haz clic para colocar una vista previa. Añade con Mayús un lado contiguo de un rectángulo redondeado para incluir la esquina intermedia sin coser. Mayús al colocar fusiona las costuras vecinas compatibles; se rechazan los ajustes vecinos distintos.
4. Aplica para conservar el resultado o cancela para descartarlo.

Haz clic en el trazado de costura visible para seleccionarlo; no hace falta hacer clic en el borde de origen. En el modo Seleccionar, hacer clic en una costura unida normal abre los ajustes de costura. Mayús+clic añade o quita líneas. Alt+clic selecciona todas las costuras visibles y desbloqueadas de una pieza; Alt+Mayús+clic las añade.

![Ajustes de la línea de costura y un rectángulo redondeado cosido](/manual/images/stitch-lines.png)

## Ajustes y alineación

El espaciado es de **3.85 mm** por defecto, con las sugerencias **3.00, 3.38, 3.85, 4.00, 5.00**. El retranqueo es de **3.00 mm** por defecto, con las sugerencias **2.50, 2.00, 3.00, 4.00, 5.00**. Escribe valores personalizados o usa las sugerencias de la lista desplegable. El espaciado debe ser de al menos 0.01 mm; el retranqueo y los márgenes pueden ser cero.

Francés es una ranura estrecha inclinada; Japonés es un rombo inclinado; Redondo es circular; Plano es una ranura alineada con el trazado. El diámetro de Redondo es de 0.8 mm por defecto y la longitud de Plano, de 1.4 mm. Sus campos de dimensión aceptan 0.1–5 mm. El grosor de Plano escala proporcionalmente. Los tamaños no cambian la posición de los agujeros; los agujeros grandes pueden superponerse. **Pata de gallo invertida** invierte la inclinación sin mover los agujeros ni invertir su numeración; los agujeros redondos no cambian de aspecto.

Centro reparte la longitud restante entre los dos extremos; Inicio la deja al final; Final la deja al principio. La flecha muestra el sentido del trazado. El espaciado sigue el trazado retranqueado en milímetros físicos. Los márgenes inicial y final acortan el intervalo útil antes de aplicar la alineación.

Los bucles cerrados conservan el espaciado y dejan un espacio sobrante. Su marcador circular indica la costura de referencia: Inicio pone el espacio antes de ella, Final después y Centro a ambos lados. El agujero de la costura de referencia no se duplica.

Los ajustes y las etiquetas de los preajustes siguen Ajustes → Unidades. El modo pulgadas acepta fracciones y decimales y conserva las dimensiones físicas. Consulta [Cotas y ajuste](#measurements).

## Agujeros individuales y preajustes

Ctrl+clic en un agujero muestra solo su tipo, el diámetro o la longitud correspondiente y **Restablecer los ajustes de la línea**. Ctrl+Mayús+clic añade o quita agujeros, incluidos agujeros de distintas líneas editables. Las selecciones mixtas muestran valores mixtos. Los cambios se previsualizan al instante; Aplicar los confirma. Elige **Ajustes de la línea** o haz clic normalmente en una línea para volver a los controles del tramo.

El espaciado, el retranqueo, la alineación, el número y la pata de gallo invertida pertenecen a la línea. Las modificaciones de apariencia siguen los números de agujero cuando cambia el espaciado; las que quedan temporalmente fuera de rango siguen guardadas. Fusionar y Dividir conservan las modificaciones compatibles y explican los conflictos. Los agujeros transferidos activos siguen a su origen; despréndelos antes de editarlos de forma independiente.

El selector **Cargar preajuste** de **Preajustes** aplica un preajuste del navegador a la vista previa. Aplicar confirma los ajustes de la línea. La sección **Preajustes** también ofrece Guardar como, Actualizar, Cambiar nombre y Eliminar. Los preajustes se guardan al instante en este navegador, con independencia del historial de deshacer del documento. Exportar preajustes descarga una copia de seguridad; Importar preajustes la valida y ofrece Combinar o Reemplazar. Los preajustes de proyectos antiguos siguen siendo legibles y se pueden importar explícitamente.

## Tramos contados y espacios intencionados

Elige **Número de agujeros → Número fijo** e introduce el número de agujeros. Dos agujeros a 3.38 mm abarcan exactamente 3.38 mm en lugar de estirarse para llenar el borde. La alineación coloca el tramo dentro de la longitud disponible. Se rechazan los números que no caben.

Continuar tramo requiere una sección anterior con número fijo; la continuación puede usar el número Automático. Aplica el primer tramo, selecciónalo y haz Mayús+clic en una posición libre más adelante en el mismo borde. Introduce un número y el **Espacio hasta el siguiente agujero**, medido desde el último agujero del tramo anterior. Por ejemplo, coloca dos agujeros a 3.38 mm y continúa con un espacio mayor para salvar el borde de un bolsillo. Los cambios de número o de espaciado anteriores desplazan la continuación; eliminar el tramo anterior conserva la posición del tramo siguiente como tramo independiente.

Hacer clic en una posición libre de un borde cosido en parte inicia una sección independiente. Su tramo inicial de un agujero se puede ampliar introduciendo un número. Las secciones pueden usar número Automático o fijo; se rechazan las extensiones superpuestas y las posiciones duplicadas. Fusionar y Dividir actúan sobre líneas de longitud completa, no sobre tramos contados.

## Fusionar, dividir y vincular

Selecciona dos o más líneas conectadas de la misma pieza y elige **Fusionar**. Cada línea seleccionada a continuación debe prolongar la cadena conectada; se rechaza un paso intermedio desconectado. Revisa la vista previa del espaciado continuo y aplica. La primera línea seleccionada aporta los ajustes. Los trazados abiertos requieren lados coincidentes. Las esquinas vivas usan uniones en inglete; se rechazan las uniones no válidas.

Selecciona una línea que abarque varios bordes y elige **Dividir**. Elige **Todos los bordes** o **En una unión** y selecciona un punto de división. Una unión abre un bucle cerrado en ese punto o divide una cadena abierta. Cambiar el método reconstruye la vista previa a partir de la línea original. Los resultados conservan los ajustes y se alinean de forma independiente.

Elige **Vincular** (el icono de cadena unida) para líneas independientes con el mismo número de agujeros. La vista previa no mueve los agujeros ni ajusta el espaciado. Los vínculos seleccionados existentes se combinan. **Desvincular** usa el icono de cadena correspondiente con el eslabón central roto y previsualiza la eliminación de los miembros seleccionados; las relaciones con menos de dos miembros desaparecen.

![Líneas de costura vinculadas con indicadores de cadena numerados](/manual/images/stitch-links.png)

Los vínculos correctos muestran una cadena y un número mientras Línea de costura está activa o se mantiene Ctrl. Los números que no coinciden muestran indicadores rojos de cadena rota hasta que se corrigen. Con dos miembros seleccionados, la información indica la diferencia de número. Dividir y eliminar quitan la pertenencia a los vínculos afectados.

## Geometría y avisos

La costura sigue los movimientos, las rotaciones, los redimensionados y las ediciones de bordes, mientras que el retranqueo, el espaciado y los tamaños siguen siendo físicos. Eliminar un borde elimina su costura; los tramos restantes conservan sus ajustes. Una geometría de retranqueo no válida muestra un aviso. En los contornos compuestos, la costura debe quedar dentro del material sin cruzar un agujero ni el límite exterior; reduce el retranqueo si otro contorno lo impide.

Redondear una esquina abarcada por un grupo fusionado añade el nuevo arco a ese grupo y recalcula el espaciado continuo. Si solo uno de los bordes contiguos está cosido, o si los bordes pertenecen a grupos separados, el arco queda sin coser.

![Costura fusionada que se adapta a las esquinas redondeadas](/manual/images/rounded-stitching.png)

En los polígonos de esquinas vivas, la costura termina en las intersecciones de los bordes retranqueados vecinos, lo que mantiene los agujeros retranqueados respecto a los lados contiguos aunque esos lados no estén cosidos. Los márgenes se miden desde esas intersecciones.

![Líneas de costura retranqueadas respecto a los tres lados de un triángulo](/manual/images/triangle-stitching.png)

## Convierte y edita un trazado

Selecciona un trazado sin costura y activa Línea de costura. Elige **Convertir en línea de costura** (la curva en forma de S hecha de pequeñas marcas de puntada) en la barra inferior. Previsualiza una costura continua por todo el trazado con retranqueo cero; Aplicar la conserva y Cancelar restaura el contorno. Eliminar su último grupo de costura elimina el trazado convertido.

Cambia a **Seleccionar (V)** para editar la geometría del trazado de costura. Alt+clic inserta puntos de anclaje; arrastra los puntos de anclaje o los tiradores de curva para cambiar su forma. La costura se mantiene continua en los puntos de anclaje insertados. Este cambio de herramienta no aplica una vista previa de costura sin confirmar.

![Un trazado convertido en la herramienta Línea de costura](/manual/images/converted-stitching.png)

## Transferir costura

A diferencia de los vínculos normales de comprobación del número de agujeros, Transferir costura conserva la posición real de los agujeros del origen en lugar de centrar cada línea receptora de forma independiente.

1. Selecciona las líneas que quieres transferir desde una o varias piezas de origen. Sus posiciones y ángulos relativos actuales se conservan durante la colocación.
2. Elige **Transferir costura** (dos esquinas cosidas unidas por una flecha) en la barra inferior. La vista previa flotante muestra el contorno del original y solo las líneas seleccionadas.
3. Muévela sobre las piezas receptoras con el ajuste normal a la cuadrícula y a objetos. La rueda rota 1°, Ctrl/⌘+rueda hace zoom, Mayús da 5° y Alt permite una rotación libre y omite el ajuste de colocación. Mantén Espacio para navegar por la vista; Espacio+Ctrl+rueda hace zoom.
4. Revisa los resultados en las piezas receptoras. Un clic izquierdo coloca y fija la vista previa. Los clics izquierdos siguientes la recolocan. Aplicar, el clic derecho o Intro confirma entonces juntas todas las piezas receptoras válidas. Si no hay ninguna pieza receptora válida, la vista previa sigue activa con una explicación. Cancelar la descarta.

![Vista previa flotante del original para transferir la costura seleccionada](/manual/images/stitch-transfer.png)

![Transferencia conjunta de costuras desde varias piezas de origen](/manual/images/stitch-transfer-multiple.png)

Las piezas cerradas visibles y desbloqueadas que contienen los centros de los agujeros seleccionados pueden recibir la costura. Los centros que quedan fuera se excluyen; unos anillos rojos señalan las huellas de agujero que tocan o cruzan un borde. El mensaje de estado indica los éxitos y las piezas omitidas. Repetir la herramienta añade colocaciones independientes, también en la misma pieza receptora.

Las ediciones del original actualizan las transferencias activas; los movimientos y las rotaciones en el diseño conservan la alineación de montaje. Unas insignias numeradas con cadena y signo igual distinguen las transferencias de los vínculos de comprobación del número. Una colocación usa el mismo número en su origen y en todas las líneas receptoras; varias colocaciones en un mismo origen muestran sus números. Los números se conservan al guardar y al eliminar otras colocaciones. Pasa el puntero por una insignia o pon el foco en los controles de transferencia para resaltar las costuras relacionadas. Selecciona una línea transferida para editar su origen o gestionar sus registros de transferencia individuales. Las transferencias antiguas rotas conservan sus datos y muestran avisos.

**Desprender** conserva los agujeros incluidos actualmente y crea trazados guía nativos independientes y editables; los tramos recortados separados conservan sus espacios. El espaciado, el retranqueo, la alineación, el número y la apariencia pasan a ser editables. Editar el trazado cambia la guía sin cambiar el contorno del material. Los objetos guía siguen los movimientos y las rotaciones de su pieza receptora en el diseño.

Copiar una pieza receptora dentro de la sesión actual del editor conserva su vínculo activo con el origen. Pegarla en otro proyecto o en otro editor crea una costura independiente y editable. Copiar juntos el origen y la pieza receptora conserva los vínculos entre sus copias. Eliminar un original elimina sus transferencias activas.


## Elimina costuras

Con el foco en el lienzo, pulsa Supr para eliminar al instante las líneas seleccionadas en un solo paso de deshacer. Deshacer las restaura. Usa Seleccionar (V) para editar los trazados de costura convertidos; eliminar su último grupo de costura también elimina el trazado convertido.

## Copias de seguridad de los preajustes

Abre **Preajustes** junto a los ajustes de la línea para cargar o gestionar tu biblioteca. Ciérralo con el mismo botón o con Esc. Los preajustes pertenecen a este navegador, así que exporta una copia de seguridad antes de pasar a otro navegador o dispositivo. La importación muestra una vista previa de la biblioteca entrante: elige **Combinar** para unirla a los preajustes existentes o **Reemplazar todos los preajustes** para sustituir la biblioteca. Los preajustes de proyectos antiguos se pueden importar mediante la misma revisión.

![Panel de preajustes junto a los ajustes de costura](/manual/images/stitch-presets.png)
