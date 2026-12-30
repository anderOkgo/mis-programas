// Builds the single self-contained page: node src/build.js
const fs = require('fs'), path = require('path');
const dir = __dirname, mime = { jpg: 'jpeg', png: 'png', gif: 'gif' };
const img = {};
for (const f of fs.readdirSync(path.join(dir, 'img'))) {
  const [name, ext] = f.split('.');
  img[name] = `data:image/${mime[ext]};base64,` + fs.readFileSync(path.join(dir, 'img', f)).toString('base64');
}
const html = fs.readFileSync(path.join(dir, 'page.html'), 'utf8')
  .replace('/*IMG*/{}', () => JSON.stringify(img))
  .replace('/*PREGUNTAS*/[]', () => fs.readFileSync(path.join(dir, 'preguntas.json'), 'utf8'))
  .replace('/*APP*/', () => fs.readFileSync(path.join(dir, 'app.js'), 'utf8'));
fs.writeFileSync(path.join(dir, '..', 'mis-programas.html'), html);
console.log('mis-programas.html', html.length);
