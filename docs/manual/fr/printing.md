# Mises en page d’impression et export

Les onglets d’impression disposent sur des feuilles réelles des copies liées des objets du Modèle ainsi que du texte, des cotes, des indicateurs et des images indépendants. Ils sont vides au départ. Un projet sans mise en page d’impression affiche un onglet **A4** à côté de **Modèle** ; sélectionnez-le pour créer une mise en page A4 avec une marge de 10 mm dans les unités du projet. Le projet reste inchangé jusqu’à ce que vous le sélectionniez, et l’onglet réapparaît après la suppression de toutes les mises en page. Modifier une source dans le Modèle met à jour ses copies d’impression liées sans changer leur position ni leur rotation dans l’impression.

## Créer et configurer une mise en page

Pour utiliser un autre format de papier ou plusieurs mises en page :

1. Appuyez sur **+** à côté des onglets de l’espace de travail.
2. Choisissez A5–A0, Letter, Legal, Tabloid ou **Personnalisé**. Les largeur, hauteur et marge personnalisées utilisent les unités choisies.
3. Choisissez les millimètres, les pouces décimaux ou les pouces en fractions. Choisissez l’une des icônes de papier portrait ou paysage alignées à droite ; survolez-les pour voir leur libellé.
4. Appuyez sur **Créer**. Les formats de papier en double sont autorisés ; les noms automatiques reçoivent un suffixe numérique. Le nom suit les changements de format jusqu’à ce que vous le modifiiez ; un nom modifié est conservé.

Faites un clic droit sur un onglet d’impression et choisissez **Paramètres de la mise en page** pour renommer l’onglet ou changer son papier, sa marge et ses unités. Changer d’unité convertit les dimensions existantes ; cela ne met jamais le dessin à l’échelle. La marge initiale est de 10 mm. Les dimensions doivent laisser une zone imprimable positive et ne peuvent pas dépasser 5 000 mm. Chaque mise en page accepte jusqu’à 500 pages. **Supprimer la mise en page** dans le même menu d’onglet supprime cette mise en page après confirmation ; Annuler la rétablit.

![Choix de l’orientation portrait ou paysage par icônes](/manual/images/print-orientation.png)

Faites glisser les onglets d’impression vers la gauche ou la droite pour les réorganiser. Un contour vide en pointillés réserve la destination pendant que les onglets voisins s’écartent. Un onglet flottant suit le pointeur. Échap annule ; déposer en dehors de la barre d’onglets laisse l’ordre inchangé. Modèle reste en premier. L’ordre est enregistré avec le projet et peut être annulé et rétabli.

![Contour de destination d’un onglet d’impression](/manual/images/reorder-tabs.png)

## Dessiner directement sur un onglet d’impression

La barre d’outils de gauche utilise la même disposition de boutons, le même style de sélection et les mêmes libellés de raccourcis que le Modèle. L’impression garde son propre jeu d’outils : Sélection, Déplacer, Faire pivoter, Symétrie, Aligner et répartir, Texte, Cotes, Indicateurs, Importer une image, Annuler, Rétablir et Ajuster à la vue.

Choisissez **Texte (T)**, **Cotes (D)**, **Indicateurs (A)** ou **Importer une image** sous Aligner et répartir dans la barre d’outils d’impression. Cotes contient Cote, Carré témoin et Règle témoin ; D et Maj+D parcourent ces variantes. Indicateurs contient Flèche, Pointe de flèche et Réticule ; A et Maj+A parcourent ces variantes. Le placement, les champs numériques de construction (Tab y entre, Entrée confirme et revient au canevas), les contraintes de Maj, l’ignorance de l’accrochage avec Alt et l’annulation fonctionnent comme dans le Modèle. Les cotes utilisent les unités de cette mise en page.

Les nouveaux objets n’appartiennent qu’à l’onglet d’impression actif. Ils ne sont jamais liés ni synchronisés avec le Modèle ou un autre onglet d’impression. Sélectionnez un objet indépendant pour modifier ses Propriétés sous Pages dans la barre latérale droite. Double-cliquez sur un texte sur le papier pour le modifier ; Ctrl/⌘+Entrée applique et Échap annule. L’importation d’image utilise les mêmes formats et la même taille initiale relative à la vue que dans le Modèle. Chaque création ou modification terminée constitue une étape d’annulation ; changer d’onglet annule un placement inachevé.

