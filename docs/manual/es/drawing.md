# Herramientas de dibujo

Elige una herramienta, coloca sus puntos de definición y, cuando necesites un tamaño exacto, introduce las dimensiones con **Tab**. Las formas de dos puntos también admiten hacer clic y arrastrar. Pulsa **Esc** para cancelar una construcción sin terminar.

## Elige una variante de herramienta

Haz clic derecho o mantén pulsado un botón agrupado de la barra de herramientas para elegir una variante. Repite P/R/C/H para avanzar por las variantes; Mayús+letra retrocede.

Después de colocar una forma, la herramienta de dibujo sigue activa para que puedas colocar otra. Mientras el dibujo está inactivo, la barra de selección inferior y sus atajos (como G para Mover e I para Línea de costura) están disponibles para la selección. Los modificadores de selección cambian al modo Seleccionar; Aplicar o Cancelar mantienen Seleccionar activo. Línea de costura abre su propio modo de barra de herramientas, y Aplicar lo mantiene activo. Los atajos requieren el foco en el lienzo y no están disponibles mientras construyes una forma o escribes en un campo. Esc también vuelve al modo Seleccionar.

## Trazados (P)
Las variantes son Polilínea, Curva y Curva con puntos de control. Polilínea une segmentos rectos; Curva pasa por los puntos en los que haces clic; Curva con puntos de control usa puntos de anclaje y tiradores. Un clic crea puntos de anclaje vivos; arrastrar crea tiradores suaves.

Intro o el clic derecho terminan los trazados. Un doble clic cierra las polilíneas y ambas variantes de curva con al menos tres puntos de anclaje colocados; la posición del doble clic no se añade. Mayús restringe los segmentos de polilínea a 45°. Retroceso quita el último punto de anclaje pendiente. Esc cancela.

## Rectángulos (R)
- Rectángulo por esquinas: primera esquina y esquina opuesta; también se puede arrastrar.
- Rectángulo desde el centro: centro y una esquina que define la mitad del ancho y del alto.
- Rectángulo por tres puntos: primera esquina, ancho y dirección, y después alto. Una línea base sigue al puntero mientras eliges el segundo punto y permanece visible mientras fijas el alto.

![Línea base del rectángulo por tres puntos al elegir el segundo punto](/manual/images/three-point-rectangle-guide.png)

## Círculos, elipses y arcos (C)
- Círculo desde el centro: centro y un punto del radio.
- Círculo por diámetro: los dos extremos del diámetro.
- Círculo por tres puntos: tres puntos no alineados de la circunferencia. Mientras eliges el punto 2, un círculo temporal muestra los puntos 1–2 como extremos del diámetro. Mientras eliges el punto 3, el círculo de vista previa pasa por los tres puntos.
- Elipse por marco: esquinas opuestas del marco delimitador.
- Elipse desde el centro: centro, primer radio y dirección, y después el radio perpendicular.
- Arco desde el centro: centro, inicio y después el extremo de la amplitud. Muévete alrededor del centro para fijar la amplitud.
- Arco por tres puntos: inicio, fin y después un punto que da forma al arco.

![Círculo de diámetro temporal al elegir el segundo punto](/manual/images/three-point-circle-guide.png)

## Polígonos (H)
Polígono desde el centro usa un centro seguido del radio y la rotación. Polígono por marco usa esquinas opuestas. Flecha arriba/abajo o Mayús+rueda cambia el número de lados.

Usa las [medidas numéricas](#measurements) para dimensiones exactas.

![Menú de polilínea con variantes de trazado rectas y curvas](/manual/images/tool-variants.png)

## Restringe proporciones y direcciones

Mayús restringe los rectángulos por esquinas o desde el centro y las elipses y polígonos por marco a un ancho y un alto iguales. Ajusta a pasos de 45° la dirección de los círculos desde el centro o por diámetro, de los polígonos desde el centro, del primer radio de las elipses desde el centro y del extremo de los arcos por tres puntos. Las curvas ajustan a 45° la dirección de los puntos de anclaje y de los tiradores de control. Los arcos desde el centro ajustan a 45° la dirección de inicio y la amplitud. Las medidas introducidas tienen prioridad. Mayús+rueda sigue cambiando el número de lados de los polígonos.

Todo objeto cerrado tiene un relleno interior sutil, incluidas las polilíneas y curvas cerradas y los arcos de círculo completo. Los objetos separados que juntos encierran una región no se rellenan como una sola forma.

Elige los menús **Cotas (D)** y **Indicadores (A)** bajo Texto para [flechas, retículas y testigos de tamaño](#indicators).
