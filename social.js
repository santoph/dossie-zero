// Retrato melhorado: stories com barra, comentários, perfis, explorar e directs
(()=>{
const FACE={'nina.alves':'nina','raissa.clicks':'raissa','raissa.m':'raissa','silvio.lumen':'silvio','bruno_drums':'bruno','livia.fotografa':'livia-rosto','helena.moura':0,'renan.corridas':0};
const rosto=(n,i=0)=>FACE[n]&&ST.caso==='nina'?`<span class="av" aria-hidden="true">${foto(FACE[n])}</span>`:av(n,i);
const BIO={nina:{'nina.alves':['Fotografia 📷 · mãe da Pipoca','842','391',['raissa.clicks','helena.moura','livia.fotografa','silvio.lumen']],
 'silvio.lumen':['Diretor @ Estúdio Lumen. A luz certa revela tudo.','1.204','88',['nina.alves','livia.fotografa','raissa.clicks','renan.corridas']],
 'raissa.clicks':['Foto, café e drama ☕','530','612',['nina.alves','silvio.lumen','bruno_drums']],
 'raissa.m':['conta privada (só amigos próximos)','12','9',['nina.alves']],
 'bruno_drums':['Baterista 🥁','977','430',['nina.alves','raissa.clicks']],
 'livia.fotografa':['Aprendendo a ver 🌿','318','207',['helena.moura','nina.alves','silvio.lumen']],
 'helena.moura':['Mãe da Lívia. Quem souber, me chame. 🕯️','154','61',['livia.fotografa','nina.alves']],
 'renan.corridas':['Corridas na região 🚗 24h · chama no direct','76','1.390',['nina.alves','livia.fotografa','raissa.clicks','silvio.lumen']]}};
const COM={nina:{'nina.alves|12 de março':[['raissa.clicks','a dona da casa 😍'],['bruno_drums','saudade dessa bagunça'],['renan.corridas','se precisar de carona pro vet é só chamar 🚗']],
 'nina.alves|6 de março':[['silvio.lumen','Belo olhar. Me lembra alguém que passou por aqui.'],['helena.moura','Esse estúdio... você conheceu a minha Lívia? Te mandei e-mail.'],['raissa.clicks','era pra ser meu esse casamento 🙃']],
 'nina.alves|2 de fevereiro':[['renan.corridas','bonita a janela 👀'],['nina.alves','como você sabe qual é a janela?']],
 'livia.fotografa|há 2 anos':[['silvio.lumen','Cuidado onde aponta essa lente.'],['nina.alves','onde é esse depósito?']],
 'helena.moura|29 de agosto':[['nina.alves','um abraço, dona Helena'],['semrosto_','ela não viajou']],
 'helena.moura|há 3 semanas':[['silvio.lumen','Força. Com certeza ela está bem lá fora.']],
 'raissa.m|sexta 20:44 · Praça':[['semrosto_','você viu a placa. por que ficou calada?']]}};
const DMS={nina:[['renan.corridas',[['ela','há 2 semanas','Oi! Agora sou eu que faço as corridas do estúdio 👍'],['eu','há 2 semanas','Quem te passou meu número?'],['ela','há 2 semanas','Família 😉'],['ela','terça','Você dorme tarde hein']]],
 ['raissa.clicks',[['ela','sex 22:40','amiga chegou?'],['ela','sex 23:30','vou apagar o que postei. não pergunta.'],['ela','sáb 02:15','me perdoa']]],
 ['livia.fotografa',[['ela','há 2 anos','o tio do volante vive perguntando onde eu moro, estranho né'],['eu','há 2 anos','que tio?'],['ela','há 2 anos','deixa pra lá. te conto segunda']]],
 ['semrosto_',[['ela','qui 03:00','apaga a luz antes de olhar pela janela']]]]};
const chave=x=>x.t+'|'+x.s;
const cartaoBase=cartaoPost;cartaoPost=function(x){const p=cartaoBase(x);const a=p.querySelector('.cab .av');if(a)a.outerHTML=rosto(x.t);
 const l=COM[ST.caso]?.[chave(x)];if(l)p.append(bt(`Ver os ${l.length} comentários`,()=>folha('Comentários',...l.map(([n,t])=>bt(`${rosto(n)}<span><b>${n}</b> ${t}</span>`,()=>perfilRede(n),'coment'))),'vercom'));return p};
perfilRede=function(nome){const posts=lista_().filter(x=>x.t===nome),b=BIO[ST.caso]?.[nome];
 const cab=h(`<div class="cabperfil">${rosto(nome)}<span><b>${posts.length}</b><br>posts</span>${b?`<span><b>${b[1]}</b><br>seguidores</span>`:''}</div>`);
 const partes=[cab];
 if(b){partes.push(h(`<p class="texto">${b[0]}</p>`),bt(`Seguindo: <b>${b[2]}</b> · ver lista`,()=>folha(`${nome} segue`,...b[3].map(n=>bt(`${rosto(n)}<span><b>${n}</b></span>`,()=>perfilRede(n),'coment'))),'linha'))}
 const g=h('<div class="grade3"></div>');posts.forEach(x=>{const q=bt(x.img||cena(comentario(x)?'💬':'🖼️'),()=>folha('Publicação',cartaoPost(x)));q.setAttribute('aria-label',x.s);g.append(q)});
 partes.push(posts.length?g:h('<p class="mut">Nenhuma publicação visível.</p>'),bt('Seguir',()=>toast('Seguir avisaria essa pessoa.'),'linha'));folha(nome,...partes)};
function story(nomes,i){const n=nomes[i],x=lista_().find(q=>q.t===n);ST.vistos=ST.vistos||{};ST.vistos[ST.caso+n]=1;salvar();
 const barras=h(`<div class="barras">${nomes.map((_,k)=>`<i class="${k<i?'foi':k===i?'agora':''}"></i>`).join('')}</div>`);
 const q=bt(`${x.img||cena(comentario(x)?'💬':'✦')}<p>${x.c}</p>`,()=>{if(i+1<nomes.length)story(nomes,i+1);else{fechar();render()}},'story toque');
 folha(n,barras,q,h('<p class="mut">Toque na imagem para o próximo</p>'),bt('Ver perfil',()=>perfilRede(n),'linha'))}
let aba='feed';
TELAS.social=function(){topo('Retrato','home');const posts=lista_(),nomes=[...new Set(posts.map(x=>x.t))];
 const abas=h('<div class="abas"></div>');[['feed','Início'],['explorar','Explorar'],['direct','Directs']].forEach(([k,t])=>abas.append(bt(t,()=>{aba=k;render()},aba===k?'on':'')));app.append(abas);
 if(aba==='feed'){const s=h('<div class="stories"></div>');nomes.forEach((n,i)=>s.append(bt(`<span class="anel${ST.vistos?.[ST.caso+n]?' visto':''}">${rosto(n)}</span><small>${n.split(' ')[0]}</small>`,()=>story(nomes,i))));app.append(s);posts.forEach(x=>app.append(cartaoPost(x)))}
 else if(aba==='explorar'){const todos=[...new Set([...nomes,...Object.keys(BIO[ST.caso]||{})])];
  const busca=h('<input class="buscar" type="search" placeholder="Pesquisar perfil" aria-label="Pesquisar perfil">'),l=h('<div></div>');
  const pinta=()=>{l.innerHTML='';todos.filter(n=>n.toLowerCase().includes(busca.value.toLowerCase())).forEach(n=>l.append(bt(`${rosto(n)}<span><b>${n}</b></span>`,()=>perfilRede(n),'coment')))};busca.oninput=pinta;pinta();
  const g=h('<div class="grade3"></div>');posts.filter(x=>x.img).forEach(x=>g.append(bt(x.img,()=>folha('Publicação',cartaoPost(x)))));app.append(busca,l,g)}
 else{const d=DMS[ST.caso];if(!d){app.append(h('<p class="mut">Nenhuma conversa neste aparelho.</p>'));return}
  d.forEach(([n,m])=>app.append(bt(`${rosto(n)}<span><b>${n}</b><br><span class="mut">${m[m.length-1][2]}</span></span>`,()=>folha(n,...m.map(([q,hora,t])=>h(`<div class="msg ${q==='eu'?'me':''}"><small>${hora}</small>${t}</div>`)),bt('Ver perfil',()=>perfilRede(n),'linha')),'coment')))}};
render();
})();