![Outils de texte et de cote sur un onglet d’impression](/manual/images/print-drawing-tools.png)

## Importer et disposer des objets

Les deux listes d’objets défilent indépendamment lorsqu’elles contiennent beaucoup de lignes, comme la liste des objets du Modèle. Leurs titres restent au-dessus des lignes qui défilent.

Le panneau **Objets du modèle** affiche la hiérarchie des objets et dossiers sources. Cliquer en dehors de la liste Objets du modèle ou changer d’onglet efface sa sélection de sources. Appuyez sur **Importer** à côté d’un objet ou d’un dossier. Des importations répétées créent des placements liés indépendants. Les dossiers importés conservent leur imbrication et l’appartenance de leurs sources : les ajouts futurs apparaissent, et les membres sources retirés disparaissent.

Survolez un objet ou un dossier dans l’un ou l’autre panneau Objets du modèle pour prévisualiser son dessin source. Faites glisser des lignes sources sélectionnées sur le papier pour placer ensemble des copies liées, en conservant leur disposition relative. Un aperçu de placement suit le pointeur au-dessus d’une feuille ; relâchez pour l’importer. Les marges de la feuille placent le dessin à la position imprimable la plus proche. Déposer en dehors du papier ne fait rien ; Échap ou un clic droit annule.

![Glissement d’un dessin source sur une feuille avant de relâcher](/manual/images/print-drag-preview.png)

![Aperçu d’un dossier source au survol](/manual/images/object-hover-preview.png)

![Déplacement des objets d’impression sélectionnés en bas de la liste](/manual/images/reorder-print-objects.png)

## Déplacer et faire pivoter les objets d’impression

Sélectionnez une ligne dans **Objets d’impression**, ou cliquez sur un dessin sur le papier. Maj+clic sur des lignes sélectionne une plage ; Ctrl/⌘+clic sélectionne ou désélectionne des lignes une à une. Tracez un rectangle de sélection sur le papier vide pour sélectionner plusieurs placements ; Maj ajoute à la sélection.

- Faites glisser le dessin sélectionné pour le déplacer ; faites glisser son anneau de rotation pour le faire pivoter. Relâchez pour appliquer.
- Sélectionnez des objets avant de choisir **Déplacer (G)** ou **Faire pivoter (E)** pour les valeurs numériques, les poignées d’axe et les commandes de pivot. Les cibles sont confirmées à l’ouverture de l’outil. Cliquez sur **Sélectionner des objets** pour sélectionner à nouveau, puis sur **Confirmer la sélection**. Pendant le choix, les clics sur le canevas remplacent la sélection et Maj+clic ajoute ou retire ; Maj+clic dans le panneau sélectionne toujours une plage. Les poignées et Appliquer attendent la confirmation. Les modifications en attente sur les cibles conservées sont préservées. Appuyez sur Tab pour entrer dans les champs. Les valeurs de déplacement sont des distances relatives dans les unités de la mise en page ; la rotation est en degrés.
- Utilisez la rangée d’icônes **Pivot** commune (survolez une icône pour voir son nom) : **Cadre englobant** centre sur les limites combinées, **Médiane** fait la moyenne des centres des objets à poids égal, et **Personnalisé** lance le placement. Cliquez de nouveau sur Personnalisé ou appuyez sur **V** pour refaire un placement personnalisé ; cliquez pour le placer. Échap rétablit le mode de pivot précédent sans abandonner l’aperçu. Alt ignore l’accrochage de position. Les nouvelles sessions d’outil commencent avec Cadre englobant. Sélectionnez un dossier pour transformer son contenu d’un seul tenant.
- Pour les aperçus des outils dédiés, Appliquer, Entrée ou un clic droit valide ; Échap ou Annuler abandonne. Terminez l’aperçu avant de modifier autre chose.
- Les pas de rotation sont de 1° normalement, 5° avec Maj, 10° avec Ctrl, ou libres avec Alt.

