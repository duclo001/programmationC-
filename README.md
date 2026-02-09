# webcsharp — Page de cours C# (statique)

Une page web moderne (HTML/CSS/JS) pour donner un cours sur la programmation et enseigner le C#.

## Ouvrir la page

- Ouvre `index.html` dans ton navigateur.
- Recommandé (dans VS Code): installer l’extension **Live Server** puis clic droit sur `index.html` → **Open with Live Server**.

> Note: l’aperçu PDF intégré (section “Cours (PDF)”) utilise **pdf.js** via CDN.
> Il fonctionne mieux via un petit serveur local (Live Server), car certains navigateurs limitent `file://`.

## Fichiers

- `index.html` — contenu du cours (sections, exemples, exercices)
- `assets/styles.css` — style (responsive + thème clair/sombre)
- `assets/app.js` — interactions (scroll doux, copie de code, toggle thème)
- `pdf/` — supports de cours au format PDF (liés dans la section “Ressources”)

## Personnalisation

- Change le titre/accroche dans `index.html` (section “Hero”).
- Ajoute tes chapitres dans la section `#programme`.
- Ajoute de nouveaux exemples de code dans `#exemples` (un bloc `<pre><code>` par exemple).
- Ajoute/renomme des PDF dans `pdf/`, puis mets à jour la liste “Supports PDF” dans `index.html`.

Si tu me donnes ton public (âge/niveau) et la durée du cours, je peux adapter le programme et proposer un mini-projet complet.
