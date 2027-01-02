// Moldura de sistema: barra de status, ilha, indicador de início e tela de bloqueio
document.body.append(h(`<div id="barra" aria-hidden="true"><div><span class="hr"></span><i class="ilha"></i><span><svg width="18" height="12" viewBox="0 0 18 12" fill="#fff"><path d="M0 8h3v4H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z"/></svg><svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="#fff8"/><rect x="2" y="2" width="12" height="8" rx="1.500" fill="#fff"/><path d="M24 4v4" stroke="#fff8" stroke-width="2"/></svg></span></div></div>`));
const ini=h('<button type="button" id="inicio" aria-label="Ir para a tela inicial"></button>');ini.onclick=()=>ir(P().livre?'home':'menu');document.body.append(ini);
const senhaTela=TELAS.lock;let pedindo=null;
TELAS.lock=function(){const c=C();if(pedindo===c.id){senhaTela();app.querySelector('header .back').textContent='‹ Casos';return}
 const dia={nina:'sábado, 17 de abril',vazamento:'quarta-feira, 14 de abril',quadro:'domingo, 27 de junho'}[c.id];
 const d=h(`<div class="bloq"><p>${dia}</p><div class="clock">${c.hora}</div><p class="mut" style="font-size:13px">${c.wall}</p></div>`);app.append(d);
 const vai=()=>{pedindo=c.id;render()};
 [[c.contato,c.chat.ini.msgs[0]],['Número oculto','Não era pra você estar com esse aparelho.']].forEach(([q,t])=>app.append(bt(`${av(q)}<div><b>${q}</b><br>${t}</div>`,vai,'aviso')));
 app.append(bt('Toque para desbloquear',vai,'abrir'),bt('‹ Casos',()=>ir('menu'),'pill'))};
const casaAntiga=TELAS.home;
TELAS.home=function(){casaAntiga();const d=app.querySelector('.doca');if(d)d.before(bt('Perguntas do cliente',()=>ir('perguntas'),'busca'))};
const renderBase=render;
render=function(){renderBase();document.querySelector('#barra .hr').textContent=C()&&ST.tela!=='menu'?C().hora:''};
render();

// Celular vivo: animação ao abrir apps, notificação, ligação recebida e tela cheia
let anterior='';
const renderVivo=render;
render=function(){renderVivo();if(anterior!==ST.tela){app.classList.remove('abre');void app.offsetWidth;app.classList.add('abre');anterior=ST.tela}
 if(!C()||ST.tela!=='home')return;const p=P(),id=ST.caso;if(!p.livre||p.fim)return;
 if(!p.avisou){p.avisou=1;salvar();setTimeout(()=>{if(ST.caso!==id||ST.tela==='menu')return;const c=C();const b=bt(`${av(c.contato)}<div><b>${c.contato}</b><br>Conseguiu entrar? Começa pelas mensagens.</div>`,()=>{b.remove();ir('msgs')},'aviso banner');document.body.append(b);setTimeout(()=>b.remove(),5000)},1800)}
 else if(!p.ligou&&Object.keys(p.resp||{}).length>=2){p.ligou=1;salvar();setTimeout(()=>ligar(id),900)}};
function ligar(id){if(ST.caso!==id||ST.tela==='menu')return;const c=C();
 const d=h(`<div class="ligacao" role="dialog" aria-label="Ligação recebida"><h2>Número oculto</h2><p class="mut">ligação recebida…</p><p class="fala" aria-live="polite"></p><div class="bts"></div></div>`);
 const bts=d.querySelector('.bts'),recusa=bt('Recusar',()=>d.remove()),atende=bt('Atender',()=>{d.querySelector('.mut').textContent='em chamada';d.querySelector('.fala').textContent='“'+c.ameaca+'”';atende.remove();recusa.textContent='Desligar'});
 recusa.style.background='#e0383e';atende.style.background='#30c35a';bts.append(recusa,atende);document.body.append(d);try{navigator.vibrate?.([300,200,300])}catch(e){}}
const cheia=h('<button type="button" id="cheia">⛶ Tela cheia</button>');
cheia.onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>toast('Tela cheia indisponível aqui'))}catch(e){toast('Tela cheia indisponível aqui')}};
document.body.append(cheia);

