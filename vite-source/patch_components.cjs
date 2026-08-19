const fs = require('fs');
const path = require('path');

const componentsDir = '/Users/noorzoolhilmi/Herd/component-studio/vite-source/src/components';
const files = fs.readdirSync(componentsDir);

files.forEach(file => {
  if (file.endsWith('.jsx')) {
    let content = fs.readFileSync(path.join(componentsDir, file), 'utf8');
    content = content.replace(/import Link from 'next\/link';/g, "const Link = ({href, children, ...props}) => <a href={href} {...props}>{children}</a>;");
    fs.writeFileSync(path.join(componentsDir, file), content, 'utf8');
  }
});
