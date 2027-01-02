const assert=require('assert/strict'),fs=require('fs'),vm=require('vm');
const js=file=>fs.readFileSync('public/'+file,'utf8');
const code=js("portfolio.js"),shell=js("index.html"), css=js("style.css"),imgs=new Set(),movies=new Set(),routes=new Set(),external=new Set();
let n=0;
const verifyFile=path=>{assert.ok(fs.existsSync('public/'+path),path);if(path.endsWith('.webp'))imgs.add(path);if(path.endsWith('.mp4'))movies.add(path)};
const check=html=>{
 n++;assert.ok(!(/undefined|\bNaN\b|\[object Object\]|\bTODO\b|\bLorem\b/.test(html)),html.slice(0,150));
 const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);
 for(const [,raw] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  const path=raw.startsWith('/demos#') ? raw.split('#')[0] : raw;
  if(raw.startsWith('/demos#'))assert.ok(js('demos.html').includes('data-film="'+raw.split('#')[1]+'"'),raw);
  if(path.startsWith('#')){if(/^#[A-Z]/.test(path))assert.ok(shell.includes('id="'+path.slice(1)+'"'),path);else routes.add(path)}
  else if(path.startsWith("https:")||path.startsWith('mailto:'))external.add(path);
  else if(path==='/'||path==='/resume'||(/^\/[a-z0-9/-]+$/.test(path)&&!path.startsWith('//'))){
    routes.add(path);
    if(path!=='/resume')verifyFile(path==='/'?'index.html':path.slice(1)+'.html');
  }else verifyFile(path);
 }
};
check(shell);for(const [,ref] of css.matchAll(/url\(([^)]+)\)/g))verifyFile(ref);
const context={document:{documentElement:{dataset:{}},querySelector(){return {}}},window:{},assert,location:{hash:'',origin:'https://portfolio.example'},matchMedia:()=>({matches:false}),check,console};
vm.runInNewContext(js('settings.js')+'\n'+js('content.js')+'\n'+code.slice(0,code.indexOf('function renderView'))+`
assert.ok(matchingAnswers('AI').items.length>=3);
assert.ok(!matchingAnswers('AI').items.some(x=>x.q.includes('roles')));
assert.equal(matchingAnswers('Power BI').items.length,2);
assert.ok(matchingAnswers('Power BI').items[0].a.includes('DataQuest'));
assert.equal(matchingAnswers('resume').items.length,matchingAnswers('r\\u00e9sum\\u00e9').items.length);
assert.equal(matchingAnswers('download resume').items[0].label,'Download resume');
assert.equal((accessPanel()[1].match(/role="switch"/g)||[]).length,4);
assert.ok(Object.isFrozen(settings));
if(settings.available)assert.equal(statusText(),[settings.roles,settings.work,settings.relocation].join(' · '));
assert.ok(recruiterSummary().includes(statusText()));
assert.equal(askData()[0][1].startsWith(statusText()),true);
assert.ok(!panels.availability()[1].includes('<input'));
assert.equal(matchingAnswers('cybersecurity').items[0].q,'Where have you used application security?');
assert.equal(matchingAnswers('unknown-subject-xyz').items.length,0);
assert.equal(matchingAnswers('Santoryu').items[0].path,'/projects/santoryu');
assert.ok(order.every(key=>work[key].caption&&work[key].summary&&work[key].result));
assert.ok(Object.values(work).every(p=>p.caption&&p.caption.length<=85));
assert.ok(about().includes('QualiFlow AI'));
assert.ok(projectActions('community').includes('github.com/GOVIND2824/Stackoverflow'));
assert.ok(projectActions('portfolio').includes('github.com/GOVIND2824/santoryu-portfolio'));
assert.equal(projectActions('invitations'),'');
focusArea='code';
assert.ok(about().includes('href="/software-development/projects/santoryu"'));
assert.ok(about().includes('narrated 3D portfolio'));
focusArea='all';
assert.ok(trafficControls().includes('<label for="nodes">Sensors</label>'));
assert.ok(trafficControls().includes('<label for="rate">Packets per sensor per second</label>'));
location.search='?ignored=private';
location.hash='#data-analytics/projects/cuesg';assert.equal(parseLocation().join(),'data,projects,energy');
location.hash='';location.pathname='/work/cuesg.html';assert.equal(parseLocation().join(),'all,projects,energy');
location.pathname='/focus/data-analytics.html';assert.equal(parseLocation().join(),'data,home,');
location.pathname='/';
assert.equal(shareAddress(),'https://portfolio.example/');
for(night of [false,true])for(focusArea of Object.keys(areas)){
  for(section of Object.keys(nav)){
    for(const render of Object.values(panels))check(render()[1]);
    location.pathname=route();assert.equal(parseLocation().join(),[focusArea,section,''].join());
    check(({home:overview,projects,experience,research,skills:skillList,about,contact:contactPage})[section]());
  }
  section='home';
  assert.equal(shareAddress(),'https://portfolio.example/'+(focusArea==='all'?'':paths[focusArea]));
  assert.ok(!recruiterSummary().includes('ignored=private'));
  for(selected=0;selected<3;selected++)for(inspect of [false,true])check(overview());
  inspect=false;selected=0;
  assert.equal(sortedProjects().length,9);
  section='home';
  if(focusArea!=='all')check(overview());
  for(section of ['projects','experience','skills'])for(article of order){
    location.pathname=projectUrl(article);
    assert.equal(shareAddress(),'https://portfolio.example/'+(focusArea==='all'?'':paths[focusArea]+'/')+'projects/'+slug[article]);
    assert.equal(parseLocation().join(),[focusArea,'projects',article].join());check(caseStudy(article))
  }
  article='';
  for(comparisonJob=0;comparisonJob<3;comparisonJob++)for(sampleCV=0;sampleCV<3;sampleCV++)check(matcher());
  comparisonJob=sampleCV=0;
  for(scenario=0;scenario<3;scenario++)for(classified of [true,false])for(decision of ['','Reviewed'])check(triage());
  decision='';classified=false;scenario=0;
  for(nodes=2;nodes<=12;nodes++)for(rate=1;rate<=6;rate++){
    const t=queueStats();
    assert.equal(t.arrival*10,t.delivered+t.queued+t.dropped);
    assert.ok(t.queued>=0&&t.queued<=32&&t.delivered<=200);
  }
  nodes=6;rate=3;
  for(resultsView=0;resultsView<3;resultsView++)check(compare());resultsView=0;
  for(emailView=0;emailView<3;emailView++)check(complaint());emailView=0;
  for(energyView=0;energyView<2;energyView++)for(let i=0;i<12;i++){periods[energyView]=i;check(energyChart())}energyView=0
}
})()`,context);
assert.equal(movies.size,18);assert.equal(imgs.size,38);assert.ok(external.has('https://govindstack-overflow-clone.netlify.app/'));
const accented=/r(?:é|e\u0301|&eacute;)sum(?:é|e\u0301|e|&eacute;)|resum(?:é|e\u0301|&eacute;)/i;
for(const script of ['portfolio.js','settings.js','content.js','enquiry.js','start.js'])assert.ok(!accented.test(js(script)),script);
const fakeStorage=new Map([['govind.larger','on'],['govind.contrast','on'],['govind.underline','on'],['govind.motion','reduce'],['govind.available','false']]);
for(const denied of [true,false]){
 const dataset={};
 const ctx={document:{documentElement:{dataset},querySelector(){return {}}},location:{pathname:'/',search:''},matchMedia:()=>({matches:false}),window:{},localStorage:{getItem(key){if(denied)throw Error('blocked');return fakeStorage.get(key)}}};
 vm.runInNewContext(js('settings.js')+'\n'+js('start.js'),ctx);
 assert.equal(ctx.window.profileSettings.available,context.window.profileSettings.available);
 assert.equal(dataset.available,undefined);
 if(!denied)assert.deepEqual(dataset,{larger:'on',contrast:'on',underline:'on',motion:'reduce'});
}
const base=new URL(shell.match(/rel="canonical" href="([^"]+)"/)[1]).origin;
const entries=fs.readdirSync('public',{recursive:true}).filter(f=>f.endsWith('.html')&&f!=='404.html');
assert.equal(entries.length,145);
const live=Boolean(context.window.profileSettings.email);
assert.equal(js('enquiry.js').includes("const ENDPOINT = '';"),!live);
const pictures=new Set(),canonical=new Set();
const {paths:interests,slug:articles}=context.window.portfolio;
for(const entry of entries){
 const html=js(entry);
 if(entry==='demos.html'){
   assert.ok(html.includes('rel="canonical" href="'+base+'/demos"'));
   assert.ok(html.includes("media-src 'self'") && html.includes("script-src 'self'"));
   assert.ok(html.includes('preload="none" controls playsinline'));
   assert.ok(!html.includes('autoplay'));
   const keys=Array.from(html.matchAll(/data-film="([a-z]+)"/g),match=>match[1]);
   assert.equal(new Set(keys).size,6);
   const demos=vm.runInNewContext(js('demos.js').split('const find =')[0]+'\ndemos');
   assert.deepEqual(Array.from(demos,film=>film.id),keys);
   for(const film of demos){
     const root='public/films/'+film.id;
     assert.equal(fs.readFileSync(root+'.mp4').toString('ascii',4,8),'ftyp');
     assert.equal(fs.readFileSync(root+'.jpg').readUInt16BE(0),0xffd8);
     assert.ok(html.includes('href="#'+film.id+'"'));
     assert.equal(film.steps.length,3);
     verifyFile(film.link.slice(1)+'.html');
   }
   verifyFile('demos.css');verifyFile('demos.js');
   canonical.add(base+'/demos');
   continue;
 }
 assert.equal(html.includes("connect-src 'none'"),!live);
 assert.ok(!accented.test(html),entry);
 assert.ok(html.includes('>Resume</a>')&&html.includes('View resume, PDF in a new tab'));
 assert.ok(html.includes('data-panel="access"'));
 const path=entry==='index.html'?'/':'/'+entry.slice(0,-5);
 const parts=path.split('/').filter(Boolean);
 const area=Object.values(interests).includes(parts[0])?parts.shift():'';
 const key=parts.length===2?parts[1]:area||'profile';
 const url=base+(parts.length?'/'+parts.join('/'):path);
 canonical.add(url);
 const card='/cards/'+key+'.jpg';
 const buf=fs.readFileSync('public'+card);
 assert.equal(buf.readUInt16BE(0),0xffd8);
 assert.ok(html.includes('rel="canonical" href="'+url+'"'),entry);
 assert.ok(html.includes('name="portfolio-entry" content="'+path+'"'));
 assert.ok(html.includes('property="og:url" content="'+url+'"'));
 assert.ok(html.includes('property="og:image" content="'+base+card+'"'));
 assert.ok(html.includes('name="twitter:image" content="'+base+card+'"'));
 assert.ok(html.includes('Content-Security-Policy')&&html.includes("script-src 'self'")&&html.includes("form-action 'none'"));
 assert.ok(!/unsafe-inline|unsafe-eval|javascript:|<script[^>]*>[^<]+<\/script>/.test(html));
 assert.ok(!/check-connection|diagnostic\.js|\/qa\.html|localhost/.test(html));
 pictures.add(card);
}
assert.equal(pictures.size,18);assert.equal(canonical.size,25);
for(const url of canonical)assert.ok(js('sitemap.xml').includes('<loc>'+url+'</loc>'));
if(live){
 assert.ok(fs.readFileSync('public/assets/Govind_Aggarwal_Resume.pdf').subarray(0,5).equals(Buffer.from('%PDF-')));
 assert.ok(fs.readFileSync('public/assets/govind-aggarwal.jpg').readUInt16BE(0)===0xffd8);
 assert.ok(js('_redirects').startsWith('/resume /assets/Govind_Aggarwal_Resume.pdf 200'));
 const endpoint=js('enquiry.js').match(/const ENDPOINT = '([^']+)';/)[1];
 assert.ok(shell.includes('connect-src '+endpoint+' https://script.googleusercontent.com;'));
}
// Check legacy links and make sure a refresh from a nested URL resolves on its own.
const redirects=new Map();
for(const rule of js('_redirects').trim().split('\n')){
 const [from,to,status]=rule.split(' ');
 assert.ok(!redirects.has(from),'Duplicate rule '+from);
 assert.ok(['200','301','302'].includes(status));
 redirects.set(from,to);
}
for(const article of Object.values(articles))for(const end of ['','.html'])
 assert.equal(redirects.get('/work/'+article+end),'/projects/'+article);