// Recomeçar um caso do zero (pede um segundo toque para confirmar)
const menuAntigo=TELAS.menu;
TELAS.menu=function(){menuAntigo();app.querySelectorAll('.case').forEach((el,i)=>{const c=CASOS[i];if(!ST.casos[c.id])return;let certeza=false;
 const b=bt(`↺ Recomeçar “${c.titulo}” do zero`,()=>{if(!certeza){certeza=true;b.textContent='Toque de novo para apagar o progresso deste caso';return}delete ST.casos[c.id];ST.caso=c.id;vistas=0;P();salvar();ir('chat')},'pill');
 b.style.cssText='display:block;margin:-6px auto 20px';el.after(b)})};
render();

// Ícones próprios, desenhados em 60x60, e apps de sistema
const ic=(a,b,d)=>`<span class="ic" style="background:linear-gradient(${a},${b})"><svg viewBox="0 0 60 60" aria-hidden="true">${d}</svg></span>`;
const ponteiros=()=>{const[hh,mm]=C().hora.split(':').map(Number);const a=(v,r)=>`x2="${30+r*Math.sin(v*6.283)}" y2="${30-r*Math.cos(v*6.283)}"`;return `<circle cx="30" cy="30" r="24" fill="#fff"/>${Array.from({length:12},(_,i)=>`<path d="M30 9v4" stroke="#222" stroke-width="1.500" transform="rotate(${i*30} 30 30)"/>`).join('')}<line x1="30" y1="30" ${a((hh%12+mm/60)/12,12)} stroke="#111" stroke-width="3" stroke-linecap="round"/><line x1="30" y1="30" ${a(mm/60,18)} stroke="#111" stroke-width="2" stroke-linecap="round"/><circle cx="30" cy="30" r="2" fill="#f60"/>`};
const DIA={nina:['SÁB',17],vazamento:['QUA',14],quadro:['DOM',27]};
const APPS={
 lig:['Telefone',()=>ic('#7ee87a','#13a538','<path d="M18 13c3-2 5 0 7 5s-2 6-1 8c3 6 6 9 11 11 2 1 3-3 6-2s8 3 7 6c-2 7-8 8-14 6C23 43 16 33 14 24c-1-5 1-9 4-11Z" fill="#fff"/>')],
 msgs:['Mensagens',()=>ic('#7ee87a','#13a538','<path d="M30 13c12 0 21 7 21 16s-9 16-21 16c-3 0-5 0-7-1-3 3-7 4-11 4 3-3 4-6 4-8-4-3-7-7-7-11 0-9 9-16 21-16Z" fill="#fff"/>')],
 mail:['E-mail',()=>ic('#5bd0ff','#1668e3','<rect x="9" y="17" width="42" height="27" rx="4" fill="#fff"/><path d="M10 20l20 15 20-15M10 42l14-12M50 42L36 30" stroke="#8fb8e8" stroke-width="2" fill="none"/>')],
 web:['Navegador',()=>ic('#ffffff','#dfe6ee','<circle cx="30" cy="30" r="23" fill="#2285e0"/><circle cx="30" cy="30" r="19" fill="none" stroke="#fff" stroke-dasharray="1 4" stroke-width="3"/><path d="M43 17L34 34 26 26Z" fill="#f0453a"/><path d="M17 43l9-17 8 8Z" fill="#fff"/>')],
 fotos:['Fotos',()=>ic('#ffffff','#eceef2',['#ff5a4f','#ff9d2e','#ffd52e','#62d04c','#33c1c9','#3b82e6','#8f5be0','#ef5ba1'].map((c,i)=>`<ellipse cx="30" cy="18" rx="7" ry="11" fill="${c}" opacity=".85" transform="rotate(${i*45} 30 30)"/>`).join(''))],
 cam:['Câmera',()=>ic('#e9ebee','#8e939c','<path d="M10 22a5 5 0 0 1 5-5h6l4-5h10l4 5h6a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5Z" fill="#23252b"/><circle cx="30" cy="31" r="11" fill="#555b66"/><circle cx="30" cy="31" r="7" fill="#101218"/><circle cx="33" cy="28" r="2" fill="#7fb4ff"/><circle cx="45" cy="23" r="2" fill="#ffd54a"/>')],
 agenda:['Calendário',()=>ic('#ffffff','#f1f1f3',`<text x="30" y="19" text-anchor="middle" font-size="12" font-weight="700" fill="#e5342b" font-family="system-ui">${DIA[ST.caso][0]}</text><text x="30" y="47" text-anchor="middle" font-size="29" font-weight="300" fill="#111" font-family="system-ui">${DIA[ST.caso][1]}</text>`)],
 relogio:['Relógio',()=>ic('#2a2a2e','#000',ponteiros())],
 drive:['Nuvem',()=>ic('#ffffff','#e7f0fb','<path d="M19 43a10 10 0 0 1 0-20 14 14 0 0 1 27 3 8.500 8.500 0 0 1-2 17Z" fill="#2f86f0"/>')],
 notas:['Notas',()=>ic('#fff7d6','#ffe9a0','<rect x="13" y="11" width="34" height="40" rx="5" fill="#fff"/><rect x="13" y="11" width="34" height="10" rx="4" fill="#f2b705"/><path d="M19 29h22M19 36h22M19 43h14" stroke="#8a8f99" stroke-width="3" stroke-linecap="round"/>')],
 social:['Retrato',()=>ic('#b044d8','#ff8a3d','<rect x="12" y="15" width="36" height="31" rx="10" fill="none" stroke="#fff" stroke-width="4"/><path d="M30 39s-9-5-9-11a4.500 4.500 0 0 1 9-2 4.500 4.500 0 0 1 9 2c0 6-9 11-9 11Z" fill="#fff"/>')],
 pc:['Notebook',()=>ic('#7b8496','#262b36','<rect x="14" y="16" width="32" height="22" rx="3" fill="#0d1118" stroke="#fff" stroke-width="3"/><path d="M8 44h44" stroke="#fff" stroke-width="4" stroke-linecap="round"/>')],
 reg:['Registros',()=>ic('#30343c','#050607','<path d="M9 31h9l5-13 8 26 7-19 4 6h9" fill="none" stroke="#46f58a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>')],
 ajustes:['Ajustes',()=>ic('#d5d8dd','#6f747d',`${Array.from({length:10},(_,i)=>`<rect x="27" y="7" width="6" height="10" rx="2" fill="#2c2f36" transform="rotate(${i*36} 30 30)"/>`).join('')}<circle cx="30" cy="30" r="17" fill="#2c2f36"/><circle cx="30" cy="30" r="11" fill="#c9ccd2"/><circle cx="30" cy="30" r="4" fill="#2c2f36"/>`)],
 dossie:['Dossiê',()=>ic('#e85a60','#7c101e','<rect x="15" y="11" width="30" height="39" rx="4" fill="#f4ead6"/><path d="M21 22h18M21 30h18M21 38h11" stroke="#7c101e" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="11" r="5" fill="#ffd54a"/>')],
 chat:['Cliente',()=>ic('#b77bff','#5a2bc0','<circle cx="30" cy="22" r="10" fill="#fff"/><path d="M12 48c2-11 10-15 18-15s16 4 18 15Z" fill="#fff"/>')]};
