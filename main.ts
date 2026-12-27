const fs = require('fs');
const data = fs.readFileSync(process.argv[2], 'utf8');
const lines = data.split('\n');
const squeezed = lines.map((line) => line.replace(/[ \t]+/g, ' ').trim());
process.stdout.write(squeezed.join('\n'));
