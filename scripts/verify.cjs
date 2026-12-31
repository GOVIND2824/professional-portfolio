const assert=require('assert/strict'),fs=require('fs'),vm=require('vm');
const js=file=>fs.readFileSync('dist/'+file,'utf8');
const code=js("portfolio.js"),shell=js("index.html"), css=js("style.css"),imgs=new Set(),movies=new Set(),routes=new Set(),external=new Set();
let n=0;
const verifyFile=path=>{assert.ok(fs.existsSync('dist/'+path),path);if(path.endsWith('.webp'))imgs.add(path);if(path.endsWith('.mp4'))movies.add(path)};
const check=html=>{
 n++;assert.ok(!(/undefined|\bNaN\b|\[object Object\]|\bTODO\b|\bLorem\b/.test(html)),html.slice(0,150));
 const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);
 for(const [,path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if(path.startsWith('#')){if(/^#[A-Z]/.test(path))assert.ok(shell.includes('id="'+path.slice(1)+'"'),path);else routes.add(path)}
  else if(path.startsWith("https:")||path.startsWith('mailto:'))external.add(path);
  else verifyFile(path);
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
assert.ok(trafficControls().includes('<label for="nodes">Sensors</label>'));
assert.ok(trafficControls().includes('<label for="rate">Packets per sensor per second</label>'));
location.search='?ignored=private';
location.hash='#bogus';
assert.equal(shareAddress(),'https://portfolio.example/');
for(night of [false,true])for(focusArea of Object.keys(areas)){
  for(section of Object.keys(nav)){
    for(const render of Object.values(panels))check(render()[1]);
    location.hash=route();assert.equal(parseLocation().join(),[focusArea,section,''].join());
    check(({home:overview,projects,experience,research,skills:skillList,about,contact:contactPage})[section]());
  }
  section='home';
  assert.equal(shareAddress(),'https://portfolio.example/'+(focusArea==='all'?'':'focus/'+paths[focusArea]+'.html'));
  assert.ok(!recruiterSummary().includes('ignored=private'));
  for(selected=0;selected<3;selected++)for(inspect of [false,true])check(overview());
  inspect=false;selected=0;
  assert.equal(sortedProjects().length,9);
  section='home';
  if(focusArea!=='all')check(overview());
  for(section of ['projects','experience','skills'])for(article of order){
    location.hash=projectUrl(article);
    assert.equal(shareAddress().split('#')[0],'https://portfolio.example/work/'+slug[article]+'.html');
    assert.equal(parseLocation().join(),[focusArea,section,article].join());check(caseStudy(article))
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
const entries=['index.html',...['work','focus'].flatMap(dir=>fs.readdirSync('dist/'+dir).map(file=>dir+'/'+file))];
assert.equal(entries.length,18);
assert.ok(js('enquiry.js').includes("const ENDPOINT = '';"));
const pictures=new Set();
for(const entry of entries){
 const html=js(entry);
 assert.ok(html.includes("connect-src 'none'"));
 assert.ok(!accented.test(html),entry);
 assert.ok(html.includes('>Resume</a>')&&html.includes('View resume, PDF in a new tab'));
 assert.ok(html.includes('data-panel="access"'));
 const [dir,stem]=entry.split('/');
 const key=stem?stem.replace('.html',''):'profile';
 const url=base+'/'+(stem?entry:'');
 const hash=stem?'#'+(dir==='work'?'projects/':'')+key:'#overview';
 const card='/cards/'+key+'.jpg';
 const buf=fs.readFileSync('dist'+card);
 assert.equal(buf.readUInt16BE(0),0xffd8);
 assert.ok(html.includes('rel="canonical" href="'+url+'"'));
 assert.ok(html.includes('name="portfolio-entry" content="'+hash+'"'));
 assert.ok(html.includes('property="og:url" content="'+url+'"'));
 assert.ok(html.includes('property="og:image" content="'+base+card+'"'));
 assert.ok(html.includes('name="twitter:image" content="'+base+card+'"'));
 assert.ok(html.includes('Content-Security-Policy')&&html.includes("script-src 'self'")&&html.includes("form-action 'none'"));
 assert.ok(!/unsafe-inline|unsafe-eval|javascript:|<script[^>]*>[^<]+<\/script>/.test(html));
 assert.ok(!/check-connection|diagnostic\.js|\/qa\.html|localhost/.test(html));
 pictures.add(card);
}
assert.equal(pictures.size,18);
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
testAttachmentFilter().then(()=>console.log({renderChecks:n,images:imgs.size,movies:movies.size,links:external.size,paths:routes.size,socialCards:pictures.size,fileChecks:15})).catch(err=>{console.error(err);process.exitCode=1});