for(const interest of Object.values(interests).filter(Boolean))for(const end of ['','.html'])
 assert.equal(redirects.get('/focus/'+interest+end),'/'+interest);
for(const start of redirects.keys()){
 const seen=new Set();
 let target=start;
 while(redirects.has(target)){
  assert.ok(!seen.has(target),'Redirect cycle at '+target);
  seen.add(target);target=redirects.get(target);
 }
 if(!live&&target===base+'/resume')continue;
 assert.ok(target.startsWith('/')&&!target.startsWith('//'));
 verifyFile(target==='/'?'index.html':target.slice(1)+(target.includes('.')?'':'.html'));
}
for(const file of [...entries,'404.html']){
 for(const [,link] of js(file).matchAll(/(?:href|src|poster)="([^"]+)"/g)){
  if(link.startsWith('#')||link.startsWith('mailto:')||link.startsWith('https://'))continue;
  assert.ok(link.startsWith('/')&&!link.startsWith('//'),file+' has a relative asset '+link);
 }
}
assert.ok(js('_headers').includes("frame-ancestors 'none'"));
assert.ok(js('_headers').includes('X-Content-Type-Options: nosniff'));
assert.ok(js('robots.txt').includes('Sitemap: '+base+'/sitemap.xml'));
async function testAttachmentFilter(){
 const form=js('enquiry.js');
 const fileOK=vm.runInNewContext('(()=>{'+form.slice(form.indexOf('const formats='),form.indexOf('function forget()'))+'return fileOK})()');
 const file=(name,type,bytes)=>({name,type,size:bytes.length,slice:(a,b)=>new Blob([Uint8Array.from(bytes.slice(a,b))])});
 const pdf=Array.from(Buffer.from('%PDF-1.7\n')).concat([10]);
 const jpg=[255,216,255,224,0,16,74,70,73,70,0];
 const png=[137,80,78,71,13,10,26,10,0,0,0,13];
 for(const [name,type,bytes] of [['brief.PDF','application/pdf',pdf],['scan.jpeg','image/jpeg',jpg],['scan.PNG','image/png',png]]){
  assert.equal(await fileOK(file(name,type,bytes)),true);
  assert.equal(await fileOK(file(name,type,[0,...bytes])),false);
  assert.equal(await fileOK(file(name+'.txt',type,bytes)),false);
  assert.equal(await fileOK(file(name,'text/plain',bytes)),false);
  assert.equal(await fileOK(file(name,type,bytes.slice(0,4))),false);
 }
}
testAttachmentFilter().then(()=>console.log({renderChecks:n,pages:entries.length,canonical:canonical.size,images:imgs.size,movies:movies.size,links:external.size,paths:routes.size,redirects:redirects.size,socialCards:pictures.size,fileChecks:15})).catch(err=>{console.error(err);process.exitCode=1});
