const fs = require('fs');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.jsx')) results.push(file);
    }
  });
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // Remove gradients and backgrounds
  content = content.replace(/\bbg-gradient-to-[a-z]+\b/g, '');
  content = content.replace(/\bfrom-[a-zA-Z0-9/-]+\b/g, '');
  content = content.replace(/\bvia-[a-zA-Z0-9/-]+\b/g, '');
  content = content.replace(/\bto-[a-zA-Z0-9/-]+\b/g, '');

  // Remove glass, blur, shadows
  content = content.replace(/\bbackdrop-blur-[a-z0-9]+\b/g, '');
  content = content.replace(/\bbackdrop-blur\b/g, '');
  content = content.replace(/\bshadow-[a-zA-Z0-9/-]+\b/g, '');
  content = content.replace(/\bshadow\b/g, '');
  content = content.replace(/\bglass\b/g, '');
  content = content.replace(/\bglass-soft\b/g, '');
  content = content.replace(/\bglow-ring\b/g, '');

  // Strip opacities (e.g. bg-black/10 -> bg-black)
  content = content.replace(/\b(bg|text|border)-(black|white)\/[0-9]+\b/g, '$1-$2');
  
  // Replace all grays and slates with solid black/white equivalents
  content = content.replace(/\bbg-gray-[0-9]+(\/[0-9]+)?\b/g, 'bg-white dark:bg-black');
  content = content.replace(/\bbg-slate-[0-9]+(\/[0-9]+)?\b/g, 'bg-white dark:bg-black');
  
  content = content.replace(/\btext-gray-[0-9]+(\/[0-9]+)?\b/g, 'text-black dark:text-white');
  content = content.replace(/\btext-slate-[0-9]+(\/[0-9]+)?\b/g, 'text-black dark:text-white');
  
  content = content.replace(/\bborder-gray-[0-9]+(\/[0-9]+)?\b/g, 'border-black dark:border-white');
  content = content.replace(/\bborder-slate-[0-9]+(\/[0-9]+)?\b/g, 'border-black dark:border-white');

  // Any remaining generic classes that might be colored
  content = content.replace(/\btext-transparent\b/g, 'text-black dark:text-white');
  content = content.replace(/\bbg-clip-text\b/g, '');
  
  // Condense multiple spaces left behind by removals
  content = content.replace(/className=" +/g, 'className="');
  content = content.replace(/ +"/g, '"');
  content = content.replace(/ {2,}/g, ' ');

  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    console.log('Forced absolute B&W on', file);
  }
});
