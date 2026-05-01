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

const strictBWMappings = {
  // Hardcoded RGB values found
  'rgba\\(99, 102, 241, 0.15\\)': 'rgba(0, 0, 0, 0.05)',
  'rgba\\(99, 102, 241, 0.2\\)': 'rgba(0, 0, 0, 0.05)',
  'rgba\\(99, 102, 241, 0.3\\)': 'rgba(0, 0, 0, 0.05)',
  'rgba\\(99, 102, 241, 0.25\\)': 'rgba(0, 0, 0, 0.05)',
  'rgb\\(129, 140, 248\\)': '#000000',
  
  // Specific Tailwind colored classes found in grep
  'bg-green-500\\/15': 'bg-black/10 dark:bg-white/10',
  'text-green-300': 'text-black dark:text-white',
  'text-green-500': 'text-black dark:text-white',
  'text-indigo-400': 'text-black dark:text-white',
  'text-indigo-500': 'text-black dark:text-white',
  
  // Any lingering Tailwind neutral/gray tints to absolute black/white
  'text-gray-900': 'text-black',
  'dark:text-white': 'dark:text-white',
  'bg-white': 'bg-white',
  'bg-black': 'bg-black'
};

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;
  
  Object.keys(strictBWMappings).forEach(key => {
    const regex = new RegExp(key, 'g');
    content = content.replace(regex, strictBWMappings[key]);
  });
  
  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    console.log('Stripped colors from', file);
  }
});
