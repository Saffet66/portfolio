'use strict';


const PROJECTS = [
  {
    title:  "FullStack Website",
    tags:   ["Web", "Full-Stack"],
    desc:   "Premier site fullstack réalisé à Epitech : un CV digital dynamique avec un frontend en JavaScript, un backend PHP et une base de données MySQL. Le projet incluait des routes view/edit par utilisateur, un système CRUD complet et une conteneurisation Docker pour le déploiement.",
    tech:   ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Docker"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "E-Todo",
    tags:   ["Backend", "API REST"],
    desc:   "Application de gestion de tâches fullstack : une API REST en Node.js/Express connectée à une base MySQL, avec authentification JWT et hachage des mots de passe. Le frontend permet de créer, modifier, filtrer et supprimer des todos en temps réel via des appels asynchrones.",
    tech:   ["Node.js", "Express", "MySQL", "JWT", "Docker"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "Hack & Juice",
    tags:   ["Cybersécurité", "CTF"],
    desc:   "Participation à un CTF sur OWASP Juice Shop : résolution et documentation de plus de 10 challenges de difficulté 3+ couvrant XSS, injection SQL, broken access control et brute force. Chaque challenge documenté avec méthodologie, vulnérabilité identifiée, impact et remédiation.",
    tech:   ["Burp Suite", "SQLmap", "OSINT", "OWASP"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "Product Design Hackaton",
    tags:   ["Product Design", "UX"],
    desc:   "Hackaton de product design : conception d'une application sociale en équipe en une journée. Recherche utilisateur rapide, wireframes, maquettes Figma et pitch final devant jury. L'objectif était de démontrer la capacité à passer d'un besoin à un prototype testable en temps limité.",
    tech:   ["Figma", "UX Research", "Prototypage"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "YOWL — Product Design",
    tags:   ["Product Design", "Social App"],
    desc:   "Conception complète d'une application sociale : recherche terrain (interviews, personas, user journey), wireframes low-fi puis maquettes high-fi sur Figma, tests utilisateurs avec 5 testeurs, matrice de priorisation MoSCoW et développement d'un MVP fonctionnel déployé en ligne.",
    tech:   ["Figma", "HTML", "CSS", "JavaScript"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "TARDIS",
    tags:   ["Data Science", "Machine Learning"],
    desc:   "Projet data pour la SNCF : nettoyage et analyse de données historiques de retards de trains, feature engineering, entraînement d'un modèle de régression pour prédire les retards, et création d'un dashboard interactif Streamlit pour visualiser les insights.",
    tech:   ["Python", "Pandas", "scikit-learn", "Streamlit"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "NextBuy",
    tags:   ["Data Science", "EDA"],
    desc:   "Analyse exploratoire de millions de commandes d'une épicerie en ligne : identification des bestsellers, comportements d'achat, corrélations entre produits. Construction et comparaison de modèles ML pour prédire les réachats, avec visualisations variées et livrables Jupyter Notebook.",
    tech:   ["Python", "Jupyter", "Pandas", "scikit-learn"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "Alice in Wonderland",
    tags:   ["NLP", "Python"],
    desc:   "Moteur NLP en ligne de commande pour analyser des livres Project Gutenberg : diversité lexicale, topic modeling, reconnaissance d'entités nommées (personnages et lieux), résumé automatique et similarité entre livres via cosine similarity. Résultats compilés en 'book cards'.",
    tech:   ["Python", "NLTK", "scikit-learn", "NLP"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "Eliza",
    tags:   ["Web", "Projet perso"],
    desc:   "conseil de vin sur demande",
    tech:   ["JavaScript", "React"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "Job Aggregator",
    tags:   ["Full-Stack", "IA"],
    desc:   "Plateforme d'agrégation d'offres d'emploi et de stages intégrant l'API WeLoveDevs. Backend REST sécurisé, frontend responsive, feature data et feature IA légère (classification/recommandation), CI/CD GitHub Actions, containerisation Docker Compose et documentation des choix techniques.",
    tech:   ["Node.js", "React", "Docker", "GitHub Actions"],
    image:  "",
    demo:   "",
    github: ""
  },
  {
    title:  "Stage",
    tags:   ["Professionnel"],
    desc:   "Stage en entreprise — à venir.",
    tech:   [],
    image:  "",
    demo:   "",
    github: ""
  }
];


const PLAYER_LABELS = [
  "FullStack Website",
  "E-Todo",
  "Hack & Juice",
  "Product Design",
  "YOWL",
  "TARDIS",
  "NextBuy",
  "Alice",
  "Eliza",
  "Job Aggregator",
  "Stage"
];


document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroStats();
  initPlayerLabels();
  initPitchModal();
  initSkillBars();
  initScrollReveal();
  initContactForm();
});


function initNavbar() {
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const navLinks    = document.getElementById('navLinks');
  const navLinkEls  = document.querySelectorAll('.nav-link');

    
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
  }, { passive: true });

 
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });

 
  navLinkEls.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.id;
    });
    navLinkEls.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === current);
    });
  }
}

