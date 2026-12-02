const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const snowfall = document.querySelector('.snowfall');
if (snowfall && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const flakeCount = window.innerWidth < 600 ? 22 : 38;
  for (let index = 0; index < flakeCount; index += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = '•';
    flake.style.setProperty('--snow-left', `${Math.random() * 100}%`);
    flake.style.setProperty('--snow-size', `${Math.random() * 7 + 4}px`);
    flake.style.setProperty('--snow-duration', `${Math.random() * 8 + 10}s`);
    flake.style.setProperty('--snow-delay', `${Math.random() * -18}s`);
    flake.style.setProperty('--snow-drift', `${Math.random() * 120 - 60}px`);
    snowfall.appendChild(flake);
  }
}

const inquiryForm = document.querySelector('#inquiry-form');
const formStatus = document.querySelector('#form-status');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(inquiryForm);
    const value = (key) => String(data.get(key) || '').trim();
    const start = value('start') || 'Not specified';
    const message = [
      'Hello Forge & Frames Limited, I would like to make a project inquiry.',
      '',
      `Name: ${value('name')}`,
      `Phone / WhatsApp: ${value('phone')}`,
      `Email: ${value('email') || 'Not provided'}`,
      `Service: ${value('service')}`,
      `Project location: ${value('location')}`,
      `Budget range: ${value('budget')}`,
      `Preferred start date: ${start}`,
      '',
      `Project details: ${value('message')}`
    ].join('\n');
    const whatsappUrl = `https://wa.me/2348106448145?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener');
    if (formStatus) formStatus.textContent = 'WhatsApp is opening with your inquiry ready to review and send.';
  });
}
