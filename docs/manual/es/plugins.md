# Complementos

Los complementos añaden al editor tus propias herramientas, paneles laterales y formatos de archivo, o cambian su interfaz. Un complemento es un único archivo JavaScript que escribes tú o que obtienes de alguien de confianza. Sin complementos, el editor funciona como se describe en el resto de este manual.

## Instala un complemento

1. Abre **Ajustes** y haz clic en **Gestionar…** en **Complementos**.
2. Haz clic en **Instalar complemento…** y elige el archivo `.js` del complemento.
3. Comprueba el nombre, la versión y el autor, y haz clic en **Instalar**. Nada del archivo se ejecuta antes.

Los complementos tienen acceso completo al editor y a tus proyectos, y pueden enviar datos por internet. Instala solo complementos que hayas escrito tú o en los que confíes.

![Gestor de complementos con tres complementos instalados](/manual/images/plugin-manager.png)

Los complementos funcionan en el sitio web, sin conexión y en la aplicación de escritorio. Permanecen en el dispositivo y en el navegador donde los instalaste y nunca forman parte de un archivo de proyecto. Borrar los datos del sitio en el navegador también los elimina. Instalar un archivo con el mismo identificador de complemento sustituye la versión instalada.

## Usa las herramientas, los paneles y los formatos de los complementos

Encuentra las herramientas de los complementos con la [búsqueda de herramientas](#workspace/search-and-favorites) (**F**), donde también puedes añadirlas a tus favoritos. Un complemento también puede colocar su herramienta en la barra de herramientas izquierda o asignarle un atajo.

Una herramienta con ajustes abre un panel y muestra una vista previa de su resultado en el lienzo. Cambia los ajustes y elige **Aplicar**, pulsa Intro o haz clic derecho para añadir el resultado como un solo paso de deshacer. **Cancelar** o Esc descarta la vista previa.

![Herramienta de complemento Card slots con sus ajustes y su vista previa](/manual/images/plugin-tool.png)

Los paneles de los complementos aparecen en la barra lateral derecha. Los paneles y las herramientas con vista previa están disponibles en Modelo, no en las pestañas de impresión. Los formatos de archivo de los complementos están en el menú **Complementos** del encabezado, que solo existe mientras un complemento añade un formato. En teléfonos y ventanas estrechas están en el menú **Más acciones**.

## Desactiva, actualiza o elimina un complemento

Abre **Ajustes → Complementos → Gestionar…**:

- Desmarca la casilla junto a un complemento para desactivarlo. Sus herramientas, paneles y cambios de la interfaz desaparecen de inmediato, y conserva sus valores guardados.
- Haz clic en **Recargar archivo** después de cambiar el archivo del complemento. Algunos navegadores te piden que elijas de nuevo el archivo.
- Haz clic en **Eliminar** y confirma para borrar el complemento junto con sus valores guardados.

Los proyectos conservan los objetos creados por un complemento.

## Si un complemento causa problemas

Un error aparece en la barra de estado y debajo del complemento en el gestor de complementos. Si el editor queda inutilizable, pulsa **Ctrl/⌘+Alt+Mayús+P** para recargarlo sin complementos. Si todavía puedes, guarda antes tu proyecto.

Si los complementos impidieron que el editor se iniciara por completo, la próxima vez estarán en pausa. Desactiva o elimina el complemento que causa el problema y haz clic en **Iniciar complementos**. Una actualización de la aplicación también puede hacer que un complemento deje de funcionar; pide una versión nueva a su autor.

## Escribe tu propio complemento

Haz clic en **Cómo escribir complementos** en el gestor de complementos para abrir la guía para desarrolladores, en inglés, con complementos de ejemplo. Requiere conexión a internet.
