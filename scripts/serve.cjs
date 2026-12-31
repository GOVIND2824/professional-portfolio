// Local, loopback-only preview of the generated HTML and extensionless routes.
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
execFileSync(process.execPath,['scripts/build.cjs'],{stdio:'inherit'});
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff':'font/woff','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp4':'video/mp4','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain'};
const paths = new Map();
for(const file of fs.readdirSync('public',{recursive:true})){
  const local=path.join('public',file);
  const ext=path.extname(file);
  if(!Object.hasOwn(types,ext)||!fs.lstatSync(local).isFile())continue;
  const name='/'+file.split(path.sep).join('/');
  paths.set(name,local);
  if(ext==='.html')paths.set(name==='/index.html'?'/':name.slice(0,-5),local);
}
const port=8000;
http.createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return}
  const key=req.url.split('?')[0].replace(/\/+$/,'')||'/';
  if(key==='/resume'){
    res.writeHead(302,{Location:new URL('/resume',require('../package.json').homepage).href});
    res.end();return;
  }
  const file=paths.get(key)||paths.get('/404');
  res.writeHead(paths.has(key)?200:404,{'Content-Type':types[path.extname(file)],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')res.end();
  else fs.createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('Open http://127.0.0.1:'+port+'/'));

