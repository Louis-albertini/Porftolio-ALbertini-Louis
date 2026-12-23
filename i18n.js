// Site language: English (written in the HTML) or French (written below).
// Order of priority: ?lang=fr in the URL, the visitor's saved choice, then the browser language.
//
// To translate a new text: add data-i18n="my.key" to its HTML tag, then add 'my.key' to FR.
// A text without a French version simply stays in English.
// Dates, categories and image descriptions are translated automatically with TERMS.
(function () {
  var FR = {
    'skip': 'Aller au contenu',
    'nav.label': 'Principale',
    'nav.projects': 'Projets',
    'nav.experience': 'Expérience<span class="long"> professionnelle</span>',
    'nav.contact': 'Contact<span class="long"> et CV</span>',
    'footer.legal': '© 2026 Louis Albertini. La propriété intellectuelle des jeux présentés appartient à leurs studios.',
    'footer.contact': 'Mon CV et contact',

    // Home
    'home.intro': 'Introduction',
    'home.scroll': 'Défiler',
    'home.about.eyebrow': 'À propos',
    'home.about.1': 'Je suis Environment Artist, spécialisé dans le stylisé, avec un fort accent sur le handpainting et le PBR peint à la main. Je maîtrise l’ensemble du pipeline standard de l’industrie : concept, blockout, sculpt, baking, texturing, rendu et intégration en jeu. Récemment diplômé, j’ai travaillé sur de nombreux projets, en prenant souvent en charge la gestion de projet et la coordination de l’équipe. J’ai aussi effectué un stage sur Paper Strike en tant qu’Environment Artist principal, aux côtés de professionnels de l’industrie, ce qui a renforcé ma capacité à travailler efficacement au sein d’une équipe professionnelle. Plus récemment, j’ai participé au ZugZug Mentorship, où j’ai approfondi mes compétences en handpainting.',
    'home.about.2': 'Très motivé et désireux de progresser en tant qu’artiste, je suis toujours à la recherche de nouveaux défis. N’hésitez pas à m’écrire par e-mail si vous avez des questions sur moi ou sur mon travail !',
    'home.software': 'Mes logiciels',
    'home.recent.eyebrow': 'Sélection',
    'home.recent.title': 'Projets récents',
    'home.recent.more': 'Tous mes projets',
    'home.xp.more': 'Toute mon expérience',
    'xp.eyebrow': 'Expérience',
    'xp.title': 'Expérience professionnelle',

    // Projects
    'title.projects': 'Projets — Louis Albertini',
    'projects.title': 'Projets',
    'projects.lead': 'Une sélection de mes travaux personnels et scolaires : environnements, props et textures.',
    'projects.filter': 'Filtrer les projets par catégorie',
    'filter.all': 'Tous',
    'filter.environments': 'Environnements',
    'filter.props': 'Props',
    'filter.textures': 'Textures',
    'count.one': 'projet',
    'count.many': 'projets',
    'back.projects': 'Tous mes projets',
    'pager.label': 'Navigation entre les projets',
    'pager.prev': 'Projet précédent',
    'pager.next': 'Projet suivant',

    // Project descriptions
    'desc.nordic-sword': 'Voici une épée entièrement peinte à la main, réalisée en 6 semaines dans le cadre du Handpainted Weapon Course du ZugZug Mentorship ! Grâce aux précieux conseils d’Alexa Zimnukhova et de Roman Busels, j’ai pu créer cette épée en suivant tout le pipeline classique, du shape language à la modélisation et au texturing. C’est mon premier projet peint à la main, mais certainement pas le dernier ! Cette expérience m’a beaucoup inspiré et m’a fait prendre conscience de beaucoup de choses sur ma façon d’aborder mon travail. Merci encore à toute l’équipe de ZugZug ! C’est vraiment un endroit formidable pour apprendre aux côtés de personnes talentueuses.',
    'desc.crystal-cave': 'Cette grotte fait partie de mon projet de fin d’études, pour lequel j’étais chargé de créer tous les props statiques. Cette scène était notre petit terrain de jeu : elle a été créée pendant la pré-production pour me tester et explorer différentes possibilités. L’éclairage a été réalisé dans Unreal Engine avec Mathias Cocherel, un autre étudiant. Le plus grand défi a été de créer un petit ensemble de rochers pouvant être combinés pour construire un environnement intéressant.',
    'desc.temple-trim-sheet': 'Cette trim sheet fait partie de mon projet de fin d’études. Comme nous manquions de temps, il nous fallait un moyen rapide de créer plusieurs variantes du bâtiment final. J’ai donc dû apprendre à créer et à utiliser une trim sheet. Cette expérience a été très formatrice : elle m’a poussé à m’adapter et m’a appris à résoudre des problèmes difficiles.',
    'desc.temple': 'Conception de bâtiments avec une seule texture et peu d’assets. Ces assets font partie de mon projet de fin d’études. Nous devions créer des bâtiments qui s’intègrent à la jungle, avec des formes et des tailles variées, sans produire trop d’assets individuels, ce qui aurait pris beaucoup de temps et aurait pu causer des problèmes de performance. J’ai donc créé un système de construction modulaire reposant sur la même logique qu’une trim sheet. Il nous a permis d’itérer beaucoup plus facilement sur le design des bâtiments, avec une seule texture et quelques assets.',
    'desc.paper-strike': 'Ce projet a été réalisé pendant mon stage chez Paper Strike. J’étais chargé de créer une map pour la démo Kickstarter du jeu. À partir de concepts sommaires, j’ai réalisé toutes les textures, tous les meshes et l’intégration en jeu. Ce projet m’a vraiment mis sous pression : j’avais très peu de temps pour tout terminer, et mon travail allait être l’un des principaux arguments de la campagne Kickstarter.',
    'desc.crystal-spear': 'C’est l’arme principale du personnage principal de mon projet de fin d’études, Bacharo. J’ai réalisé seul le concept, le blocking, le sculpt et le texturing, avec un peu d’aide de mon ami Jules Launay pour la texture du cristal. Pour le rendu, j’ai utilisé Unreal et créé un matériau d’herbe avec les Runtime Virtual Textures.',
    'desc.nordic-house': 'Cet asset a été réalisé lors d’un projet scolaire où j’étais responsable de l’environnement. C’était la première fois que je pouvais sculpter et texturer un asset aussi grand, et aussi la première fois que j’étais vraiment confronté à des problèmes d’optimisation. J’ai donc dû trouver des moyens plus ingénieux de créer cette maison tout en tenant compte des performances.',
    'desc.runic-axe': 'C’est le premier asset que j’ai dû créer sans concept ni accompagnement de mon professeur. C’était un grand défi, car il faisait partie d’un projet de jeu à terminer en quelques semaines seulement. J’ai dû gérer seul tout le processus, de la création du concept et du travail sur le shape language jusqu’au texturing et à l’intégration dans le moteur.',
    'desc.goblin-texture': 'Pour ce projet, j’ai eu l’occasion de texturer l’ennemi principal d’un projet scolaire. Je me suis occupé uniquement du texturing, car l’étudiant qui avait créé le modèle n’avait pas assez de temps pour le faire. J’ai donc repris le gobelin et réalisé les textures moi-même, ce qui a permis au projet d’avancer sans problème.',
    'desc.handgun': 'Ce pistolet est un projet personnel. Je voulais pousser plus loin mes compétences en modélisation hard-surface, car j’étais encore au tout début de mon parcours artistique.',

    // Experience
    'title.experience': 'Expérience professionnelle — Louis Albertini',
    'xp.lead': 'Les projets sur lesquels j’ai travaillé en studio : mon rôle, ma contribution et ce que j’ai livré.',
    'xp.paper-strike.short': 'Pendant mon stage, j’ai été l’Environment Artist principal du jeu. J’ai entièrement remodélisé et retexturé la map initiale, qui n’était qu’un blockout sommaire, et créé toutes les textures et tous les modèles avec l’aide du concept artist François-Xavier.',
    'xp.view': 'Voir le projet',
    'desc.experience-paper-strike': 'Paper Strike est un jeu en ligne en 3 contre 3 dans lequel les joueurs incarnent des mages et dessinent des sorts pour vaincre leurs adversaires. Pour ce projet, j’ai eu l’occasion de rejoindre l’équipe en tant que stagiaire et d’en être l’Environment Artist principal. J’étais chargé de remodéliser et de retexturer entièrement la map initiale, qui était à l’origine un blockout sommaire avec seulement quelques couleurs. Avec l’aide de François-Xavier, le concept artist, j’ai créé toutes les textures et tous les modèles. Je suis aussi allé au-delà du cadre initial de ma mission en apportant mes retours et mes suggestions pour que le projet soit le plus réussi possible.',

    // Contact
    'title.contact': 'Mon CV et contact — Louis Albertini',
    'contact.title': 'Une opportunité, une collaboration ou une question ?',
    'contact.lead': 'Écrivez-moi, je réponds dès que possible.',
    'contact.email': 'E-mail',
    'contact.cv': 'Télécharger mon CV (PDF)',
    'contact.find': 'Me retrouver',
    'contact.social': 'Réseaux',

    // 404
    'title.404': 'Page introuvable — Louis Albertini',
    '404.eyebrow': 'Erreur 404',
    '404.title': 'Cette page n’existe pas',
    '404.lead': 'Le lien est peut-être incorrect, ou la page a été déplacée.',
    '404.home': 'Retour à l’accueil',

    // View counter
    'views.one': 'vue',
    'views.many': 'vues'
  };

  // Job titles stay in English, as is usual in the games industry.
  var TERMS = {
    'Environment Artist': 'Environment Artist',
    'Portrait of': 'Portrait de',
    'UV layout': 'dépliage UV',
    'render': 'rendu', 'wireframe': 'fil de fer',
    'Environment': 'Environnement',
    'Category': 'Catégorie', 'Role': 'Rôle', 'Period': 'Période',
    'January': 'janvier', 'February': 'février', 'March': 'mars', 'April': 'avril',
    'May': 'mai', 'June': 'juin', 'July': 'juillet', 'August': 'août',
    'September': 'septembre', 'October': 'octobre', 'November': 'novembre', 'December': 'décembre'
  };
  var TERM_SELECTOR = '.card .meta, .period, .info dt, .info dd, .project-head > .eyebrow';
  var TERM_RE = new RegExp('\\b(' + Object.keys(TERMS).sort(function (a, b) {
    return b.length - a.length;
  }).join('|') + ')\\b', 'g');

  var STORAGE_KEY = 'lang';
  var root = document.documentElement;
  var originals = new Map();
  var button;

  function supported(value) {
    var code = String(value || '').slice(0, 2).toLowerCase();
    return code === 'fr' || code === 'en' ? code : null;
  }

  function saved() {
    try { return supported(localStorage.getItem(STORAGE_KEY)); } catch (e) { return null; }
  }

  function detect() {
    var fromUrl = supported(new URLSearchParams(location.search).get('lang'));
    if (fromUrl) return fromUrl;
    if (saved()) return saved();
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < list.length; i++) {
      if (supported(list[i])) return supported(list[i]);
    }
    return 'en';
  }

  function terms(text) {
    var out = text.trim().replace(TERM_RE, function (word) { return TERMS[word]; });
    return out.charAt(0).toUpperCase() + out.slice(1);
  }

  // Remembers the English version the first time, so that switching back is lossless.
  function set(el, prop, french) {
    if (!originals.has(el)) originals.set(el, {});
    var store = originals.get(el);
    if (!(prop in store)) store[prop] = prop === 'html' ? el.innerHTML : el.getAttribute(prop);
    var value = lang === 'fr' ? french(store[prop]) : store[prop];
    if (value === undefined) value = store[prop];
    if (prop === 'html') el.innerHTML = value;
    else el.setAttribute(prop, value);
  }

  function apply() {
    root.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      set(el, 'html', function () { return FR[el.getAttribute('data-i18n')]; });
    });
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
      set(el, 'aria-label', function () { return FR[el.getAttribute('data-i18n-label')]; });
    });
    document.querySelectorAll(TERM_SELECTOR).forEach(function (el) { set(el, 'html', terms); });
    document.querySelectorAll('img[alt]:not([alt=""])').forEach(function (el) { set(el, 'alt', terms); });

    if (button) {
      button.textContent = lang === 'fr' ? 'EN' : 'FR';
      button.lang = lang === 'fr' ? 'en' : 'fr';
      button.setAttribute('aria-label', lang === 'fr' ? 'EN – Switch to English' : 'FR – Passer en français');
    }
    root.classList.remove('i18n-pending');
    document.dispatchEvent(new CustomEvent('site:lang'));
  }

  function addButton() {
    var bar = document.querySelector('.site-header .bar');
    if (!bar) return;
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'lang-switch';
    button.addEventListener('click', function () {
      lang = lang === 'fr' ? 'en' : 'fr';
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
      // Drop ?lang= so that it does not override the new choice on reload.
      var url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        history.replaceState(null, '', url);
      }
      apply();
    });
    bar.appendChild(button);
  }

  var lang = detect();

  // A language given in the URL also applies to the following pages.
  if (supported(new URLSearchParams(location.search).get('lang'))) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
  }

  window.siteI18n = {
    lang: function () { return lang; },
    t: function (key, english) { return lang === 'fr' && FR[key] ? FR[key] : english; }
  };

  // Hides the page for the few milliseconds needed to translate it (no flash of English).
  if (lang !== 'en') root.classList.add('i18n-pending');
  root.lang = lang;

  function start() { addButton(); apply(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
