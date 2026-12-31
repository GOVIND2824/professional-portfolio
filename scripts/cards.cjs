// Render the branded social layout at 1200 × 630 using the original exhibit covers.
const fs=require('node:fs'),sharp=require('sharp');
global.window={}; require('../dist/content.js');
const {work,areas,slug,paths}=window.portfolio;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const alias=k=>({app:'energy',lines:'network',docs:'energy',qa:'matcher'})[k]||k;
fs.mkdirSync('dist/cards',{recursive:true});
async function cover(key,label,asset,kicker){
 const layout=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="paper"><stop stop-color="#f6fafb"/><stop offset=".44" stop-color="#f6fafb"/><stop offset=".67" stop-color="#f6fafb" stop-opacity="0"/></linearGradient></defs>
  <path d="M0 0h1200v630H0z" fill="url(#paper)"/>
  <g transform="translate(64 65) scale(1.05)" fill="none" stroke-width="6.5"><path stroke="#101c2b" d="M39.7 11.5A20.25 20.25 0 1 0 44.85 25H24.7"/><path stroke="#006d77" d="M34 48.5L54 1.5L74 48.5M42 33H66"/></g>
  <g font-family="DM Sans" font-weight="bold" fill="#00636b"><text x="68" y="198" letter-spacing="3" font-size="21">${esc(kicker.toUpperCase())}</text>
   <g font-family="Space Grotesk" fill="#101c2b" font-size="96" letter-spacing="-4">
   <text x="62" y="309">Govind</text><text x="62" y="409">Aggarwal<tspan fill="#006d77">.</tspan></text></g>
   <path d="M68 467H131" stroke="#006d77" stroke-width="5"/>
   <text x="67" y="531" font-size="${label.length>28?31:36}" letter-spacing="-1">${esc(label)}</text></g>
  </svg>`;
 const figure=await sharp('dist/assets/light/'+alias(asset)+'.webp').resize(684,630,{fit:'cover',position:'centre'}).toBuffer();
 await sharp({create:{width:1200,height:630,channels:3,background:'#f6fafb'}}).composite([{input:figure,top:0,left:516},{input:Buffer.from(layout)}]).jpeg({quality:93}).toFile('dist/cards/'+key+'.jpg');
}
(async()=>{
 await cover('profile','Computer Science & Mathematics','energy','Portfolio');
 for(const [k,path] of Object.entries(paths)){
  if(path)await cover(path,areas[k][0],areas[k][1][0],'Selected work');
 }
 for(const [k,path] of Object.entries(slug)){
  await cover(path,work[k].title,k,work[k].topic);
 }
})().catch(err=>{console.error(err);process.exitCode=1});
