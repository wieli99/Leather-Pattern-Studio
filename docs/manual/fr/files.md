# Fichiers, récupération et utilisation hors ligne

Enregistrer ouvre une boîte de dialogue de fichier ou télécharge un fichier de projet, selon votre navigateur. Une notification de téléchargement ne garantit pas que le fichier a atteint votre disque. Ouvrir accepte les fichiers de projet enregistrés. Nouveau et Ouvrir demandent confirmation avant de remplacer un travail non enregistré.

La récupération n’est pas transférée automatiquement entre navigateurs, appareils ou adresses de site web. Enregistrez vos projets dans des fichiers avant de changer, puis utilisez Ouvrir au nouvel endroit.

La récupération est conservée séparément dans le stockage du navigateur et proposée au démarrage. Elle ne remplace pas les fichiers enregistrés : votre navigateur peut empêcher le stockage ou l’effacer plus tard.

Les projets des versions antérieures sont mis à niveau à l’ouverture. Enregistrez une nouvelle copie avant de partager un projet avec quelqu’un qui utilise une version plus ancienne de l’application : les anciennes versions risquent de ne pas ouvrir les fichiers plus récents.

## Travailler hors ligne

Ouvrez d’abord l’application en ligne et attendez que l’éditeur et ses fichiers hors ligne aient fini de se charger. Avant de compter dessus sans connexion internet, enregistrez votre projet et essayez de rouvrir l’application avec le réseau déconnecté. Le manuel et l’export PDF, SVG et PNG sont aussi disponibles hors ligne. Si la réouverture échoue, reconnectez-vous et laissez le chargement en ligne se terminer avant de réessayer.

Ouvrez le manuel avec **Aide (?)** ou le raccourci **?** sur le canevas. Une fois les fichiers hors ligne chargés, vous pouvez recharger son onglet et ouvrir les liens vers les articles hors ligne.

Utilisez le même navigateur et la même adresse de site web. Effacer les données du site peut supprimer les fichiers hors ligne et la récupération. Conservez les fichiers de projet enregistrés en dehors du stockage du navigateur.

Lorsqu’une mise à jour de l’application propose **Recharger**, enregistrez votre projet avant d’accepter.

## Enregistrer et rouvrir un projet

Modifiez le nom de fichier directement en haut à gauche. Le suffixe .leather (et l’ancien suffixe .leather.json) est masqué dans le champ modifiable ; les noms de fichiers enregistrés le conservent. Entrée valide le nom et enregistre immédiatement le projet. Un clic à l’extérieur valide le nom sans enregistrer ; Échap annule. Les noms vides sont ignorés. Les noms sans suffixe .leather ou .json reçoivent .leather. Renommer marque le projet comme non enregistré et le détache du fichier précédent sur le disque sans modifier celui-ci.

Choisissez **Enregistrer** (Ctrl/⌘+S). Lorsque Enregistrer ouvre une boîte de dialogue de fichier, choisissez une destination au premier enregistrement ou après un changement de nom ; les enregistrements suivants écrasent le fichier choisi. Les autres navigateurs téléchargent une copie sous le nom de fichier actuel. Le navigateur décide de la destination et peut renommer les doublons. Dans Firefox, activez **Toujours vous demander où enregistrer les fichiers** dans les paramètres de téléchargement du navigateur, puis sélectionnez le fichier existant et confirmez son remplacement pour éviter d’accumuler des copies. L’application ne peut pas demander le remplacement lors d’un téléchargement ordinaire.

« Téléchargement lancé » efface l’indicateur de modification pour la révision exportée, mais ne confirme pas l’écriture sur le disque. Conservez le fichier et utilisez **Ouvrir** pour le modifier à nouveau. La récupération du navigateur reste distincte.

![Modification du nom de fichier du projet](/manual/images/rename.png)

## Importer une image

Choisissez **Importer une image**, puis sélectionnez un fichier PNG, JPEG, WebP ou SVG. Pour un SVG dans l’espace de travail Modèle, choisissez **Importer comme image** dans la boîte de dialogue et cliquez sur **Importer**. L’image est insérée au centre de la vue derrière les objets existants, en conservant ses proportions. Utilisez Sélection pour la déplacer et les commandes de transformation pour la redimensionner, la faire pivoter ou lui appliquer une symétrie. L’inspecteur propose la largeur, la hauteur et l’opacité de l’image. L’icône de lien entre Largeur et Hauteur dans Géométrie garde par défaut les deux dimensions proportionnelles. Cliquez dessus pour les dissocier et modifier chaque dimension indépendamment ; cliquez à nouveau pour rétablir la modification proportionnelle.