## Gérer les copies liées et indépendantes

- **Masquer** et **Verrouiller** n’affectent que les instances d’impression. La visibilité et le verrouillage dans le Modèle sont indépendants.
- Le bouton **chaîne** après Masquer et Verrouiller délie immédiatement un objet importé du Modèle, en conservant sa géométrie, ses dimensions, ses textes, ses images, ses styles et ses coutures actuels. Délier un dossier importé fige toute son arborescence actuelle et arrête la mise à jour de ses membres. Les enfants peuvent aussi être déliés individuellement ; leur dossier cesse alors de suivre la composition du Modèle (voir ci-dessous). Le dessin détaché survit aux modifications ou à la suppression de sa source dans le Modèle.
- Une entrée déliée affiche un bouton **chaîne rompue** désactivé. Son infobulle indique « Délié. Impossible de le lier à nouveau ; utilisez Annuler pour rétablir le lien. » Il n’existe pas d’action pour lier à nouveau ; Annuler rétablit normalement le lien et Rétablir le délie de nouveau. Délier constitue une étape d’annulation. Les dossiers créés localement n’ont pas de bouton chaîne.
- Ctrl/⌘+C copie les placements d’impression sélectionnés ; Ctrl/⌘+V colle des copies sous le pointeur en conservant leur décalage par rapport au pointeur au moment de la copie, exactement comme dans le Modèle. Gardez le pointeur au-dessus du canevas d’impression et terminez d’abord les modifications en cours. Tous les objets et groupes sélectionnables peuvent être copiés entre le Modèle et les onglets d’impression, ainsi qu’entre onglets d’impression. Les objets d’impression collés sont des instantanés indépendants ; les objets du Modèle collés sont des objets indépendants ordinaires. Les dimensions physiques et l’apparence sont conservées même si les onglets utilisent des unités différentes.
- Un clic droit sur une entrée de Objets d’impression propose **Dupliquer**, **Grouper** et **Supprimer**. Un clic droit sur une entrée sélectionnée conserve la sélection ; un clic droit sur une autre entrée la sélectionne. **Dupliquer** conserve l’état lié ou délié de l’original, tandis que copier-coller crée toujours des objets indépendants. **Grouper** groupe les éléments frères sélectionnés.
- Double-cliquez sur le nom d’une ligne pour la renommer localement.
- Faites glisser les lignes pour les réorganiser. Un contour vide en pointillés indique la destination, et les lignes voisines s’écartent. Utilisez la moitié supérieure ou inférieure d’une ligne d’objet pour placer des éléments avant ou après elle ; utilisez le milieu d’une ligne de dossier pour les ajouter à l’intérieur. Faire glisser une ligne sélectionnée déplace ensemble les éléments déplaçables sélectionnés dans l’ordre de l’arborescence. Un aperçu flottant indique le nombre d’éléments déplacés. Déposez sur la zone entourée sous la dernière ligne pour ajouter un élément libre au premier niveau. Réorganiser à l’intérieur d’un dossier importé le garde lié. Déplacer des lignes dans ou hors d’un dossier importé fait que ce dossier ne suit plus la composition du Modèle (voir ci-dessous). Échap annule. Chaque déplacement terminé constitue une étape d’annulation.
- **Supprimer** supprime des placements d’impression. Supprimer un dossier importé entier le retire ; les autres importations ne sont pas affectées.

Un dossier importé est lié soit en entier, soit membre par membre, jamais partiellement :

- Tant qu’un dossier importé est intact, les objets et sous-dossiers ajoutés à son dossier du Modèle, modifiés ou supprimés dans celui-ci, sont aussi ajoutés, modifiés ou supprimés dans cette importation.
- Supprimer, délier ou sortir un seul membre du dossier, ou y déplacer une autre ligne, en fait un dossier d’impression ordinaire. Ses objets restants restent liés individuellement et suivent toujours les modifications de géométrie, de style et de suppression, mais les objets ajoutés au dossier du Modèle ne sont plus importés. Les sous-dossiers intacts restent liés en tant que dossiers entiers. Le dossier perd son bouton chaîne. Utilisez Annuler pour rétablir le lien du dossier entier.
- Vous pouvez importer un dossier et n’importe lequel de ses membres autant de fois que vous le voulez, y compris un membre qui fait déjà partie d’un dossier importé. Chaque importation est un lien distinct ; supprimer ou délier une importation n’affecte pas les autres.

