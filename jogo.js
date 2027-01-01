const KEY='dossie-zero-v1';
let ST={casos:{},tela:'menu',caso:null};
const app=document.getElementById('app');
function salvar(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const C=()=>CASOS.find(c=>c.id===ST.caso);
function P(){return ST.casos[ST.caso]||(ST.casos[ST.caso]={hist:[],no:'ini',provas:[],abertas:[],extras:[],dicas:0,erros:0,fim:null})}
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.style.display='block';clearTimeout(e.t);e.t=setTimeout(()=>e.style.display='none',2400)}
function ir(t,arg){ST.tela=t;ST.arg=arg;render();scrollTo(0,0)}
function h(html){const d=document.createElement('div');d.innerHTML=html.trim();return d.firstElementChild}
function bt(txt,fn,cls=''){const b=h(`<button type="button" class="${cls}">${txt}</button>`);b.onclick=fn;return b}
const I=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={chat:I('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.2-4.6A8 8 0 1 1 21 12Z"/>'),
msgs:I('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'),
fotos:I('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m5 18 5-5 3 3 3-4 4 5"/>'),
lig:I('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
reg:I('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3M13 15h4"/>'),
notas:I('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'),
dossie:I('<path d="M12 17v5M8 3h8l-1 6 3 4H6l3-4Z"/>'),
acusar:I('<path d="m14 4 6 6M11 7l6 6M16 8 7 17M4 21h10"/>'),
home:I('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>')};
Object.assign(IC,{mail:IC.msgs,
drive:I('<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18Z"/>'),
social:I('<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M12 15.5s-3.5-2.1-3.5-4.4a1.9 1.9 0 0 1 3.5-1 1.9 1.9 0 0 1 3.5 1c0 2.3-3.5 4.4-3.5 4.4Z"/>'),
web:I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
pc:I('<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 20h20"/>'),
lixo:I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>')});
IC.mail=I('<path d="M4 6h16v12H4zM4 7l8 7 8-7M4 18l6-6M20 18l-6-6"/>');
const CORES=['#c2556f','#3d7fc4','#8a63c9','#2e9c86','#c47a2c'];
let av=(n,i=0)=>`<span class="av" style="background:${CORES[[...n].reduce((a,c)=>a+c.charCodeAt(0),i)%CORES.length]}">${n.replace(/[^A-Za-zÀ-ú ]/g,'').trim()[0]||'?'}</span>`;
function topo(titulo,volta,extra=''){const e=h('<header></header>');const b=bt('‹',()=>ir(volta),'back');b.setAttribute('aria-label','Voltar');e.append(b);if(extra)e.append(h(extra));e.append(h(`<h1>${titulo}</h1>`));app.append(e)}
const msg=(q,t,hora,cls='')=>h(`<div class="msg ${cls}">${hora?`<small>${q} · ${hora}</small>`:''}${t}</div>`);
const temFala=(c,p)=>c.extra.filter((x,k)=>p.provas.includes(x.precisa)&&!p.extras.includes(k)).length;
function marca(id){const p=P();const b=bt('',()=>{const i=p.provas.indexOf(id);i<0?p.provas.push(id):p.provas.splice(i,1);toast(i<0?'Adicionado ao dossiê':'Removido do dossiê');salvar();pinta()},'ev');
 function pinta(){const on=p.provas.includes(id);b.textContent=on?'✓ No dossiê':'+ Marcar como prova';b.classList.toggle('on',on)}pinta();return b}
function nomeProva(c,id){for(const t of c.threads)for(const m of t.m)if(m[3]===id)return `Mensagem de ${t.nome}: "${m[2].slice(0,60)}…"`;
 const listas=[['Foto',c.fotos],['Registro',c.registros||[]],['Arquivo',c.notas],['E-mail',c.mail],['Nuvem',c.drive],['Rede social',c.social],['Navegador',c.web],['Notebook',[...c.pc.arquivos,...c.pc.lixeira,...c.pc.web]]];
 for(const [n,l] of listas){const x=l.find(y=>y.id===id);if(x)return n+': '+String(x.t).replace('🔒 ','')}return id}
function item(x,extra=''){const d=h(`<div class="card">${extra}<b>${x.t}</b><p class="mut">${x.s}</p><p style="margin-top:6px;overflow-wrap:anywhere">${x.c}</p></div>`);if(x.id)d.append(marca(x.id));return d}
function dock(){const c=C(),p=P();const n=h('<nav aria-label="Navegação"></nav>');
 [['home','Celular'],['chat','Chat'],['dossie',`Dossiê (${p.provas.length})`],['acusar','Acusar']].forEach(([t,l])=>n.append(bt(IC[t]+l+(t==='chat'&&temFala(c,p)?' •':''),()=>ir(t),ST.tela===t?'on':'')));app.append(n)}
let vistas=0;

const TELAS={
menu(){const feitos=CASOS.filter(c=>ST.casos[c.id]?.fim).length;
 app.append(h(`<div class="hero"><p class="kick">Você é o Sr. Zero, detetive hacker</p><h1>Dossiê <em>Nobody</em></h1><div class="tape"></div><p class="mut">Cada caso é um celular com uma verdade escondida. Vasculhe, reúna provas e só então acuse. Tudo aqui é fictício.</p><div class="bar" style="margin-top:14px"><i style="width:${feitos/CASOS.length*100}%"></i></div><p class="mut">${feitos} de ${CASOS.length} casos resolvidos</p></div>`));
 CASOS.forEach((c,i)=>{const s=ST.casos[c.id];const chip=s?.fim?`<span class="chip ok">Resolvido · ${s.fim} pontos</span>`:s?.hist.length?'<span class="chip go">Continuar</span>':'<span class="chip">Abrir caso</span>';
  app.append(bt(`<span class="capa">${c.capa}</span><span class="info"><span class="kick">Caso ${i+1} · ${c.nivel}</span><h2>${c.titulo}</h2><span class="mut" style="display:block">${c.resumo}</span>${chip}</span>`,()=>{ST.caso=c.id;P();ir(P().hist.length?'home':'chat')},'case'))})},
lock(){const c=C(),p=P();topo('Bloqueado','menu');let dig='';
 const f=h(`<div class="phone"><div class="island"></div><div class="status"><span>${c.hora}</span><span>▮▮▮ 5G</span></div><div class="clock">${c.hora}</div><p class="wall">${c.dia}<br>${c.wall}</p><div class="dots" aria-live="polite">○○○○</div></div>`);
 const dots=f.querySelector('.dots'),k=h('<div class="keys"></div>');
 const abre=()=>{p.livre=1;salvar();toast('Aparelho desbloqueado');ir('home')};
 ['1','2','3','4','5','6','7','8','9','⌫','0'].forEach(n=>k.append(bt(n,()=>{dig=n==='⌫'?dig.slice(0,-1):(dig+n).slice(0,4);dots.textContent='●'.repeat(dig.length)+'○'.repeat(4-dig.length);if(dig.length===4){if(dig===c.pin)abre();else{toast('Código incorreto');dig='';dots.textContent='○○○○'}}})));
 f.append(k);app.append(f,h(`<div class="card" style="margin-top:14px"><p class="kick">Pista</p>${c.lock}</div>`),bt('Invadir com o ZeroKit (custa 10 pontos)',()=>ir('hack'),'card'))},
hack(){const c=C(),p=P();topo('ZeroKit','lock');const log=[];
 const d=h(`<div><p class="mut" style="margin-bottom:8px">Quebre o código de 4 dígitos. Verde: dígito no lugar certo. Amarelo: dígito certo no lugar errado.</p><div class="term">zero@kit:~$ forçar --alvo aparelho\naguardando tentativa...</div><form><input type="text" id="tent" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Tentativa"><button class="pri">Testar código</button></form></div>`);
 const t=d.querySelector('.term'),inp=d.querySelector('input');
 d.querySelector('form').onsubmit=e=>{e.preventDefault();const v=inp.value.trim();if(!/^\d{4}$/.test(v)){toast('Digite 4 números');return}
  const s=[...c.pin],g=[...v];let verde=0,am=0;g.forEach((x,i)=>{if(x===s[i]){verde++;s[i]=g[i]=null}});g.forEach(x=>{if(x===null)return;const i=s.indexOf(x);if(i>=0){am++;s[i]=null}});
  log.push(`${v}  ${'🟩'.repeat(verde)}${'🟨'.repeat(am)}${'⬛'.repeat(4-verde-am)}`);t.textContent='zero@kit:~$ forçar\n'+log.join('\n');t.scrollTop=t.scrollHeight;inp.value='';
  if(verde===4){p.livre=1;p.dicas_hack=1;salvar();toast('Acesso concedido');setTimeout(()=>ir('home'),900)}};app.append(d)},
home(){const c=C(),p=P();if(!p.livre){ST.tela='lock';return TELAS.lock()}topo(c.titulo,'menu');
 if(p.provas.length>=2&&!p.calou){app.append(bt(`<span class="kick" style="color:#ff7a80">Número oculto · agora</span><br>${c.ameaca}<br><span class="mut">Tocar para dispensar</span>`,()=>{p.calou=1;salvar();render()},'card notif'))}
 const f=h(`<div class="phone"><div class="island"></div><div class="status"><span>${c.hora}</span><span>▮▮▮ 5G</span></div><p class="wall">${c.wall}</p></div>`);const g=h('<div class="grid"></div>');
 const ic=(t,n,cor,num)=>bt(`<span style="background:${cor}">${IC[t]}</span>${n}${num?`<i class="badge" style="font-style:normal">${num}</i>`:''}`,()=>ir(t),'app');
 [ic('mail','E-mail','#2b6fd0',c.mail.length),ic('fotos','Galeria','#a8447f'),ic('drive','Nuvem','#2a8f7a'),ic('social','Retrato','#b0384f'),ic('web','Navegador','#3a6ea5'),ic('notas','Arquivos','#a87424'),c.registros&&ic('reg','Registros','#3b4252'),ic('pc','Notebook','#555a66')].filter(Boolean).forEach(x=>g.append(x));
 const dk=h('<div class="docka"></div>');[ic('lig','Ligações','#2f8f4a'),ic('msgs','Mensagens','#2fa45f',c.threads.length),ic('chat','Chat do cliente','#7a4bc0',temFala(c,p)),ic('dossie','Dossiê','#8c2a30')].forEach(x=>{x.setAttribute('aria-label',x.textContent.replace(/\d+/g,''));dk.append(x)});
 if(!c.ligacoes)dk.firstElementChild.style.visibility='hidden';
 f.append(g,dk);app.append(f);
 app.append(h(`<div class="card" style="margin-top:16px"><p class="kick">Provas reunidas</p><div class="bar"><i style="width:${Math.min(100,p.provas.length/3*100)}%"></i></div><p class="mut">${p.provas.length<3?`Marque mais ${3-p.provas.length} para poder acusar.`:'Você já pode acusar. Confira se são as provas certas.'}</p></div>`));
 c.dicas.slice(0,p.dicas).forEach((d,i)=>app.append(h(`<div class="card"><p class="kick">Dica ${i+1}</p>${d}</div>`)));
 if(p.dicas<c.dicas.length)app.append(bt(`Pedir uma dica (custa 10 pontos) · ${c.dicas.length-p.dicas} restantes`,()=>{p.dicas++;salvar();render()},'card'));dock()},
mail(){topo('E-mail','home');C().mail.forEach((x,i)=>app.append(bt(`<span class="row">${av(x.s,i)}<div><b>${x.t}</b><p class="mut">${x.s}</p></div><span class="mut">›</span></span>`,()=>ir('mailv',i),'card')));dock()},
mailv(){topo('Mensagem','mail');app.append(item(C().mail[ST.arg]));dock()},
drive(){topo('Nuvem','home');C().drive.forEach(x=>app.append(item(x,'<p class="kick">Arquivo</p>')));dock()},
social(){topo('Retrato','home');C().social.forEach((x,i)=>app.append(item(x,av(x.t,i))));dock()},
web(){topo('Histórico do navegador','home');C().web.forEach(x=>app.append(item(x)));dock()},
pc(){const c=C();topo(c.pcNome,'home');const l=h('<div class="laptop"><div class="grid"></div></div>');
 [['arquivos','notas','Documentos','#a87424'],['lixeira','lixo','Lixeira','#555a66'],['pcweb','web','Navegador','#3a6ea5'],['term','reg','Terminal','#111']].forEach(([t,i,n,cor])=>l.firstChild.append(bt(`<span style="background:${cor}">${IC[i]}</span>${n}`,()=>ir(t),'app')));
 app.append(l,h('<div class="base"></div>'),h('<p class="mut">Você espelhou o disco do notebook. Vasculhe as pastas, a lixeira e o terminal.</p>'));dock()},
arquivos(){topo('Documentos','pc');C().pc.arquivos.forEach(x=>app.append(item(x)));app.append(h(`<div class="card"><b>${C().pc.cifra[0]}</b><p class="mut">Arquivo cifrado. Só o terminal abre.</p></div>`));dock()},
lixeira(){topo('Lixeira','pc');const p=P();C().pc.lixeira.forEach((x,i)=>{const ch=ST.caso+':lx:'+i;p.abertas.includes(ch)?app.append(item(x)):app.append(bt(`<b>${x.t}</b><br><span class="mut">${x.s} · tocar para restaurar</span>`,()=>{p.abertas.push(ch);salvar();render();toast('Arquivo restaurado')},'card'))});dock()},
pcweb(){topo('Navegador do notebook','pc');C().pc.web.forEach(x=>app.append(item(x)));dock()},
term(){const c=C(),p=P();topo('Terminal','pc');const [nome,cod,n,claro]=c.pc.cifra;p.term=p.term||['ZeroKit 2.0. Digite ajuda.'];
 const t=h('<div class="term"></div>');t.textContent=p.term.join('\n');app.append(t);
 const run=cmd=>{const [a,b]=cmd.toLowerCase().split(/\s+/);let r;
  if(a==='ajuda')r='ls · cat '+nome+' · decifrar NUMERO · limpar';
  else if(a==='ls')r=c.pc.arquivos.map(x=>x.t).join('\n')+'\n'+nome;
  else if(a==='cat')r=b===nome?cod+'\n[cifra de César: cada letra foi empurrada N casas. Descubra N.]':(c.pc.arquivos.find(x=>x.t.toLowerCase()===b)?.c||'arquivo não encontrado');
  else if(a==='decifrar')r=+b===n?'>> '+claro:'>> '+cod.replace(/[A-Z]/g,l=>String.fromCharCode((l.charCodeAt(0)-65-(+b||0)%26+26)%26+65))+'  (não faz sentido)';
  else r='comando desconhecido';
  p.term=a==='limpar'?[]:[...p.term,'$ '+cmd,r].slice(-30);salvar();render();const x=document.querySelector('.term');x.scrollTop=x.scrollHeight};
 const q=h('<div class="cmds"></div>');['ajuda','ls','cat '+nome].forEach(x=>q.append(bt(x,()=>run(x))));
 const f=h('<form><input type="text" id="cmd" autocomplete="off" autocapitalize="off" aria-label="Comando" placeholder="ex.: decifrar 1"><button class="pri">Executar</button></form>');
 f.onsubmit=e=>{e.preventDefault();const v=f.querySelector('input').value.trim();if(v)run(v)};app.append(q,f);t.scrollTop=t.scrollHeight;dock()},
chat(){const c=C(),p=P();topo(c.contato,p.livre?'home':'menu',av(c.contato));app.append(h(`<p class="mut" style="margin-bottom:12px">${c.intro}</p>`));
 if(!p.hist.length){c.chat.ini.msgs.forEach(t=>p.hist.push([0,t]));vistas=0;salvar()}
 const box=h('<div class="chat"></div>');let atraso=0;
 p.hist.forEach(([eu,t],i)=>{const m=msg('',t,'',eu?'me':'');if(i>=vistas){m.classList.add('new');m.style.animationDelay=(atraso++*.45)+'s'}box.append(m)});vistas=p.hist.length;app.append(box);
 const o=h('<div class="opts"></div>');
 const diz=(q,resps)=>{vistas=p.hist.length;p.hist.push([1,q]);resps.forEach(t=>p.hist.push([0,t]));salvar();render();scrollTo(0,document.body.scrollHeight)};
 c.chat[p.no].opts.forEach(([q,n])=>o.append(bt(q,()=>{p.no=n;diz(q,c.chat[n].msgs)})));
 c.extra.forEach((x,k)=>{if(p.provas.includes(x.precisa)&&!p.extras.includes(k))o.append(bt('Mostrar prova: '+x.label,()=>{p.extras.push(k);diz(x.label,x.msgs)}))});
 o.append(bt(p.livre?'Voltar ao celular':'Pegar o celular',()=>ir('home'),'pri'));app.append(o);if(p.livre)dock()},
msgs(){topo('Mensagens','home');C().threads.forEach((t,i)=>app.append(bt(`<span class="row">${av(t.nome,i)}<div><b>${t.nome}</b><p class="mut">${t.m[t.m.length-1][2]}</p></div><span class="mut">›</span></span>`,()=>ir('thread',i),'card')));dock()},
thread(){const t=C().threads[ST.arg],p=P();topo(t.nome,'msgs',av(t.nome,ST.arg));const box=h('<div class="chat"></div>');
 t.m.forEach(([hora,q,tx,id,apagada],k)=>{const ch=ST.caso+':'+ST.arg+':'+k;
  if(apagada&&!p.abertas.includes(ch)){box.append(bt('Mensagem apagada. Tocar para recuperar',()=>{p.abertas.push(ch);salvar();render()},'apagada'));return}
  const m=msg(q,tx,hora,(q==='Nina'?'me':'')+(apagada?' del':''));if(id){m.append(h('<br>'),marca(id))}box.append(m)});app.append(box);dock()},
fotos(){topo('Galeria','home');C().fotos.forEach(f=>{const d=h(`<div class="card photo">${f.svg}<div class="leg"><b>${f.t}</b><br><span class="mut">${f.d}</span><br></div></div>`);if(f.id)d.lastElementChild.append(marca(f.id));app.append(d)});dock()},
lig(){topo('Ligações','home');C().ligacoes.forEach(([a,b,c],i)=>app.append(h(`<div class="card row">${av(b,i)}<div><b>${b}</b><p class="mut">${a} · ${c}</p></div></div>`)));dock()},
reg(){topo('Registros','home');C().registros.forEach(r=>{const d=h(`<div class="card"><h3>${r.t}</h3><table>${r.l.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table></div>`);if(r.id)d.append(marca(r.id));app.append(d)});dock()},
notas(){topo('Arquivos','home');const p=P();C().notas.forEach(n=>{const ch=ST.caso+':'+n.id,aberta=p.abertas.includes(ch);const d=h(`<div class="card"><p class="kick">${aberta?'Aberto':'Protegido por senha'}</p><h3 style="font-size:22px">${n.t.replace('🔒 ','')}</h3></div>`);
 if(aberta){d.append(h(`<p style="margin:8px 0">${n.c}</p>`),marca(n.id))}else{const f=h(`<form><p class="mut">${n.dica}</p><input type="text" id="senha-${n.id}" inputmode="numeric" autocomplete="off" aria-label="Senha" placeholder="••••" maxlength="6"><button class="pri">Destrancar</button></form>`);
  f.onsubmit=e=>{e.preventDefault();if(f.querySelector('input').value.trim()===n.senha){p.abertas.push(ch);salvar();render();toast('Arquivo aberto')}else toast('Senha incorreta. Procure mais pistas.')};d.append(f)}app.append(d)});dock()},
dossie(){const c=C(),p=P();topo('Seu dossiê','home');if(!p.provas.length)app.append(h('<div class="card"><h3>Quadro vazio</h3><p class="mut">Toque em "Marcar como prova" no que achar importante.</p></div>'));
 p.provas.forEach(id=>{const d=h(`<div class="pin"><b>${nomeProva(c,id)}</b><br></div>`);const m=marca(id);m.addEventListener('click',render);d.append(m);app.append(d)});dock()},
acusar(){const c=C(),p=P();topo('Acusação','home');
 if(p.fim){const n=p.fim>=90?3:p.fim>=60?2:1;app.append(h(`<div class="card" style="text-align:center"><span class="stamp">Caso encerrado</span><h2 style="font-size:40px;color:var(--ac)">${'★'.repeat(n)}${'☆'.repeat(3-n)}</h2><p><b>${p.fim} pontos</b></p><p style="margin-top:10px;text-align:left">${c.final}</p></div>`),bt('Voltar aos casos',()=>ir('menu'),'pri'),bt('Jogar este caso de novo',()=>{delete ST.casos[c.id];vistas=0;salvar();ir('chat')},'card'));return}
 if(p.provas.length<3){app.append(h(`<div class="card"><h3>Ainda é cedo</h3><p class="mut">Você tem ${p.provas.length} de 3 provas. Continue vasculhando o celular.</p></div>`));dock();return}
 const f=h(`<form><p class="kick" style="margin-bottom:8px">Quem é o culpado?</p>${c.suspeitos.map((s,i)=>`<label class="card pick"><input type="radio" name="quem" id="quem-${i}" value="${i}">${av(s,i)}<b>${s}</b></label>`).join('')}<p class="kick" style="margin:18px 0 8px">Escolha 3 provas</p>${p.provas.map((id,i)=>`<label class="card pick"><input type="checkbox" id="prova-${i}" value="${id}"><span>${nomeProva(c,id)}</span></label>`).join('')}<button class="pri">Apresentar acusação</button></form>`);
 f.onsubmit=e=>{e.preventDefault();const quem=f.querySelector('input[name=quem]:checked');const sel=[...f.querySelectorAll('input[type=checkbox]:checked')].map(x=>x.value);if(!quem){toast('Escolha um suspeito');return}if(sel.length!==3){toast('Escolha exatamente 3 provas');return}
  const certas=sel.filter(x=>c.provas.includes(x)).length;
  if(+quem.value!==c.culpado){p.erros++;salvar();toast('A acusação não se sustenta. Revise o caso.');return}
  if(certas<3){p.erros++;salvar();toast(`Suspeito plausível, mas só ${certas} de 3 provas são decisivas.`);return}
  p.fim=Math.max(10,100-p.dicas*10-p.erros*15-(p.dicas_hack?10:0)-(p.errouQ||0)*3);salvar();render();scrollTo(0,0)};app.append(f);dock()}
};
function render(){app.innerHTML='';if(ST.tela!=='menu'&&!C())ST.tela='menu';TELAS[ST.tela]();salvar()}
function start(d){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.casos)ST=s}catch(e){}if(d&&d.casos)ST=d;render()}
window.claude?.hot?.snapshot(()=>ST);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});

