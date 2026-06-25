const fs = require('fs');
fetch('https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/SKILL.md')
  .then(res => res.text())
  .then(text => fs.writeFileSync('skill-download.md', text));