function initHeroStats() {
  const statNums = document.querySelectorAll('.stat-num');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target);
        const dur    = 1800;
        const start  = performance.now();

        const animate = (now) => {
          const progress = Math.min((now - start) / dur, 1);
          const eased    = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(animate);
          else el.textContent = target + (target === 100 ? '%' : '+');
        };
        requestAnimationFrame(animate);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => observer.observe(el));
}

function initPlayerLabels() {
  const playerEls = document.querySelectorAll('.player');
  playerEls.forEach((el, i) => {
    const nameEl = el.querySelector('.player-name');
    if (nameEl && PLAYER_LABELS[i]) {
      nameEl.textContent = PLAYER_LABELS[i];
    }
  });
}


function initPitchModal() {
  const modal        = document.getElementById('projectModal');
  const overlay      = document.getElementById('modalOverlay');
  const closeBtn     = document.getElementById('modalClose');
  const players      = document.querySelectorAll('.player');


  players.forEach(player => {
    player.addEventListener('click', () => openModal(parseInt(player.dataset.player) - 1));
    player.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(parseInt(player.dataset.player) - 1);
      }
    });
  });


  closeBtn.addEventListener('click',   closeModal);
  overlay.addEventListener('click',    closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  function openModal(index) {
    const p     = PROJECTS[index];
    const num   = String(index + 1).padStart(2, '0');
    const card  = document.getElementById('modalCard');

 
    document.getElementById('modalNumber').textContent = '#' + num;
    document.getElementById('modalTitle').textContent  = p.title;
    document.getElementById('modalDesc').textContent   = p.desc;


    const tagsEl = document.getElementById('modalTags');
    tagsEl.innerHTML = p.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');

   
    const techEl = document.getElementById('modalTech');
    techEl.innerHTML = p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');



  
    const linksEl = document.getElementById('modalLinks');
    linksEl.innerHTML = '';
    if (p.demo) {
      linksEl.innerHTML += `<a href="${p.demo}" target="_blank" rel="noopener" class="modal-link modal-link-primary">🚀 Voir la démo</a>`;
    }
    if (p.github) {
      linksEl.innerHTML += `<a href="${p.github}" target="_blank" rel="noopener" class="modal-link modal-link-secondary">🐙 GitHub</a>`;
    }
    if (!p.demo && !p.github) {
      linksEl.innerHTML = `<span style="color:var(--grey);font-family:var(--font-ui);font-size:.85rem;"> </span>`;
    }

    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    card.scrollTop = 0;

 
    setTimeout(() => closeBtn.focus(), 100);
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}


function initSkillBars() {
  const bars = document.querySelectorAll('.bar-fill');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const w   = bar.dataset.width || '0';
        bar.style.width = w + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(b => observer.observe(b));
}


function initScrollReveal() {

  const targets = [
    '.about-image-block', '.about-content',
    '.skill-card',
    '.timeline-item',
    '.gallery-item',
    '.contact-info', '.contact-form',
    '.section-header'
  ];

  targets.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 0.08) + 's';
    });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}


