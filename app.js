const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
const dialog = document.querySelector('#content-dialog');
const dialogBody = document.querySelector('#dialog-body');
const closeButton = dialog.querySelector('.dialog-close');
let lastDialogTrigger = null;

function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('is-open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!event.target.closest('.header-inner')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);

const details = {
  about: { kicker: "Better together", title: "About us", text: "WorkXP Europe brings together learners, NGOs and VET educators to create a real-world digital impact. WorkXp Europe runs 6-8 week remote Tech4Good sprints, where young people, NGOs and VET schools work together on real, social-impact digital projects." },
  "learner": {"kicker": "Build your portfolio", "title": "For Learners (16-30)", "image": "workxp3", "text": "Get real digital portfolio experience working on live charity projects - zero cost, inclusive, and fully remote.", "action": "Get Involved →"},
  "ngo": {"kicker": "Support your mission", "title": "For NGOs & Charities", "image": "charity-volunteers", "text": "Get free digital support - web, UX, communications - from mentored student squads.", "action": "Get Involved →"},
  "educator": {"kicker": "Connect your classroom", "title": "For VET Educators & Schools", "image": "workxp6", "text": "Bring practical. cross-border work experience to your students.", "action": "Get Involved →"},
  "resources": {"kicker": "Explore and learn", "title": "Resources", "text": "Get updates on upcoming sprints, the European Playbook and the future WorkXP Europe Portal", "action": "Subscribe to the email →"},
  "portal": {"kicker": "Your next connection", "title": "Portal", "text": "Get updates on upcoming sprints, the European Playbook and the future WorkXP Europe Portal", "action": "Subscribe to the email →"},
  "news-experience": {"kicker": "News", "title": "See the latest success!", "image": "outdoor-learners", "text": "Short engaging introduction to who and what was was involved and what they achieved."},
  "news-purpose": {"kicker": "News", "title": "See the latest success!", "image": "workxp4", "text": "Short engaging introduction to who and what was was involved and what they achieved."},
  "news-together": {"kicker": "News", "title": "See the latest success!", "image": "community-hands", "text": "Short engaging introduction to who and what was was involved and what they achieved."},
  "story-team": {"kicker": "WorkXP Europe", "title": "Case Study One", "image": "park-volunteers", "text": "Description of the case study here for the user. Containing a short a descriptive engaging piece about the case study that the user will want to read more about."},
  "story-skills": {"kicker": "WorkXP Europe", "title": "Case Study Two", "image": "workxp2", "text": "Description of the case study here for the user. Containing a short a descriptive engaging piece about the case study that the user will want to read more about."},
  "contact": {"kicker": "Let’s talk", "title": "Contact", "text": "WorkXP Europe brings together learners, NGOs and VET educators to create a real-world digital impact.", "action": "Get Involved Here →", "target": "#get-involved"},
  privacy: { kicker: 'Prototype privacy information', title: 'Your information stays with you.', text: 'This local prototype does not send, save or collect the email address entered in the newsletter form. The subscription interaction is a demonstration. The final privacy policy and consent wording will be supplied before a live subscription service is connected.' },
  cookies: { kicker: 'Prototype cookie information', title: 'A simple, local preview.', text: 'This prototype does not set cookies, use analytics or load external tracking scripts. Images, fonts and interface assets are served locally. The live website’s cookie information will reflect the services used at launch.' },
  accessibility: { kicker: 'Accessibility', title: 'Designed to welcome more people.', text: 'This prototype includes keyboard navigation, visible focus indicators, image descriptions, labelled forms and support for reduced motion. You can use Escape to close a dialog or the mobile navigation. Accessibility review and final statement content will be completed for the live website.' }
};

function openDialog(key, trigger) {
  if (key === 'all-news') {
    dialogBody.innerHTML = '<div class="dialog-copy"><p class="eyebrow">What’s happening</p><h2 id="dialog-title">News</h2><p></p><div class="dialog-list"><button data-dialog="news-experience">See the latest success!</button><button data-dialog="news-purpose">See the latest success!</button><button data-dialog="news-together">See the latest success!</button></div></div>';
  } else if (key === 'all-stories') {
    dialogBody.innerHTML = '<div class="dialog-copy"><p class="eyebrow">WorkXP Europe</p><h2 id="dialog-title">Case Studies</h2><div class="dialog-list"><button data-dialog="story-team">Case Study One</button><button data-dialog="story-skills">Case Study Two</button></div></div>';
  } else {
    const item = details[key];
    if (!item) return;
    dialogBody.innerHTML = `${item.image ? `<img class="dialog-image" src="assets/${item.image}-small.webp" alt="">` : ''}<div class="dialog-copy"><p class="eyebrow">${item.kicker}</p><h2 id="dialog-title">${item.title}</h2><p>${item.text}</p>${item.list ? `<ul>${item.list.map(text => `<li>${text}</li>`).join('')}</ul>` : ''}${item.placeholder ? '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo et magna facilisis consequat. Integer vitae sapien vel nibh tincidunt volutpat.</p><p class="preview-note">Draft editorial preview. Full article content will be added before publication.</p>' : ''}${item.sample ? '<p class="preview-note">Illustrative content for the design preview. This is not a report of a completed WorkXP project.</p>' : ''}${item.action ? `<a class="button dialog-action" href="${item.target || '#newsletter'}">${item.action}</a>` : ''}</div>`;
  }
  closeMenu();
  if (!dialog.open) {
    lastDialogTrigger = trigger;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  }
  dialog.scrollTop = 0;
  closeButton.focus();
}
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-dialog]');
  if (trigger) {
    event.preventDefault();
    openDialog(trigger.dataset.dialog, trigger);
  }
  if (event.target.closest('.dialog-action')) dialog.close();
});
closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  if (lastDialogTrigger?.isConnected && !lastDialogTrigger.closest('[inert]')) lastDialogTrigger.focus({ preventScroll: true });
});

