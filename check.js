// Netlify yayımdan əvvəl bunu işə salır. Menyuda səhv varsa yayım dayanır,
// saytda isə əvvəlki işlək versiya qalır.
const fs = require('fs'), vm = require('vm');
const errors = [];
const price = p => typeof p === 'string' && /^\d+(,\d{2})?$/.test(p);
try {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync('public/menu.js', 'utf8'), ctx, { filename: 'menu.js' });
  const ids = new Set();
  for (const s of ctx.window.MENU.bolmeler) {
    if (!s.id || !s.ad) errors.push('Bölmədə "id" və ya "ad" yoxdur');
    if (ids.has(s.id)) errors.push(`Təkrar id: ${s.id}`);
    ids.add(s.id);
    for (const m of s.mehsullar || []) {
      if (!m[0] || !price(m[1])) errors.push(`${s.ad}: qiymət səhvdir → ${JSON.stringify(m)}`);
    }
    for (const t of s.setler || []) {
      if (!t.ad || !price(t.qiymet) || !Array.isArray(t.terkib)) errors.push(`${s.ad}: set səhvdir → ${t.ad}`);
    }
    for (const img of s.sekiller || []) {
      if (!fs.existsSync(`public/images/${img}.webp`)) errors.push(`Şəkil tapılmadı: ${img}.webp`);
    }
  }
} catch (e) {
  errors.push(e.stack.split('\n').slice(0, 5).join('\n'));
}
if (errors.length) { console.error('MENYUDA SƏHV VAR:\n' + errors.join('\n')); process.exit(1); }
console.log('Menyu yoxlanıldı, hər şey qaydasındadır.');
