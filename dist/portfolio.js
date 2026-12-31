(function(){

'use strict';
const {work,nav,areas,jobs,skills,cases,order,energy,exhibits}=window.portfolio;
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const content=$('#content'), view=$('#view'), picker=$('#picker'), choices=$('#interests'), choose=$('#choose');
const heading=$('#heading'), backrow=$('#backrow'), menu=$('#menu'), sidebar=$('#sidebar');
const reduce=matchMedia('(prefers-reduced-motion: reduce)'), phone=matchMedia('(max-width: 700px)');
const {slug,paths}=window.portfolio;
const labels={all:'Computer Science & Mathematics',code:'Software development',ai:'Artificial intelligence & machine learning',data:'Data analytics & visualisation',design:'User interface & experience design',security:'Cybersecurity & application security',net:'Computer networks & research',test:'Software testing & quality assurance',math:'Applied mathematics & research'};
const links={energy:'https://github.com/GOVIND2824/cuesg',quality:'https://github.com/GOVIND2824/QualiFlow-AI',matcher:'https://github.com/GOVIND2824/ai-resume-screener',community:'https://govindstack-overflow-clone.netlify.app/',portfolio:'https://govind-aggarwal.vercel.app/'};
const contact={live:'https://govind-aggarwal.pages.dev/contact',email:window.profileSettings.email||'',github:'https://github.com/GOVIND2824',linkedin:'https://www.linkedin.com/in/govind-aggarwal-25a237288/'};
const keyOf=k=>({docs:'energy',app:'energy',lines:'network',qa:'matcher'})[k]||k;
const unique=a=>[...new Set(a)];
const icon=i=>`<svg class="icon" aria-hidden="true"><use href="#${i}"></use></svg>`;
const outside='target="_blank" rel="noopener noreferrer"';
const external=(url,label,cls='plain')=>`<a href="${url}" ${outside} class="${cls}">${label}${icon('ExternalLink')}</a>`;
const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
let section='home',focusArea='all',article='',origin='home',selected=0,inspect=false;
let followSystem=true;
try{followSystem=!localStorage.getItem('govind.motion')}catch{}
let reduced=followSystem?reduce.matches:document.documentElement.dataset.motion==='reduce';
let night=document.documentElement.dataset.theme==='dark',pause=reduced,simPause=reduced;
let activeMedia=null,observeMedia=null,visible=true,swipe=null,pauseBlocked=false;
let resultsView=0,energyView=0,emailView=0,periods=[2,1],coop=true,simFrame=0;
let previousPage='',shareTimer=0,roleOpen=new Set(),detailsOpen=new Set();
const theme=()=>night?'dark':'light';
const picture=(k,small=false)=>`/assets/${theme()}/${keyOf(k)}${small?'-small':''}.webp`;
const featured=()=>areas[focusArea][1];
const sortedProjects=()=>unique([...featured().map(keyOf),...order]);
const announce=text=>{$('#notice').textContent=text};
function route(which=section,project='',f=focusArea){
  // Only known sections, interests and projects contribute to a shareable path.
  return '/'+[paths[f],project?'projects':which==='home'?'':which,project?slug[keyOf(project)]:''].filter(Boolean).join('/');
}
function parseLocation(){
  const legacy=location.hash?.slice(1);
  const path=legacy&&/^[a-z0-9/-]{1,128}$/.test(legacy)&&legacy!=='content'?legacy:location.pathname;
  const parts=(path||'/').replace(/\.html$/,'').split('/').filter(Boolean);
  if(parts[0]==='work')parts[0]='projects';
  if(parts[0]==='focus')parts.shift();
  const f=Object.keys(paths).find(k=>paths[k]&&paths[k]===parts[0])||'all';
  if(f!=='all')parts.shift();
  const s=Object.keys(nav).includes(parts[0])?parts[0]:'home';
  const a=order.find(k=>slug[k]===parts[1])||'';
  return [f,a?'projects':s,a];
}
function projectUrl(k){return route('projects',keyOf(k))}
function updateChrome(){
  document.documentElement.dataset.theme=theme();
  $('meta[name=theme-color]').content=night?'#101c2b':'#f8fafb';
  $('#theme').innerHTML=icon(night?'Sun':'Moon')+(night?'Light mode':'Dark mode');
  $('#field').textContent=labels[focusArea];
  $$('[data-page]').forEach(a=>{
    a.href=route(a.dataset.page);
    if(a.closest('nav')&&a.dataset.page===section)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  const name=article?work[article].title:section==='home'?'Selected work':section==='contact'?'Get in touch':nav[section];
  document.title=(section==='home'&&focusArea==='all'&&!article?'Govind Aggarwal | Computer Science & Mathematics':name+' | Govind Aggarwal'+(focusArea==='all'?'':' · '+areas[focusArea][0]));
  heading.hidden=!!article;heading.textContent=name;
  picker.hidden=!!article||!['home','projects','experience','skills'].includes(section);
  choose.classList.toggle('chosen',focusArea!=='all');
  $('span',choose).textContent=focusArea==='all'?'Explore by interest':areas[focusArea][0];
  choose.setAttribute('aria-label',focusArea==='all'?'Explore by interest':`Explore by interest, ${areas[focusArea][0]}`);
  choices.innerHTML=Object.entries(areas).map(([k,[label]])=>`<a href="${route(section,'',k)}" data-interest="${k}" ${k===focusArea?'aria-current="true"':''}>${label}${k===focusArea?icon('Check'):''}</a>`).join('');
  $('#count').hidden=!!article||section!=='home';
  backrow.hidden=!article;
  $('#toolbar').classList.toggle('detail-toolbar',!!article);
  if(article){
    const back=origin==='home'?'Selected work':nav[origin];
    backrow.innerHTML=`<a class="quiet-link" href="${route(origin)}" data-return>${icon('ChevronLeft')}Back to ${back}</a>`+
      (cases[article]?`<nav aria-label="Other case studies">${['energy','quality','network'].map(k=>`<a href="${projectUrl(k)}" data-study ${k===article?'aria-current="page"':''}>${exhibits[k][0]}</a>`).join('')}</nav>`:'');
  }else backrow.innerHTML='';
  $('#share').hidden=false;
  const status=$('.status-link');
  status.hidden=article!==''||section!=='home';
  status.textContent=settings.available?'Open to work':'Availability';
  status.dataset.available=String(settings.available);
  status.setAttribute('aria-label',status.textContent+' · View availability');
  updatePreferences();
  $('#share input').hidden=true;
  $('.backtop').hidden=!(article||['experience','research','projects','skills','about'].includes(section));
  resetShare();
}
function setMenu(open){
  sidebar.classList.toggle('shown',open);
  menu.setAttribute('aria-expanded',String(open));menu.innerHTML=icon(open?'X':'Menu')+(open?'Close':'Menu');
  if(open)setPicker(false);
}
function setPicker(open){
  choices.hidden=!open;choose.setAttribute('aria-expanded',String(open));
  if(open)setMenu(false);
}

// All sample inputs are local and fictional. No file picker or external data service.
let comparisonJob=0,sampleCV=0,scenario=0,classified=false,decision='',nodes=6,rate=3;
const settings=window.profileSettings;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sampleProfiles=[
 ['Analyst','Built a Power BI report from SQL queries. Cleaned records with Python and Excel.',['SQL','Python','Power BI','Excel']],
 ['Developer','Built a React client in JavaScript, connected it to REST APIs and stored records in MongoDB.',['React','JavaScript','REST APIs','MongoDB']],
 ['ML intern','Used Python, SQL and pandas to prepare data and evaluate a scikit-learn model.',['Python','SQL','pandas','scikit-learn']]
];
const briefs=[
 ['Data analyst','Create weekly reports from sales records and automate quality checks.',['Python','SQL','Excel','Power BI','pandas']],
 ['Web developer','Create a typed web interface for a searchable help centre.',['React','JavaScript','TypeScript','REST APIs','MongoDB']],
 ['ML intern','Prepare datasets, train a baseline and track the work in Git.',['Python','pandas','SQL','scikit-learn','Git']]
];
function listControl(label,id,items,index){
 return `<label class="field-label">${label}<select id="${id}">${items.map(([item],i)=>`<option value="${i}" ${index===i?'selected':''}>${item}</option>`).join('')}</select></label>`;
}
function matcher(){
 const cv=sampleProfiles[sampleCV],job=briefs[comparisonJob];
 const matched=job[2].filter(x=>cv[2].includes(x)),missing=job[2].filter(x=>!cv[2].includes(x));
 return `<figure class="chartbox" id="match-tool">
  <div class="figure-title"><h3>Compare skills</h3><span class="overline">Fictional profiles</span></div>
  <div class="split-samples">
    <div>${listControl('Sample resume','sample-cv',sampleProfiles,sampleCV)}<p>${cv[1]}</p></div>
    <div>${listControl('Job description','sample-job',briefs,comparisonJob)}<p>${job[1]} Required skills include ${job[2].join(', ')}.</p></div>
  </div>
  <div class="match-result" role="status">
    <div class="total"><b>${matched.length}<small> / ${job[2].length}</small></b>skills listed</div>
    <div><p><b>Matched</b> ${matched.join(', ')||'None'}</p><p><b>Not listed</b> ${missing.join(', ')||'None'}</p></div>
  </div>
  <figcaption>This example checks exact skill names. A missing term doesn’t tell us whether a candidate has that skill.</figcaption>
 </figure>`;
}
const samples=[
 ['Damaged tablets','We received a shipment from batch MTF240611. Three blister packs contained a total of 18 chipped tablets.','Product quality','Chipped tablets','The report identifies damage to the product. Check the batch and affected quantity with the reviewer.'],
 ['Outer carton','A delivery arrived with a torn outer carton. The inner packs and seals appear intact.','Packaging','Damaged outer carton','The damage described is limited to the shipping carton. Check the packaging record and confirm the condition of the contents.'],
 ['Late delivery','Our delivery arrived four days later than the date on the dispatch note. All items are present.','Distribution','Delivery delay','The complaint concerns delivery timing. Compare the dispatch note with the arrival record.']
];
function triage(){
 const ex=samples[scenario];
 return `<figure class="chartbox" id="triage">
 <div class="figure-title"><h3>Classify a complaint</h3><span class="overline">Sample workflow</span></div>
 ${listControl('Fictional complaint','sample-case',samples,scenario)}
 <blockquote>${ex[1]}</blockquote>
 ${!classified?`<button type="button" class="primary" data-review="show">Classify sample</button>`:
   `<div class="review" tabindex="-1"><span class="overline">Suggested category</span><h4>${ex[2]} · ${ex[3]}</h4><p>${ex[4]}</p>
   ${decision?`<p class="verdict">${decision}</p><button type="button" data-review="reset" class="plain">Review again</button>`:
   `<div class="row"><button type="button" data-review="accept" class="plain">${icon("Check")}Confirm category</button>
   <button type="button" class="plain" data-review="flag">Request another review</button></div>`}</div>`}
 <figcaption>These examples use preset classifications to demonstrate the review step. Your decisions stay in this tab.</figcaption></figure>`;
}
function energyReview(series,index,unit){
 const value=series[index],mean=series.reduce((s,n)=>s+n,0)/series.length,delta=Math.round((value/mean-1)*100);
 const source=series.indexOf(Math.max(...series))===index?(unit==='kWh'?91150.2:108.2):value;
 const fmt=n=>n.toLocaleString('en-IN',{maximumFractionDigits:1})+' '+unit;
 return `<div class="reading-stats">
  <div>Monthly average<strong>${fmt(mean)}</strong></div>
  <div>${months[index]} vs average<strong>${delta>0?'+':''}${delta}%</strong></div>
  <div>Source check<strong>${source===value?'Matches record':'Review needed'}</strong></div>
 </div>
 <details class="source-bill" data-note="bill" ${detailsOpen.has('bill')?'open':''}>
  <summary>Compare with sample ${unit==='kWh'?'bill':'receipt'}${icon('ChevronDown')}</summary>
  <div><p>${months[index]} reported use <b>${fmt(value)}</b> · Source reading <b>${fmt(source)}</b></p>
  <p>${source===value?'These two values match. An unusual reading could still be genuine.':`The report exceeds the sample reading by ${fmt(value-source)}. Check the original record before accepting the entry.`}</p></div>
 </details>`;
}
function queueStats(){
 const arrival=nodes*rate,capacity=20,buffer=32;
 let queued=0,delivered=0,dropped=0;
 for(let second=0;second<10;second++){
   const demand=queued+arrival,delivery=Math.min(demand,capacity);
   delivered+=delivery;queued=Math.min(buffer,demand-delivery);dropped+=demand-delivery-queued;
 }
 return {arrival,queued,delivered,dropped,capacity,buffer};
}
function networkReadout(){
 const {arrival,queued,delivered,dropped,buffer}=queueStats();
 return `<div class="reading-stats"><div>Delivered<strong>${delivered} packets</strong></div>
   <div>Queued<strong>${queued} / ${buffer}</strong></div><div>Dropped<strong>${dropped} packets</strong></div></div>
   <p class="load-story">${arrival} packets arrive per second. ${dropped?'The buffer fills up. Reduce the sensor count or send fewer packets.':queued?'Traffic exceeds capacity. Extra packets wait in the buffer.':'The relay keeps up with traffic.'}</p>`;
}
function trafficControls(){
 return `<div class="tuning">
   <div><output aria-hidden="true" for="nodes">${nodes}</output><label for="nodes">Sensors</label><input type="range" min="2" max="12" step="1" id="nodes" value="${nodes}"></div>
   <div><output aria-hidden="true" for="rate">${rate}</output><label for="rate">Packets per sensor per second</label><input type="range" min="1" max="6" step="1" id="rate" value="${rate}"></div>
  </div>
  <div id="traffic-metrics" role="status" aria-atomic="true">${networkReadout()}</div>
  <p class="demo-note">This 10-second example uses a relay that handles 20 packets per second. The strategy changes who gets a turn. The measured study results appear separately below.</p>`;
}
function updateTraffic(){
 const n=$('#nodes'),r=$('#rate');if(!n||!r)return;
 nodes=Number(n.value);rate=Number(r.value);
 $('output[for=nodes]').textContent=nodes;$('output[for=rate]').textContent=rate;
 $('#traffic-metrics').innerHTML=networkReadout();startDiagram();
}
function sizePlots(){
 $$('[data-height]').forEach(el=>el.style.height=Number(el.dataset.height)+'%');
 $$('[data-width]').forEach(el=>el.style.width=Number(el.dataset.width)+'%');
}


const byArea={
 all:'Govind Aggarwal studied Computer Science and Mathematics at CHRIST University, Bengaluru. He built energy reporting tools at Green Computing Foundation and a full-stack Q&A app at NullClass EdTech. His Power BI dashboard won first place at DataQuest.',
 ai:'Govind Aggarwal worked on anomaly detection and bill verification during his AI internship at Green Computing Foundation. His projects include complaint triage with FastAPI and LangGraph and a resume matching tool built in Python.',
 data:'Govind Aggarwal won first place at DataQuest for a Power BI dashboard. At Green Computing Foundation, he built Streamlit views and used Python to check reported energy readings against scanned bills.',
 design:'Govind Aggarwal designs interfaces that help people verify information. His work includes energy dashboards, a source comparison tool for complaint reviewers and responsive invitation websites.',
 code:'Govind Aggarwal built a MERN Q&A application with ten Express routes and JWT authentication at NullClass EdTech. His work also includes Python APIs, Streamlit dashboards and a 3D portfolio.',
 security:'Govind Aggarwal implemented JWT authentication in a MERN application and used AES-GCM for personalised graduation pages. He studied Computer Science and Mathematics at CHRIST University, Bengaluru.',
 net:'Govind Aggarwal used Python, NetworkX and SimPy to study how wireless sensors share bandwidth. He compared throughput, buffer use and fairness under cooperative and independent strategies.',
 test:'Govind Aggarwal checked a matching tool across seven resumes and five evaluation fields. He also built checks to compare reported energy readings with scanned bills at Green Computing Foundation.',
 math:'Govind Aggarwal studied Computer Science and Mathematics at CHRIST University. He applied game theory and Jain’s fairness index to compare how wireless sensors shared bandwidth.'
};
const panel=$('#panel');
let panelOpener=null;
function statusText(){
  return settings.available?[settings.roles,settings.work,settings.relocation].join(' · '):'Currently unavailable for new roles';
}
function shareAddress(){
  return location.origin+route(section,article);
}
function contactBlurb(){
  return `<div class="open-block"><h3>${esc(settings.available?settings.roles:'Currently unavailable for new roles')}</h3><p>${esc(settings.location)}${settings.available?' · '+esc(settings.work)+' · '+esc(settings.relocation):''}</p></div>`;
}
function recruiterSummary(){
  return byArea[focusArea]+'\n\n'+statusText()+'\n'+shareAddress();
}
function resetShare(){
  clearTimeout(shareTimer);
  const b=$('#share [data-act=share]');
  b.innerHTML=icon('Link')+(article?'Copy project link':section!=='home'?'Copy page link':focusArea==='all'?'Copy portfolio link':`Copy ${areas[focusArea][0]} link`);
}
async function copy(button,mail=false){
  const brief=button.dataset.copy==='summary';
  const value=brief?recruiterSummary():mail?(contact.email||contact.live):shareAddress();

  try{
    await navigator.clipboard.writeText(value);
    const msg=mail?(contact.email?'Email copied':'Contact link copied'):brief?'Summary copied':'Link copied';
    if(brief){$('#panel-feedback').textContent=msg;return}
    if(!button.isConnected)return;
    button.innerHTML=icon('Check')+msg;announce(msg);
    clearTimeout(button.restoreCopy);
    button.restoreCopy=setTimeout(()=>{if(mail)button.innerHTML=icon('Copy')+(contact.email?'Copy email':'Copy contact link');else resetShare()},2000);
    if(!mail)shareTimer=button.restoreCopy;
  }catch{
    const control=brief?$('#brief-text'):mail?$('#copy-email'):$('#share input');
    control.hidden=false;control.value=value;control.focus();control.select();
    const msg='Select and copy the highlighted text.';
    if(brief)$('#panel-feedback').textContent=msg;else announce(msg);
  }
}
const askData=()=>[
 ['What roles are you open to?',statusText()+'. I’m based in '+settings.location+'.','Contact me',route('contact'),'available availability internship job hiring full time location open relocate remote work delhi'],
 ['What did you build at CUESG?','In a team of four, I worked on energy dashboards, anomaly detection and checking reported readings against scanned bills.','Explore CUESG',projectUrl('energy','projects'),'energy data analytics machine learning ai ml streamlit python green computing foundation bills'],
 ['Can I see your full-stack work?','At NullClass EdTech I built a Q&A application with React, ten Express routes, MongoDB and JWT sign-in. The case study links to the live site.','See the Q&A project',projectUrl('community','projects'),'developer javascript api software web stack overflow clone node nullclass code development coding'],
 ['Where have you interned?','I worked on CUESG as an AI intern at Green Computing Foundation and built a Q&A application as a web developer intern at NullClass EdTech.','Read my experience',route('experience'),'experience work history internships career internship'],
 ['How did you test the resume screener?','I compared seven resumes across five evaluation fields, checking the matches and gaps against the source documents.','Compare a sample resume',projectUrl('matcher','projects'),'testing qa quality assurance skill matching jd job description ai python'],
 ['How do you approach interface design?','I start with a task someone needs to finish. In QualiFlow AI I kept the source email beside each extracted field so a reviewer could find transcription errors.','Try the complaint workflow',projectUrl('quality','projects'),'ui ux design frontend qualiflow ai genai complaint complaints triage'],
 ['What did your research find?','In our simulations, the cooperative strategy shared bandwidth more evenly and reduced buffer use. It also delivered fewer packets per second.','Adjust the network',route('research'),'wireless network networks congestion mathematics math sensors research fairness throughput simpy game theory'],
 ['Where have you used application security?','I used JWT authentication in my Q&A app at NullClass. For Graduation Galaxy, I used AES-GCM to protect personalised graduation pages.','View the graduation project',projectUrl('galaxy','projects'),'cybersecurity cyber security encryption sign in authentication privacy'],
 ['What recognition have you received?','My Power BI dashboard won first place at DataQuest. My team also presented CUESG at MSME Idea Hackathon 6.0.','Read about my background',route('about'),'power bi analytics hackathon achievements award leadership'],
 ['Where did you study?','I studied Computer Science and Mathematics at CHRIST University in Bengaluru, from July 2023 to December 2026.','About me',route('about'),'education degree college university background bengaluru qualification'],
 ['Which tools do you use?','I use Python for data analysis and machine learning, React and Node.js for web development, and Power BI for visualisation. The skills page connects each area to a project.','See my skills',route('skills'),'tools skills stack programming languages technologies'],
 ['How can I get your resume?','You can download my one-page resume as a PDF. It covers my experience, projects, education and technical skills.','Download resume','https://govind-aggarwal.pages.dev/resume','cv pdf download resume get'],
 ['How can I contact you?','Use the contact form to share a job description, request an interview or ask about a project. You can choose where I should reply.','Open contact form',route('contact'),'email linkedin github opportunity connect message reach phone interview']
];
function matchingAnswers(query){
  const tokens=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)||[];
  const skip=new Set('how what when where who which you did are and can the your about do me to for in have has does is of tell with'.split(' '));
  const terms=unique(tokens(query).filter(w=>w.length>1&&!skip.has(w)));
  const items=askData().map(([q,a,label,path,tags])=>{
    const title=tokens(q),keywords=tokens(tags),answer=tokens(a);
    const words=[...title,...keywords,...answer];
    let hits=0,score=0;
    for(const word of terms){
      const points=title.includes(word)?4:keywords.includes(word)?3:answer.includes(word)?2:
        word.length>2&&words.some(token=>token.startsWith(word))?1:0;
      if(points){hits++;score+=points}
    }
    return {q,a,label,path,hits,score};
  }).filter(x=>!terms.length||x.hits).sort((a,b)=>b.hits-a.hits||b.score-a.score);
  return {items,filtered:terms.length>0};
}
function searchAnswers(){
  const {items,filtered}=matchingAnswers($('#ask-filter').value);
  $('#ask-results').innerHTML=items.map(({q,a,label,path},i)=>`<details ${i===0&&filtered?'open':''}><summary>${esc(q)}${icon('ChevronDown')}</summary><div><p>${esc(a)}</p><a class="plain" href="${path}" ${path.endsWith('/resume')?outside:''}>${esc(label)}</a></div></details>`).join('')||'<p class="no-results">I haven’t covered that topic here. You can ask me directly.</p>';
  $('#answer-count').textContent=items.length+(items.length===1?' answer':' answers');
}
const readingOptions=[
  ['larger','Larger text','Increase text size across the portfolio.'],
  ['contrast','Higher contrast','Use solid backgrounds and stronger text and borders.'],
  ['underline','Underline links','Make links easier to spot.'],
  ['motion','Reduce motion','Pause automatic playback and limit movement.']
];
const isEnabled=key=>key==='motion'?reduced:document.documentElement.dataset[key]==='on';
function accessPanel(){
  const rows=readingOptions.map(([key,title,note])=>`
    <label class="pref-row" for="pref-${key}">
      <span><strong id="opt-${key}">${title}</strong><span id="help-${key}">${note}</span></span>
      <input type="checkbox" role="switch" id="pref-${key}" aria-labelledby="opt-${key}" aria-describedby="help-${key}" data-reading="${key}" ${isEnabled(key)?'checked':''}>
    </label>`).join('');
  return ['Accessibility',`<div class="pref-list">
    <p>Changes apply immediately in this browser.</p>
    ${rows}
    <div class="pref-actions">
      <button type="button" class="plain" data-act="restore-reading">${icon('RotateCcw')}Reset settings</button>
      <button type="button" class="primary" data-close>Done</button>
    </div>
    <p class="pref-keys">Use Tab to move, Space to toggle and Esc to close.</p>
  </div>`];
}
const panels={
  access:accessPanel,
  availability:()=>['Availability',contactBlurb()+`<a href="${route('contact')}" class="primary">Get in touch</a>`],
  brief:()=>['Recruiter summary',`<p>A short introduction for sharing with your team.</p>
    <textarea readonly id="brief-text" rows="8" aria-label="Professional summary">${esc(recruiterSummary())}</textarea>
    <div class="row"><button type="button" class="primary" data-copy="summary">${icon('Copy')}Copy summary</button>
    <a href="https://govind-aggarwal.pages.dev/resume" target="_blank" rel="noopener noreferrer" class="plain">${icon('Download')}Download resume</a></div>`],
  ask:()=>['Ask Govind',`<p>Search my prepared answers. Your search stays in this browser.</p>
    <label class="ask-search">${icon('Search')}<input id="ask-filter" type="search" aria-label="Search prepared answers" placeholder="Try “internships” or “Power BI”" maxlength="100" autocomplete="off" spellcheck="false"></label>
    <div class="sr" id="answer-count" role="status"></div>
    <div id="ask-results"></div><a href="${route('contact')}" class="plain">Ask me directly</a>`],
  privacy:()=>['Privacy',`<h3>Browsing the portfolio</h3>
    <p>This site saves your theme, text size, contrast, link and motion preferences in this browser when local storage is available. The interactive examples use sample data. Searches in Ask Govind stay in your browser.</p>
    <h3>When you send an enquiry on the live site</h3>
    <p>Google Apps Script processes the details and files you submit. The full message goes to my Gmail account. I record the time, reference, subject category, organisation, role and follow-up details in a private Google Sheet.</p>
    <p>If you request a confirmation, the address you choose gets a short receipt. It contains no attachments or message text. Select “No response required” to skip email replies.</p>
    <h3>Abuse prevention</h3><p>The service uses a one-time form token and hashed address and request identifiers to limit repeat submissions. Old entries are cleared on a later submission after 24 hours.</p>
    <h3>Questions or removal</h3><p>Please avoid sensitive documents. To ask about your data or request removal, ${contact.email?`email <a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>`:`use <a href="${contact.live}">the live contact form</a>`} with your reference. External sites have their own privacy policies.</p>`]
};
function openPanel(name,source){
  if(!Object.hasOwn(panels,name))return;
  const [title,body]=panels[name]();
  panelOpener=phone.matches&&sidebar.contains(source)?menu:source;
  setMenu(false);setPicker(false);
  $('#panel-title').textContent=title;$('.panel-body').innerHTML=body;$('#panel-feedback').textContent='';
  if(name==='ask')searchAnswers();
  panel.showModal();panel.scrollTop=0;
  if(name==='ask'&&!phone.matches)$('#ask-filter').focus();
}
function updatePreferences(){
  document.documentElement.dataset.motion=reduced?'reduce':'allow';
  for(const field of $$('input[data-reading]',panel))field.checked=isEnabled(field.dataset.reading);
}
function savePreference(key,value){
  try{
    if(value===null)localStorage.removeItem('govind.'+key);
    else localStorage.setItem('govind.'+key,value);
    return true;
  }catch{return false}
}
function setMotion(value){
  reduced=value;
  pause=simPause=value;pauseBlocked=false;updatePreferences();updateMotion();
}
function applyReading(key,value){
  if(!readingOptions.some(([id])=>id===key))return;
  const root=document.documentElement;
  let saved;
  if(key==='motion'){
    followSystem=false;
    saved=savePreference(key,value?'reduce':'allow');
    setMotion(value);
  }else{
    if(value)root.dataset[key]='on';
    else delete root.dataset[key];
    saved=savePreference(key,value?'on':null);
    if($('#sensor-canvas'))startDiagram();
  }
  $('#panel-feedback').textContent=saved?'':'Your browser can apply this change only until you reload.';
}
function restoreReading(){
  let saved=true;
  for(const [key] of readingOptions){
    if(key!=='motion')delete document.documentElement.dataset[key];
    if(!savePreference(key,null))saved=false;
  }
  followSystem=true;
  setMotion(reduce.matches);
  $('#panel-feedback').textContent=saved?(reduce.matches?'Settings reset. Reduced motion follows your device.':'Accessibility settings reset.'):'Settings reset for this visit.';
}

function closeMedia(){
  if(observeMedia)observeMedia.disconnect();
  if(activeMedia){activeMedia.pause();activeMedia.removeAttribute('src');activeMedia.load();}
  activeMedia=null;observeMedia=null;visible=true;
  cancelAnimationFrame(simFrame);simFrame=0;
}
function playLabel(what,stopped){
  return `${icon(stopped?'Play':'Pause')}<span>${stopped?'Play':'Pause'}</span><span class="sr"> ${what}</span>`;
}
function updateMotion(){
  const v=activeMedia;
  if(v){
    const b=$('[data-act=motion]');
    if(b)b.innerHTML=playLabel('exhibit',pause||pauseBlocked);
    if(pause||document.hidden||!visible||pauseBlocked)v.pause();
    else v.play().catch(err=>{
      if(activeMedia===v&&err.name!=='AbortError'){
        pauseBlocked=true;updateMotion();
      }
    });
  }
  if($('#sensor-canvas'))startDiagram();
}
function setupFilm(){
  const v=$('.film video');if(!v)return;
  activeMedia=v;pauseBlocked=false;
  const btn=$('[data-act=motion]');
  v.muted=true;v.loop=true;v.playsInline=true;
  v.addEventListener('playing',()=>{if(activeMedia===v)v.classList.add('ready')});
  v.addEventListener('error',()=>{if(activeMedia===v){v.classList.remove('ready');btn.hidden=true}});
  if('IntersectionObserver' in window){
    observeMedia=new IntersectionObserver(entries=>{if(v===activeMedia){visible=entries[0].isIntersecting;updateMotion()}});
    observeMedia.observe(v);
  }
  updateMotion();
}
function film(k){
  return `<div class="film">
    <img src="${picture(k)}" fetchpriority="high" alt="${exhibits[k][4]}">
    <video muted loop playsinline ${pause?'preload="none"':'autoplay preload="auto"'} src="/assets/${theme()}/${k}.mp4" aria-hidden="true"></video>
    <div class="edition" aria-hidden="true"><small>Exhibit</small><span><b>0${selected+1}</b>03</span></div>
    <button class="motion" type="button" data-act="motion">${playLabel('exhibit',pause)}</button>
  </div>`;
}
function overview(){
  const list=featured(),id=list[selected],k=keyOf(id),project=work[id],info=exhibits[k];
  $('#count').textContent=`0${selected+1} / 03`;
  return `<section class="showcase" aria-label="Selected work exhibition">
    <div class="stage">
      ${inspect?'':film(k)}
      <button type="button" class="legend ${inspect?'tight':''}" data-act="inspect" aria-expanded="${inspect}" aria-controls="evidence">
        ${inspect?`<b>${icon('ChevronLeft')}Back to exhibit</b><span>${project.title}</span>`:`<span class="long">${info[1]}</span><span class="short">${info[2]}</span><b>${info[3]}${icon('ChevronDown')}</b>`}
      </button>
      <div id="evidence" ${inspect?'':'hidden'}>${inspect?proof(id):''}</div>
    </div>
    <div class="description">
      <div class="titleline${project.title.length>=13?' long-title':''}"><h2>${project.title}</h2><strong>${project.topic}</strong></div>
      <div class="case-links">${k==='community'?external(links.community,'Live demo','case-link'):''}<a href="${projectUrl(id)}" class="case-link" data-project="${k}">View case study</a></div>
      <p>${project.summary}</p>
    </div>
    <div class="thumbnails" role="group" aria-label="Choose an exhibit">
      ${list.map((i,n)=>`<button class="thumb" type="button" data-select="${n}" aria-pressed="${n===selected}" aria-label="Show ${work[i].title}, ${work[i].topic}">
        <img width="86" height="64" src="${picture(i,true)}" alt="">
        <span><b class="long">${work[i].title}</b><b class="short">${exhibits[keyOf(i)][0]}</b><small>${work[i].topic}</small></span>
      </button>`).join('')}
    </div>
  </section>`;
}
function showExhibit(i,focus=false){
  const next=(i+3)%3;
  if(selected===next&&!inspect)return;
  selected=next;inspect=false;renderView();
  if(focus)$(`[data-select="${selected}"]`).focus({preventScroll:true});
  announce(`Exhibit ${selected+1} of 3. ${work[featured()[selected]].title}`);
}
function segment(options,selected,kind,label){
  return `<div class="segments" role="group" aria-label="${label}">${options.map((o,i)=>`<button type="button" data-${kind}="${i}" aria-pressed="${selected===i}">${o}</button>`).join('')}</div>`;
}
function buttonGroup(title,options,selected,kind){
  return `<div class="figure-title"><h3>${title}</h3>${segment(options,selected,kind,title)}</div>`;
}
function energyChart(){
  const metadata=cases.energy, [code,city,unit,top,hint]=metadata.figures[energyView];
  const numbers=energy[code],month=periods[energyView],fmt=v=>v.toLocaleString('en-US',{maximumFractionDigits:2});
  const tick=v=>energyView===0?`${v/1000}k`:fmt(v);
  return `<figure class="chartbox" id="energy-chart">
    ${buttonGroup('Monthly consumption',metadata.views,energyView,'energy')}
    <div class="readouts"><span>${city} · ${code}</span><b aria-live="polite">${months[month]} 2024 · ${fmt(numbers[month])} ${unit}</b></div>
    <div class="histogram">
      <div class="ticks"><span>${tick(top)}</span><span>${tick(top/2)}</span><span>0</span></div>
      <div class="bars" role="group" aria-label="Monthly readings, 2024">${numbers.map((v,i)=>`<button data-month="${i}" aria-label="${months[i]} ${fmt(v)} ${unit}" aria-pressed="${i===month}"><span data-height="${v/top*100}"></span><small>${months[i]}</small></button>`).join('')}</div>
    </div>
    <div class="readouts notes"><span>Synthetic demo data · 2024</span><div class="stepper"><button aria-label="Previous month" data-step="-1">${icon('ChevronLeft')}</button><b>${months[month]}</b><button aria-label="Next month" data-step="1">${icon('ChevronRight')}</button></div></div>
    ${energyReview(numbers,month,unit)}
    <figcaption>${hint}</figcaption>
  </figure>`;
}
function complaint(){
  const data=cases.quality, [label,value,tip,context]=data.figures[emailView];
  const sample='We received Metformin Hydrochloride Tablets 500 mg, batch MTF240611, at CarePoint Pharmacy. During dispensing, we found 18 tablets cracked or chipped in three blister packs.';
  const hit=['MTF240611','18 tablets','three blister packs'][emailView];
  return `<figure class="chartbox" id="complaint">
    ${buttonGroup(data.figure,data.views,emailView,'email')}
    <div class="mailgrid">
      <div><span class="overline">Sample email</span><p>${sample.replace(hit,`<mark>${hit}</mark>`)}</p></div>
      <div class="field" aria-live="polite"><span>${label}</span><b>${value}</b><p>${tip}</p></div>
    </div>
    <figcaption>${context}</figcaption>
  </figure>`;
}
function compare(){
  const data=cases.network,[metric,a,b,limit,unit,note]=data.figures[resultsView];
  const label=(v)=>`${v}${unit}`;
  return `<figure class="chartbox" id="comparison">
    ${buttonGroup('Strategy comparison',data.views,resultsView,'result')}
    <p class="measure">${metric}</p>
    ${[a,b].map((n,i)=>`<div class="barrow"><div class="readouts"><span>${i?'Cooperative (XRL)':'Non-cooperative'}</span><b>${label(n)}</b></div><div class="track" aria-hidden="true"><span data-width="${n/limit*100}"></span></div></div>`).join('')}
    <div class="scale" aria-hidden="true"><span>0</span><span>${limit/2}</span><span>${limit}</span></div>
    <p class="source">Simulation averages · Research draft, Table I</p>
    <figcaption aria-live="polite">${note}</figcaption>
  </figure>`;
}
function proof(id){
  const k=keyOf(id);
  if(k==='energy')return energyChart();
  if(k==='quality')return complaint();
  if(k==='network')return compare();
  if(k==='matcher')return matcher();
  if(k==='community')return `<div class="go-live"><h3>Community Q&amp;A</h3><p>Browse questions and answers in the app I built during my internship at NullClass.</p>${external(links.community,'Open live demo','primary')}</div>`;
  return `<dl class="facts">${[['Question',work[id].problem],['Approach',work[id].action],['Tools',work[id].tools]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
}

let elapsed=0,stamp=0;
function startDiagram(){
  cancelAnimationFrame(simFrame);
  stamp=0;
  const canvas=$('#sensor-canvas');if(!canvas)return;
  $('[data-act=simulation]').innerHTML=playLabel('illustration',simPause);
  const g=canvas.getContext('2d'),dark=night;
  const strong=isEnabled('contrast'),large=isEnabled('larger');
  const text=strong?(dark?'#ffffff':'#061321'):dark?'#d4e9ec':'#274f5c',teal=dark?'#67ded1':'#007682',ink=dark?'#e8fff9':'#0c3e50',faint=strong?(dark?'#b4d6e9':'#446073'):dark?'#406275':'#accacd',bg=dark?'#163245':'#f3fafa',inset=dark?'#294959':'#d8efee';
  function draw(now){
    if(!canvas.isConnected)return;
    if(stamp&&now)elapsed+=Math.min(now-stamp,75);
    stamp=now;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(w<1||h<1)return;
    const dpr=Math.min(2,window.devicePixelRatio||1);
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    }
    g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
    const cx=w*.59,cy=h*.5,finish=w*.91,small=w<470;
    function circle(x,y,r,fill,stroke,lw=1){
      g.beginPath();g.arc(x,y,r,0,2*Math.PI);
      if(fill){g.fillStyle=fill;g.fill()}
      if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}
    }
    function label(str,x,y){
      g.font=`bold ${(small?12:14)+(large?2:0)}px DM, sans-serif`;g.fillStyle=text;g.textAlign='center';g.fillText(str,x,y);
    }
    for(let i=0;i<5;i++)circle(cx,cy,(small?16:20)+i*(small?11:14),null,inset);
    const slots=Array.from({length:nodes*2},(_,i)=>coop?i%nodes:(i%2?0:i/2));
    const tick=elapsed/(1020-rate*92);
    const turn=Math.floor(tick),phase=tick-turn;
    function point(i){return [w*(.08+.055*Math.abs(2*i/(nodes-1)-1)),10+(h-40)*i/(nodes-1)]}
    function travel(i,t){
      const [x,y]=point(i),b=1-t;
      return [b*b*b*x+3*b*b*t*w*.36+3*b*t*t*w*.37+t*t*t*cx, y+(cy-y)*(3*t*t-2*t*t*t)];
    }
    for(let i=0;i<nodes;i++){
      const [x,y]=point(i),lit=slots[turn%slots.length]===i;
      g.beginPath();g.moveTo(x,y);g.bezierCurveTo(w*.36,y,w*.37,cy,cx,cy);
      g.strokeStyle=lit?teal:faint;g.lineWidth=lit?1.8:1.1;g.stroke();
      circle(x,y,nodes>9?4.7:small?6:7,bg,lit?teal:faint,1.5);
      circle(x,y,small?2.9:3.5,lit?teal:ink);
    }
    const packetCount=Math.min(8,Math.max(2,Math.ceil(rate*nodes/5)));
    for(let j=0;j<packetCount;j++){
      const id=slots[(turn+j)%slots.length],p=travel(id,(phase+packetCount-1-j)/packetCount);
      circle(...p,5.4,inset);circle(...p,3.4,teal);
    }
    g.beginPath();g.moveTo(cx,cy);g.lineTo(finish,cy);g.strokeStyle=faint;g.lineWidth=2;g.stroke();
    for(let j=0;j<2;j++)circle(cx+(finish-cx)*(phase+j)/2,cy,3.6,teal);
    circle(cx,cy,small?15:20,bg,teal,1.6);
    for(let j=-1;j<=1;j++){g.fillStyle=teal;g.fillRect(cx-7,cy+5*j-1.4,14,2.8)}
    circle(finish,cy,12,bg,ink,1.6);circle(finish,cy,6,ink);
    const fill=Math.min(8,Math.max(0,Math.ceil((rate*nodes-20)*10/4)));
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4;
      circle(cx+32*Math.cos(angle),cy+32*Math.sin(angle),3.5,i<fill?teal:bg,teal,1);
    }
    label('Sensors',w*.18,h-1);label('Relay',cx,h-1);label('Sink',finish,h-1);
    if(!simPause&&!document.hidden&&visible)simFrame=requestAnimationFrame(draw);
  }
  draw(0);
}
function setupDiagram(){
  const canvas=$('#sensor-canvas');
  if(!canvas)return;
  if('IntersectionObserver' in window){
    observeMedia=new IntersectionObserver(entries=>{if(canvas.isConnected){visible=entries[0].isIntersecting;startDiagram()}});
    observeMedia.observe(canvas);
  }
  startDiagram();
}
function explanation(){
  return coop?'Sensors take turns using the relay. Each has a chance to send its data.':'Sensors compete for the relay. One busy sensor can get more turns than its neighbours.';
}
function disclosure(parts,key){
  return `<div class="notes-list">${parts.map(([name,body,steps,tools],i)=>`<details data-note="${key}-${i}" ${detailsOpen.has(key+'-'+i)?'open':''}>
    <summary>${name}${icon('ChevronDown')}</summary>
    <div><p>${body}</p>${steps?`<ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol>`:''}${tools?`<p class="tools">${tools}</p>`:''}</div>
  </details>`).join('')}</div>`;
}
function research(inProject=false){
  return `<article class="research">
    <div class="intro">
      ${inProject?'<div class="overline">Networks &amp; mathematics</div>':''}
      <${inProject?'h1':'h2'}>How can sensors share bandwidth more fairly?</${inProject?'h1':'h2'}>
      <p>I simulated a wireless network to see what happens when sensors cooperate. They shared capacity more evenly and used less buffer space, but sent fewer packets per second.</p>
      <p class="meta">Collaborative research · CHRIST University, Bengaluru</p>
    </div>
    <figure class="diagram">
      <div class="figure-title"><h3>Sharing a channel</h3>${segment(['Independent','Cooperative'],coop?1:0,'scheme','Transmission strategy')}</div>
      <canvas id="sensor-canvas" role="img" aria-label="A variable number of sensors send packets through a relay to one receiver. The simplified illustration compares competing transmissions with turn taking."></canvas>
      <div class="readouts"><span>Illustrative traffic</span><button type="button" data-act="simulation" class="motion">${playLabel('illustration',simPause)}</button></div>
      ${trafficControls()}
      <figcaption aria-live="polite" id="scheme-text">${explanation()}</figcaption>
    </figure>
    ${compare()}
    ${disclosure(cases.network.sections,'net')}
    <div class="credit"><span class="overline">Research draft</span><h3>Explainable Multi-Agent Reinforcement Learning for Fair and Secure Congestion Mitigation in Wireless Sensor Networks</h3><p>Govind Aggarwal, Dr. Sridevi R and Dr. Nisha Varghese</p></div>
  </article>`;
}
function projects(){
  const first=featured().map(keyOf);
  return `<div class="project-list">${sortedProjects().map((k,i)=>{
    const alias=featured()[first.indexOf(k)]||k,p=work[alias];
    return `${i===3&&focusArea!=='all'?'<h2 class="more">More projects</h2>':''}<a data-project="${k}" href="${projectUrl(k)}">
      <img src="${picture(k,true)}" alt="" width="108" height="70">
      <span><b>${p.title}</b><small>${p.topic}</small></span>
      <span class="mini-topic">${p.topic}</span>
      ${icon('ChevronRight')}</a>`;
  }).join('')}</div>`;
}
function projectActions(k){
  const link=links[k];
  return link?external(link,k==='community'?'Live demo':k==='portfolio'?'Visit Santoryu':'View on GitHub','plain project-source'):'';
}
function caseStudy(k){
  const data=cases[k],p=work[k],list=sortedProjects(),next=list[(list.indexOf(k)+1)%list.length];
  let main;
  if(k==='network')main=research(true);
  else if(data){
    main=`<article class="study"><div class="intro"><div class="overline">${data.kind}</div><h1>${data.title}</h1>
      <p>${data.lead}</p><div class="row"><p class="meta">${data.credit}</p>${projectActions(k)}</div></div>
      ${proof(k)}${k==='quality'?triage():''}${disclosure(data.sections,k)}</article>`;
  }else{
    main=`<article class="study"><div class="intro"><div class="overline">${p.topic}</div><h1>${p.title}</h1><p>${p.summary}</p>
      <div class="row"><p class="meta">${p.context}</p>${projectActions(k)}</div></div>
      ${k==='matcher'?matcher():`<img class="feature-image" src="${picture(k)}" alt="${exhibits[k][4]}">`}
      <dl class="facts">${[['The problem',p.problem],['My contribution',p.action],['Outcome',p.result],['Tools & methods',p.tools]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></article>`;
  }
  return `${main}<div class="case-footer action-row"><a class="quiet-link" href="${route('projects')}">All projects</a><a class="plain" data-study href="${projectUrl(next)}">Next · ${work[next].title}</a></div>`;
}
function experience(){
  const priority=['code','security','net'].includes(focusArea)?['community','energy']:['energy','community'];
  return `<div class="experience">${priority.map(k=>{
    const j=jobs[k],first=Number(j.from.slice(5)),last=Number(j.to.slice(5)),open=roleOpen.has(k);
    return `<article class="entry">
      <div class="job">
        <div class="job-head">
         <div class="job-date"><span><time datetime="${j.from}">${months[first-1]}</time> – <time datetime="${j.to}">${months[last-1]} ${j.to.slice(0,4)}</time></span>
           <span class="calendar" aria-hidden="true">${months.map((_,i)=>`<i class="${i>=first-1&&i<last?'on':''}"></i>`).join('')}</span></div>
         <h2>${j.role}</h2><div class="org"><span>${j.employer}</span>${k==='community'?external(links.community,'Live demo','demo'):''}</div>
        </div>
        <p>${j.intro[focusArea]||j.intro.all}</p>
        <button type="button" class="job-toggle" data-job="${k}" aria-expanded="${open}" aria-controls="record-${k}" aria-label="My contributions at ${j.employer}">My contributions${icon('ChevronDown')}</button>
        <a class="project-link" data-project="${k}" href="${projectUrl(k)}"><span class="preview"><img src="${picture(k)}" alt=""></span><span class="caption"><b class="exhibit-name">${j.project}</b>${icon('ChevronRight')}</span></a>
      </div>
      <dl id="record-${k}" class="facts duties" ${open?'':'hidden'}>${(j.display[focusArea]||j.display.all).map(id=>`<div><dt>${j.details[id][0]}</dt><dd>${j.details[id][1]}</dd></div>`).join('')}</dl>
    </article>`;
  }).join('')}</div>`;
}
function skillList(){
  const examples={
    code:['I connected a React interface to 10 Express routes and stored questions, answers and user profiles in MongoDB.','JavaScript · React · Node.js · Express · REST APIs · MongoDB'],
    data:['I organised a competition dataset into a dashboard people could explore. It took first place at DataQuest.','Power BI · Data visualisation'],
    ai:['I built a workflow that extracts details from complaints and suggests a risk level for a reviewer to check.','Python · FastAPI · LangGraph · Groq'],
    design:['I designed a path from a building’s monthly energy trend to a specific reading and its source bill.','Dashboard design · Interaction design · Streamlit'],
    net:['I simulated sensors competing for bandwidth and compared how much data reached the receiver.','Python · SimPy · NetworkX'],
    security:['I encrypted personal messages on six graduation pages and gave each recipient a separate riddle.','JavaScript · AES-256-GCM'],
    math:['I used Jain’s fairness index to measure how evenly a group of sensors shared a channel.','Game theory · Numerical simulation · Performance analysis'],
    test:['I checked how well a matching tool identified skills and gaps across seven resumes and five evaluation fields.','Manual review · Test cases · Python · Streamlit']
  };
  const itemOrder=unique([focusArea,...Object.keys(skills)]).filter(k=>k!=='all');
  return `<div class="skills">${itemOrder.map(k=>{
    const key=keyOf(skills[k][2]),id='skills-'+k;
    return `<details data-note="${id}" ${detailsOpen.has(id)?'open':''}>
      <summary><span>${skills[k][0]}<small>${examples[k][1]}</small></span>${icon('ChevronDown')}</summary>
      <div class="skill-body"><img src="${picture(key,true)}" alt=""><div><p>${examples[k][0]}</p><a class="plain" data-project="${key}" href="${projectUrl(key)}">View ${work[key].title}</a></div></div>
    </details>`;
  }).join('')}</div>
  <div class="additional"><h2>Additional tools</h2><p>Java, C, SQL, MySQL, pandas, NumPy, Excel, Matplotlib, Seaborn, PyTorch, Android Studio, Git and Linux.</p></div>`;
}
function about(){
  const highlights={
    all:'On CUESG, that meant letting someone trace a spike in electricity use back to a bill. For QualiFlow AI, it meant keeping a complaint next to the details the model extracted so a reviewer could catch a mistake.',
    code:'At NullClass, I built a Q&A site from the React interface to the API and database. On my own, I built Santoryu to explore how 3D scenes and keyboard controls could work together.',
    ai:'My team presented our energy reporting system, CUESG, at the MSME Idea Hackathon 6.0. I worked on detecting unusual readings and matching them to scanned bills so a reviewer could check each flag.',
    data:'My Power BI dashboard won first place at DataQuest. On CUESG, I wanted reviewers to be able to follow an unusual monthly reading all the way back to the source bill.',
    design:'I helped design the TechLeons logo and was invited to join the core design team. In my interface work I care about small decisions, like how many steps it takes to get from a chart to the bill behind it.',
    security:'When I built six graduation pages, each person needed to see only their own message. I encrypted each message separately and designed a different riddle for each recipient.',
    net:'In my wireless network simulations, cooperation helped sensors share a channel more fairly. It also reduced the number of packets delivered per second. I wanted readers to see both results together.',
    math:'My network research started with a question about measurement. If total throughput rises, does every sensor benefit? I used Jain’s fairness index to check how evenly the sensors shared capacity.',
    test:'I checked a resume screener against seven resumes, comparing matches and gaps with the original documents. I applied the same idea to CUESG by comparing reported energy readings with scanned bills.'
  };
  const evidence={code:'community',ai:'energy',data:'dataquest',design:'app',security:'galaxy',net:'network',math:'network',test:'qa'}[focusArea];
  return `<article class="about">
    <div class="intro personal">
      <div class="portrait"><img src="https://govind-aggarwal.pages.dev/assets/govind-aggarwal.jpg" referrerpolicy="no-referrer" width="960" height="1280" alt="Govind Aggarwal" decoding="async"></div>
      <h2>Govind Aggarwal</h2>
      <p>I studied Computer Science and Mathematics at CHRIST University in Bengaluru. I like building tools that help people check what they’re seeing.</p>
      <p>${highlights[focusArea]}</p>
      ${evidence?`<a class="plain" data-project="${keyOf(evidence)}" href="${projectUrl(evidence,'projects')}">View ${work[evidence].title}${icon('ChevronRight')}</a>`:''}
    </div>
    ${contactBlurb()}
    <dl class="facts biography">
      <div><dt>Education</dt><dd><b>B.Sc. Computer Science and Mathematics</b><p>CHRIST (Deemed to be University), Bengaluru</p><small>July 2023 – December 2026</small></dd></div>
      <div><dt>Recognition</dt><dd><b>First place at DataQuest</b><p>I won the dashboard competition at Xactitude 2025, hosted by Kristu Jayanti College, with an interactive Power BI dashboard.</p><p>My team also presented CUESG at the MSME Idea Hackathon 6.0.</p></dd></div>
      <div><dt>Leadership</dt><dd><p>I helped design the TechLeons logo and joined the core design team. I led event planning for TechLeons and Convergence, working with student volunteers and faculty.</p></dd></div>
      <div><dt>Beyond code</dt><dd><p>I worked on design for Vinculum, the Mathematics department’s magazine, and contributed design and review work to VISMAYA. I also placed second in inter-college basketball.</p></dd></div>
      <div><dt>Languages</dt><dd>English, Hindi, Sanskrit and German (A1).</dd></div>
    </dl>
    <a href="${route('contact')}" class="plain">Get in touch</a>
  </article>`;
}
function contactPage(){
  return `<section class="contact">
    <p>Have a role in mind or a question about my work? ${contact.email?'Share the details below or email me directly.':'This local example only previews your message. Use the live form to contact me.'}</p>
    ${contactBlurb()}
    <div id="contact-form"></div>
    <button class="plain" type="button" data-panel="privacy">How I handle your details</button>
    <div class="connect">
      <div><div><span class="overline">${contact.email?'Email':'Contact'}</span>
        ${contact.email?`<a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>`:external(contact.live,'Open live contact form')}</div>
        <button data-act="email" class="plain">${icon('Copy')}${contact.email?'Copy email':'Copy contact link'}</button></div>
      <input id="copy-email" type="text" readonly hidden aria-label="${contact.email?'Email address':'Live contact page'}">
      <div><div><span class="overline">LinkedIn</span>${external(contact.linkedin,'Govind Aggarwal','profile')}</div></div>
      <div><div><span class="overline">GitHub</span>${external(contact.github,'GOVIND2824','profile')}</div></div>
    </div>

    <a class="primary" target="_blank" rel="noopener noreferrer" href="https://govind-aggarwal.pages.dev/resume">${icon('Download')}Download resume</a>
  </section>`;
}

function renderView(){
  closeMedia();
  const renderers={home:overview,projects,experience,research:()=>research(false),skills:skillList,about,contact:contactPage};
  view.innerHTML=article?caseStudy(article):renderers[section]();
  if(!article&&section==='contact')window.mountEnquiry($('#contact-form'),focusArea);
  sizePlots();setupFilm();setupDiagram();
}
let projectOrigin=null;
function navigate(){
  if(panel.open)panel.close();
  const [f,s,a]=parseLocation(),fromArea=f!==focusArea;
  const keepPanel=previousPage&&section===s&&!article&&!a&&fromArea;
  if(fromArea){selected=0;inspect=false;detailsOpen.clear()}
  if(s==='skills'&&(fromArea||!previousPage||section!=='skills')&&!a){
    detailsOpen.add('skills-'+(f==='all'?'code':f));
  }
  if(a){
    origin=projectOrigin||history.state?.origin||s;
    if(!Object.keys(nav).includes(origin))origin=s;
    if(projectOrigin){
      try{history.replaceState({origin},'',location.href)}catch{}
    }
  }
  const wasArticle=article;
  projectOrigin=null;
  focusArea=f;section=s;article=a;
  if(!article&&s==='home'&&wasArticle){
    const idx=featured().findIndex(k=>keyOf(k)===wasArticle);
    if(idx>=0&&!fromArea)selected=idx;
  }
  const prev=previousPage;
  previousPage=route(s,a);
  if(location.pathname!==previousPage||location.search||location.hash)history.replaceState(history.state,'',previousPage);
  setPicker(false);setMenu(false);updateChrome();renderView();
  if(prev){
    if(keepPanel){choose.focus({preventScroll:true});announce(`${areas[f][0]}. ${heading.textContent} updated.`)}
    else{
      window.scrollTo(0,0);
      content.focus({preventScroll:true});
    }
  }
}
function redrawWidget(selector,markup,control){
  const el=$(selector);
  if(!el)return;
  el.outerHTML=markup;sizePlots();
  if(control)$(control)?.focus({preventScroll:true});
}
function pickMonth(index,target){
  periods[energyView]=(index+12)%12;
  redrawWidget('#energy-chart',energyChart(),target||`[data-month="${periods[energyView]}"]`);
  announce($('#energy-chart .readouts b').textContent);
}
function changeTheme(){
  night=!night;
  try{localStorage.setItem('govind.theme',theme())}catch{}
  updateChrome();renderView();
  if(phone.matches){setMenu(false);menu.focus({preventScroll:true})}
  announce(night?'Dark mode':'Light mode');
}
function handleLink(e,el){
  if(el.classList.contains('skip')){
    e.preventDefault();content.focus();content.scrollIntoView();return;
  }
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const path=el.getAttribute('href');
  if(!path||!/^\/[a-z0-9/-]*$/.test(path)||path.startsWith('//')||path==='/resume'||el.target||el.hasAttribute('download'))return;
  e.preventDefault();
  setMenu(false);setPicker(false);
  projectOrigin=el.hasAttribute('data-project')?section:el.hasAttribute('data-study')?origin:null;
  if(path===location.pathname){
    projectOrigin=null;
    if(el.hasAttribute('data-interest'))choose.focus();
    else{window.scrollTo(0,0);content.focus({preventScroll:true})}
    return;
  }
  history.pushState(projectOrigin?{origin:projectOrigin}:null,'',path);
  navigate();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!picker.contains(e.target))setPicker(false);
  if(a){if(panel.contains(a))panel.close();handleLink(e,a);return}
  const b=e.target.closest('button');
  if(!b){if(!sidebar.contains(e.target))setMenu(false);return}
  if(b.hasAttribute('data-close')){panel.close();return}
  if(b.dataset.copy==='summary'){copy(b);return}
  if(b.dataset.panel||b.dataset.act==='brief'){openPanel(b.dataset.panel||'brief',b);return}
  if(b.dataset.act==='restore-reading'){restoreReading();return}
  if(b.dataset.review){
    classified=b.dataset.review!=='reset';
    decision=({accept:'Category confirmed for this example.',flag:'Marked for a second review.'})[b.dataset.review]||'';
    redrawWidget('#triage',triage(),classified?'.review':'[data-review=show]');
    announce(decision|| (classified?'Suggested category. '+samples[scenario][2]:'Review reset'));return;
  }
  if(b===menu){setMenu(menu.getAttribute('aria-expanded')!=='true');return}
  if(b===choose){setPicker(choices.hidden);return}
  if(b.id==='theme'){changeTheme();return}
  if(!sidebar.contains(e.target))setMenu(false);
  const d=b.dataset;
  if('select' in d){showExhibit(+d.select,true);return}
  if('job' in d){
    const open=!roleOpen.has(d.job);
    if(open)roleOpen.add(d.job);else roleOpen.delete(d.job);
    b.setAttribute('aria-expanded',String(open));
    $('#record-'+d.job).hidden=!open;return;
  }
  if('energy' in d){
    energyView=+d.energy;
    redrawWidget('#energy-chart',energyChart(),`[data-energy="${energyView}"]`);
    announce($('#energy-chart .readouts b').textContent);return;
  }
  if('month' in d){pickMonth(+d.month);return}
  if('step' in d){pickMonth(periods[energyView]+Number(d.step),`[data-step="${d.step}"]`);return}
  if('email' in d){
    emailView=+d.email;
    redrawWidget('#complaint',complaint(),`[data-email="${emailView}"]`);announce($('#complaint .field').textContent);return;
  }
  if('result' in d){
    resultsView=+d.result;
    redrawWidget('#comparison',compare(),`[data-result="${resultsView}"]`);announce($('#comparison figcaption').textContent);return;
  }
  if('scheme' in d){
    coop=d.scheme==='1';
    $$('[data-scheme]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
    elapsed=0;$('#scheme-text').textContent=explanation();startDiagram();return;
  }
  switch(d.act){
    case 'top':window.scrollTo(0,0);(phone.matches?menu:content).focus({preventScroll:true});break;
    case 'motion':pause=pauseBlocked?false:!pause;pauseBlocked=false;updateMotion();break;
    case 'simulation':simPause=!simPause;startDiagram();break;
    case 'inspect':
      inspect=!inspect;renderView();
      $('.legend').focus({preventScroll:true});announce(inspect?'Exhibit details open':'Exhibit restored');break;
    case 'share':copy(b);break;
    case 'email':copy(b,true);break;
  }
});
view.addEventListener('toggle',e=>{
  const k=e.target.dataset.note;
  if(!k||!e.target.isConnected)return;
  if(e.target.open)detailsOpen.add(k);else detailsOpen.delete(k);
},true);
document.addEventListener('keydown',e=>{
  if(panel.open)return;
  if(e.key==='Escape'){
    if(!choices.hidden){setPicker(false);choose.focus()}
    else if(sidebar.classList.contains('shown')){setMenu(false);menu.focus()}
    else if(inspect&&section==='home'&&!article){$('.legend').click()}
    else if(article)$('#backrow [data-return]').click();
    return;
  }
  if(e.target===choose&&['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();setPicker(true);
    const list=$$('a',choices);list[e.key==='ArrowDown'?0:list.length-1].focus();return;
  }
  if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
  const direction=['ArrowLeft','ArrowUp'].includes(e.key)?-1:1;
  const next=(n,len)=>e.key==='Home'?0:e.key==='End'?len-1:(n+direction+len)%len;
  if(choices.contains(e.target)){
    const list=$$('a',choices);e.preventDefault();list[next(list.indexOf(e.target),list.length)].focus();
  }else if(e.target.closest('.thumb')){
    e.preventDefault();showExhibit(next(selected,3),true);
  }else if(e.target.closest('[data-month]')){
    e.preventDefault();pickMonth(next(periods[energyView],12));
  }else if(e.target.closest('.segments')){
    const buttons=$$('button',e.target.closest('.segments'));
    e.preventDefault();buttons[next(buttons.indexOf(e.target.closest('button')),buttons.length)].click();
  }
});
document.addEventListener('focusin',e=>{
  if(!choices.hidden&&!picker.contains(e.target))setPicker(false);
});
view.addEventListener('pointerdown',e=>{
  if(e.isPrimary&&e.pointerType==='touch'&&e.target.closest('.film')&&!e.target.closest('button'))swipe=[e.clientX,e.clientY];
});
view.addEventListener('pointercancel',()=>{swipe=null});
view.addEventListener('pointerup',e=>{
  if(!swipe)return;
  const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];swipe=null;
  if(!article&&section==='home'&&Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.8)showExhibit(selected+(dx<0?1:-1));
});
window.addEventListener('popstate',navigate);
window.addEventListener('resize',()=>{if($('#sensor-canvas'))startDiagram()});
phone.addEventListener('change',()=>{setMenu(false);setPicker(false)});
document.addEventListener('visibilitychange',updateMotion);
reduce.addEventListener('change',e=>{if(followSystem)setMotion(e.matches)});
panel.addEventListener('close',()=>{
  $('#panel-feedback').textContent='';$('.panel-body').replaceChildren();
  if(panelOpener?.isConnected&&panelOpener.offsetWidth&&document.activeElement!==content)panelOpener.focus({preventScroll:true});
});
panel.addEventListener('change',e=>{
  if(e.target.matches('input[data-reading]'))applyReading(e.target.dataset.reading,e.target.checked);
});
panel.addEventListener('input',e=>{if(e.target.id==='ask-filter')searchAnswers()});
view.addEventListener('input',e=>{if(['rate','nodes'].includes(e.target.id))updateTraffic()});
view.addEventListener('change',e=>{
  const id=e.target.id;
  if(id==='sample-case'){
    scenario=e.target.selectedIndex;classified=false;decision='';
    redrawWidget('#triage',triage(),'#sample-case');announce(samples[scenario][1]);
  }else if(id==='sample-cv'||id==='sample-job'){
    if(id==='sample-job')comparisonJob=e.target.selectedIndex;
    else sampleCV=e.target.selectedIndex;
    redrawWidget('#match-tool',matcher(),'#'+id);
    announce($('.match-result').innerText);
  }
});
navigate();

})();
