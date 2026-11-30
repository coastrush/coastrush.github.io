self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.mode!=='navigate'||new URL(request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(request,{cache:'no-store'}).catch(()=>new Response(
  '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Coast Rush HD</title><body style="background:#080d18;color:white;font:18px system-ui;padding:2rem"><h1>Coast Rush HD</h1><p>Connecte-toi à Internet pour lancer le jeu.</p><a style="color:#9ddaff" href="/">Réessayer</a></body></html>',
  {status:503,headers:{'Content-Type':'text/html; charset=utf-8'}}
 )));
});
