// Portfolio enquiry form. Only connect to the owner's deployed Apps Script /exec URL.
(() => {
'use strict';
const ENDPOINT = ''; // The public source preview cannot send mail.
const online=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(ENDPOINT);
const owner=''; // Set at deployment only.
const kinds=['Job opportunity','Internship','Interview invitation','Freelance project','Research collaboration','General enquiry'];
const options=a=>a.map(x=>'<option>'+x+'</option>').join('');
const buttonLabel=online?'Send enquiry':'Preview enquiry';
const panels=new Map();
const mailHelp='If you do not receive a confirmation within a few minutes, please check your Spam or Junk folder.';
function createPanel(scope){
  const section=document.createElement('section');
  section.className='enquiries';
  section.setAttribute('aria-label','Contact form');
  section.innerHTML=`
    <form class="enquiry" method="post" autocomplete="on">
      <label class="wide topic">What would you like to discuss?
        <select name="reason" required><option value="">Choose a reason</option>${options(kinds)}</select>
      </label>
      <fieldset class="wide entrygrid" hidden>
        <legend class="sr">Enquiry details</legend>
        <label>Your name<input autocomplete="name" name="name" maxlength="80" required></label>
        <label>Email address<input type="email" autocomplete="email" name="email" maxlength="254" required></label>
        <label>Organisation<span data-optional> (optional)</span><input autocomplete="organization" name="company" maxlength="110"></label>
        <label data-hiring>Job title<input name="role" maxlength="110" placeholder="e.g. Data Analyst"></label>
        <label data-hiring>Employment type<select name="type"><option value="">Select if known</option>${options(['Full-time','Part-time','Internship','Contract','Other'])}</select></label>
        <label data-hiring>Work arrangement<select name="mode"><option value="">Select if known</option>${options(['On-site','Hybrid','Remote','Flexible'])}</select></label>
        <label data-hiring>Location<span> (optional)</span><input name="location" maxlength="80"></label>
        <label data-hiring>Job posting<span> (optional)</span><input name="posting" type="url" maxlength="450" placeholder="https://" pattern="https://.+"></label>
        <label class="wide">Message<span data-note> (optional)</span><textarea autocomplete="off" name="note" rows="3" maxlength="1800" placeholder="Include any relevant details, timelines or next steps."></textarea></label>
        <label class="wide files" ${online?'':'hidden'}>Attach documents<span> (optional)</span>
          <input type="file" name="files" accept=".pdf,.jpg,.jpeg,.png" multiple>
          <small>Up to 3 PDF, JPG or PNG files, 10 MB total. Please exclude confidential documents.</small>
        </label>
        <label class="wide">May Govind reply to the email address you entered?
          <select name="reply" required>
            <option value="">Choose a reply preference</option>
            <option value="Same address">Yes, use this email address</option>
            <option value="Another address">Use a different email address</option>
            <option value="No reply">No response required</option>
          </select>
        </label>
        <label data-other>Preferred email address<input name="other" type="email" maxlength="254" autocomplete="off" required></label>
        <label data-reply>Preferred contact method<select name="method">${options(['Email','Phone','LinkedIn'])}</select></label>
        <label data-phone>Phone number<input name="phone" type="tel" autocomplete="tel" maxlength="26" required placeholder="Include country code"></label>
        <label data-social>LinkedIn profile<input type="url" name="linkedin" maxlength="240" placeholder="https://www.linkedin.com/in/…" required></label>
        <label class="companyfax" aria-hidden="true">Leave blank<input name="website" autocomplete="off" tabindex="-1"></label>
        <div class="wide receipt">
          <label data-consent><input type="checkbox" name="consent" required><b>Send a confirmation to <span data-dest></span></b></label>
          <p data-info></p>
          <button type="button" class="plain privacy-link" data-panel="privacy">Privacy and file handling</button>
        </div>
        <div class="wide sendbar"><button class="primary" type="submit">${buttonLabel}</button><button class="plain" type="reset">Clear form</button></div>
      </fieldset>
      <div role="status" class="reply-status wide" tabindex="-1" hidden></div>
    </form>`;
  const $=s=>section.querySelector(s),form=$('form'),field=k=>form.elements.namedItem(k), val=k=>field(k).value.trim();
  const set=(s,show)=>{const label=$(s);label.hidden=!show;label.querySelectorAll('input, select').forEach(e=>e.disabled=!show);};
  const fields=$('.entrygrid'),status=$('.reply-status'),send=$('[type=submit]');
  let requestId='',busy=false,done=false;
  // Validate the visible input before transmitting. Apps Script rechecks size, type and file bytes independently.
  const formats={
    'application/pdf':[/\.pdf$/i,[37,80,68,70,45]],
    'image/jpeg':[/\.jpe?g$/i,[255,216,255]],
    'image/png':[/\.png$/i,[137,80,78,71,13,10,26,10]]
  };
  async function fileOK(f){
    const format=formats[f.type];
    if(!format||!format[0].test(f.name))return false;
    const head=new Uint8Array(await f.slice(0,8).arrayBuffer());
    return f.size>8&&format[1].every((b,i)=>head[i]===b);
  }
  function forget(){
    for(const input of form.querySelectorAll('input,textarea,select')){
      if(input.type==='checkbox')input.checked=false;
      else if(input.tagName==='SELECT')input.selectedIndex=0;
      else input.value='';
    }
    $('[data-dest]').textContent='';
    requestId='';
  }
  window.addEventListener('pagehide',()=>{if(!busy){forget();configure();}});
  function configure(){
    if(busy||done)return;
    const reason=val('reason'),hiring=kinds.slice(0,3).includes(reason),pref=val('reply'),canReply=pref&&pref!=='No reply',alternate=pref==='Another address';
    fields.hidden=fields.disabled=!reason;
    section.querySelectorAll('[data-hiring]').forEach(l=>{
      l.hidden=!hiring;
      l.querySelector('input,select').disabled=!hiring;
    });
    field('company').required=field('role').required=hiring;
    field('note').required=!hiring;
    $('[data-note]').hidden=!hiring;
    $('[data-optional]').hidden=hiring;
    set('[data-other]',alternate);
    set('[data-reply]',canReply);
    set('[data-phone]',canReply&&val('method')==='Phone');
    set('[data-social]',canReply&&val('method')==='LinkedIn');
    set('[data-consent]',online&&canReply);
    field('files').disabled=!online;
    $('[data-dest]').textContent=val(alternate?'other':'email')||'my preferred email address';
    $('[data-info]').textContent=online?
      (canReply?mailHelp+' ':pref==='No reply'?'No confirmation or follow-up email will be sent. ':'')+
       'Google processes your enquiry. Govind receives your message in Gmail and records the organisation, role and follow-up status in a private tracker.':
      'Use sample details here. This demo keeps the preview in your browser. For replies and attachments, use the live contact form.';
  }
  form.addEventListener('input',e=>{
    if(['email','reply','other'].includes(e.target.name))field('consent').checked=false;
    if(e.target.name==='reason')field('type').value=val('reason')==='Internship'?'Internship':'';
    e.target.setCustomValidity?.('');
    if(!busy&&!done){status.hidden=true;requestId='';configure();}
  });
  form.addEventListener('change',configure);
  function display(title,message,kind){
    status.replaceChildren();status.hidden=false;status.dataset.kind=kind;
    const h=document.createElement('strong'),p=document.createElement('p');
    h.textContent=title;p.textContent=message;status.append(h,p);
    status.focus({preventScroll:true});
    status.scrollIntoView({block:'nearest'});
  }
  form.addEventListener('reset',()=>{
    if(busy)return;
    done=false;requestId='';status.hidden=true;field('reason').disabled=false;$('.topic').hidden=false;
    Array.from(form.elements).forEach(el=>el.setCustomValidity?.(''));
    queueMicrotask(()=>{configure();field('reason').focus();});
  });
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(busy||done||!val('reason')||!form.reportValidity())return;
    if(val('website')){display('Enquiry not sent','Please clear the form or use the live contact form.','error');return}
    const raw=Object.create(null);
    for(const [k,v] of new FormData(form))if(typeof v==='string')raw[k]=v.trim();
    raw.consent=field('consent').checked;
    function invalid(k,message){field(k).setCustomValidity(message);field(k).reportValidity();}
    for(const key of ['name','company','role','note'])if(field(key).required&&!raw[key])return invalid(key,'Please enter a value.');
    for(const k of ['email','other'])if(raw[k]&&(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(raw[k])||raw[k].includes('..')||/^(\.)|\.@/.test(raw[k])))return invalid(k,'Enter one valid email address.');
    if(raw.phone&&(!/^\+?[\d ()-]{7,25}$/.test(raw.phone)||raw.phone.replace(/\D/g,'').length<7))return invalid('phone','Enter a phone number including the country code.');
    if(raw.linkedin&&!/^https:\/\/(?:www\.)?linkedin\.com\/in\/[^\/\s?#]+\/?$/i.test(raw.linkedin))return invalid('linkedin','Please use your LinkedIn profile URL.');
    if(raw.posting&&!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:\/[^\s<>"\\]*)?$/i.test(raw.posting))return invalid('posting','Use an HTTPS job posting link.');
    if(!online){
      const intro=[['Name',raw.name],['Email',raw.email],['Organisation',raw.company],['Role',raw.role],['Employment',raw.type],['Location',raw.location],['Arrangement',raw.mode],['Job posting',raw.posting],['Reply preference',raw.reply],['Reply email',raw.other],['Preferred contact',raw.method],['Phone',raw.phone],['LinkedIn',raw.linkedin]].filter(r=>r[1]).map(([k,v])=>k+': '+v).join('\r\n');
      const body='Hello Govind,\r\n\r\n'+(raw.note?raw.note+'\r\n\r\n':'')+intro;
      display('Enquiry preview','Nothing was sent. Use the live contact form to send an enquiry.','draft');
      const draft=document.createElement('textarea');draft.readOnly=true;draft.rows=5;draft.setAttribute('aria-label','Your email draft');draft.value=body;status.append(draft);
      return;
    }
    const selected=Array.from(field('files').files);
    if(selected.length>3||selected.reduce((sum,f)=>sum+f.size,0)>10485760||selected.some(f=>!['image/jpeg','image/png','application/pdf'].includes(f.type)||!f.size))return invalid('files','Attach up to three PDF, JPG or PNG files, totalling 10 MB or less.');
    if(!requestId)requestId=crypto.randomUUID();
    raw.request=requestId;
    status.hidden=true;busy=true;fields.disabled=true;field('reason').disabled=true;send.textContent='Sending…';
    let posted=false;
    try{
      const valid=await Promise.all(selected.map(fileOK));
      if(valid.includes(false)){
        fields.disabled=false;
        display('Check your attachments','A file does not match its PDF, JPG or PNG format. Remove it or attach a valid document.','error');
        return;
      }
      raw.files=await Promise.all(selected.map(f=>new Promise((resolve,reject)=>{
        const read=new FileReader();read.onload=()=>resolve({mime:f.type,data:read.result.split(',')[1]});read.onerror=reject;read.readAsDataURL(f);
      })));
      const opts={credentials:'omit',referrerPolicy:'no-referrer',redirect:'follow',cache:'no-store'};
      const challenge=await fetch(ENDPOINT+'?action=ticket',{...opts,signal:AbortSignal.timeout(35000)}).then(r=>r.json());
      if(challenge.status!=='ready'||!challenge.ticket)throw Error('offline');
      if(!/^[a-f0-9-]{36}$/i.test(challenge.ticket))throw Error('invalid ticket');
      raw.ticket=challenge.ticket;
      posted=true;
      const res=await fetch(ENDPOINT,{...opts,method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(raw),signal:AbortSignal.timeout(70000)});
      const data=await res.json();
      if(['invalid','busy','expired','inactive'].includes(data.status)){
        display('Enquiry not sent',data.status==='invalid'?'Check the details and file types, then try again.':'Please try again later or email '+owner+' directly.','error');
        return;
      }
      if(!res.ok||data.status!=='accepted'||!/^GA-[A-F0-9]{8}$/.test(data.ref))throw Error('unknown');
      done=true;forget();
      const copy=data.confirmation==='Sent'?'A confirmation was sent to your chosen address. '+mailHelp:data.confirmation==='Not requested'?'No confirmation or follow-up will be sent, as requested.':'Your enquiry was submitted, but we couldn’t send the confirmation email. There’s no need to resubmit.';
      fields.hidden=true;$('.topic').hidden=true;
      display('Thank you. Your enquiry was submitted.','Reference '+data.ref+'. '+copy,'success');
      const reset=document.createElement('button');reset.type='reset';reset.className='plain';reset.textContent='Start another enquiry';status.append(reset);
    }catch(_){
      display(posted?'Submission status unknown':'Unable to send',posted?'We couldn’t verify the result. Check your inbox and Spam or Junk folder if you requested confirmation. You can retry with the same details or contact '+owner+'.':'Please try again later or email '+owner+' directly.','error');
    }finally{
      busy=false;send.textContent=buttonLabel;
      if(!done){field('reason').disabled=false;configure();}
    }
  });
  configure();return section;
}
window.mountEnquiry=function(root,scope){
  if(!root)return;
  if(!panels.has('form'))panels.set('form',createPanel(scope));
  root.appendChild(panels.get('form'));
};
})();
