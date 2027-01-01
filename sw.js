const VERSAO='dz-19d890e686';
const LISTA=['./','camada.js','casos.js','chamada.js','estilo.css','estilo.js','extras.js','ghost.js','imagens.js','img/bruno.jpg','img/caio.jpg','img/casaco.jpg','img/casamento.jpg','img/chaveiro.jpg','img/clinica.jpg','img/cobertor.jpg','img/danca.jpg','img/fogueira.jpg','img/galpao.jpg','img/janela-zoom.jpg','img/janela.jpg','img/jogo.jpg','img/livia-rosto.jpg','img/livia.jpg','img/lucia-rosto.jpg','img/lucia.jpg','img/moto.jpg','img/museu.jpg','img/nina.jpg','img/ninapipoca.jpg','img/pipoca.jpg','img/porta3.jpg','img/praca-zoom.jpg','img/praca.jpg','img/praia.jpg','img/raissa.jpg','img/reflexo.jpg','img/renan-rosto.jpg','img/renan.jpg','img/serra.jpg','img/show.jpg','img/silvio.jpg','img/sofa.jpg','img/tv.jpg','index.html','ios.css','ios.js','jogo.js','misterio.js','musica.js','nav.js','nina2.js','osint.js','rede.js','social.js','toques.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(LISTA.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSAO).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// rede primeiro (pega as novidades); sem internet ou internet lenta, usa a copia salva
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const rede=fetch(r.url,{cache:'no-cache'}).then(async res=>{if(res.ok){const c=await caches.open(VERSAO);await c.put(r,res.clone())}return res});
 const salva=()=>caches.match(r,{ignoreSearch:true});
 e.respondWith(Promise.race([rede,new Promise((_,f)=>setTimeout(f,5000))]).catch(async()=>(await salva())||rede));
});
