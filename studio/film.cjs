'use strict';
// Product walkthroughs. Capture the app running on loopback and encode the
// resulting frames with a consistent caption band. Never capture audio.
const {chromium}=require('playwright-core');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const fs=require('node:fs');
const key=process.env.FILM;
const spec={
  cuesg:["CUESG", "SYNTHETIC DATA", "#61e4b5"],
  questions:["COMMUNITY Q&A","SAMPLE QUESTIONS","#ffab65"],
  qualiflow:["QUALIFLOW AI","LOCAL DEMO","#88baff"],
  santoryu:["SANTORYU","ASK GOVIND","#75ebb3"],
  matcher:["RESUME MATCHER","SAMPLE RESPONSE","#f5a5ac"],
  portfolio:["PROFESSIONAL PORTFOLIO","NETWORK RESEARCH","#acbfff"]
}[key];
const W=1536,H=864,FPS=24,view={width:1280,height:624};
const canvas=createCanvas(W,H), ctx=canvas.getContext('2d');
const samples=createCanvas(920,6*259), gallery=samples.getContext('2d');
const delay=ms=>new Promise(done=>setTimeout(done,ms));
const total=key==='cuesg'||key==='matcher'?5:4;
let browser,p,video,exited,frame=0,chapter=0,caption='',origin;
const interactions=[];
const shot=async()=>loadImage(await p.screenshot({type:'png',caret:'hide',style:'*, *::before, *::after {cursor:none !important}',timeout:12000}));
function label(title){
  if(chapter)gallery.drawImage(canvas,460,(chapter-1)*259,460,259);
  chapter++;
  caption=title;
  if(ctx.measureText(title).width>1445) throw Error('Long caption');
  console.log('Scene',chapter,title);
}
function encode(){
  video=spawn(process.env.FFMPEG,['-loglevel','error','-f','rawvideo','-pixel_format','rgba','-video_size',W+'x'+H,'-framerate',String(FPS),'-i','pipe:0','-an','-c:v','libx264','-threads','3','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','-metadata','title='+spec[0]+' | Govind Aggarwal','out/'+key+'.mp4'],{stdio:['pipe','ignore','inherit']});
  exited=once(video,'close');
}
function draw(img){
  ctx.drawImage(img,0,0,W,748);
  ctx.fillStyle='#111821';ctx.fillRect(0,748,W,116);
  ctx.fillStyle='#364353';ctx.fillRect(0,748,W,2);
  ctx.fillStyle=spec[2];ctx.fillRect(0,748,Math.round(W*chapter/total),3);
  ctx.textAlign='left';ctx.font='bold 19px "DejaVu Sans Mono"';
  ctx.fillText(spec[0]+'   /   '+spec[1],38,790);
  ctx.textAlign='right';ctx.fillStyle='#ccdae7';ctx.fillText('GOVIND AGGARWAL    •    0'+chapter+' / 0'+total,W-38,790);
  ctx.textAlign='left';ctx.font='bold 30px "DejaVu Sans"';ctx.fillStyle='#fcfcfd';
  if(ctx.measureText(caption).width>W-76)throw Error('Caption does not fit');
  ctx.fillText(caption,36,835);
  return canvas.data();
}
async function flush(buf,count=1){
  for(let j=0;j<count;j++){if(!video.stdin.write(buf))await once(video.stdin,'drain');frame++}
}
async function pause(seconds,proof=false){
  const img=await shot(); const buf=draw(img);
  if(proof){
    gallery.drawImage(canvas,0,(chapter-1)*259,460,259);
    if((key==='cuesg' ? chapter===2 : chapter===1))fs.writeFileSync('out/'+key+'.jpg',canvas.toBuffer('image/jpeg',91));
  }
  await flush(buf,Math.round(FPS*seconds));
}
async function live(seconds){
  const goal=Math.round(seconds*FPS);
  for(let i=0;i<goal;i+=2){await flush(draw(await shot()),2)}
}
const button=label=>p.getByRole('button',{name:label}).first();
async function pos(loc){
  await loc.waitFor({state:'visible'});
  const b=await loc.boundingBox();
  return {x:b.x+b.width/2,y:b.y+b.height/2};
}
async function align(loc,top=100){
  await loc.waitFor({state:'visible'});
  await loc.evaluate((el,top)=>{
    let box=el.parentElement;
    while(box && !(box.scrollHeight>box.clientHeight+5 && /(auto|scroll)/.test(getComputedStyle(box).overflowY)))box=box.parentElement;
    const scroll=box||document.scrollingElement;
    scroll.scrollBy({top:el.getBoundingClientRect().top-top,behavior:'instant'});
  },top);

  await delay(480);
}
async function aim(loc,press=true){
  let target=await pos(loc);
  if(target.y<10||target.y>597){await align(loc,300);target=await pos(loc)}
  if(target.y<0||target.y>624||target.x<0||target.x>1280) throw Error('Target out of frame '+JSON.stringify(target));
  // Preserve the original timing. Only the application and caption are recorded.
  const first=frame;
  await flush(draw(await shot()),17);
  await loc.hover();await delay(160);
  await flush(draw(await shot()),press?13:6);
  interactions.push({first,last:frame-1,x:Math.round(target.x*1.2),y:Math.round(target.y*1.2)});
  if(press){
    await loc.click();await p.mouse.move(1268,610);await delay(380);
  }
}
async function scene(title,seconds=2.7){label(title);await pause(seconds,true)}
async function screenshotProof(){
  gallery.drawImage(canvas,460,(chapter-1)*259,460,259);
}
async function finish(){
  if(chapter!==total)throw Error("Unexpected scene count");
  video.stdin.end();const [code]=await exited;if(code)throw Error('Encoding failed');
  const bytes=fs.statSync('out/'+key+'.mp4').size;
  if(bytes<50000||bytes>15000000||frame/FPS<12)throw Error('Unexpected video size or duration');
  console.log("DELIVERY",key,frame/FPS,bytes);
  console.log("INTERACTIONS",key,JSON.stringify(interactions));
  // Decode the final frame before each action and inspect its target area.
  const inspect=createCanvas(430,interactions.length*134), ix=inspect.getContext('2d');
  const {execFileSync}=require('node:child_process');
  for(const [i,a] of interactions.entries()){
    const x=Math.max(0,Math.min(W-430,a.x-215)),y=Math.max(0,Math.min(748-132,a.y-66));
    const source=execFileSync(process.env.FFMPEG,['-loglevel','error','-i','out/'+key+'.mp4','-vf','select=eq(n\\,'+a.last+'),crop=430:132:'+x+':'+y,'-frames:v','1','-f','image2pipe','-c:v','png','pipe:1']);
    ix.drawImage(await loadImage(source),0,i*134);
  }
  const proof=inspect.toBuffer('image/jpeg',93).toString('base64');
  for(let k=0;k<proof.length;k+=4300)console.log('TARGET '+proof.slice(k,k+4300));
  const board=createCanvas(920,chapter*259);
  board.getContext('2d').drawImage(samples,0,0);
  const jpg=board.toBuffer('image/jpeg',79).toString('base64');
  for(let k=0;k<jpg.length;k+=4300)console.log('SHEET '+jpg.slice(k,k+4300));
}
async function open(url){
  const res=await p.goto(origin+url,{waitUntil:'domcontentloaded'});
  if(!res.ok())throw Error('Route returned '+res.status());
  await p.evaluate(()=>document.fonts.ready);
  await delay(700);
}
async function main(){
  browser=await chromium.launch({executablePath:process.env.CHROME,args:['--mute-audio','--no-first-run']});
  const context=await browser.newContext({viewport:view,deviceScaleFactor:1.2,reducedMotion:'reduce',locale:'en-US',timezoneId:'Asia/Kolkata'});
  p=await context.newPage();
  p.setDefaultTimeout(18000);
  origin=key==='qualiflow'?'http://localhost:5173':'http://127.0.0.1:4173';
  await p.route('**/*',async r=>{
    const u=new URL(r.request().url());
    if(['data:','blob:'].includes(u.protocol))return r.continue();
    if(!['localhost','127.0.0.1'].includes(u.hostname)||r.request().resourceType()==='media')return r.abort();
    if (key==='questions'&&u.pathname.startsWith('/api/')) return r.fulfill({json:u.pathname.endsWith('questions/get')?data:[]});
    return r.continue();
  });
  p.on('pageerror',e=>console.log("Browser error",e.message.slice(0,100)));
  encode();
  await stories[key]();
  await screenshotProof();await finish();
}
const data=[
 ['How do I keep a search term in a React URL?','I want the results to survive a refresh and let me share the filtered page.',['react','javascript'],'Use the URLSearchParams API to read the query string. Update the URL when the form is submitted, then read it again when the page loads.'],
 ['How do I group monthly totals in SQL?','I am comparing this month with last month.',['sql','reporting']],
 ['When should I use a Python generator?','I need to process a large CSV one record at a time.',['python','csv']],
 ['How does CSS grid handle narrow screens?','I want cards to wrap without hard-coded breakpoints.',['css','layout']]
].map(([questionTitle,questionBody,questionTags,a],i)=>({
  _id:String(i+11).padStart(24,'0'),questionTitle,questionBody,questionTags,
  userPosted:['Sample user','Demo user','Sample user','Demo user'][i], userId:'demo'+i,
  askedOn:new Date(Date.now()-(i+1)*3600000).toISOString(), upVote:['sample-a','sample-b'],downVote:[],
  noOfAnswers:a?1:0, answer:a?[{_id:'answer1',answerBody:a,userAnswered:'Demo user',userId:'sample',answeredOn:new Date(Date.now()-1200000).toISOString()}]:[]
}));
const stories={
  async cuesg(){
    await open('/');
    const load=button(/Load Demo Data/);
    await load.waitFor();
    await delay(2300);
    await align(load,462);
    await align(load,462);
    const loadPos=await pos(load), heroPos=await pos(p.locator('.hero-title').first());
    console.log('Framing',loadPos,heroPos);
    if(loadPos.y>552||heroPos.y<24)throw Error('Opening frame not aligned');
    await scene('Load 24 months of sample data from eight buildings.');
    await aim(load);
    const metrics=p.locator('.metric-card').first();
    await metrics.waitFor({timeout:65000});
    await p.getByRole('tab',{name:/Anomaly Console/}).first().waitFor({timeout:65000});
    await align(metrics,24);
    await p.locator('[data-testid="stPlotlyChart"] .main-svg').first().waitFor();
    await delay(3100);
    const painted=await p.locator('[data-testid="stPlotlyChart"] svg.main-svg:visible').count();
    if(painted<2)throw Error('Waiting for the monthly chart');
    await scene('Compare the three emissions scopes with monthly energy use.',4.1);
    const anomalies=p.getByRole('tab',{name:/Anomaly Console/}).first();
    await align(anomalies,82);
    await scene('Open the anomaly console to investigate unusual readings.',1.65);
    await aim(anomalies);
    await align(anomalies,47);await delay(1200);
    await scene('Review flagged records before preparing the report.',3.9);
    const report=button(/Prepare report/);
    await align(report,360);await pause(.9);
    await aim(report);
    const pdf=button(/Download PDF/);
    await pdf.waitFor({timeout:90000});await align(pdf,345);
    await scene('The dashboard generates a PDF report and a Markdown copy.',3.4);
  },
  async questions(){
    await open('/');
    const search=p.getByRole('searchbox');
    await p.locator('.question-title-link').first().waitFor();
    await scene('Start with four questions from a sample community.');
    await aim(search);
    for(const c of 'javascript'){await search.pressSequentially(c);await pause(.117)}
    await scene('Search for a tag even when it is missing from the title.',1.7);
    await search.press('Enter');
    await p.waitForURL(/Questions.*javascript/);
    await delay(490);
    const title=p.locator('.question-title-link').first();
    if(await p.locator('.question-title-link').count()!==1)throw Error('Filtered list should have one match');
    await scene('Only one question matches. The search is saved in its URL.',2.6);
    await aim(title);
    const answer=p.getByText(/Use the URLSearchParams API/).first();
    await answer.waitFor();
    await align(answer,392);
    await scene('Open the thread to see the question, tags and answer.',4.1);
  },
  async qualiflow(){
    await open('/login');
    await button(/Fill in the demo account/i).click();
    await button(/^Sign in$/i).click();
    await p.waitForURL('**/dashboard');
    await open('/complaints/new');
    const input=p.getByPlaceholder(/Paste complaint text/);
    await input.fill('Product: Example tablets 500 mg\nBatch: QC-2407\nQuantity affected: 12 boxes\nThe distributor found damaged packaging. Please check the seals.');
    const extract=button(/Extract pasted complaint/);
    await align(extract,370);
    await scene('Start with a sample complaint about damaged packaging.',3);
    const response=p.waitForResponse(r=>r.url().endsWith('/extract')&&r.request().method()==='POST');
    await aim(extract);
    if(!(await response).ok())throw Error('Extraction failed');
    await delay(800);
    const batch=p.getByText(/Batch \/ Lot Number/).first();await align(batch,285);
    await scene('Check the proposed product and batch details against the source.',3.5);
    const notes=p.getByPlaceholder(/Optional quality-team notes/);
    await align(notes,256);
    await aim(notes);
    for(const c of ['Check ', 'the seals ', 'on batch ', 'QC-2407.']){await notes.pressSequentially(c);await pause(.34)}
    await scene('A reviewer adds a note before saving the record.',2.2);
    const save=button(/Save complaint/i);
    await aim(save);
    await p.waitForURL(/\/complaints\/(?!new)[^/]+$/);
    const timeline=p.getByText('Timeline',{exact:true}).first();
    await align(timeline,165);await delay(650);
    await scene('The timeline records the intake and review history.',4);
  },
  async santoryu(){
    await p.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true}}));
    await open('/projects');
    const ask=button(/Ask Govind/);
    await ask.waitFor();
    await aimAfterScene();
    async function aimAfterScene(){
      await scene('Open Ask Govind from the projects chapter.',2.6);
      await aim(ask);
    }
    const choice=button(/^Internships$/i);
    await choice.waitFor();
    await scene('Choose a topic or type a question about my work.',2.9);
    await aim(choice);
    await scene('The first answer connects my web and AI internships.',3.6);
    await aim(button(/^Second internship$/i));
    await scene('A follow-up explains the work I did at Green Computing Foundation.',4);
  },
  async matcher(){
    await open('/');
    const file=p.locator('input[type=file]');
    await file.first().waitFor({state:'attached'});
    await scene('Compare a sample analyst role with a fictional resume.',2.9);
    await file.nth(0).setInputFiles('Analyst role.pdf');await delay(800);
    await scene('The job description asks for SQL, Excel and Power BI.',2.4);
    await file.nth(1).setInputFiles('Sample resume.pdf');await delay(1000);
    const consent=p.getByText(/I have permission to share/).first();
    await align(consent,408);
    await scene('This walkthrough uses a local response and sends no files to Groq.',2.7);
    await aim(consent);
    const compare=button(/^Compare resumes$/i);
    await aim(compare);
    const evidence=p.getByText('Evidence in the resume',{exact:true}).first();
    await align(evidence,324);
    await scene('Check the sample scores against the evidence in the document.',3.1);
    await align(p.getByText(/Which dashboard tools have you used to present/).first(),480);
    await scene('Power BI is unverified. Ask about dashboard experience.',3.4);
  },
  async portfolio(){
    await open('/projects/wireless-networks.html');
    const diagram=p.locator('.diagram').first();
    await align(diagram,71);
    const independent=p.locator('[data-scheme="0"]');
    await independent.click();
    await p.mouse.move(1204,480);
    await align(diagram,49);
    const play=p.locator('[data-act=simulation]');
    if(/play|resume/i.test(await play.innerText()))await play.click();
    await scene('See how sensors share one relay in the network illustration.',1.9);
    await live(1.5);
    const slider=p.locator('#nodes');
    await aim(slider,false);
    for(let j=0;j<4;j++){await slider.press('ArrowRight');await live(.28)}

    await scene('Add more sensors to put pressure on the shared channel.',1.7);
    await live(.95);
    await aim(p.locator('[data-scheme="1"]'));
    if(await p.locator('[data-scheme="1"]').getAttribute('aria-pressed')!=="true")throw Error('Strategy did not change');
    await scene('Switch to cooperation so the sensors take turns.',1.7);
    await live(1.7);
    const result=p.locator('#comparison');
    await align(result,125);
    await result.getByText(/fairness/i).first().click();
    await delay(600);
    if(!(await result.innerText()).includes('0.79'))throw Error('Fairness view missing');
    await scene('In the research simulations, fairness rose from 0.61 to 0.79.',4.4);
  }
};
main().catch(async error=>{
 console.log('CAPTURE_FAILED',error.stack?.slice(0,1100));
 if(p)console.log('SCREEN',(await p.locator('body').innerText().catch(()=>'' )).slice(0,640));
 video?.kill();process.exitCode=1;
}).finally(async()=>{await browser?.close()});
