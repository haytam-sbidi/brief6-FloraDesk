#  FloraDesk – Gestionnaire d'inventaire de pépinière

FloraDesk est une application web 100 % Vanilla JavaScript (sans framework) qui digitalise la gestion quotidienne de l'inventaire d'une pépinière spécialisée dans les plantes ornementales, aromatiques et fruitières. Elle remplace le suivi des stocks sur papier, source d'erreurs de comptage, de ruptures de stock imprévues et de difficultés à anticiper l'arrosage selon les conditions climatiques locales.

🔗 **Démo en ligne :** https://haytam-sbidi.github.io/brief6-FloraDesk/

---
##  Fonctionnalités

###  Tableau de bord & KPIs
Les indicateurs clés sont calculés dynamiquement avec `reduce` et `filter` :
- Nombre total de références (espèces en stock)
- Quantité globale d'unités en stock
- Valeur financière totale de l'inventaire (en DH)

###  Widget météo de la ferme
- Sélection ou saisie d'une ville (Rabat, Youssoufia, Nador, Safi, Casablanca, Agadir, Marrakech, Meknès…)
- Météo actuelle récupérée via l'API publique gratuite **Open-Meteo** (sans clé API)
- Affichage de la température, de la vitesse du vent et des précipitations
- Conseil d'entretien simple, par exemple : *« Risque de pluie : réduire l'arrosage extérieur »* ou *« Forte chaleur : surveiller l'hydratation »*
- Gestion des états d'interface : indicateur de chargement (loader) et message d'erreur clair en cas d'échec réseau ou de ville introuvable (`try / catch`)

###  Gestion de l'inventaire (CRUD complet)
- **Chargement :** données initiales chargées depuis un fichier local `plants.json` via `fetch` (`async / await`), puis manipulées en mémoire
- **Affichage :** grille responsive de cartes, mise à jour sans rechargement de la page
- **Alerte stock critique :** un badge visuel **« Stock critique »** s'affiche automatiquement sur la carte dès que `quantité <= 5`
- **Ajout :** formulaire accessible et validé par **Regex** (nom, catégorie, exposition, quantité, prix unitaire, URL d'image optionnelle)
- **Modification :** formulaire ou modale pré-remplie pour éditer une plante existante, avec mise à jour immédiate du state et du DOM
- **Suppression :** retrait d'une plante uniquement après confirmation

###  Recherche, filtrage & tri
- Barre de recherche textuelle dynamique par nom commun ou scientifique
- Filtrage par catégorie (Plante d'intérieur, Aromatique, Arbre fruitier, Succulente, etc.)
- Tri par nom (A-Z / Z-A), par prix (croissant / décroissant) et par quantité en stock
- Affichage d'un empty state adapté lorsque l'inventaire est vide ou qu'aucun résultat ne correspond à la recherche

---

## 🛠️ Stack technique

| Domaine | Technologie |
|---|---|
| Structure | HTML5 sémantique |
| Style | CSS3 (Flexbox / Grid, responsive : mobile, tablette, desktop) |
| Logique | JavaScript Vanilla (ES6+) |
| Données | Fichier JSON local (`plants.json`) |
| API externe | [Open-Meteo](https://open-meteo.com/) |
| Versioning | Git & GitHub, commits conventionnels |

![image jira](assets/jira.png)