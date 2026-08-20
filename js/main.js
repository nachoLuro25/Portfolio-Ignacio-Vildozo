/*
  Etapa 4: Navbar responsive — menú hamburguesa
  Etapa 5: Modal de certificaciones
  Etapa 6: Modo claro/oscuro

  Pendiente para etapas futuras:
  - Cambio de idioma (ES/EN)
  - Animaciones controladas por scroll
*/

/* ---------- Modo claro/oscuro ---------- */
// El tema inicial ya se aplica con un script inline en el <head> (evita el
// parpadeo). Acá solo manejamos el click del botón y lo guardamos.
const THEME_STORAGE_KEY = 'portfolio-theme';
const themeToggle = document.getElementById('theme-toggle');

function updateThemeToggleLabel(theme) {
  const label = theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro';
  themeToggle.setAttribute('aria-label', label);
}

updateThemeToggleLabel(document.documentElement.getAttribute('data-theme') || 'dark');

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const nextTheme = currentTheme === 'light' ? 'dark' : 'light';

  document.documentElement.setAttribute('data-theme', nextTheme);
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  updateThemeToggleLabel(nextTheme);
});

const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

function toggleMenu() {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.classList.toggle('is-active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
}

function closeMenu() {
  navLinks.classList.remove('is-open');
  navToggle.classList.remove('is-active');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Abrir menú');
}

navToggle.addEventListener('click', toggleMenu);

// Cerrar el menú al hacer click en cualquier link (mejor experiencia en mobile)
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// Cerrar el menú si la pantalla vuelve a tamaño desktop (evita que quede
// "abierto" en el DOM si el usuario agranda la ventana)
window.addEventListener('resize', () => {
  if (window.innerWidth > 640) {
    closeMenu();
  }
});

/* ---------- Modal de certificaciones ---------- */
const certModal = document.getElementById('cert-modal');
const modalTitle = certModal.querySelector('.modal-title');
const modalInstitution = certModal.querySelector('.modal-institution');
const modalDate = certModal.querySelector('.modal-date');
const modalDescription = certModal.querySelector('.modal-description');

let lastFocusedTrigger = null;

function openCertModal(trigger) {
  const card = trigger.closest('.cert-card');
  const allCards = Array.from(document.querySelectorAll('.cert-card'));
  const cardIndex = allCards.indexOf(card);

  modalTitle.textContent = card.querySelector('h3').textContent;
  modalInstitution.textContent = card.querySelector('.cert-institution').textContent;
  modalDate.textContent = card.querySelector('.cert-date').textContent;

  const t = translations[currentLang || 'es'];
  modalDescription.textContent = (t.certDescs && t.certDescs[cardIndex])
    ? t.certDescs[cardIndex]
    : (trigger.dataset.description || '');

  lastFocusedTrigger = trigger;
  certModal.classList.add('is-open');
  certModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  certModal.querySelector('.modal-close').focus();
}

function closeCertModal() {
  certModal.classList.remove('is-open');
  certModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');

  if (lastFocusedTrigger) {
    lastFocusedTrigger.focus();
  }
}

document.querySelectorAll('.cert-trigger').forEach((button) => {
  button.addEventListener('click', () => openCertModal(button));
});

// Cierra el modal al hacer click en el botón "x" o en el fondo oscuro
certModal.querySelectorAll('[data-modal-close]').forEach((element) => {
  element.addEventListener('click', closeCertModal);
});

// Cierra el modal con la tecla Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && certModal.classList.contains('is-open')) {
    closeCertModal();
  }
});

/* ---------- Toast + copiar email al portapapeles ---------- */
const toast = document.getElementById('toast');
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');

  // Si se hace click varias veces seguidas, reinicia el temporizador
  // en vez de acumular toasts superpuestos
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2000);
}

const emailCard = document.getElementById('email-card');

if (emailCard) {
  emailCard.addEventListener('click', (event) => {
    const email = emailCard.dataset.email;

    // Si el navegador soporta la Clipboard API, copiamos el mail y avisamos.
    // Si no, dejamos que el link funcione como mailto normal (fallback).
    if (navigator.clipboard) {
      event.preventDefault();
      navigator.clipboard
        .writeText(email)
        .then(() => {
          const message = currentLang === 'en' ? 'Email copied ✓' : 'Mail copiado ✓';
          showToast(message);
        })
        .catch(() => {
          window.location.href = emailCard.href;
        });
    }
  });
}

/* ---------- Cambio de idioma (ES / EN) ---------- */
const LANG_STORAGE_KEY = 'portfolio-lang';
const langToggle = document.getElementById('lang-toggle');
const langText = document.getElementById('lang-text');