function icone(k,n){const[nome,d]=APPS[k];const x=bt(d()+nome+(n?`<i class="badge" style="font-style:normal">${n}</i>`:''),()=>ir(k),'app');x.setAttribute('aria-label',nome);return x}

TELAS.home=function(){const c=C(),p=P();if(!p.livre){ST.tela='lock';return TELAS.lock()}
 const tela=h('<div class="tela-ini"></div>'),t=h(`<div class="topo-h"><span class="tempo">⧗ ${tempo(p.seg||0)}</span></div>`);t.prepend(bt('‹ Casos',()=>ir('menu'),'pill'));tela.append(t);
 if(p.provas.length>=2&&!p.calou)tela.append(bt(`<span class="kick" style="color:#ff7a80">Número oculto · agora</span><br>${c.ameaca}`,()=>{p.calou=1;salvar();render()},'card notif'));
 const[dia,hoje]=DIA[ST.caso],w=h('<div class="widgets"></div>');
 w.append(bt(`<p class="kick" style="margin-bottom:8px">${dia} · ${c.hora}</p><div class="cal">${'STQQSSD'.split('').map(x=>`<i style="font-style:normal">${x}</i>`).join('')}${'<span></span>'.repeat(ST.caso==='quadro'?1:3)}${Array.from({length:30},(_,i)=>`<span class="${i+1===hoje?'hoje':''}">${i+1}</span>`).join('')}</div>`,()=>ir('agenda'),'wid'),
  bt(`<span class="capinha">${c.capa}</span><small>REPRODUZINDO</small><b>${{nina:'chuva na estrada velha',vazamento:'plantão noturno',quadro:'forró de fim de festa'}[c.id]}</b><span class="mut">toque para ouvir</span>`,()=>document.getElementById('som').click(),'wid'));
 const g=h('<div class="apps"></div>');['social','fotos','cam','mail','agenda','relogio','drive','notas','pc',c.registros&&'reg','ajustes','dossie'].filter(Boolean).forEach(k=>g.append(icone(k,k==='mail'?c.mail.length:k==='dossie'?p.provas.length:0)));
 const d=h('<div class="doca"></div>');d.append(c.ligacoes?icone('lig'):h('<span></span>'),icone('web'),icone('msgs',c.threads.length),icone('chat'));
 tela.append(w,g,h('<div class="pontos"><i></i><i></i></div>'),bt('Perguntas do cliente',()=>ir('perguntas'),'busca'),d);app.append(tela)};

