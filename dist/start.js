(() => {
 const root=document.documentElement;
 try{
   if(localStorage.getItem('govind.theme')==='dark')root.dataset.theme='dark';
   for(const setting of ['larger','contrast','underline']){
     if(localStorage.getItem('govind.'+setting)==='on')root.dataset[setting]='on';
   }
   const pref=localStorage.getItem('govind.motion');
   if(pref==='reduce'||(!pref&&matchMedia('(prefers-reduced-motion: reduce)').matches))root.dataset.motion='reduce';
   else if(pref==='allow')root.dataset.motion='allow';
 }catch{}
})();
