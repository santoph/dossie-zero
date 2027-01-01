// Tudo responde ao toque: fichas, perfis, publicações, ligações e listas
const limpo=s=>String(s).replace(/<[^>]*>/g,'');
function fechar(){document.querySelector('.folha')?.remove()}
function folha(titulo,...partes){fechar();const f=h('<div class="folha" role="dialog" aria-modal="true"><div class="miolo"></div></div>'),m=f.firstChild;
 f.setAttribute('aria-label',titulo);const x=bt('Fechar',fechar,'fechar');m.append(x,h(`<h2>${titulo}</h2>`));
 partes.filter(Boolean).forEach(p=>m.append(typeof p==='string'?h(`<div>${p}</div>`):p));
 f.onclick=e=>{if(e.target===f)fechar()};document.body.append(f);x.focus()}
addEventListener('keydown',e=>{if(e.key==='Escape')fechar()});
// torna um elemento tocável sem engolir os botões de dentro
function tocavel(el,fn){el.classList.add('toca');el.tabIndex=0;el.setAttribute('role','button');
 el.onclick=e=>{const b=e.target.closest('button,input,a');if(b&&b!==el)return;fn(e)};
 el.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target===el){e.preventDefault();fn(e)}}}

function ampliar(src,legenda){folha(legenda||'Foto',h(`<img class="grande" src="${src}" alt="">`))}
function perfil(nome){const c=C(),primeiro=nome.split(/[ ,(]/)[0].toLowerCase();
 const conversa=c.threads.findIndex(t=>t.nome.toLowerCase().startsWith(primeiro));
 const posts=c.social.filter(x=>x.t.toLowerCase().includes(primeiro));
 const chamadas=(c.ligacoes||[]).filter(l=>l[1].toLowerCase().includes(primeiro));
 const foto=h(`<div class="perfil">${av(nome)}<b>${nome}</b></div>`),img=foto.querySelector('img');if(img)tocavel(foto.querySelector('.av'),()=>ampliar(img.getAttribute('src'),nome));
 folha('Perfil',foto,
  conversa>=0&&bt(`Conversa · ${c.threads[conversa].m.length} mensagens`,()=>{fechar();ir('thread',conversa)},'linha'),
  ...posts.map(x=>bt(`Publicação · ${x.s}`,()=>publicacao(x),'linha')),
  ...chamadas.map(l=>bt(`Ligação · ${l[0]} · ${l[2]}`,()=>ligacao(l),'linha')),
  conversa<0&&!posts.length&&!chamadas.length&&'<p class="mut">Nada mais sobre este contato no aparelho.</p>')}

const curtidas=new Set();
function publicacao(x){const chave=ST.caso+x.t+x.s,base=12+[...chave].reduce((a,l)=>a+l.charCodeAt(0),0)%180;
 const cab=h(`<div class="row">${av(x.t)}<div><b>${x.t}</b><p class="mut">${x.s}</p></div></div>`);tocavel(cab,()=>perfil(x.t));
 const like=bt('',()=>{curtidas.has(chave)?curtidas.delete(chave):curtidas.add(chave);pinta_()},'linha');
 const pinta_=()=>{const on=curtidas.has(chave);like.textContent=`${on?'♥':'♡'} ${base+(on?1:0)} curtidas`;like.setAttribute('aria-pressed',on)};pinta_();
 folha('Publicação',cab,`<p class="texto">${x.c}</p>`,like,bt('Comentar',()=>toast('Comentar entregaria que alguém está usando o aparelho.'),'linha'),x.id&&marca(x.id))}

function documento(x,tipo){folha(x.t,`<p class="kick">${tipo}</p><p class="mut">${x.s}</p><p class="texto">${x.c}</p>`,x.id&&marca(x.id))}
function ligacao([quando,quem,detalhe]){const status=h('<p class="mut" aria-live="polite"></p>');
 folha(quem,h(`<div class="perfil">${av(quem)}</div>`),`<p class="mut">${quando} · ${detalhe}</p>`,
  bt('Ligar de volta',()=>{status.textContent='Chamando…';setTimeout(()=>status.textContent='Ninguém atendeu.',2200)},'linha'),
  bt('Ver perfil',()=>perfil(quem),'linha'),status)}

const SOBRE={'Bateria':'O aparelho está com pouca carga, mas a investigação não é interrompida por isso.','Modo avião':'Ligado para o aparelho não ser apagado à distância.','Armazenamento':'Quase cheio, a maior parte com fotos e vídeos.'};
function linhaDeLista(tela,a,b){
 if(tela==='agenda')folha(a,`<p class="mut">Compromisso no calendário</p><p class="texto">Horário: ${b}</p>`);
 else if(tela==='relogio'){const s=h(`<p class="texto">${a} · ${b}</p>`);folha('Alarme',s,'<p class="mut">Mexer no alarme deixaria rastro. Melhor só olhar.</p>')}
 else folha(a,`<p class="texto">${SOBRE[a]||'Rede salva neste aparelho.<br>Última conexão: '+b+'.'}</p>`)}

const renderToque=render;
render=function(){fechar();renderToque();const t=ST.tela,c=C();if(!c)return;
 const cartoes=()=>[...app.children].filter(e=>e.classList.contains('card'));
 const liga=(lista,fn)=>cartoes().forEach((el,i)=>lista[i]&&tocavel(el,()=>fn(lista[i])));
 if(t==='drive')liga(c.drive,x=>documento(x,'Arquivo na nuvem'));
 if(t==='web')liga(c.web,x=>documento(x,'Histórico · página aberta'));
 if(t==='pcweb')liga(c.pc.web,x=>documento(x,'Navegador do notebook'));
 if(t==='arquivos'){liga(c.pc.arquivos,x=>documento(x,'Documento'));const cif=cartoes()[c.pc.arquivos.length];if(cif)tocavel(cif,()=>ir('term'))}
 if(t==='lixeira')cartoes().forEach((el,i)=>el.tagName==='DIV'&&tocavel(el,()=>documento(c.pc.lixeira[i],'Arquivo restaurado')));
 if(t==='lig')cartoes().forEach((el,i)=>tocavel(el,()=>ligacao(c.ligacoes[i])));
 if(t==='mailv'){const av_=app.querySelector('.card');if(av_)tocavel(av_,()=>documento(c.mail[ST.arg],'E-mail'))}
 app.querySelectorAll('.lista>div').forEach(el=>{const[a,b]=el.children;tocavel(el,()=>linhaDeLista(t,a.textContent,b.textContent))});
 app.querySelectorAll('.perfil').forEach(el=>{const nome=el.querySelector('b').textContent;tocavel(el,()=>perfil(nome))});
 if(t==='chat'||t==='thread'){const cab=app.querySelector('header .av'),nome=app.querySelector('header h1')?.firstChild.textContent;if(cab)tocavel(cab,()=>perfil(nome))}
 const ent=app.querySelector('.entrada');if(ent){ent.removeAttribute('aria-hidden');tocavel(ent,()=>t==='chat'?toast('Escolha uma das respostas acima.'):toast('Enviar daqui entregaria que o aparelho está com você.'))}
 if(t==='foto')app.querySelectorAll('.photo>img,.photo .zoom img').forEach(i=>tocavel(i,()=>ampliar(i.getAttribute('src'),c.fotos[ST.arg].t)));
 if(t==='foto'){const s=app.querySelector('.photo>svg');if(s)tocavel(s,()=>{const g=s.cloneNode(true);g.classList.add('grande');folha(c.fotos[ST.arg].t,g)})}
 if(t==='cam'){const v=app.querySelector('.visor');app.append(bt('',()=>{v.classList.remove('flash');void v.offsetWidth;v.classList.add('flash');toast('Foto descartada. Sr. Zero não deixa rastro.')},'obturador'));app.lastChild.setAttribute('aria-label','Tirar foto')}
 if(t==='dossie')app.querySelectorAll('.pin').forEach(el=>{const nome=el.querySelector('b').textContent;tocavel(el,()=>folha('Prova',`<p class="texto">${nome}</p><p class="mut">Use na acusação. São necessárias 3 provas decisivas.</p>`))});
 app.querySelector('.pontos')?.remove()};
render();