const lista=l=>h(`<div class="lista">${l.map(([a,b])=>`<div><span>${a}</span><span class="mut">${b}</span></div>`).join('')}</div>`);
TELAS.agenda=function(){topo('Calendário','home');const E={nina:[['Quinta · conferir caixa','18:00'],['Sexta · entregar álbuns','17:00'],['Sábado · casamento','16:00']],vazamento:[['Segunda · backup semanal','22:00'],['Terça · aula de dança (Paula)','19:00'],['Sexta · auditoria','09:00']],quadro:[['Quarta · reparo da moldura','09:00'],['Quinta · visita da escola','14:00'],['Sábado · arraiá','19:00']]};app.append(lista(E[ST.caso]))};
TELAS.relogio=function(){const c=C();topo('Relógio','home');app.append(h(`<div class="clock" style="margin:24px 0">${c.hora}</div>`),h('<p class="kick" style="margin-bottom:8px">Alarmes</p>'),lista([['07:00','todo dia útil'],['08:30','desligado']]))};
TELAS.ajustes=function(){const W={nina:[['Casa-Nina','conectada hoje'],['Estudio_Lumen','sexta'],['GALPAO3','sexta 21:04']],vazamento:[['Clinica-Interna','agora'],['Rede-Visitantes','há 1 mês']],quadro:[['Museu-Publico','agora'],['Atelie_Igor','sábado 22:20']]};
 topo('Ajustes','home');app.append(h('<p class="kick" style="margin-bottom:8px">Redes Wi-Fi conhecidas</p>'),lista(W[ST.caso]),h('<p class="kick" style="margin-bottom:8px">Aparelho</p>'),lista([['Bateria','22%'],['Modo avião','ligado'],['Armazenamento','quase cheio']]))};
TELAS.cam=function(){topo('Câmera','home');app.append(h('<div class="visor">Você é um fantasma neste aparelho.<br>Melhor não ligar a câmera.</div>'))};
TELAS.fotos=function(){topo('Fotos','home');const g=h('<div class="grade"></div>');C().fotos.forEach((f,i)=>{const b=bt(f.svg,()=>ir('foto',i));b.setAttribute('aria-label',f.t);g.append(b)});app.append(g,h(`<p class="mut" style="text-align:center;margin-top:12px">${C().fotos.length} fotos</p>`))};
TELAS.foto=function(){const f=C().fotos[ST.arg];topo('Foto','fotos');const d=h(`<div class="card photo">${f.svg}<div class="leg"><b>${f.t}</b><br><span class="mut">${f.d}</span><br></div></div>`);if(f.id)d.lastElementChild.append(marca(f.id));app.append(d)};
const dossieAntigo=TELAS.dossie;TELAS.dossie=function(){dossieAntigo();app.append(bt('Fazer a acusação',()=>ir('acusar'),'pri'))};
const perguntasAntiga=TELAS.perguntas;TELAS.perguntas=function(){perguntasAntiga();const c=C(),p=P();c.dicas.slice(0,p.dicas).forEach((x,i)=>app.append(h(`<div class="card"><p class="kick">Dica ${i+1}</p>${x}</div>`)));if(p.dicas<c.dicas.length)app.append(bt('Pedir uma dica (−10 pontos)',()=>{p.dicas++;salvar();render()},'card'))};
render();
