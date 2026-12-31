// Assemble a deployable, static Cloudflare Pages directory with no runtime packages.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const vm = require('node:vm');

const live = process.argv.includes('--live');
const site = new URL(require('../package.json').homepage).origin;
const out = 'public';
const read = name => fs.readFileSync(name,'utf8');
const write = (name,data) => {
  const file=path.join(out,name);
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,data);
};
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');
const dig = data => createHash('sha256').update(data).digest('hex');
const check = (name,data,digest) => {
  if(dig(data)!==digest) throw new Error('Unexpected release contents for '+name+'. Check the source before updating the digest.');
};
const data={};
vm.runInNewContext(read('dist/content.js'),{window:data});
const {areas,nav,work,slug,paths}=data.portfolio;
const profileTitle='Govind Aggarwal | Computer Science & Mathematics';
const profileDescription='Explore Govind Aggarwal’s work in software development, data analytics and applied AI, including energy reporting tools and wireless network research.';
const sections={
 projects:'Explore nine case studies covering software development, applied AI, analytics, research and interface design.',
 experience:'Explore my AI and web development internships at Green Computing Foundation and NullClass EdTech, from utility bill verification to a full-stack Q&A platform.',
 research:'Compare how independent and cooperative transmission strategies affect fairness, congestion and throughput in wireless sensor networks.',
 skills:'See how I applied Python, React, Power BI and other tools in software projects, analytics and wireless network research.',
 about:'Learn about my background in Computer Science and Mathematics at CHRIST University, my internships, project work and student leadership.',
 contact:'Contact Govind Aggarwal about a role, an internship, a project or a research collaboration.'
};

