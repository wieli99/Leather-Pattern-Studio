# Solución de problemas y limitaciones

## Un atajo no hace nada
Haz clic en el lienzo. Los comandos de una sola letra se desactivan en los campos y los menús. Las transformaciones requieren una selección.

## No se puede crear una forma
Comprueba que no haya dimensiones nulas, puntos de círculo alineados ni campos numéricos no válidos. Esc cancela la construcción sin añadirla al historial.

## Se abre la variante equivocada
Las herramientas agrupadas recuerdan su última variante. Abre el menú para elegir de forma explícita o recorre las variantes con la tecla del grupo.

## La aplicación no se inicia
Guarda todo el trabajo accesible antes de recargar. Si el inicio da un error o se agota el tiempo, recarga y vuelve a intentarlo con conexión. Si sigue fallando, informa del error y de la versión de la aplicación. Recargar no borra la recuperación a propósito, pero mantén archivos de proyecto guardados independientes del almacenamiento del navegador.

## Una herramienta o una propiedad está desactivada
Comprueba si la selección está bloqueada o no es compatible con la herramienta. Termina o cancela los dibujos, las transformaciones o las sesiones de costura en curso antes de cambiar propiedades. Usa el Modelo para editar la geometría de origen.

## Un complemento falla o bloquea el editor
Pulsa Ctrl/⌘+Alt+Mayús+P para recargar sin complementos y después desactiva o elimina el complemento en **Ajustes → Complementos → Gestionar…**. Consulta [Si un complemento causa problemas](#plugins/if-a-plugin-causes-problems).

## La recuperación no está disponible
Guarda archivos de proyecto con regularidad. El acceso al almacenamiento del navegador y su persistencia dependen de los ajustes del navegador.

## Falla la carga sin conexión
Carga primero una versión de producción con conexión y deja que termine el almacenamiento en caché. Mantén los archivos guardados independientes de la caché del navegador.

## La carpeta de proyectos no está disponible
La aplicación de escritorio no puede acceder a la carpeta elegida en **Ajustes → Carpeta de proyectos**, por ejemplo porque su unidad está desconectada o porque la carpeta se ha movido, renombrado o eliminado. Vuelve a conectar la unidad, o haz clic en el botón de lápiz y elige de nuevo la carpeta. Mientras tanto, Abrir y Guardar siguen funcionando con diálogos de archivo. Consulta [Usa una carpeta de proyectos en el escritorio](#files/use-a-projects-folder-on-the-desktop).

## Falta un proyecto en otro dispositivo
Los servicios de sincronización solo copian archivos mientras están en marcha, y algunos omiten los tipos de archivo desconocidos o los archivos grandes. Comprueba que el servicio haya terminado en ambos dispositivos. Con Obsidian Sync, activa **Sync all other types** en cada dispositivo y comprueba el límite de tamaño de archivo de tu plan. Consulta [Servicios de sincronización](#files/sync-services).

## Aparecen copias de conflicto junto a un proyecto
Los archivos llamados `Nombre (conflicto …).leather` los guarda **Conservar ambas (guardar una copia)** cuando un archivo ha cambiado en el disco antes de guardar. Abre las dos versiones, conserva la que quieras y elimina o cambia el nombre de la otra. Esperar a que el servicio de sincronización termine antes de editar en otro dispositivo evita los conflictos. Consulta [Archivos modificados en otro dispositivo](#files/files-changed-on-another-device).

## La impresión no tiene el tamaño correcto
Exporta un PDF desde un diseño de impresión, imprímelo a Tamaño real / 100 % y desactiva Ajustar a la página. Mide un testigo de tamaño impreso antes de cortar. El zoom de la vista previa no cambia las dimensiones exportadas.

## Limitaciones actuales
El editor es un espacio de trabajo de patrones en 2D. En Modelo, elige **Importar imagen**, selecciona un SVG y después elige **Convertir en geometría editable** o **Importar como imagen**. La conversión editable empieza con **Detectar líneas de costura** marcado. Consulta el subconjunto admitido y las omisiones en [Archivos](#files/editable-svg-import). Unir, Restar, Intersecar y Excluir admiten operaciones booleanas sobre contornos cerrados, incluidas curvas y agujeros. Unir trazados abiertos tiene sus propios requisitos sobre los extremos. Consulta [Unir](#transforms/join) y [herramientas booleanas](#transforms/subtract-intersect-and-exclude) para las selecciones admitidas.

## Informa de un error
Haz clic en el icono de error a la derecha del número de versión en la barra de estado de cualquiera de los dos espacios de trabajo. En teléfonos y ventanas estrechas, elige **Informar de un error** en el menú **Más acciones** del encabezado. El JSON del proyecto y la información del sistema se incluyen por defecto; desactiva cualquiera de los dos para excluirlo. La instantánea del proyecto incluye los cambios confirmados sin guardar, pero no los gestos sin terminar. Informar de un error no guarda ni modifica tu proyecto.

Haz clic en **Abrir incidencia en GitHub**, rellena los pasos para reproducirlo, el comportamiento esperado y el real, la frecuencia y las capturas de pantalla que tengas, y envíala en GitHub. Se necesitan una cuenta de GitHub y conexión a internet. Los informes enviados son públicos, incluido cualquier texto del proyecto o imagen incrustada que incluyas.

Los proyectos grandes no caben en el enlace de la incidencia. Usa **Descargar JSON del proyecto** y adjunta manualmente el archivo descargado a la incidencia. Abrir GitHub requiere conexión a internet. La información del sistema incluye el navegador y la plataforma, el idioma, la ventana gráfica, la relación de píxeles y el estado de la conexión; la versión de la aplicación, el espacio de trabajo y la herramienta activa siempre se incluyen.

![Diálogo de informe de error con la información opcional del proyecto y del sistema](/manual/images/bug-report.png)
