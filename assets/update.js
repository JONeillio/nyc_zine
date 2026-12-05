/* Keeps the home-screen app current. When you come back to the app, it checks version.json;
   if the trip has been updated since this page loaded, it reloads itself with the new version. */
(function(){
 const root=document.currentScript.src.replace(/assets\/update\.js.*$/,'');
 let seen=null,busy=false;
 const check=async()=>{
  if(busy||!navigator.onLine)return;busy=true;
  try{
   const v=(await (await fetch(root+'version.json?'+Date.now(),{cache:'no-store'})).json()).version;
   if(seen===null)seen=v;
   else if(v!==seen){
    /* Refresh the page and its scripts in the browser cache first, so the reload shows the new version. */
    const urls=[location.href,...[...document.scripts].map(s=>s.src),...[...document.querySelectorAll('link[rel=stylesheet]')].map(l=>l.href)].filter(u=>u&&u.startsWith(location.origin));
    await Promise.all(urls.map(u=>fetch(u,{cache:'reload'}).catch(()=>{})));
    location.reload();return;
   }
  }catch{}
  busy=false;
 };
 check();
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check();});
 addEventListener('focus',check);addEventListener('online',check);
})();
