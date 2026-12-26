(() => {
  const data = window.MENU;
  const $ = s => document.querySelector(s);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  // "seki" yazanda "Şəki" də tapılsın deyə hərfləri sadələşdirir
  const plain = s => s.toLocaleLowerCase('az')
    .replace(/[əğışçöü]/g, c => ({ə:'e',ğ:'g',ı:'i',ş:'s',ç:'c',ö:'o',ü:'u'}[c]));

  const row = (name, price, tag = 'h3') => {
    const r = el('div', 'row');
    r.append(el(tag, 'name', name), el('span', 'dots'), el('span', 'price', price));
    return r;
  };

  const menu = $('#menu'), nav = $('#nav');

  data.bolmeler.forEach(sec => {
    const a = el('a', '', sec.qisa || sec.ad);
    a.href = '#' + sec.id;
    nav.append(a);

    const s = el('section');
    s.id = sec.id;
    const h = el('h2');
    h.append(el('span', '', sec.ad));
    s.append(h);

    if (sec.sekiller) {
      const ph = el('div', 'photos');
      sec.sekiller.forEach(name => {
        const img = el('img');
        img.src = `images/${name}.webp`;
        img.alt = '';
        img.loading = 'lazy';
        if (name.startsWith('ickiler')) img.className = 'wide';
        ph.append(img);
      });
      s.append(ph);
    }

    const list = el('ul', sec.setler ? 'sets' : 'items');
    (sec.mehsullar || []).forEach(([name, price, desc, state]) => {
      const li = el('li', state === 'bitib' ? 'item out' : 'item');
      li.append(row(name, price));
      if (desc) li.append(el('p', 'desc', desc));
      if (state === 'bitib') li.append(el('em', '', 'Müvəqqəti yoxdur'));
      li.dataset.q = plain(`${sec.ad} ${name} ${desc || ''}`);
      list.append(li);
    });
    (sec.setler || []).forEach(set => {
      const li = el('li', 'item set');
      li.append(row(set.ad, set.qiymet));
      const dl = el('dl');
      set.terkib.forEach(([k, v]) => {
        const d = el('div');
        d.append(el('dt', '', k), el('dd', '', v));
        dl.append(d);
      });
      li.append(dl);
      li.dataset.q = plain(`${sec.ad} ${set.ad} ${set.terkib.map(t => t[0]).join(' ')}`);
      list.append(li);
    });
    s.append(list);
    menu.append(s);
  });

  const c = data.elaqe || {}, box = $('#contact');
  if (c.unvan) box.append(el('p', '', c.unvan));
  if (c.is_saatlari) box.append(el('p', '', c.is_saatlari));
  if (c.telefon) {
    const a = el('a', '', c.telefon);
    a.href = 'tel:' + c.telefon.replace(/[^+\d]/g, '');
    box.append(a);
  }
  if (c.instagram) {
    const user = c.instagram.replace(/^@/, '');
    const a = el('a', '', 'Instagram: @' + user);
    a.href = 'https://instagram.com/' + encodeURIComponent(user);
    box.append(a);
  }

  const sections = [...menu.querySelectorAll('section')];
  const links = [...nav.children];
  let active;

  function spy() {
    const line = $('.bar').offsetHeight + 40;
    const shown = sections.filter(s => !s.hidden);
    let cur = shown[0];
    shown.forEach(s => { if (s.getBoundingClientRect().top <= line) cur = s; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = shown.at(-1);
    $('#up').classList.toggle('show', scrollY > 600);
    const id = cur && cur.id;
    if (id === active) return;
    active = id;
    links.forEach(a => {
      const on = a.hash === '#' + id;
      a.classList.toggle('on', on);
      if (on) nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
    });
  }
  addEventListener('scroll', spy, { passive: true });
  addEventListener('resize', spy);

  $('#q').addEventListener('input', e => {
    const words = plain(e.target.value.trim()).split(/\s+/).filter(Boolean);
    document.body.classList.toggle('searching', words.length > 0);
    let total = 0;
    sections.forEach((s, i) => {
      let n = 0;
      s.querySelectorAll('.item').forEach(li => {
        li.hidden = !words.every(w => li.dataset.q.includes(w));
        if (!li.hidden) n++;
      });
      s.hidden = links[i].hidden = !n;
      total += n;
    });
    $('#empty').hidden = total > 0;
    if (words.length) {
      const top = menu.offsetTop - $('.bar').offsetHeight;
      if (scrollY > top) scrollTo({ top, behavior: 'instant' });
    }
    active = null;
    spy();
  });

  // Birbaşa linklə (məs. /#pizzalar) açılanda həmin bölməyə get
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  spy();
})();