const translations = {
  es: {
    labelHero: "// portfolio.ignacio",
    labelAbout: "// sobre-mi",
    labelSkills: "// Habilidades",
    labelCerts: "// certificaciones",
    labelContact: "// contacto",
    navAbout: "Sobre mí",
    navSkills: "Habilidades",
    navCerts: "Certificaciones",
    navContact: "Contacto",
    heroSubtitle: "Técnico en Computación | Estudiante de Ingeniería en Ciencia de Datos",
    heroBtnContact: "Contactarme",
    heroBtnAbout: "Conocerme",
    aboutTitle: "Sobre mí",
    aboutP1: "Soy Técnico en Programación, egresado de la Escuela Técnica N.º 35 \"Ing. Eduardo Latzina\", y actualmente curso el primer año de Ingeniería en Ciencia de Datos en la Universidad de Palermo. Me interesa la tecnología por lo que permite construir: soluciones concretas para problemas reales, no solo código por el código.",
    aboutP2: "Aprendo rápido y me adapto sin drama a herramientas o entornos nuevos. Me gusta trabajar en equipo, me hago cargo de lo que asumo y prefiero tomar la iniciativa antes que esperar que me digan qué hacer. Todavía tengo mucho por aprender, y esa parte también me gusta.",
    aboutP3: "Estoy buscando mi primera oportunidad formal en el área tech: pasantías, posiciones junior, proyectos freelance o alguna colaboración donde pueda sumar y seguir creciendo.",
    skillsTitle: "Stack técnico",
    skillsCat1: "Frontend",
    skillsCat2: "Backend",
    skillsCat3: "Sistemas y Redes",
    skillsCat4: "Conceptos",
    certsTitle: "Certificaciones",
    certsFormations: "Formaciones",
    certsBtnMore: "Ver más",
    cert1Title: "Certificación - Responsive Web Design ",
    cert2Title: "Certificación - Desarrollo Web 2 ",
    cert3Title: "Certificación - Desarrollo con Python",
    cert4Title: "Ingeniería en Ciencia de Datos",
    cert5Title: "Técnico en Programación",
    cert4Date: "2026 - En curso",
    certDescs: [
      "Certificado de finalización del curso Responsive Web Design dictado por freeCodeCamp. Formación en diseño web responsivo y tecnologías modernas.",
      "Certificado de finalización del curso Desarrollo Web 2 dictado por Aprendé Programando. Formación en HTML, CSS y desarrollo web.",
      "Certificado de finalización del curso Desarrollo con Python dictado por Aprendé Programando. Formación en programación, lógica y desarrollo de software.",
      "Carrera de grado en curso, con formación en programación, análisis de datos, bases de datos, matemática, algoritmos e inteligencia artificial, en la Universidad de Palermo.",
      "Título técnico de nivel secundario orientado a programación, con formación en lógica de programación, desarrollo de software y fundamentos de sistemas."
    ],
    contactTitle: "Hablemos",
    contactP: "Estoy buscando oportunidades para aplicar lo que estudio en Ciencia de Datos —análisis, visualización y modelos— y también puedo ayudarte a construir tu sitio web. Si tenés algo en mente, escribime.",
    footerText: "© 2026 Ignacio Tomás Vildozo. Todos los derechos reservados."
  },
  en: {
    labelHero: "// portfolio.ignacio",
    labelAbout: "// about-me",
    labelSkills: "// skills",
    labelCerts: "// certifications",
    labelContact: "// contact",
    navAbout: "About me",
    navSkills: "Skills",
    navCerts: "Certifications",
    navContact: "Contact",
    heroSubtitle: "Computer Technician | Data Science Engineering Student",
    heroBtnContact: "Contact me",
    heroBtnAbout: "About me",
    aboutTitle: "About me",
    aboutP1: "I am a Programming Technician, graduated from Technical School No. 35 \"Ing. Eduardo Latzina\", currently in my first year of Data Science Engineering at Palermo University. I am interested in technology because of what it allows us to build: concrete solutions for real problems, not just code for the sake of code.",
    aboutP2: "I learn quickly and adapt easily to new tools or environments. I enjoy teamwork, take ownership of my responsibilities, and prefer taking initiative rather than waiting to be told what to do. I still have a lot to learn, and I enjoy that process as well.",
    aboutP3: "I am looking for my first formal opportunity in the tech field: internships, junior positions, freelance projects, or any collaboration where I can add value and continue growing.",
    skillsTitle: "Technical Stack",
    skillsCat1: "Frontend",
    skillsCat2: "Backend",
    skillsCat3: "Systems & Networks",
    skillsCat4: "Concepts",
    certsTitle: "Certifications",
    certsFormations: "Education",
    certsBtnMore: "See details",
    cert1Title: "Responsive Web Design Certification",
    cert2Title: "Web Development 2 Certification",
    cert3Title: "Python Development Certification",
    cert4Title: "Data Science Engineering",
    cert5Title: "Programming Technician",
    cert4Date: "2026 - In progress",
    certDescs: [
      "Certificate of completion for the Responsive Web Design course by freeCodeCamp. Training in responsive web design and modern technologies.",
      "Certificate of completion for the Web Development 2 course by Aprendé Programando. Training in HTML, CSS, and web development.",
      "Certificate of completion for the Python Development course by Aprendé Programando. Training in programming, logic, and software development.",
      "Undergraduate degree in progress, with training in programming, data analysis, databases, mathematics, algorithms, and artificial intelligence at Palermo University.",
      "High school technical degree focused on programming, with training in programming logic, software development, and systems fundamentals."
    ],
    contactTitle: "Let's talk",
    contactP: "I am looking for opportunities to apply what I study in Data Science —analysis, visualization, and models— and I can also help you build your website. If you have something in mind, feel free to reach out.",
    footerText: "© 2026 Ignacio Tomás Vildozo. All rights reserved."
  }
};