// chuva e som ambiente
(()=>{const cv=document.getElementById('chuva'),x=cv.getContext('2d');let g=[];const s=()=>{cv.width=innerWidth;cv.height=innerHeight;g=Array.from({length:70},()=>[Math.random()*cv.width,Math.random()*cv.height,6+Math.random()*8])};s();addEventListener('resize',s);
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)(function f(){x.clearRect(0,0,cv.width,cv.height);x.strokeStyle='#7f93b0';x.beginPath();g.forEach(d=>{x.moveTo(d[0],d[1]);x.lineTo(d[0]-2,d[1]+d[2]*2);d[1]+=d[2];if(d[1]>cv.height)d[1]=-20});x.stroke();requestAnimationFrame(f)})();
 let ac,on=false;const b=document.getElementById('som');
 b.onclick=()=>{try{if(!ac){ac=new AudioContext();const n=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const src=ac.createBufferSource();src.buffer=n;src.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=900;const v=ac.createGain();v.gain.value=.07;src.connect(f).connect(v).connect(ac.destination);src.start();
   [55,58.3].forEach(hz=>{const o=ac.createOscillator(),gn=ac.createGain();o.frequency.value=hz;gn.gain.value=.05;o.connect(gn).connect(ac.destination);o.start()})}
  on=!on;on?ac.resume():ac.suspend();b.textContent=on?'🔊 Som':'🔇 Som'}catch(e){toast('Som indisponível neste aparelho')}}})();
