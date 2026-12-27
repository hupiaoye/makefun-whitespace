const fs=require('fs');const d=fs.readFileSync(process.argv[2],'utf8');process.stdout.write(d.split('\n').map(l=>l.replace(/[ \t]+/g,' ').replace(/^ | $/g,'')).join('\n'));
