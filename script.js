{
  document.documentElement.classList.add('js');

  // Draw the star rows in the hero, filling each star to the exact score.
  const shape = 'M12 1.800l3.150 6.600 7.250.95-5.300 5.050 1.320 7.200L12 18.100l-6.420 3.500 1.320-7.200L1.600 9.350l7.250-.95z';
  document.querySelectorAll('.stars').forEach((row, r) => {
    const score = Number(row.dataset.score);
    const colour = r ? '#fff' : '#ffbd39';
    row.innerHTML = [0, 1, 2, 3, 4].map(i => {
      const fill = Math.max(0, Math.min(1, score - i));
      return `<svg viewBox="0 0 24 24"><clipPath id="c${r}${i}"><rect x="1.600" width="${20.8 * fill}" height="24"/></clipPath><path d="${shape}" fill="#2b2b2b"/><path d="${shape}" fill="${colour}" clip-path="url(#c${r}${i})"/></svg>`;
    }).join('');
  });

  // Phone menu
  const menu = document.getElementById('menu');
  const links = document.getElementById('links');
  const setMenu = open => {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', () => setMenu(false));

  // Highlight the section being read
  const navLinks = [...links.querySelectorAll('a')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));
  const mark = () => {
    let now = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) now = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = sections.length - 1;
    navLinks.forEach((a, i) => a.classList.toggle('on', i === now));
  };
  addEventListener('scroll', mark, { passive: true });
  mark();

  // Show images/profile.jpg if it exists
  const photo = document.querySelector('.photo img');
  const showPhoto = () => { if (photo.naturalWidth) photo.hidden = false; };
  photo.addEventListener('load', showPhoto);
  showPhoto();

  // Show the resume buttons if resume.pdf exists
  fetch('resume.pdf', { method: 'HEAD' }).then(r => {
    if (r.ok && (r.headers.get('content-type') || '').includes('pdf'))
      document.querySelectorAll('.needs-resume').forEach(b => { b.hidden = false; });
  }).catch(() => {});
}
