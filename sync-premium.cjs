const fs = require('fs');

const filesToUpdate = [
  './src/components/Education.jsx',
  './src/components/Certifications.jsx',
  './src/components/Contact.jsx',
  './src/components/Footer.jsx',
  './src/components/Navbar.jsx'
];

filesToUpdate.forEach(file => {
  if (!fs.existsSync(file)) return;
  
  let content = fs.readFileSync(file, 'utf8');

  // Replace stark black/white colors with foreground/background references for dark mode compatibility
  content = content.replace(/\btext-black dark:text-white\b/g, 'text-foreground');
  content = content.replace(/\bg-white dark:bg-black\b/g, 'bg-background');
  content = content.replace(/\bborder-black dark:border-white\b/g, 'border-foreground/10');
  
  content = content.replace(/\btext-black\b/g, 'text-foreground');
  content = content.replace(/\bg-black\b/g, 'bg-foreground');
  content = content.replace(/\btext-white\b/g, 'text-background');
  
  // Replace standard borders with premium glass where appropriate
  content = content.replace(/rounded-2xl border border-[a-z/0-9-]+ bg-[a-z/0-9-]+/g, 'rounded-2xl premium-glass');
  content = content.replace(/rounded-3xl border border-[a-z/0-9-]+ bg-[a-z/0-9-]+/g, 'rounded-3xl premium-glass');

  fs.writeFileSync(file, content);
  console.log('Premium style synced on', file);
});
