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
  learner: { kicker: 'For learners · ages 16–30', title: 'Your next chapter starts with experience.', image: 'workxp3', text: 'WorkXP connects vocational learners across Europe through real Tech4Good projects. Collaborate in an international team, develop digital skills and create something useful for an NGO.', list: ['Real projects to build your portfolio', 'Supported collaboration in a remote team', '6–8 week project sprints'], action: 'Hear about upcoming opportunities' },
  ngo: { kicker: 'For NGOs & charities', title: 'Your challenge could spark something good.', image: 'charity-volunteers', text: 'Bring a real digital challenge to WorkXP. A mentored learner team can work with your organisation on a practical solution, while developing their skills and experience.', list: ['Digital projects with a social purpose', 'Fresh perspectives from international teams', 'A shared learning experience'], action: 'Stay informed about challenge briefs' },
  educator: { kicker: 'For educators & VET schools', title: 'Bring real-world learning into your classroom.', image: 'workxp6', text: 'WorkXP is developing an approach to embed international Tech4Good projects in vocational education. Connect learners with real NGO challenges, supported by educators and a shared methodology.', list: ['Project-based digital learning', 'Cross-border collaboration', 'A future open-access Playbook and toolkit'], action: 'Get programme updates' },
  resources: { kicker: 'Resources · coming soon', title: 'A practical approach. Made to be shared.', text: 'The WorkXP European Playbook and toolkit will bring together the approach, templates and guidance developed through the programme. These resources are planned and are not yet available to download.', action: 'Get updates on the Playbook' },
  portal: { kicker: 'WorkXP Portal · coming soon', title: 'A place to connect, collaborate and grow.', text: 'A collaboration portal is planned as part of WorkXP. It will support the future use of the programme’s approach and resources. The portal is not yet available.', action: 'Stay connected' },
  'news-experience': { kicker: 'Our approach · WorkXP perspectives', title: 'Experience that opens doors', image: 'outdoor-learners', text: 'Getting work experience should not depend on geography or personal connections. WorkXP brings real digital projects into vocational learning, so learners can develop practical skills and create portfolio outputs.', placeholder: true },
  'news-purpose': { kicker: 'Tech4Good · WorkXP perspectives', title: 'Digital skills with a shared purpose', image: 'workxp4', text: 'WorkXP connects learning with the digital needs of NGOs. Through international Tech4Good projects, learners develop experience while working towards something useful for a community.', placeholder: true },
  'news-together': { kicker: 'Inclusion · WorkXP perspectives', title: 'Different journeys. A common goal.', image: 'community-hands', text: 'WorkXP aims to make real digital experience more accessible. Remote, project-based collaboration brings together different perspectives and connects learners across European partner countries.', placeholder: true },
  'story-team': { kicker: 'Sample case study', title: 'A fresh perspective. A shared achievement.', image: 'park-volunteers', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo et magna facilisis consequat. Integer vitae sapien vel nibh tincidunt volutpat. Maecenas at augue eu felis accumsan consectetur.', sample: true },
  'story-skills': { kicker: 'Sample case study', title: 'Growing skills. Building confidence.', image: 'workxp2', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean vitae arcu id turpis faucibus feugiat. Donec vel nibh a sapien interdum placerat. Nullam a dolor vel justo facilisis malesuada.', sample: true },
  contact: { kicker: 'Connect with WorkXP', title: 'Let’s take the next step together.', text: 'Whether you’re a learner, educator or NGO, explore your route into WorkXP in the Get involved section. Project contact details will be added to the final website.', action: 'Explore how to get involved', target: '#get-involved' },
  privacy: { kicker: 'Prototype privacy information', title: 'Your information stays with you.', text: 'This local prototype does not send, save or collect the email address entered in the newsletter form. The subscription interaction is a demonstration. The final privacy policy and consent wording will be supplied before a live subscription service is connected.' },
  cookies: { kicker: 'Prototype cookie information', title: 'A simple, local preview.', text: 'This prototype does not set cookies, use analytics or load external tracking scripts. Images, fonts and interface assets are served locally. The live website’s cookie information will reflect the services used at launch.' },
  accessibility: { kicker: 'Accessibility', title: 'Designed to welcome more people.', text: 'This prototype includes keyboard navigation, visible focus indicators, image descriptions, labelled forms and support for reduced motion. You can use Escape to close a dialog or the mobile navigation. Accessibility review and final statement content will be completed for the live website.' },
};

function openDialog(key, trigger) {
  if (key === 'all-news') {
    dialogBody.innerHTML = '<div class="dialog-copy"><p class="eyebrow">Ideas, updates & perspectives</p><h2 id="dialog-title">Explore WorkXP insights</h2><p>An introduction to the ideas behind WorkXP.</p><div class="dialog-list"><button data-dialog="news-experience">Experience that opens doors</button><button data-dialog="news-purpose">Digital skills with a shared purpose</button><button data-dialog="news-together">Different journeys. A common goal.</button></div></div>';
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
  if (trigger) openDialog(trigger.dataset.dialog, trigger);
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
