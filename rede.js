// Rede social "Retrato": stories, publicações com foto e perfil em grade
const cena=(t,cor='#23232b')=>`<span class="semfoto" style="background:${cor}">${t}</span>`;
const NINA_POSTS=[
 {t:'nina.alves',s:'12 de março',c:'Cinco anos da minha companheira 🐶',img:foto('ninapipoca')},
 {t:'nina.alves',s:'6 de março',c:'Bastidores de um casamento na roça 📷',img:foto('casamento')},
 {t:'nina.alves',s:'28 de fevereiro',c:'Voltando de um ensaio. Essa serra não cansa.',img:foto('serra')},
 {t:'nina.alves',s:'2 de fevereiro',c:'Casa nova, parede nova, mesmas fotos.',img:foto('nina')}];
const FOTO_POST={
 nina:{bruno_drums:foto('show'),'silvio.lumen':foto('tv'),'raissa.clicks':foto('sofa')},
 vazamento:{'paula.rec':foto('danca'),leo_gamer:foto('jogo'),'marcos.gestor':foto('praia')},
 quadro:{'tonho.vigia':foto('fogueira'),'igor.restaura':foto('cobertor'),'padaria.central':foto('moto')}};
const EXTRA_POSTS={nina:NINA_POSTS,
 vazamento:[{t:'clinica.vidaplena',s:'há 2 semanas',c:'Recepção de cara nova. Esperamos vocês! 💙',img:foto('clinica')}],
 quadro:[{t:'museu.oficial',s:'há 1 semana',c:'A sala principal está aberta para visitação.',img:foto('museu')}]};
const lista_=()=>[...C().social.map(x=>({...x,img:FOTO_POST[ST.caso]?.[x.t],c:x.t==='tonho.vigia'?'Na fogueira com o meu filho 🔥':x.c})),...EXTRA_POSTS[ST.caso]];
const comentario=x=>/coment/i.test(x.s);
function cartaoPost(x){const chave=ST.caso+x.t+x.s,base=12+[...chave].reduce((a,l)=>a+l.charCodeAt(0),0)%180;
 const p=h('<article class="post"></article>');
 const cab=bt(`${av(x.t)}<span><b>${x.t}</b><br><span class="mut">${x.s}</span></span>`,()=>perfilRede(x.t),'cab');p.append(cab);
 if(!comentario(x)){const m=bt(x.img||cena('🖼️'),()=>{},'midia');m.setAttribute('aria-label','Foto de '+x.t+'. Toque duas vezes para curtir');let antes=0;
  m.onclick=()=>{const agora=Date.now();if(agora-antes<350){curtidas.add(chave);pinta_();m.classList.remove('amou');void m.offsetWidth;m.classList.add('amou')}antes=agora};p.append(m)}
 const acoes=h('<div class="acoes"></div>');
 const like=bt('',()=>{curtidas.has(chave)?curtidas.delete(chave):curtidas.add(chave);pinta_()},'like');
 const conta=h('<b class="conta"></b>');
 const pinta_=()=>{const on=curtidas.has(chave);like.textContent=on?'♥':'♡';like.classList.toggle('sim',on);like.setAttribute('aria-pressed',on);like.setAttribute('aria-label','Curtir');conta.textContent=`${base+(on?1:0)} curtidas`};
 const com=bt('💬',()=>toast('Comentar entregaria que alguém está usando o aparelho.'),''),env=bt('➤',()=>toast('Enviar daqui deixaria rastro.'),'');com.setAttribute('aria-label','Comentar');env.setAttribute('aria-label','Enviar');
 acoes.append(like,com,env);pinta_();p.append(acoes,conta,h(`<p class="leg"><b>${x.t}</b> ${x.c}</p>`));if(x.id)p.append(marca(x.id));return p}
function perfilRede(nome){const posts=lista_().filter(x=>x.t===nome);
 const grade=h('<div class="grade3"></div>');posts.forEach(x=>{const b=bt(x.img||cena(comentario(x)?'💬':'🖼️'),()=>folha('Publicação',cartaoPost(x)));b.setAttribute('aria-label',x.s);grade.append(b)});
 folha(nome,h(`<div class="cabperfil">${av(nome)}<span><b>${posts.length}</b><br>publicações</span></div>`),grade,bt('Seguir',()=>toast('Seguir avisaria essa pessoa.'),'linha'))}
TELAS.social=function(){topo('Retrato','home');const posts=lista_();
 const st=h('<div class="stories"></div>');[...new Set(posts.map(x=>x.t))].forEach(n=>st.append(bt(`<span class="anel">${av(n)}</span><small>${n.split(' ')[0]}</small>`,()=>{const x=posts.find(q=>q.t===n);folha(n,h(`<div class="story">${x.img||cena('✦')}<p>${x.c}</p></div>`),bt('Ver perfil',()=>perfilRede(n),'linha'))})));
 app.append(st);posts.forEach(x=>app.append(cartaoPost(x)))};
const galeria=id=>CASOS.find(c=>c.id===id).fotos;
const mais=(id,d,t,n)=>galeria(id).push({d,t,svg:foto(n,t)});
mais('nina','12/03','Eu e a Pipoca','ninapipoca');mais('nina','06/03','Trabalho: casamento','casamento');
mais('nina','28/02','Serra no fim de tarde','serra');mais('nina','02/02','Selfie em casa','nina');
mais('vazamento','há 2 semanas','Recepção da clínica','clinica');
mais('quadro','há 1 semana','Sala principal do museu','museu');mais('quadro','sábado','Fogueira do arraiá','fogueira');
galeria('vazamento')[0].svg=foto('praia','Praia com coqueiros');
render();
