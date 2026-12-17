import fs from 'node:fs';
let rd=f=>fs.readFileSync('src/'+f,'utf8');
let js=fs.readdirSync('src').filter(s=>s.endsWith('.js')&&!['server.js','graphics.js','home.js','boot.js'].includes(s)).sort()
let app=['graphics.js','home.js',...js,'boot.js'].map(rd).join('\n');
let css=fs.readdirSync('src').filter(s=>s.endsWith('.css')).sort().map(rd).join('\n');
let page=rd('index.html').replace('/*styles*/',()=>css).replace('/*app*/',()=>app).replace(/@art(\d)@/g,(_,i)=>'data:image/webp;base64,'+fs.readFileSync('art/'+i+'.webp').toString('base64'));
page=page.replace(/@relief-([a-z]+)@/g,(_,key)=>'data:image/webp;base64,'+fs.readFileSync('art/relief/'+key+'.webp').toString('base64'))
// The standalone version runs without a CDN or a local server.
const three=fs.readFileSync('vendor/three.min.js','utf8')
const license=fs.readFileSync('vendor/LICENSE-three.txt','utf8')
if(three.includes('</script>'))throw Error('Unsafe script terminator in bundle')
page=page.replace('<script>',()=>'<script data-three>/*'+license+'*/\n'+three+'</script><script>')
new Function(app);
fs.mkdirSync('public',{recursive:true});
fs.writeFileSync('public/index.html',page);
if (!process.env.VERCEL) fs.writeFileSync('../GiveAbility.html',page);
fs.mkdirSync('worker',{recursive:true});
fs.writeFileSync('worker/index.js','const page='+JSON.stringify(page)+';\n'+rd('server.js'));
console.log('Assembled',page.length,'characters');