Utilisez le panneau des objets pour réorganiser, masquer ou verrouiller les images. Les images sont intégrées aux projets enregistrés et à la récupération, et restent disponibles hors ligne. La limite totale d’un projet est de 10 Mo ; les importations individuelles de plus de 7 Mo sont refusées. Utilisez les [mises en page d’impression et l’export](#printing) pour disposer des copies liées ou importer une image indépendante directement sur un onglet d’impression, et exporter des pages à taille réelle.

![Image importée sélectionnée avec les commandes de dimensions et d’opacité](/manual/images/image-import.png)

Un SVG importé comme image reste net lorsqu’il est redimensionné et se sélectionne comme un seul objet. Utilisez des fichiers SVG autonomes : les images externes, les polices et les autres ressources liées ne sont pas prises en charge pour l’utilisation hors ligne.

![SVG importé comme objet image](/manual/images/svg-import.png)

## Calibrer une image importée

Un scan ou une photo importé commence à une taille arbitraire. Pour le décalquer à l’échelle réelle, sélectionnez l’image et ouvrez **Calibrer l’image** avec la recherche d’outils **F**. Cliquez sur deux points de l’image dont vous connaissez la distance réelle, comme les extrémités d’une règle sur la photo. Les points situés à côté de l’image sont refusés, et Maj garde le second point à un multiple de 45° par rapport au premier. Échap pendant le choix du second point revient au premier.

Saisissez la distance réelle dans **Distance connue** ; le champ reçoit le focus dès que les deux points sont choisis. L’aperçu redimensionne l’image uniformément autour du premier point, de sorte que ce qui y est aligné reste en place. **Mesurée** affiche la distance sur l’image avant le redimensionnement, et **Échelle** indique la modification obtenue. Utilisez **Choisir le point 1** ou **Choisir le point 2** pour replacer un point ; Échap revient au point précédent. Appuyez sur Entrée ou faites un clic droit pour appliquer en une seule étape d’annulation, ou choisissez **Annuler** (Échap) pour laisser l’image inchangée.

La calibration nécessite une seule image visible et déverrouillée. Si la position ou la taille de l’image est liée à une variable, déliez-la d’abord. Pour une échelle précise, zoomez avant de choisir les points et choisissez-les éloignés l’un de l’autre.

![Calibration d’une image à partir de deux points et d’une distance connue](/manual/images/image-calibration.png)

Les mises en page d’impression et leurs liens sont inclus dans les projets enregistrés et la récupération. L’onglet Modèle est la source de la géométrie ; exporter une mise en page d’impression n’enregistre pas le projet. L’export PDF, SVG et PNG fonctionne hors ligne une fois le cache de production installé.

## Importation SVG modifiable

Choisissez **Importer une image** dans l’espace de travail Modèle et sélectionnez un SVG. Laissez **Convertir en géométrie modifiable** sélectionné et examinez l’aperçu de la géométrie, les dimensions du dessin, les dimensions de la page SVG et les avertissements. Choisissez **Importer** pour ajouter au centre de la vue, à taille réelle, un groupe portant le nom du fichier, ou **Annuler** (Échap) pour laisser le projet inchangé. Une seule annulation retire toute l’importation. Les objets existants restent dans le projet.

**Détecter les lignes de couture** est coché au départ pour chaque SVG. Les marques mises en évidence deviennent des coutures autonomes modifiables. L’export DXF place les coutures natives sur le calque Trous de couture. Désactivez la détection pour garder les marques d’origine comme contours de découpe DXF. La détection des coutures cherche des correspondances au sein de chaque groupe source et laisse les marques incertaines disponibles pour modification.

![Vérification d’une importation SVG modifiable](/manual/images/editable-svg-import.png)

Les tracés, lignes, polylignes, polygones, rectangles (y compris à coins arrondis), cercles et ellipses deviennent des contours modifiables. Les groupes, les noms, le placement relatif et les transformations sont conservés. Les tracés ouverts avec contour conservent leur ligne médiane ouverte. Un tracé ouvert unique sans contour mais avec un remplissage devient un contour ouvert. Pour les tracés comportant plusieurs sous-tracés, l’importateur calcule la limite remplie selon la règle de remplissage SVG, y compris les sous-tracés que le remplissage ferme implicitement. Les tracés sans contour et sans surface remplie sont omis. Les sous-tracés ouverts dont les extrémités coïncident sont omis avec un avertissement, car le modèle de document de LPS considère les extrémités coïncidentes comme fermées. Sélectionnez un contour dans la liste des objets pour le modifier, utilisez Redimensionner pour changer ses dimensions et ajoutez des coutures LPS avec les outils de couture habituels. Les courbes cubiques et quadratiques conservent leur géométrie ; les arcs elliptiques sont convertis en courbes cubiques avec une erreur géométrique inférieure à 0.01 mm. Les exports SVG ne restaurent ni les coutures LPS ni les métadonnées du projet. Les SVG de pages d’impression découpées peuvent omettre leur dessin ; utilisez le SVG du dessin d’origine, ou ouvrez le projet .leather d’origine pour conserver toutes les informations LPS.

Les unités physiques (mm, cm, pouces, points et picas), le viewBox et la correspondance des proportions déterminent l’échelle. Les dimensions en pixels et sans unité utilisent 96 pixels par pouce. Une dimension de page manquante est déduite des proportions du viewBox lorsque l’autre dimension est indiquée ; sinon, les dimensions du viewBox ou la zone d’affichage par défaut sont utilisées. Les longueurs en pourcentage ne sont pas prises en charge. Vérifiez une dimension connue avant de produire un patron. Les dimensions du dessin décrivent la géométrie importée ; la page SVG peut être plus grande. Les épaisseurs de contour suivent les lignes médianes des tracés et ne sont pas élargies en contours de découpe. Les remplissages unis, les contours unis et l’opacité sont pris en charge ; les extrémités de ligne, les jonctions, les tirets et l’aspect des contours transformés de façon non uniforme peuvent différer.

Les attributs de présentation, les styles de peinture en ligne et les règles intégrées avec de simples sélecteurs de classe sont pris en charge. Pour les valeurs CSS effectives qui utilisent des échappements, des variables ou revert-layer, simplifiez la feuille de style ou choisissez **Importer comme image**. Écrivez l’opacité sous forme de nombre ou de pourcentage. Pour les expressions d’opacité CSS comme `calc()`, utilisez **Importer comme image** ou remplacez l’expression par sa valeur. L’importation modifiable exige des attributs SVG pour la géométrie, les dimensions et les transformations. Si du CSS en ligne ou intégré définit ces propriétés, utilisez **Importer comme image** ou convertissez ces styles en attributs SVG avant l’importation. Pour une origine de transformation personnalisée, intégrez la transformation au dessin ou choisissez **Importer comme image**. L’importateur reconnaît les alias d’espaces de noms Adobe et peut utiliser le dessin de secours des exports Illustrator. Les feuilles de style externes, le texte, les images, les instances use, les marqueurs, les dégradés, les motifs, les scripts et les zones d’affichage SVG imbriquées ne sont pas pris en charge. Les avertissements indiquent le contenu omis. L’importation modifiable omet les objets affectés par un détourage, un masque ou des filtres. Si une feuille de style intégrée définit ces effets, la visibilité ou la peinture dans une règle que l’importateur ne peut pas interpréter, choisissez **Importer comme image** ou simplifiez la feuille de style. Les contours sans peinture visible sont omis du projet modifiable. La limite de la page SVG ne découpe pas la géométrie. Les tracés et polygones uniquement remplis sont normalisés en leurs limites remplies. Les contours sans trait et sans surface remplie sont omis. Si la conversion modifiable signale un bord de contour partagé, combinez ces limites dans le dessin source ou choisissez **Importer comme image**. Les remplissages composés non nuls visibles et les remplissages qui reposent sur des tracés avec contour fermés implicitement sont aussi normalisés. Lorsqu’un tracé a aussi des contours visibles, son remplissage et ses contours d’origine sont groupés en objets modifiables distincts. L’export DXF utilise les contours d’origine et ignore le remplissage visuel généré. Les objets ordinaires uniquement remplis sont toujours exportés comme contours de découpe. Un serveur de peinture manquant ou externe utilise sa valeur de secours déclarée, ou n’apporte aucune peinture si aucune valeur de secours n’est indiquée. Une peinture non prise en charge peut devenir un contour sans remplissage lorsque la source a une surface remplie ou un contour visible. Importer une image reste disponible pour les dessins de référence.

L’importation modifiable lit les fichiers SVG en UTF-8, UTF-16, ISO-8859-1 et Windows-1252. Les encodages non pris en charge et les séquences d’octets non valides empêchent l’importation modifiable. Les fichiers sont limités à 10 Mio, 100 niveaux de parcours SVG, 10 000 objets importés et 100 000 segments convertis au total. Une importation modifiable peut conserver jusqu’à 61 groupes imbriqués, car le projet enregistré ajoute un groupe portant le nom du fichier. Si la conversion dépasse cette profondeur, réduisez l’imbrication des groupes ou choisissez **Importer comme image**. Chaque contour est limité à 10 000 points ou segments. La normalisation des limites de remplissage est limitée à 5 000 segments d’entrée par contour normalisé. Une géométrie non valide ou une modification du projet pendant l’importation empêche l’insertion. S’il ne reste aucune géométrie prise en charge, Importer est désactivé.

Les projets enregistrés utilisent le format 25 pour conserver les [variables du projet](#measurements/reuse-values-with-variables) et les champs liés. Les projets au format 24 ou antérieur peuvent toujours être ouverts. Utilisez une version qui prend en charge le format 25 pour rouvrir les projets enregistrés avec cette version.

## Application de bureau

L’éditeur de bureau utilise les mêmes commandes que le site web. Les nouveaux projets utilisent `.leather`, qui contient du JSON ; les projets `.leather.json` et `.json` existants restent lisibles. Ouvrir et Enregistrer utilisent les boîtes de dialogue du système d’exploitation. Le premier enregistrement d’un nouveau projet demande un nom et une destination. Renommer détache le projet du fichier précédent sans modifier celui-ci ; l’enregistrement suivant le demande à nouveau, en commençant dans le dossier de ce fichier. **Enregistrer sous…** (Ctrl/⌘+Maj+S) demande toujours une destination, et les enregistrements suivants vont dans le nouveau fichier. L’export utilise une boîte de dialogue d’enregistrement pour le PDF, SVG, PNG, DXF ou ZIP généré. Elle commence là où le projet ouvert a été exporté pour la dernière fois pendant cette session, sinon dans le dossier du fichier du projet, sinon dans le [dossier des projets](#files/use-a-projects-folder-on-the-desktop). Le manuel est intégré et s’ouvre dans une fenêtre distincte de l’application sans connexion réseau.

L’application de bureau consulte automatiquement GitHub une fois à chaque démarrage. Une version compatible plus récente déclenche une notification ; les vérifications en arrière-plan hors ligne ou en échec n’interrompent pas votre travail. Ouvrez **Paramètres → Rechercher des mises à jour** pour vérifier à nouveau manuellement. Lorsqu’une mise à jour est disponible, **Ouvrir la version sur GitHub** ouvre votre navigateur. Enregistrez votre projet, fermez l’application et installez le paquet correspondant à votre système et à votre processeur. Les bundles Flatpak pour Linux doivent être réinstallés pour être mis à jour ; ils ne fournissent pas de dépôt de mise à jour automatique. La récupération du navigateur et celle de l’application de bureau sont distinctes.

Fermer l’éditeur de bureau ou choisir l’action Quitter du système d’exploitation (y compris ⌘+Q sur macOS) avec des modifications non enregistrées demande s’il faut les abandonner. **OK** abandonne les modifications et ferme l’éditeur ; **Annuler** laisse l’éditeur ouvert. Enregistrez d’abord pour conserver vos modifications. La fermeture est bloquée pendant une opération sur un fichier.

## Utiliser un dossier des projets sur l’ordinateur

Un dossier des projets est un dossier que vous choisissez pour accueillir vos projets, par exemple un dossier synchronisé entre vos appareils par Syncthing, Dropbox, OneDrive, iCloud Drive ou Obsidian Sync. L’application se contente d’y lire et d’y écrire des fichiers ordinaires ; le service de synchronisation les copie entre les appareils.

Ouvrez **Paramètres** et cliquez sur le bouton crayon sous **Dossier des projets** pour choisir un dossier. Les Paramètres n’affichent que le nom du dossier ; survolez-le pour voir le chemin complet. Cliquez à nouveau sur le crayon pour choisir un autre dossier, ou sur **×** pour cesser de l’utiliser. Retirer le dossier ne modifie aucun des fichiers qu’il contient.

![Commandes du dossier des projets et des mises à jour dans les Paramètres, avec le thème Contraste élevé](/manual/images/desktop-updates.png)

Lorsqu’un dossier des projets est défini :

- **Ouvrir** liste les projets du dossier et de ses sous-dossiers jusqu’à quatre niveaux, du plus récent au plus ancien. Tapez dans **Filtrer les projets** pour restreindre la liste par nom ou par sous-dossier, puis cliquez sur un projet ou appuyez sur Entrée pour ouvrir la première correspondance. Les dossiers masqués comme `.obsidian` et `.trash` sont ignorés. **Autre emplacement…** ouvre la boîte de dialogue habituelle pour les fichiers situés ailleurs.
- Les boîtes de dialogue Enregistrer, Enregistrer sous… et Ouvrir commencent dans le dossier des projets, sauf si le projet a déjà un fichier dans un autre dossier.
- L’export commence dans le dossier des projets tant que le projet n’a pas été enregistré ou exporté.

![Navigateur de projets listant le dossier des projets](/manual/images/project-browser.png)

Les très grands dossiers ne sont listés qu’en partie. Choisissez un dossier plus petit, comme un sous-dossier de votre coffre, pour voir tous les projets. Si le dossier se trouve sur un disque déconnecté ou a été déplacé ou supprimé, les Paramètres indiquent **Dossier indisponible** ; reconnectez le disque ou choisissez à nouveau le dossier.

## Services de synchronisation

Les services de synchronisation fonctionnent indépendamment de cette application : une modification n’apparaît donc sur un autre appareil qu’après son transfert par le service. Attendez la fin du transfert avant d’ouvrir le projet sur l’autre appareil.

Avec Obsidian Sync, activez **Sync all other types** sous **Settings → Sync** sur chaque appareil, car les fichiers `.leather` ne sont pas synchronisés autrement. Obsidian Sync ne transfère les fichiers que lorsque Obsidian est en cours d’exécution. Le forfait Standard synchronise les fichiers jusqu’à 5 Mo, alors que les projets contenant des images intégrées peuvent atteindre 10 Mo ; les projets plus volumineux nécessitent le forfait Plus ou un autre service de synchronisation.

## Fichiers modifiés sur un autre appareil

Avant d’enregistrer par-dessus un fichier, l’application de bureau vérifie si le fichier a été modifié ou a disparu depuis que vous l’avez ouvert ou enregistré pour la dernière fois, par exemple parce qu’un service de synchronisation a apporté une version d’un autre appareil. Cette vérification s’applique à tous les fichiers de l’application de bureau, pas seulement à ceux d’un dossier des projets. Une réécriture avec un contenu identique ne compte pas comme une modification.

Si le fichier a été modifié, Enregistrer demande quelle version conserver :

- **Conserver les deux (enregistrer une copie)** enregistre votre version à côté de l’original sous le nom `Nom (conflit AAAA-MM-JJ HH.MM.SS).leather` et continue avec la copie. Si ce nom est déjà pris, un numéro est ajouté.
- **Écraser avec ma version** remplace le fichier sur le disque.
- **Recharger depuis le disque** abandonne vos modifications non enregistrées et ouvre le fichier tel qu’il est maintenant. Nouveau et Ouvrir demandent d’abord confirmation lorsque vous avez des modifications non enregistrées.
- **Annuler** laisse vos modifications non enregistrées.

![Demande d’enregistrement pour un fichier modifié sur le disque](/manual/images/save-conflict.png)

Si le fichier a été déplacé ou supprimé, choisissez **L’enregistrer à nouveau ici** pour le recréer, **Enregistrer sous…** pour choisir une autre destination, ou **Annuler**.

Tant que la fenêtre a le focus, l’application vérifie aussi le fichier ouvert toutes les quelques secondes et lorsque vous revenez à la fenêtre. Un avis signale que le fichier a été mis à jour sur le disque, avec **Recharger** pour ouvrir la nouvelle version, ou qu’il n’est plus sur le disque.