let currentLang = localStorage.getItem(LANG_STORAGE_KEY) || 'es';

function applyLanguage(lang) {
  const t = translations[lang];

  // Etiquetas // ...
  const labelHero = document.querySelector('#inicio .section-label');
  if (labelHero) labelHero.textContent = t.labelHero;
  const labelAbout = document.querySelector('#sobre-mi .section-label');
  if (labelAbout) labelAbout.textContent = t.labelAbout;
  const labelSkills = document.querySelector('#habilidades .section-label');
  if (labelSkills) labelSkills.textContent = t.labelSkills;
  const labelCerts = document.querySelector('#certificaciones .section-label');
  if (labelCerts) labelCerts.textContent = t.labelCerts;
  const labelContact = document.querySelector('#contacto .section-label');
  if (labelContact) labelContact.textContent = t.labelContact;

  // Navbar links
  const links = document.querySelectorAll('#nav-links a');
  if (links.length >= 4) {
    links[0].textContent = t.navAbout;
    links[1].textContent = t.navSkills;
    links[2].textContent = t.navCerts;
    links[3].textContent = t.navContact;
  }

  // Hero
  const subtitle = document.querySelector('#inicio .subtitle');
  if (subtitle) subtitle.textContent = t.heroSubtitle;
  const btnContact = document.querySelector('#inicio .btn-primary');
  if (btnContact) btnContact.textContent = t.heroBtnContact;
  const btnAbout = document.querySelector('#inicio .btn-secondary');
  if (btnAbout) btnAbout.textContent = t.heroBtnAbout;

  // Sobre mí
  const aboutHeading = document.querySelector('#sobre-mi h2');
  if (aboutHeading) aboutHeading.textContent = t.aboutTitle;
  const aboutPs = document.querySelectorAll('#sobre-mi p');
  if (aboutPs.length >= 3) {
    aboutPs[0].textContent = t.aboutP1;
    aboutPs[1].textContent = t.aboutP2;
    aboutPs[2].textContent = t.aboutP3;
  }

  // Habilidades
  const skillsHeading = document.querySelector('#habilidades h2');
  if (skillsHeading) skillsHeading.textContent = t.skillsTitle;
  const skillCardsH3 = document.querySelectorAll('.skills-card h3');
  if (skillCardsH3.length >= 4) {
    skillCardsH3[0].textContent = t.skillsCat1;
    skillCardsH3[1].textContent = t.skillsCat2;
    skillCardsH3[2].textContent = t.skillsCat3;
    skillCardsH3[3].textContent = t.skillsCat4;
  }

  // Certificaciones
  const certsHeading = document.querySelector('#certificaciones h2');
  if (certsHeading) certsHeading.textContent = t.certsTitle;
  const subsecHeading = document.querySelector('.subsection-title');
  if (subsecHeading) subsecHeading.textContent = t.certsFormations;

  const certCardsH3 = document.querySelectorAll('.cert-card h3');
  if (certCardsH3.length >= 5) {
    certCardsH3[0].textContent = t.cert1Title;
    certCardsH3[1].textContent = t.cert2Title;
    certCardsH3[2].textContent = t.cert3Title;
    certCardsH3[3].textContent = t.cert4Title;
    certCardsH3[4].textContent = t.cert5Title;
  }

  const certDates = document.querySelectorAll('.cert-card .cert-date');
  if (certDates.length >= 4) {
    certDates[3].textContent = t.cert4Date;
  }

  document.querySelectorAll('.cert-trigger').forEach((btn) => {
    btn.textContent = t.certsBtnMore;
  });

  // Contacto
  const contactHeading = document.querySelector('#contacto h2');
  if (contactHeading) contactHeading.textContent = t.contactTitle;
  const contactP = document.querySelector('#contacto p');
  if (contactP) contactP.textContent = t.contactP;

  // Footer
  const footerP = document.querySelector('#footer p');
  if (footerP) footerP.textContent = t.footerText;

  // Actualizar UI del botón e idioma del HTML
  document.documentElement.setAttribute('lang', lang);
  langText.textContent = lang === 'es' ? 'EN' : 'ES';
  langToggle.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
}

// Inicializar idioma
applyLanguage(currentLang);

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'es' ? 'en' : 'es';
  localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  applyLanguage(currentLang);
});