# Indicateurs

Choisissez **Cotes (D)** pour Cote, Carré témoin et Règle témoin, ou **Indicateurs (A)** pour Flèche, Pointe de flèche et Réticule. Les deux boutons apparaissent sous Texte dans le Modèle et dans les mises en page d’impression. Faites un clic droit sur un bouton, maintenez-le enfoncé, ou donnez-lui le focus et appuyez sur Flèche bas pour ouvrir son menu. Chaque groupe mémorise sa dernière variante. D / Maj+D et A / Maj+A parcourent leur groupe respectif vers l’avant / l’arrière.

![Exemples d’indicateurs et menu des variantes](/manual/images/indicators.png)

## Placer un indicateur

Toutes les variantes se placent en deux clics ou par cliquer-glisser. L’accrochage fonctionne comme pour les autres outils de dessin ; maintenez Alt pour l’ignorer. Échap ou le choix d’un autre mode annule un placement inachevé. Chaque indicateur terminé constitue une étape d’annulation, et l’outil reste actif pour un autre placement.

- **Flèche :** cliquez sur la pointe, puis sur la queue. La pointe ouverte mesure 3 mm par défaut. Propriétés modifie la Longueur et la Taille de la pointe (mm local).
- **Pointe de flèche :** cliquez sur la pointe, puis définissez la direction. La distance du pointeur ne redimensionne pas la pointe ; les nouvelles pointes mesurent 3 mm. Modifiez ensuite la Taille de la pointe (mm) dans Propriétés.
- **Réticule :** cliquez sur le centre, puis sur un point dont la distance au centre définit le rayon des branches. Un glissement commence au centre. Le second point définit aussi l’orientation. Propriétés modifie la taille totale d’une extrémité à l’autre et la rotation.
- **Carré témoin :** cliquez sur un coin, puis sur le coin opposé. L’accrochage à la grille et aux objets utilise les mêmes coordonnées cartésiennes que les rectangles. La plus grande des distances horizontale ou verticale du pointeur définit les deux côtés. Propriétés modifie la Longueur du côté dans les unités choisies. Redimensionner une sélection contenant un carré témoin la met toujours à l’échelle de façon uniforme.
- **Règle témoin :** cliquez sur le zéro, puis sur l’extrémité. Elle suit cette direction, avec des graduations en millimètres (plus longues tous les 5 mm et numérotées tous les 10 mm) ou en 1/16 de pouce (plus longues tous les demi-pouces et numérotées à chaque pouce), et une étiquette de longueur totale. Propriétés modifie la Longueur dans les unités choisies.

## Vérifier l’échelle physique

Les carrés témoins affichent leurs dimensions à l’extérieur de deux bords adjacents. Les témoins de taille affichent toujours des dimensions calculées à partir de leur géométrie actuelle dans les unités choisies. Déplacer, faire pivoter, appliquer une symétrie et redimensionner mettent l’affichage à jour. Les graduations et les inscriptions de la règle gardent leur taille physique lorsque le témoin est redimensionné. Les étiquettes en millimètres affichent jusqu’à deux décimales ; ≈ signifie que la valeur affichée a été arrondie. Pour les règles exceptionnellement longues, au-delà de 10 000 mm, l’espacement des graduations augmente pour que l’éditeur reste réactif.

Les indicateurs acceptent la sélection, le regroupement, la duplication, la visibilité, le verrouillage et le style de contour habituels. Ils n’acceptent pas les coutures, l’ajustement, les rayons de coin ni la mesure d’aire. Les projets enregistrés conservent leurs types d’indicateurs modifiables et leurs dimensions.

Dessinez les indicateurs directement sur une [mise en page d’impression](#printing), ou importez des témoins de taille depuis le Modèle, pour vérifier l’échelle physique. Les indicateurs dessinés sur un onglet d’impression sont indépendants de tous les autres onglets. Leurs étiquettes générées utilisent les unités de la mise en page. Exportez en PDF et imprimez en Taille réelle / 100 %, puis mesurez un témoin avec une règle avant de couper.

## Modifier l’apparence

Épaisseur du contour (mm), dans Apparence, s’applique à toutes les formes à contour. La valeur par défaut est 0.35 mm ; le redimensionnement conserve l’épaisseur physique.

Maintenez Maj pendant le placement des flèches, des pointes de flèche, des règles témoins ou des extrémités de cote pour contraindre la direction par pas de 45°. Alt ignore l’accrochage à la grille et aux objets tout en conservant cette contrainte d’angle. Le troisième clic d’une cote définit toujours le décalage de la ligne de cote.

Pour les réticules, cliquez sur le centre, puis sur l’extrémité d’une branche : la distance définit le rayon et la direction définit la rotation. Maintenez Maj pour des pas de 45°. Le placement en deux clics comme le glissement prennent en charge ce comportement. Le placement d’un carré témoin conserve le comportement de Maj propre aux rectangles.

Les étiquettes de cote et les graduations de règle suivent Paramètres → Unités. Les pouces en fractions utilisent des graduations de 1/16 de pouce et des étiquettes arrondies au 1/64 de pouce, avec ≈ pour les valeurs approchées. Changer d’unité conserve les dimensions physiques des témoins.