document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  const message = document.querySelector('#newsletter-message');
  message.textContent = 'Thanks for trying the preview. No subscription was created and your email address has not been saved.';
  event.target.reset();
  message.focus({ preventScroll: true });
});
document.querySelector('#current-year').textContent = String(new Date().getFullYear());

document.querySelectorAll('[data-carousel]').forEach(carousel => {
  const track = carousel.querySelector('.carousel-track');
  const originals = [...track.children];
  const count = originals.length;
  const counter = carousel.querySelector('[data-carousel-count]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = count;
  let settleTimer;
  let moving = false;
  const clone = card => {
    const copy = card.cloneNode(true);
    copy.dataset.carouselClone = '';
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('button,a,input,[tabindex]').forEach(el => el.tabIndex = -1);
    return copy;
  };
  track.prepend(...originals.map(clone));
  track.append(...originals.map(clone));
  const cards = [...track.children];
  const updateCount = () => { counter.textContent = `${String((active % count) + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`; };
  const jump = () => {
    track.scrollTo({ left: cards[active].offsetLeft, behavior: 'instant' });
    updateCount();
  };
  const settle = () => {
    active = cards.reduce((best, card, i) => Math.abs(card.offsetLeft - track.scrollLeft) < Math.abs(cards[best].offsetLeft - track.scrollLeft) ? i : best, 0);
    if (active < count) { active += count; jump(); }
    else if (active >= count * 2) { active -= count; jump(); }
    updateCount();
    moving = false;
  };
  const move = direction => {
    if (moving) return;
    moving = true;
    active += direction;
    track.scrollTo({ left: cards[active].offsetLeft, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    updateCount();
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, 550);
  };
  carousel.querySelector('[data-carousel-prev]').addEventListener('click', () => move(-1));
  carousel.querySelector('[data-carousel-next]').addEventListener('click', () => move(1));
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  track.addEventListener('scroll', () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, 140);
  }, { passive: true });
  new ResizeObserver(() => { active = count + active % count; jump(); }).observe(track);
  document.fonts.ready.then(jump);
});
