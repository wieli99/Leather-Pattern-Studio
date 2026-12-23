# Indicadores

Elige **Cotas (D)** para Cota, Cuadrado testigo y Regla testigo, o **Indicadores (A)** para Flecha, Punta de flecha y Retícula. Ambos botones aparecen bajo Texto en Modelo y en los diseños de impresión. Haz clic derecho, mantén pulsado o pon el foco en un botón y pulsa Flecha abajo para abrir su menú. Cada grupo recuerda su última variante. D / Mayús+D y A / Mayús+A recorren sus grupos respectivos hacia delante / hacia atrás.

![Ejemplos de indicadores y menú de variantes](/manual/images/indicators.png)

## Coloca un indicador

Todas las variantes admiten dos clics o hacer clic y arrastrar. El ajuste funciona como en las demás herramientas de dibujo; mantén Alt para omitirlo. Esc o elegir otro modo cancela una colocación sin terminar. Cada indicador terminado es un paso de deshacer, y la herramienta sigue activa para otra colocación.

- **Flecha:** haz clic en la punta y después en la cola. La punta abierta mide 3 mm por defecto. Propiedades edita la Longitud y el Tamaño de la punta (mm local).
- **Punta de flecha:** haz clic en la punta y después fija la dirección. La distancia del puntero no cambia el tamaño de la punta; las puntas nuevas miden 3 mm. Cambia después el Tamaño de la punta (mm) en Propiedades.
- **Retícula:** haz clic en el centro y después en un punto cuya distancia al centro fija el radio de los brazos. Un arrastre empieza en el centro. El segundo punto también fija la orientación. Propiedades edita el tamaño total de extremo a extremo y la rotación.
- **Cuadrado testigo:** haz clic en una esquina y después en la esquina opuesta. El ajuste a la cuadrícula y a objetos usa las mismas coordenadas cartesianas que los rectángulos. La mayor de las distancias horizontal o vertical del puntero fija ambos lados. Propiedades edita la Longitud del lado en las unidades elegidas. Redimensionar una selección que contiene un cuadrado testigo siempre escala de forma uniforme.
- **Regla testigo:** haz clic en el cero y después en el extremo. Sigue esa dirección, con marcas en milímetros (más largas cada 5 mm y numeradas cada 10 mm) o en 1/16 de pulgada (más largas cada media pulgada y numeradas cada pulgada), y una etiqueta con la longitud total. Propiedades edita la Longitud en las unidades elegidas.

## Comprueba la escala física

Los cuadrados testigo muestran sus dimensiones fuera de dos bordes adyacentes. Los testigos de tamaño siempre muestran dimensiones calculadas a partir de su geometría actual en las unidades elegidas. Mover, rotar, aplicar simetría y redimensionar actualizan lo que se muestra. Las marcas y los rótulos de la regla conservan su tamaño físico cuando se redimensiona el testigo. Las etiquetas en milímetros muestran hasta dos decimales; ≈ significa que el valor mostrado se ha redondeado. En reglas excepcionalmente largas, de más de 10 000 mm, el espaciado de las marcas aumenta para que el editor siga respondiendo con fluidez.

Los indicadores admiten la selección, la agrupación, la duplicación, la visibilidad, el bloqueo y el estilo de contorno habituales. No admiten costuras, recorte, radios de esquina ni medición de área. Los proyectos guardados conservan sus tipos de indicador editables y sus dimensiones.

Dibuja los indicadores directamente en un [diseño de impresión](#printing), o importa testigos de tamaño desde Modelo, para comprobar la escala física. Los indicadores dibujados en una pestaña de impresión son independientes de todas las demás pestañas. Sus etiquetas generadas usan las unidades del diseño. Exporta un PDF e imprímelo a Tamaño real / 100 %, y mide un testigo con una regla antes de cortar.

## Cambia la apariencia

Grosor del contorno (mm), en Apariencia, se aplica a todas las formas con contorno. El valor predeterminado es 0.35 mm; redimensionar conserva el grosor físico.

Mantén Mayús al colocar flechas, puntas de flecha, reglas testigo o extremos de cota para restringir la dirección a pasos de 45°. Alt omite el ajuste a la cuadrícula y a objetos y conserva esta restricción de ángulo. El tercer clic de una cota sigue fijando el desfase de la línea de cota.

En las retículas, haz clic en el centro y después en el extremo de un brazo: la distancia fija el radio y la dirección fija la rotación. Mantén Mayús para pasos de 45°. Tanto la colocación con dos clics como el arrastre admiten este comportamiento. La colocación del cuadrado testigo conserva el comportamiento de Mayús propio de los rectángulos.

Las etiquetas de las cotas y las divisiones de la regla siguen Ajustes → Unidades. Las pulgadas en fracciones usan marcas de 1/16 de pulgada y etiquetas redondeadas a 1/64 de pulgada, con ≈ para los valores aproximados. Cambiar de unidades conserva las dimensiones físicas de los testigos.