![Commandes des objets d’impression liés et déliés](/manual/images/print-unlink.png)

Choisissez **Symétrie (M)** pour refléter les placements sélectionnés. Choisissez X, Y ou un axe diagonal dans le panneau de l’outil, ou cliquez sur un bord droit du dessin. Les axes local/global et les commandes de pivot fonctionnent comme dans le Modèle. Appliquer, Entrée ou un clic droit valide ; Échap ou Annuler abandonne l’aperçu. La symétrie s’applique aux placements d’impression liés, y compris le texte et les images, et est conservée à l’enregistrement et à l’export.

![Outil Symétrie avec choix de l’axe et aperçu du dessin lié](/manual/images/print-mirror.png)

![Menu contextuel d’un objet d’impression](/manual/images/print-object-menu.png)

La géométrie, les dimensions, les textes, les images, les styles et les coutures de la source restent liés jusqu’à ce que vous déliiez une copie d’impression. Déplacer ou faire pivoter une source dans le Modèle ne déplace ni ne fait pivoter les placements d’impression existants. Supprimer une source supprime ses copies d’impression liées dans la même étape d’annulation. Annuler et Rétablir sont communs au Modèle et à tous les onglets d’impression.

Revenez au Modèle pour modifier la géométrie source, redimensionner des pièces du patron ou coller un style. Les onglets d’impression proposent le texte, les cotes, les indicateurs et l’importation d’images pour les annotations propres à une page.

![Mise en page d’impression avec les panneaux des sources liées et des objets d’impression, règles en pouces, dimensions, coutures et images](/manual/images/print-layout.png)

![Anneau de rotation en mode Sélection](/manual/images/print-gizmo.png)

![Aperçu de rotation avec affichage des degrés](/manual/images/print-rotation-readout.png)

## Aligner et répartir les objets d’impression

