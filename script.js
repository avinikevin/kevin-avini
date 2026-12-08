(function () {
  // Menu mobile
  const btn = document.querySelector('.menu-btn');
  const menu = document.querySelector('.menu');
  btn.addEventListener('click', () => {
    const ouvert = menu.classList.toggle('ouvert');
    btn.setAttribute('aria-expanded', ouvert);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('ouvert');
    btn.setAttribute('aria-expanded', 'false');
  }));

  // Apparition au défilement
  const blocs = document.querySelectorAll('.bloc');
  const observateur = new IntersectionObserver(entrees => {
    entrees.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observateur.unobserve(e.target); } });
  }, { threshold: 0.12 });
  blocs.forEach(b => observateur.observe(b));

  // Cycle des paliers de compétences
  // Palier : Acquis / Pratique / Maîtrise (à ajuster selon votre niveau réel)
  const competences = [
    { nom: 'Mathématiques', palier: 'Maîtrise', texte: 'Enseignement au lycée et bases solides en analyse et algèbre.' },
    { nom: 'Physique', palier: 'Maîtrise', texte: 'Enseignement au lycée, appliquée aux sciences de l\u2019ingénieur.' },
    { nom: 'Chimie', palier: 'Maîtrise', texte: 'Enseignement au lycée et chimie minérale à l\u2019université.' },
    { nom: 'Métrologie', palier: 'Pratique', texte: 'Mesures, incertitudes et traitement des résultats expérimentaux.' },
    { nom: 'Algèbre', palier: 'Pratique', texte: 'Enseignement universitaire et outil de modélisation.' },
    { nom: 'Mécanique des sols et des roches', palier: 'Pratique', texte: 'Comportement des sols et des roches sous charge.' },
    { nom: 'Mécanique des fluides', palier: 'Pratique', texte: 'Écoulements, pertes de charge et équilibre des fluides.' },
    { nom: 'Thermodynamique', palier: 'Pratique', texte: 'Énergie, transferts thermiques et cycles.' },
    { nom: 'RDM en flexion', palier: 'Pratique', texte: 'Contraintes et déformations des poutres en flexion.' },
    { nom: 'Word', palier: 'Maîtrise', texte: 'Rédaction, mise en forme et rapports techniques.' },
    { nom: 'Excel', palier: 'Maîtrise', texte: 'Tableaux de bord, calculs et suivi de données.' },
    { nom: 'Développeur fullstack', palier: 'Pratique', texte: 'Applications web et mobiles, du front-end au back-end : Flutter, Django REST, HTML, CSS et JavaScript.' }
  ];

  const anneau = document.getElementById('anneau');
  const infoNom = document.getElementById('info-nom');
  const infoTexte = document.getElementById('info-texte');
  const infoPalier = document.getElementById('info-palier');
  const cycle = document.getElementById('cycle');

  const items = competences.map(c => {
    const b = document.createElement('button');
    b.className = 'cycle-item';
    b.textContent = c.nom;
    anneau.appendChild(b);
    return { el: b, data: c };
  });

  let angle = -Math.PI / 2;
  let vitesse = 0.004;
  let pause = false;
  let actifIdx = -1;
  const rayon = () => cycle.offsetWidth * 0.42;

  function afficher(idx) {
    if (idx === actifIdx) return;
    actifIdx = idx;
    const c = items[idx].data;
    infoNom.textContent = c.nom;
    infoTexte.textContent = c.texte;
    infoPalier.textContent = c.palier;
    items.forEach((it, i) => it.el.classList.toggle('actif', i === idx));
  }

  function placer() {
    const R = rayon();
    const n = items.length;
    let meilleur = 0, meilleurDist = Infinity;
    items.forEach((it, i) => {
      const a = angle + (2 * Math.PI * i) / n;
      const x = Math.cos(a) * R;
      const y = Math.sin(a) * R;
      it.el.style.transform = `translate(${x}px, ${y}px)`;
      const d = Math.abs(Math.atan2(Math.sin(a + Math.PI / 2), Math.cos(a + Math.PI / 2)));
      if (d < meilleurDist) { meilleurDist = d; meilleur = i; }
    });
    afficher(meilleur);
  }

  function boucle() {
    if (!pause) angle += vitesse;
    placer();
    requestAnimationFrame(boucle);
  }

  cycle.addEventListener('mouseenter', () => { pause = true; });
  cycle.addEventListener('mouseleave', () => { pause = false; });
  items.forEach((it, i) => {
    it.el.addEventListener('click', () => {
      // Amène la compétence cliquée en haut du cycle
      const cible = -Math.PI / 2 - (2 * Math.PI * i) / items.length;
      let delta = cible - angle;
      delta = Math.atan2(Math.sin(delta), Math.cos(delta));
      angle += delta;
      placer();
    });
  });
  requestAnimationFrame(boucle);

  // Carrousel galerie
  const diapo = document.getElementById('diapo');
  const imgs = diapo.querySelectorAll('.diapo-piste img');
  const points = diapo.querySelector('.diapo-points');
  let idx = 0;
  imgs.forEach((_, i) => {
    const p = document.createElement('button');
    p.setAttribute('aria-label', 'Image ' + (i + 1));
    p.addEventListener('click', () => aller(i));
    points.appendChild(p);
  });
  function aller(i) {
    idx = (i + imgs.length) % imgs.length;
    imgs.forEach((im, k) => im.classList.toggle('actif', k === idx));
    points.querySelectorAll('button').forEach((p, k) => p.classList.toggle('actif', k === idx));
  }
  diapo.querySelector('.gauche').addEventListener('click', () => aller(idx - 1));
  diapo.querySelector('.droite').addEventListener('click', () => aller(idx + 1));
  aller(0);
  let minuteur = setInterval(() => aller(idx + 1), 4500);
  diapo.addEventListener('mouseenter', () => clearInterval(minuteur));
  diapo.addEventListener('mouseleave', () => { minuteur = setInterval(() => aller(idx + 1), 4500); });
})();
