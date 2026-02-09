(() => {
  const THEME_KEY = "webcsharp-theme";

  const COURSE = [
    {
      index: 1,
      file: "Tutorial1C#.pdf",
      title: "Introduction à la programmation",
      objective:
        "Comprendre ce qu’est un langage de programmation, découvrir un IDE, le C#, installer Visual Studio et exécuter ton premier programme.",
      chapters: [
        "Langage de programmation (définition + exemples)",
        "IDE (éditeur, compilateur, débogueur…)",
        "Historique et applications du C#",
        "Installation de Visual Studio Community (.NET desktop development)",
        "Créer et exécuter un premier projet console",
        "Erreurs: syntaxe vs logique (introduire/corriger une erreur)",
      ],
      tags: ["langage", "IDE", "C#", "Visual Studio", "Hello World", "erreurs"],
    },
    {
      index: 2,
      file: "tutorial2C#.pdf",
      title: "Notions de base (algorithmes, variables, types)",
      objective:
        "Apprendre à analyser un problème et écrire un algorithme, puis traduire en C#. Maîtriser variables, types, constantes, expressions, opérateurs, entrées/sorties et la structure d’un programme.",
      chapters: [
        "Méthode de résolution: définir → analyser (entrées/traitements/sorties)",
        "Écrire un algorithme (pseudo-code/organigramme) puis le traduire en C#",
        "Variables: identificateur, bloc mémoire, type; déclarations explicites/implicites (var)",
        "Types de base: entiers (int/long/short/byte) et limites",
        "Types réels: float/double; constantes et suffixes",
        "Char, string, bool: valeurs et notations",
        "Constantes (const) + règles de nommage des identificateurs",
        "Expressions arithmétiques et logiques + priorités",
        "Opérateurs: comparaison (> < >= <= == !=) et logiques (&& || !)",
        "Instructions: saisie (ReadLine + conversions), affectation, affichage",
        "Concaténation (+) et interpolation ($\"...\")",
        "Commentaires (//, /* */ , /// XML) + structure d’un programme (using/namespace/class/Main)",
      ],
      tags: [
        "algorithme",
        "pseudo-code",
        "variables",
        "types",
        "const",
        "opérateurs",
        "Console",
      ],
    },
    {
      index: 3,
      file: "tutorial3C#.pdf",
      title: "String et Math (manipulation & calculs)",
      objective:
        "Maîtriser la manipulation des chaînes (String) et utiliser Math/Random pour les calculs courants: concaténation, recherche, sous-chaînes, casse, vérifications, min/max, racine, puissance, trigonométrie, arrondis et nombres aléatoires.",
      chapters: [
        "Introduction: String (chaînes) et Math (calculs)",
        "Notions: string ↔ String (synonymes), autres alias (int ↔ Int32…)",
        "Créer une chaîne: littéral \"...\" / new String(...) / échappements (\\n, \\t…)",
        "Concaténation avec +",
        "Comparaison de chaînes (==)",
        "Propriétés/méthodes: Length, IndexOf, Contains, Substring",
        "Casse: ToUpper, ToLower",
        "Tests avec LINQ: Any(char.IsLower/IsUpper/IsDigit)",
        "Math: Min/Max, Sqrt, Log10",
        "Math: Abs, Pow, trigonométrie (Sin/Cos/Tan) et Math.PI",
        "Arrondis: Round() et Round(n, décimales)",
        "Aléatoire: Random.Next(min, max)",
      ],
      tags: ["String", "Length", "Substring", "Contains", "Math", "Random", "Round"],
    },
    {
      index: 4,
      file: "tutorial4C#.pdf",
      title: "Instructions conditionnelles (tests) en C#",
      objective:
        "Comprendre et utiliser les tests en C# (if, if/else, conditions imbriquées et switch) pour sécuriser un programme et traiter plusieurs cas (ex: éviter la division par zéro).",
      chapters: [
        "Pourquoi les instructions conditionnelles (limites des instructions impératives)",
        "Exemple: inverse d’un nombre — problème de division par zéro",
        "Condition 'Si' (if) + opérateurs de comparaison",
        "Condition 'Si / Sinon' (if/else)",
        "Si imbriqués: positif / négatif / nul",
        "Switch: choix multiple (sélective) — principe et exemples",
      ],
      tags: ["if", "else", "comparaison", "division par zéro", "conditions imbriquées", "switch"],
    },
    {
      index: 5,
      file: "tutorial5C#.pdf",
      title: "Structures répétitives (boucles) en C#",
      objective:
        "Savoir répéter un traitement avec les boucles while, for et do...while. Comprendre quand le nombre d’itérations est connu, quand il dépend d’une condition, et comment utiliser des boucles imbriquées.",
      chapters: [
        "Pourquoi les boucles (répéter un traitement: nombre connu ou condition d’arrêt)",
        "Boucle while: s’exécute tant que la condition est vraie",
        "Exemple while (compteur + i++)",
        "Boucle for: initialisation; condition; incrémentation",
        "Exemple for (itérations contrôlées)",
        "Boucle do...while: s’exécute au moins une fois",
        "Exemple do...while",
        "Quelle boucle utiliser ? (choix selon le cas)",
        "Boucles imbriquées",
      ],
      tags: ["while", "for", "do...while", "itérations", "condition", "boucles imbriquées"],
    },
    {
      index: 6,
      file: "tutorial6C#.pdf",
      title: "Tableaux (1D) et matrices (2D) en C#",
      objective:
        "Comprendre pourquoi utiliser des tableaux, les déclarer/initialiser, accéder aux éléments via l’index, parcourir (for/foreach), connaître la taille, et manipuler des tableaux 2D (matrices).",
      chapters: [
        "Pourquoi les tableaux (ex: stocker 20 valeurs sans 20 variables)",
        "Définition: éléments du même type, stockés contigus en mémoire",
        "Indexation: accéder à une case via tableau[i]",
        "Déclaration: int[] tableau = new int[10]",
        "Initialisation: new int[8] { ... } ou saisie utilisateur",
        "Afficher le contenu et la taille (Length)",
        "Parcours: for vs foreach (lecture simple, pas pour modifier)",
        "Opérations: rechercher, modifier, supprimer, permuter, trier…",
        "Tableau 2D (matrice): définition lignes/colonnes",
        "Déclarer un tableau 2D + parcourir (boucles imbriquées ou itérateur)",
        "Opérations matrice: rechercher, modifier, permuter…",
      ],
      tags: ["tableau", "index", "Length", "foreach", "recherche", "tri", "matrice"],
    },
    {
      index: 7,
      file: "tutorial7C#.pdf",
      title: "List<T> (listes dynamiques) en C#",
      objective:
        "Comprendre la classe List<T>: collection dynamique (taille variable) vs tableau. Savoir déclarer, ajouter, accéder, rechercher, parcourir, supprimer et trier des éléments; comprendre Count et Capacity.",
      chapters: [
        "Pourquoi List<T> (taille dynamique, ajout/suppression sans taille fixe)",
        "Capacité automatique (redimensionnement, copie interne)",
        "Déclaration: List<int>, List<string>, capacité initiale",
        "Ajouter: Add(value)",
        "Accès par index: nombres[0]",
        "Recherche: Contains(x)",
        "Count vs Capacity",
        "Parcours: foreach et for (avec Count)",
        "Supprimer: Remove(value), RemoveAt(index)",
        "Trier: Sort()",
      ],
      tags: ["List<T>", "Add", "Contains", "Count", "Capacity", "Remove", "Sort"],
    },
    {
      index: 8,
      file: "tutorial8C#.pdf",
      title: "Méthodes en C# (procédures & fonctions)",
      objective:
        "Structurer un programme avec des sous-programmes réutilisables: procédures (void) et fonctions (retour). Comprendre les paramètres (formels/effectifs) et les modes de passage: valeur, ref, out.",
      chapters: [
        "Pourquoi les sous-programmes (modularité, réutilisation)",
        "Procédures: traitement sans retour (static void), exemple Main",
        "Procédure simple: afficher un message",
        "Procédure avec paramètres (arguments)",
        "Fonctions: traitement avec valeur de retour (return)",
        "Exemple: calculer la somme de deux entiers",
        "Paramètres: formels vs effectifs",
        "Passage par valeur (copie) — n'affecte pas la variable d'origine",
        "Passage par référence (ref) — modifie la variable d'origine",
        "Passage par sortie (out) — retourner plusieurs valeurs",
      ],
      tags: ["méthodes", "procédure", "fonction", "return", "paramètres", "ref", "out"],
    },
  ];

  function configurePdfJsWorker() {
    const pdfjs = window.pdfjsLib;
    if (pdfjs && pdfjs.GlobalWorkerOptions && !pdfjs.GlobalWorkerOptions.workerSrc) {
      pdfjs.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.worker.min.js";
    }
    return pdfjs;
  }

  function renderProgrammeCards(entries) {
    const wrap = document.getElementById("programmeCards");
    if (!wrap) return;

    const frag = document.createDocumentFragment();
    entries.forEach((e, i) => {
      const article = document.createElement("article");
      article.className = "card";

      const h3 = document.createElement("h3");
      h3.textContent = `${e.index}) ${e.title}`;

      const p = document.createElement("p");
      p.textContent = e.objective || "";

      const meta = document.createElement("div");
      meta.className = "meta";

      meta.textContent = (e.tags && e.tags.length) ? e.tags.join(" · ") : "Voir le PDF";

      if (e.chapters && e.chapters.length) {
        const details = document.createElement("details");
        details.className = "details";
        const summary = document.createElement("summary");
        summary.textContent = "Plan du tutoriel";
        details.appendChild(summary);

        const ul = document.createElement("ul");
        ul.className = "list";
        for (const ch of e.chapters) {
          const li = document.createElement("li");
          li.textContent = ch;
          ul.appendChild(li);
        }
        details.appendChild(ul);
        article.appendChild(details);
      }

      const actions = document.createElement("div");
      actions.className = "card__actions";

      const openBtn = document.createElement("a");
      openBtn.className = "btn btn--soft";
      openBtn.href = `pdf/${encodeURIComponent(e.file)}`;
      openBtn.target = "_blank";
      openBtn.rel = "noreferrer";
      openBtn.textContent = "Ouvrir le PDF";

      article.appendChild(h3);
      article.appendChild(p);
      article.appendChild(meta);
      actions.appendChild(openBtn);
      article.appendChild(actions);

      frag.appendChild(article);
    });

    wrap.replaceChildren(frag);
  }

  function initProgrammeFromCourse() {
    const wrap = document.getElementById("programmeCards");
    if (!wrap) return;
    renderProgrammeCards(COURSE);
  }


  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }

  function initThemeToggle() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;

    applyTheme(getPreferredTheme());

    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || getPreferredTheme();
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!href || href.length < 2) return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.pushState(null, "", href);
      });
    });
  }

  function initCopyButtons() {
    const blocks = document.querySelectorAll("pre > code");
    for (const code of blocks) {
      const pre = code.parentElement;
      if (!pre || pre.querySelector(".copy-btn")) continue;

      const btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.type = "button";
      btn.textContent = "Copier";
      btn.setAttribute("aria-label", "Copier le code");

      btn.addEventListener("click", async () => {
        const text = code.innerText;
        try {
          await navigator.clipboard.writeText(text);
          const old = btn.textContent;
          btn.textContent = "Copié";
          btn.disabled = true;
          setTimeout(() => {
            btn.textContent = old;
            btn.disabled = false;
          }, 900);
        } catch {
          // Fallback très simple
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
      });

      pre.appendChild(btn);
    }
  }

  function initActiveNav() {
    const links = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
    if (links.length === 0) return;

    const sections = links
      .map((l) => document.querySelector(l.getAttribute("href")))
      .filter(Boolean);

    const linkById = new Map();
    for (const l of links) {
      const id = (l.getAttribute("href") || "").slice(1);
      if (id) linkById.set(id, l);
    }

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];

        if (!visible || !visible.target || !visible.target.id) return;

        for (const l of links) l.removeAttribute("aria-current");
        const active = linkById.get(visible.target.id);
        if (active) active.setAttribute("aria-current", "true");
      },
      { root: null, threshold: [0.2, 0.35, 0.5], rootMargin: "-20% 0px -70% 0px" }
    );

    for (const s of sections) io.observe(s);
  }

  async function initPdfLibrary() {
    const list = document.getElementById("pdfLibraryList");
    const count = document.getElementById("pdfCount");
    const title = document.getElementById("pdfTitle");
    const sub = document.getElementById("pdfSub");
    const open = document.getElementById("pdfOpen");
    const canvas = document.getElementById("pdfCanvas");
    const fallback = document.getElementById("pdfFallback");
    const pageLabel = document.getElementById("pdfPage");
    const prevBtn = document.getElementById("pdfPrev");
    const nextBtn = document.getElementById("pdfNext");
    const outlineWrap = document.getElementById("pdfOutline");
    const outlineMeta = document.getElementById("pdfOutlineMeta");

    if (!title || !open || !canvas || !pageLabel || !prevBtn || !nextBtn || !outlineWrap) return;

    if (count) count.textContent = `${COURSE.length} PDF`;

    const isFileProtocol = typeof window !== "undefined" && window.location && window.location.protocol === "file:";
    const pdfjs = configurePdfJsWorker();

    if (isFileProtocol) {
      if (fallback) {
        fallback.hidden = false;
        fallback.textContent =
          "Aperçu indisponible en ouvrant le fichier en direct (file://). Lance la page avec un serveur local (ex: VS Code Live Server), puis réessaie.";
      }
      if (outlineMeta) outlineMeta.textContent = "Démarre un serveur local pour l’aperçu";
    }

    let currentIndex = -1;
    let currentPdf = null;
    let currentPage = 1;
    let totalPages = 0;
    let renderTask = null;

    function setOpenEnabled(enabled) {
      if (enabled) {
        open.removeAttribute("aria-disabled");
        open.style.pointerEvents = "auto";
        open.style.opacity = "1";
      } else {
        open.setAttribute("aria-disabled", "true");
        open.style.pointerEvents = "none";
        open.style.opacity = "0.7";
      }
    }

    function updateNavButtons() {
      prevBtn.disabled = !currentPdf || currentPage <= 1;
      nextBtn.disabled = !currentPdf || currentPage >= totalPages;
      pageLabel.textContent = currentPdf ? `Page ${currentPage} / ${totalPages}` : "—";
    }

    async function renderPage(pageNum) {
      if (!currentPdf) return;

      currentPage = Math.max(1, Math.min(pageNum, totalPages));
      updateNavButtons();

      if (!pdfjs) {
        // Pas de pdf.js: on ne peut pas rendre.
        if (fallback) fallback.hidden = false;
        return;
      }

      if (fallback) fallback.hidden = true;

      const page = await currentPdf.getPage(currentPage);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const containerWidth = canvas.parentElement ? canvas.parentElement.clientWidth : 800;
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = Math.max(0.6, Math.min(2.2, (containerWidth - 4) / baseViewport.width));
      const viewport = page.getViewport({ scale });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);

      // Annule un rendu en cours si on change de page rapidement.
      if (renderTask && renderTask.cancel) {
        try {
          renderTask.cancel();
        } catch {
          // ignore
        }
      }

      renderTask = page.render({ canvasContext: ctx, viewport });
      await renderTask.promise;
    }

    async function outlineToButtons(outline) {
      outlineWrap.replaceChildren();
      if (outlineMeta) outlineMeta.textContent = "";
      if (!currentPdf || !pdfjs) {
        if (outlineMeta) outlineMeta.textContent = "Aperçu indisponible";
        return;
      }

      if (!outline || outline.length === 0) {
        const course = COURSE[currentIndex];
        if (course && course.chapters && course.chapters.length) {
          if (outlineMeta) outlineMeta.textContent = "Plan (d'après le support)";
          const ul = document.createElement("ul");
          ul.className = "list";
          for (const ch of course.chapters) {
            const li = document.createElement("li");
            li.textContent = ch;
            ul.appendChild(li);
          }
          outlineWrap.appendChild(ul);
        } else {
          if (outlineMeta) outlineMeta.textContent = "Aucun plan détecté";
          const div = document.createElement("div");
          div.className = "muted";
          div.textContent = "Si tes PDF contiennent des signets (bookmarks), ils apparaîtront ici.";
          outlineWrap.appendChild(div);
        }
        return;
      }

      if (outlineMeta) outlineMeta.textContent = `${outline.length} entrées`;

      const flat = [];
      const walk = (items, depth) => {
        for (const it of items) {
          flat.push({ item: it, depth });
          if (it.items && it.items.length) walk(it.items, depth + 1);
        }
      };
      walk(outline, 0);

      const max = Math.min(35, flat.length);
      for (let i = 0; i < max; i++) {
        const { item, depth } = flat[i];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pdf__outlineBtn";
        btn.style.paddingLeft = `${12 + Math.min(4, depth) * 12}px`;
        btn.textContent = item.title || `Section ${i + 1}`;

        btn.addEventListener("click", async () => {
          try {
            if (item.dest) {
              const destArray = typeof item.dest === "string" ? await currentPdf.getDestination(item.dest) : item.dest;
              if (destArray && destArray[0]) {
                const pageIndex = await currentPdf.getPageIndex(destArray[0]);
                await renderPage(pageIndex + 1);
              }
            } else if (item.url) {
              window.open(item.url, "_blank", "noopener,noreferrer");
            }
          } catch {
            // Si la destination est non résoluble, on ne casse pas l'UI.
          }
        });

        outlineWrap.appendChild(btn);
      }

      if (flat.length > max) {
        const more = document.createElement("div");
        more.className = "muted";
        more.textContent = `+ ${flat.length - max} entrées non affichées`;
        outlineWrap.appendChild(more);
      }
    }

    async function loadPdf(index) {
      currentIndex = index;
      const item = COURSE[index];
      if (!item) return;

      if (list) {
        for (const node of list.querySelectorAll(".pdf__item")) node.removeAttribute("aria-current");
        const active = list.querySelector(`.pdf__item[data-index="${index}"]`);
        if (active) active.setAttribute("aria-current", "true");
      }

      title.textContent = item.title;
      if (sub) sub.textContent = item.objective ? item.objective : item.file;

      const url = `pdf/${encodeURIComponent(item.file)}`;
      open.href = url;
      setOpenEnabled(true);

      // Mode sans pdf.js: juste les liens.
      if (!pdfjs) {
        if (fallback) fallback.hidden = false;
        outlineWrap.replaceChildren();
        if (outlineMeta) outlineMeta.textContent = "Aperçu indisponible";
        totalPages = 0;
        currentPdf = null;
        updateNavButtons();
        return;
      }

      try {
        const loadingTask = pdfjs.getDocument(url);
        currentPdf = await loadingTask.promise;
        totalPages = currentPdf.numPages || 1;
        currentPage = 1;

        await renderPage(1);

        try {
          const outline = await currentPdf.getOutline();
          await outlineToButtons(outline);
        } catch {
          await outlineToButtons(null);
        }
      } catch {
        currentPdf = null;
        totalPages = 0;
        updateNavButtons();
        if (fallback) fallback.hidden = false;
        outlineWrap.replaceChildren();
        if (outlineMeta) {
          outlineMeta.textContent = isFileProtocol
            ? "Impossible de charger (ouvre la page via Live Server)"
            : "Impossible de charger";
        }
      }

      updateNavButtons();
    }

    window.webcsharpLoadPdf = (i) => {
      const idx = Number(i);
      if (!Number.isFinite(idx)) return;
      loadPdf(Math.max(0, Math.min(COURSE.length - 1, idx)));
    };

    prevBtn.addEventListener("click", async () => {
      if (!currentPdf) return;
      await renderPage(currentPage - 1);
      updateNavButtons();
    });

    nextBtn.addEventListener("click", async () => {
      if (!currentPdf) return;
      await renderPage(currentPage + 1);
      updateNavButtons();
    });

    if (list) {
      const frag = document.createDocumentFragment();
      COURSE.forEach((p, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pdf__item";
        btn.dataset.index = String(i);
        btn.innerHTML = `
          <div class="pdf__itemTitle"></div>
          <div class="pdf__itemFile"></div>
        `;
        const t = btn.querySelector(".pdf__itemTitle");
        const f = btn.querySelector(".pdf__itemFile");
        if (t) t.textContent = p.title;
        if (f) f.textContent = p.file;

        btn.addEventListener("click", () => {
          loadPdf(i);
        });
        frag.appendChild(btn);
      });
      list.replaceChildren(frag);
    }

    // État initial
    setOpenEnabled(false);
    updateNavButtons();
    if (outlineMeta) outlineMeta.textContent = "Sélectionne un PDF";
  }


  initThemeToggle();
  initSmoothAnchors();
  initCopyButtons();
  initActiveNav();
  initProgrammeFromCourse();
})();