function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name  = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const msg   = document.getElementById('formMsg').value.trim();

    if (!name || !email || !msg) {
      shakeForm(form);
      return;
    }


    const btn = form.querySelector('.btn-primary');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Envoi en cours...';

    setTimeout(() => {
      success.classList.add('show');
      form.reset();
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Envoyer le message';
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1200);
  });

  function shakeForm(el) {
    el.style.animation = 'none';
    el.style.transform = 'translateX(-6px)';
    setTimeout(() => {
      el.style.transform = 'translateX(6px)';
      setTimeout(() => {
        el.style.transform = 'translateX(-4px)';
        setTimeout(() => {
          el.style.transform = 'translateX(0)';
          el.style.animation = '';
        }, 80);
      }, 80);
    }, 80);
  }
}


function initGallery() {
  const items = document.querySelectorAll('.gallery-item');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;

      const lb = document.createElement('div');
      lb.style.cssText = `
        position:fixed;inset:0;z-index:3000;
        background:rgba(5,13,24,0.95);backdrop-filter:blur(12px);
        display:flex;align-items:center;justify-content:center;
        cursor:zoom-out;animation:fadeIn 0.3s ease;
      `;

      const lbImg = document.createElement('img');
      lbImg.src = img.src;
      lbImg.style.cssText = `
        max-width:90vw;max-height:90vh;border-radius:12px;
        border:1px solid rgba(57,255,20,0.2);
        box-shadow:0 0 60px rgba(57,255,20,0.15);
        animation:scaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1);
      `;

      const closeX = document.createElement('button');
      closeX.textContent = '✕';
      closeX.style.cssText = `
        position:fixed;top:20px;right:20px;
        background:rgba(10,22,40,0.9);border:1px solid rgba(57,255,20,0.2);
        color:#39ff14;font-size:1.2rem;width:40px;height:40px;
        border-radius:8px;cursor:pointer;display:flex;align-items:center;justify-content:center;
        font-family:inherit;
      `;

      lb.appendChild(lbImg);
      lb.appendChild(closeX);
      document.body.appendChild(lb);
      document.body.style.overflow = 'hidden';

      const destroy = () => {
        lb.remove();
        document.body.style.overflow = '';
      };
      lb.addEventListener('click', destroy);
      closeX.addEventListener('click', destroy);
      document.addEventListener('keydown', function esc(e) {
        if (e.key === 'Escape') { destroy(); document.removeEventListener('keydown', esc); }
      });
    });
  });


  if (!document.getElementById('lb-styles')) {
    const s = document.createElement('style');
    s.id = 'lb-styles';
    s.textContent = `
      @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
      @keyframes scaleIn { from{transform:scale(0.85)} to{transform:scale(1)} }
    `;
    document.head.appendChild(s);
  }
}


(function addBall() {
  const pitch = document.getElementById('pitch');
  if (!pitch) return;

  const ball = document.createElement('div');
  ball.style.cssText = `
    position:absolute;width:16px;height:16px;
    background:radial-gradient(circle at 35% 35%, #fff, #ccc);
    border-radius:50%;
    box-shadow:0 0 8px rgba(255,255,255,0.5),0 0 16px rgba(57,255,20,0.3);
    pointer-events:none;
    z-index:5;
    transition:none;
  `;
  pitch.appendChild(ball);


  let x = 47, y = 47;
  let dx = 0.15, dy = 0.1;

  function animateBall() {
    x += dx;
    y += dy;
    if (x < 5 || x > 90) dx *= -1;
    if (y < 5 || y > 90) dy *= -1;
    ball.style.left = x + '%';
    ball.style.top  = y + '%';
    ball.style.transform = 'translate(-50%,-50%)';
    requestAnimationFrame(animateBall);
  }


  const pitchObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) animateBall();
  }, { threshold: 0.3 });
  pitchObserver.observe(pitch);
})();