// The private tracker and Google account credentials never enter this build.
// The two files below and the form's public delivery settings stay outside Git.
async function releaseFile(name){
  if(process.env.PORTFOLIO_LOCAL_SOURCE) return fs.readFileSync(path.join(process.env.PORTFOLIO_LOCAL_SOURCE,name));
  const origin = new URL(process.env.PORTFOLIO_SOURCE || site);
  if(origin.protocol!=='https:'||origin.username||origin.password)throw Error('Use an HTTPS origin.');
  const response=await fetch(new URL('/'+name,origin),{redirect:'error',signal:AbortSignal.timeout(30000)});
  if(!response.ok)throw new Error('Could not retrieve '+name+' from the previous release ('+response.status+').');
  return Buffer.from(await response.arrayBuffer());
}
async function prepareProduction(){
  const pdf='assets/Govind_Aggarwal_Resume.pdf',photo='assets/govind-aggarwal.jpg';
  const [resume,portrait,client]=await Promise.all([pdf,photo,'enquiry.js'].map(releaseFile));
  check(pdf,resume,'774d0f7837ab596cabbf744b630df2e174f210927a8a54abc7f0841bfb895919');
  check(photo,portrait,'459080b05b988223c7ecd1d7ca1b0d74c61bc2a944b462748a3eb79fc6ea3c29');
  // Parse two fixed public values only. Never run any downloaded JavaScript.
  const lines=client.toString('utf8').split(/\r?\n/).filter(s=>/^const (ENDPOINT |owner=)/.test(s));
  check('public contact configuration',lines.join('\n')+'\n','788ed5ace11797e99e310d763d7abaf929474ab7c96a35eb8bc7f1fc79a77880');
  const endpoint=lines[0].match(/^const ENDPOINT = '(https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec)';$/)?.[1];
  const owner=lines[1].match(/^const owner='([\w.+-]+@[\w.-]+)';$/)?.[1];
  if(!endpoint||!owner)throw Error('Invalid contact configuration.');
  write(pdf,resume);
  write(photo,portrait);
  write('enquiry.js',read('dist/enquiry.js').replace(/^const ENDPOINT = .*$/m,lines[0]).replace(/^const owner=.*$/m,lines[1]));
  write('settings.js',read('dist/settings.js').replace('Object.freeze({','Object.freeze({\n  email:'+JSON.stringify(owner)+','));
  write('portfolio.js',read('dist/portfolio.js')
    .replaceAll(site+'/resume','/resume')
    .replaceAll(site+'/assets/govind-aggarwal.jpg','/assets/govind-aggarwal.jpg')
    .replaceAll('target="_blank" rel="noopener noreferrer" href="/resume"','download="Govind_Aggarwal_Resume.pdf" href="/assets/Govind_Aggarwal_Resume.pdf"')
    .replaceAll('href="/resume" target="_blank" rel="noopener noreferrer" class="plain"','href="/assets/Govind_Aggarwal_Resume.pdf" download class="plain"'));
  return {endpoint,owner};
}
async function build(){
  fs.rmSync(out,{recursive:true,force:true});
  fs.cpSync('dist',out,{recursive:true});
  let layout=read('scripts/layout.html');
  if(live){
    const {endpoint,owner}=await prepareProduction();
    layout=layout.replace("connect-src 'none'","connect-src "+endpoint+" https://script.googleusercontent.com")
      .replace("img-src 'self' "+site+"/assets/govind-aggarwal.jpg","img-src 'self'")
      .replaceAll(site+'/resume','/resume')
      .replace('<a href="/contact">Contact</a>','<a href="mailto:'+escape(owner)+'">Email</a>');
  }
  const publicPaths=[];
  const pages=[];
  function page(route,title,description,card,canonical=route){
    const url=site+canonical, image=site+'/cards/'+card+'.jpg';
    const alt=title.includes('Govind Aggarwal')?title:title+' | Govind Aggarwal';
    const fields={
      'portfolio-entry':route,description,author:'Govind Aggarwal',
      'og:site_name':'Govind Aggarwal','og:type':'website','og:title':title,
      'og:description':description,'og:url':url,'og:image':image,
      'og:image:width':'1200','og:image:height':'630','og:image:type':'image/jpeg','og:image:alt':alt,
      'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,
      'twitter:image':image,'twitter:image:alt':alt
    };
    if(canonical===route)publicPaths.push(route);
    const metadata=[
      `<title>${escape(title)}</title>`,
      `<link rel="canonical" href="${url}">`,
      ...Object.entries(fields).map(([k,v])=>`<meta ${k.startsWith('og:')?'property':'name'}="${k}" content="${escape(v)}">`)
    ];
    if(canonical!==route)metadata.push('<meta name="robots" content="noindex,follow">');
    write(route==='/'?'index.html':route.slice(1)+'.html',layout.replace('<!-- Social metadata -->',metadata.join('\n  ')));
    pages.push(route);
  }
  for(const [focus,part] of Object.entries(paths)){
    const prefix=part?'/'+part:'';
    const [label,keys]=areas[focus];
    const suffix=part?' · '+label:'';
    page(prefix||'/',part?label+' | Govind Aggarwal':profileTitle,
      part?'Explore '+label+' projects, experience and skills. '+work[keys[0]].summary:profileDescription,part||'profile');
    for(const [key,desc] of Object.entries(sections))
      page(prefix+'/'+key,nav[key]+suffix+' | Govind Aggarwal',desc,part||'profile','/'+key);
    for(const [key,project] of Object.entries(slug))
      page(prefix+'/projects/'+project,work[key].title+' | Govind Aggarwal',work[key].summary,project,'/projects/'+project);
  }
  const redirects=[
    live?'/resume /assets/Govind_Aggarwal_Resume.pdf 200':'/resume '+site+'/resume 302',
    '/resume.pdf /resume 301','/overview / 301','/work /projects 301'
  ];
  for(const project of Object.values(slug)){
    for(const ext of ['','.html'])redirects.push('/work/'+project+ext+' /projects/'+project+' 301');
  }
  for(const focus of Object.values(paths).filter(Boolean)){
    for(const ext of ['','.html'])redirects.push('/focus/'+focus+ext+' /'+focus+' 301');
  }
  write('_redirects',redirects.join('\n')+'\n');
  write('_headers',`/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Content-Security-Policy: frame-ancestors 'none'; object-src 'none'; base-uri 'none'
/assets/Govind_Aggarwal_Resume.pdf
  Content-Disposition: inline; filename="Govind_Aggarwal_Resume.pdf"
  X-Robots-Tag: noindex
/resume
  Content-Disposition: inline; filename="Govind_Aggarwal_Resume.pdf"
  X-Robots-Tag: noindex
`);
  write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+publicPaths.map(route=>'  <url><loc>'+site+route+'</loc></url>').join('\n')+'\n</urlset>\n');
  write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n');
  write('404.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Govind Aggarwal</title><link rel="stylesheet" href="/style.css"><main class="site"><h1>Page not found</h1><p>You can still explore <a href="/projects">my projects</a> or <a href="/">return to the portfolio</a>.</p></main></html>`);
  console.log((live?'Production':'Preview')+' build with '+pages.length+' pages and '+publicPaths.length+' canonical links.');
}
build().catch(err=>{console.error(err.message);process.exitCode=1});