Sélectionnez des placements ou des groupes et choisissez **Aligner et répartir (L)** dans la barre d’outils d’impression. Le panneau correspond à [Aligner et répartir](#transforms/align-and-distribute) dans le Modèle : choisissez au plus une disposition horizontale et une verticale, une référence **Par rapport à** et des **Écarts** Égal ou Exact. Un groupe sélectionné se déplace comme un seul objet. Les positions utilisent les unités de la mise en page et les limites extérieures de chaque placement ; les coutures attachées n’élargissent pas leur pièce.

Tant que le panneau est ouvert, les glissements sur le canevas ne déplacent pas le dessin et il n’y a pas de pivot. Appliquer, Entrée ou un clic droit déplace les placements en une seule étape d’annulation ; Échap ou Annuler abandonne l’aperçu, et V revient à Sélection. Par rapport à et Écarts sont communs avec le Modèle.

## Pages et assemblage

Les feuilles blanches représentent le papier réel ; des lignes en pointillés en retrait indiquent les zones imprimables. Des intervalles gris séparent les feuilles à l’écran et n’ajoutent aucune distance au dessin. Maintenez **Ctrl** pour afficher des commandes **+** sur les bords libres, puis cliquez sur l’une d’elles pour ajouter une feuille vierge voisine.

Un dessin qui dépasse une limite imprimable est découpé sur les feuilles adjacentes, ajoutées automatiquement après un placement ou une modification de la source. Des demi-losanges correspondants se trouvent à l’intérieur de chaque pièce de patron fermée, au niveau de la jonction des pages. Coupez les marges adjacentes le long des repères en pointillés, puis faites coïncider les moitiés pour former des losanges complets et assemblez les bords avec du ruban adhésif. Les marques restent sur la pièce après la découpe du papier en excès. Des identifiants de paires de pages correspondants se placent à l’écart des pointes des losanges et distinguent les jonctions ; les étiquettes sont omises lorsque la place manque ou qu’un contour concave empiète sur leur zone. Les pièces qui ne font que toucher une jonction de pages ne reçoivent pas de repère. Les zones étroites reçoivent des losanges plus petits ; les très petites zones et les tracés ouverts ne reçoivent pas de repère automatique. La section Pages est une liste en lecture seule des feuilles et des objets qu’elles contiennent. Un objet qui s’étend sur plusieurs feuilles apparaît sous chacune d’elles.

![Losanges d’assemblage à l’intérieur d’une pièce de patron sur quatre feuilles](/manual/images/print-assembly.png)

Maintenez **Ctrl** pour afficher les icônes + d’ajout de page, les boutons de suppression de page et les numéros de page (de haut à gauche à bas à droite, en sautant les cases vides). Ctrl+clic sur le papier libre sélectionne ou désélectionne la page ; les objets au premier plan sont prioritaires. Suppr/Retour arrière supprime les pages sélectionnées et leurs objets, mais refuse si un objet concerné apparaît aussi sur une page non sélectionnée. Sélectionnez toutes les pages contenant cet objet pour le supprimer. Supprimer toutes les feuilles laisse une feuille vide.

Le bouton de suppression retire sa page et son dessin avec les mêmes restrictions sur les dessins à cheval que Suppr/Retour arrière.

Faites glisser le papier libre avec Ctrl pour déplacer une page et son contenu. Une page contenant un objet à cheval sur plusieurs pages ne peut pas être déplacée. Déposez-la sur un bord d’insertion : une insertion horizontale pousse la rangée contiguë vers la droite, une insertion verticale pousse la colonne contiguë vers le bas. Les petits glissements conservent l’emplacement d’origine. L’espace laissé à la source se referme dans sa rangée ou sa colonne contiguë ; les espaces existants et les feuilles non concernées restent en place. L’insertion est aussi refusée si elle doit couper un dessin partagé. La feuille de destination apparaît comme un contour vide en pointillés, les feuilles déplacées prévisualisent leur nouvelle position et une vignette de page flottante suit le pointeur. Maintenez Ctrl et commencez sur du papier vierge du canevas plutôt que dans la liste Pages en lecture seule. La disposition proposée est prévisualisée avant de relâcher ; Échap ou un clic droit annule.

![Contour de destination d’une page pendant un glissement avec Ctrl](/manual/images/reorder-pages.png)

![Sélection de pages avec Ctrl et numérotation temporaire](/manual/images/print-page-selection.png)

Les nouveaux onglets d’impression ajustent et centrent la vue sur toutes les feuilles. Revenir à un onglet rétablit sa vue. Les réglages des outils s’ouvrent en haut à gauche à côté des outils. Accrochage à la grille aligne aussi le centre des dessins sur le centre des pages et affiche des guides d’alignement ; Alt ignore l’accrochage. Alt+clic droit retourne le placement cliqué de gauche à droite selon ses axes locaux ; ajoutez Ctrl pour le retourner de haut en bas.

La molette fait défiler verticalement ; le défilement horizontal du pavé tactile fait défiler horizontalement. Ctrl/⌘+molette zoome autour du pointeur, et Espace+glisser fait défiler la vue. L’icône **Ajuster à la vue** (un rectangle dans quatre coins d’encadrement) sous Rétablir affiche toutes les feuilles. Sans dessin, Ajuster à la vue ou Ctrl/⌘+Maj+F rétablit la vue par défaut centrée sur la page. Annuler et Rétablir utilisent les mêmes boutons fléchés que dans le Modèle, sous un séparateur. L’accrochage des déplacements peut être désactivé sous le canevas ; Alt ignore temporairement l’accrochage. Les dimensions d’impression, les cotes et les étiquettes des témoins de taille utilisent les unités de la mise en page, même lorsque le Modèle utilise d’autres unités. Le texte libre n’est pas modifié.

## Aperçu et export

1. Activez l’onglet d’impression et appuyez sur **Exporter** dans l’en-tête.
2. Choisissez **PDF**, **SVG**, **PNG (300 DPI)** ou **DXF (calques de découpe)**.
3. Examinez l’aperçu généré, non modifiable. Utilisez Page précédente/suivante et Zoom de l’aperçu.
4. Appuyez sur **Exporter** pour télécharger le fichier généré. L’application de bureau demande plutôt où l’enregistrer, en commençant là où le projet a été exporté la dernière fois ; consultez [Application de bureau](#files/desktop-application).

Le PDF contient toutes les feuilles sous forme de pages vectorielles, avec les images intégrées. SVG et PNG produisent un fichier pour une feuille ; plusieurs feuilles sont regroupées en fichiers numérotés dans un ZIP. Les pages se suivent de gauche à droite, puis de haut en bas, y compris les pages vierges ajoutées volontairement. Le SVG inclut les dimensions physiques en millimètres et une police d’impression intégrée ; le PNG inclut des métadonnées de résolution de 300 DPI.

![Aperçu PDF généré avec choix du format et navigation entre les pages](/manual/images/print-preview.png)

Imprimez le PDF en **Taille réelle / 100 %** et désactivez « Ajuster à la page ». Vérifiez un témoin de taille imprimé avec une règle avant de couper le cuir. Le zoom de l’aperçu du navigateur ne modifie pas les dimensions exportées. Un très grand papier peut dépasser les limites de mémoire pour l’image matricielle ; choisissez PDF ou SVG si la génération du PNG le signale.

L’export et l’aperçu PDF fonctionnent hors ligne une fois la mise en cache terminée. Consultez [Fichiers, récupération et utilisation hors ligne](#files).

### DXF pour les logiciels de découpe

DXF télécharge un dessin continu à taille réelle en millimètres, réparti en calques de couleurs différentes que les logiciels de découpe peuvent affecter à des opérations distinctes. Cochez les calques à inclure à côté du format :

- **Contours de découpe** (calque `CUT`, rouge) : contours des pièces et zones d’évidement.
- **Trous de couture** (calque `STITCH_HOLES`, bleu) : chaque trou de couture à sa taille et son angle imprimés. Les trous ronds sont des cercles ; les trous français, japonais et plats sont des contours fermés.
- **Marquages** (calque `MARKINGS`, vert) : contours des zones de parage et d’encollage, et contours en tirets ou en pointillés comme les lignes de pliure, pour le rainage ou la gravure.

![Export DXF avec les calques de découpe, de trous de couture et de marquages](/manual/images/print-dxf-layers.png)

Le fichier liste d’abord les marquages, puis les trous de couture, puis les contours de découpe ; dans chaque calque, les contours inclus comme les évidements précèdent le contour qui les entoure. Un logiciel qui suit l’ordre du fichier termine donc le travail intérieur avant de libérer une pièce. Tous les fichiers d’une mise en page partagent la même origine quels que soient les calques cochés, de sorte que des fichiers séparés de trous et de découpe restent superposables. Les entités prennent la couleur de leur calque : recolorer un calque dans votre logiciel de découpe recolore donc son contenu. Si une rangée de couture ne peut pas être calculée, la boîte de dialogue nomme la pièce et l’export continue sans cette rangée. Les contours complets franchissent les limites du papier sans être découpés ; les marges du papier, les intervalles à l’écran et les repères d’assemblage sont omis. Le placement, la rotation, la symétrie et les copies répétées sont conservés. Le texte, les images, les cotes, les indicateurs et les motifs de remplissage sont omis. L’aperçu affiche chaque calque dans sa couleur sur fond blanc. Si les calques choisis ne contiennent rien, la boîte de dialogue l’indique et Exporter reste désactivé.

Les courbes sont exportées sous forme de segments droits très rapprochés. Les contours fermés, y compris les courbes fermées et les arcs formant un cercle complet, restent fermés ; les tracés ouverts restent ouverts. Les contours ou les mises en page excessivement complexes signalent une erreur d’export plutôt que de réduire la précision. Importez en millimètres si votre logiciel de découpe ne détecte pas les unités. Vérifiez une dimension connue après l’importation. Disposez les pièces et configurez le trait de coupe, l’ordre de découpe et les réglages de la machine dans votre logiciel de découpe. L’export DXF n’imbrique pas les pièces et ne retire pas les copies qui se chevauchent.
