const fs = require('fs');

function patchFile(file) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/import Link from 'next\/link';/g, "const Link = ({href, children, ...props}) => <a href={href} {...props}>{children}</a>;");
  content = content.replace(/@\/components/g, "./components");
  content = content.replace(/from '\.\.\/\.\.\/components/g, "from './components");
  fs.writeFileSync(file, content, 'utf8');
}

patchFile('/Users/noorzoolhilmi/Herd/component-studio/src/App.jsx');
patchFile('/Users/noorzoolhilmi/Herd/component-studio/src/components/Sidebar.jsx');
