const C='planner-v1',A=['./','./index.html','./fb.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
const r=e.request,u=new URL(r.url);
if(r.method!='GET')return;
if(!(u.origin==location.origin||u.host=='fonts.googleapis.com'||u.host=='fonts.gstatic.com'))return;
e.respondWith(caches.match(r).then(h=>{
const n=fetch(r).then(x=>{if(x&&(x.ok||x.type=='opaque')){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}return x}).catch(()=>h);
return h||n;
}));
});
