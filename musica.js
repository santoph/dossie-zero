// Música: app de streaming fictício, com faixas instrumentais geradas no aparelho
const T_=(t,a,bpm,esc,arte,cor)=>({t,a,bpm,esc,arte,cor});
const ESCALAS=[[0,3,5,7,10],[0,2,4,7,9],[0,2,3,7,8],[0,2,5,7,9],[0,3,5,6,7,10]];
const CORES_=[['#0f3057','#e0a43a'],['#c2410c','#4c1d4f'],['#111827','#6b7a99'],['#0b4f3a','#d9f26b'],['#4c1d95','#38bdf8'],['#831843','#fb923c'],['#134e4a','#5eead4'],['#7f1d1d','#fbbf24']];
const PLAYLISTS=[
 {n:'Estrada e Serra',d:'Viola para pegar a estrada',arte:'serra',cor:0,f:[T_('Estrada de Terra','Serra Azul',92,0,'serra',0),T_('Depois da Chuva','Serra Azul',84,4,'chuva',2),T_('Porteira Aberta','Zé do Alto',104,1,'serra',3),T_('Luar no Curral','Duo Mantiqueira',72,3,'lua',4),T_('Poeira Vermelha','Zé do Alto',110,0,'sol',1),T_('Volta pra Casa','Serra Azul',96,1,'serra',6)]},
 {n:'Noite Chuvosa',d:'Para pensar no escuro',arte:'chuva',cor:2,f:[T_('Janela Acesa','Câmara Clara',68,2,'cidade',4),T_('Vidro Embaçado','Baixa Frequência',74,4,'chuva',2),T_('Luz de Revelação','Câmara Clara',76,2,'lua',5),T_('Última Chamada','Ponto Cego',80,4,'cidade',2),T_('Sinal Fraco','Ponto Cego',66,2,'ondas',0),T_('Madrugada 3h','Baixa Frequência',62,0,'lua',4)]},
 {n:'Arraiá da Praça',d:'Fogueira, sanfona e quentão',arte:'fogo',cor:7,f:[T_('Fogueira Alta','Trio do Largo',132,1,'fogo',7),T_('Baião da Serra','Trio do Largo',126,3,'serra',1),T_('Quadrilha Torta','Sanfoneiros do Rio',138,1,'fogo',5),T_('Milho Verde','Sanfoneiros do Rio',120,3,'folha',3),T_('Bandeirinha','Trio do Largo',128,1,'sol',1),T_('Balão Apagado','Duo Mantiqueira',108,0,'lua',4)]},
 {n:'Foco Total',d:'Sem letra, só concentração',arte:'disco',cor:4,f:[T_('Foco no Teclado','Baixa Frequência',104,0,'disco',4),T_('Linha de Código','Nulo e Vazio',112,2,'ondas',6),T_('Plantão','Turno B',88,2,'cidade',0),T_('Pacote Perdido','Nulo e Vazio',118,4,'ondas',4),T_('Servidor Frio','Turno B',90,0,'disco',2),T_('Sala de Espera','Lia Monteiro',96,3,'folha',6)]},
 {n:'Manhã na Roça',d:'Café coado e sol baixo',arte:'sol',cor:3,f:[T_('Café Sem Açúcar','Os Vizinhos',100,3,'sol',1),T_('Pipoca no Quintal','Lia Monteiro',112,1,'folha',3),T_('Galo Atrasado','Os Vizinhos',122,1,'sol',7),T_('Orvalho','Lia Monteiro',78,3,'folha',6),T_('Pão na Chapa','Os Vizinhos',108,1,'disco',5),T_('Rede na Varanda','Duo Mantiqueira',70,3,'ondas',3)]},
 {n:'Fim de Expediente',d:'Desligando devagar',arte:'ondas',cor:5,f:[T_('Fim de Expediente','Os Vizinhos',116,1,'sol',5),T_('Verniz e Silêncio','Câmara Clara',70,2,'disco',1),T_('Poeira no Acervo','Baixa Frequência',82,4,'lua',2),T_('Elevador Parado','Ponto Cego',94,2,'cidade',5),T_('Maré Mansa','Lia Monteiro',86,3,'ondas',0),T_('Boa Noite, Turno','Turno B',64,0,'lua',4)]}];
const TODAS=PLAYLISTS.flatMap(p=>p.f);
const RECENTES={
 nina:[['Estrada de Terra','sexta 20:41'],['Pipoca no Quintal','sexta 12:10'],['Luz de Revelação','quinta 23:30'],['Café Sem Açúcar','quinta 08:05'],['Depois da Chuva','quarta 19:22']],
 vazamento:[['Plantão','quarta 07:50'],['Sala de Espera','terça 16:02'],['Foco no Teclado','terça 10:15'],['Fim de Expediente','segunda 18:04']],
 quadro:[['Fogueira Alta','sábado 20:30'],['Baião da Serra','sábado 19:45'],['Verniz e Silêncio','sexta 15:12'],['Poeira no Acervo','quinta 11:00']]};
const achar=t=>TODAS.find(f=>f.t===t);

// capas desenhadas com o nome
const DESENHO={
 serra:'<circle cx="70" cy="34" r="13" fill="#fff" opacity=".85"/><path d="M0 72L24 44 40 60 62 36 100 74V100H0Z" fill="#000" opacity=".35"/><path d="M0 82L30 62 52 78 76 58 100 80V100H0Z" fill="#000" opacity=".55"/>',
 sol:'<circle cx="50" cy="62" r="30" fill="#fff" opacity=".8"/>'+[0,1,2,3,4].map(i=>`<rect y="${58+i*9}" width="100" height="${2+i}" fill="#000" opacity=".45"/>`).join(''),
 chuva:Array.from({length:26},(_,i)=>`<path d="M${(i*37)%104} ${(i*53)%80}l-6 16" stroke="#fff" stroke-width="1.4" opacity=".5"/>`).join(''),
 lua:'<circle cx="68" cy="34" r="20" fill="#fff" opacity=".9"/><circle cx="77" cy="28" r="18" fill="#000" opacity=".45"/>'+Array.from({length:14},(_,i)=>`<circle cx="${(i*29)%96+2}" cy="${(i*17)%60+4}" r=".9" fill="#fff"/>`).join(''),
 fogo:'<path d="M50 20C66 40 74 52 68 68c-5 14-31 14-36 0-4-12 6-18 8-30 6 6 8 10 8 14 4-8 4-20 2-32Z" fill="#ffd54a"/><path d="M50 50c9 10 10 16 6 22-3 5-10 5-13 0-3-7 3-12 7-22Z" fill="#fff"/><path d="M28 80l44-10M28 70l44 10" stroke="#000" stroke-width="5" opacity=".5"/>',
 disco:'<circle cx="62" cy="40" r="32" fill="#000" opacity=".6"/><circle cx="62" cy="40" r="24" fill="none" stroke="#fff" opacity=".25"/><circle cx="62" cy="40" r="17" fill="none" stroke="#fff" opacity=".25"/><circle cx="62" cy="40" r="9" fill="#fff" opacity=".85"/>',
 ondas:[0,1,2,3,4,5].map(i=>`<path d="M-5 ${24+i*11}q15-12 30 0t30 0t30 0t30 0" fill="none" stroke="#fff" stroke-width="2.2" opacity="${.75-i*.1}"/>`).join(''),
 cidade:[[4,40],[18,26],[34,48],[48,18],[64,36],[80,28]].map(([x,y])=>`<rect x="${x}" y="${y}" width="13" height="${100-y}" fill="#000" opacity=".55"/><rect x="${x+3}" y="${y+6}" width="3" height="4" fill="#ffd54a"/><rect x="${x+7}" y="${y+18}" width="3" height="4" fill="#ffd54a"/>`).join(''),
 folha:'<g fill="#fff" opacity=".7"><path d="M60 14c24 4 30 30 8 46-18-6-26-28-8-46Z"/><path d="M30 34c18 2 26 20 12 36-16-4-24-20-12-36Z"/></g><path d="M62 18L64 78M31 38l13 40" stroke="#000" opacity=".4" stroke-width="1.5"/>'};
let nCapa=0;
function arteCapa(nome,sub,arte,cor){const id='cp'+(++nCapa),[a,b]=CORES_[cor%CORES_.length];
 const linhas=[];nome.split(' ').forEach(p=>{const u=linhas.length-1;u>=0&&(linhas[u]+' '+p).length<=11?linhas[u]+=' '+p:linhas.push(p)});
 const maior=Math.max(...linhas.map(l=>l.length)),fs=Math.min(15,130/maior);
 return `<svg class="arte" viewBox="0 0 100 100" role="img" aria-label="${nome}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".82"/></linearGradient></defs><rect width="100" height="100" fill="url(#${id})"/>${DESENHO[arte]}<rect width="100" height="100" fill="url(#${id}s)"/>${linhas.map((l,i)=>`<text x="7" y="${(sub?86:92)-(linhas.length-1-i)*fs*1.02}" font-family="Oswald,Impact,'Arial Narrow',sans-serif" font-weight="700" font-size="${fs}" fill="#fff">${l.toUpperCase()}</text>`).join('')}${sub?`<text x="7" y="95" font-family="system-ui,sans-serif" font-size="5.5" letter-spacing="1" fill="#fff" opacity=".8">${sub.toUpperCase()}</text>`:''}</svg>`}
const capaF=f=>arteCapa(f.t,f.a,f.arte,f.cor);

const som={caso:null,fila:[],i:0,on:false,passo:0,ac:null,relogio:null,gostei:new Set(),aba:'inicio',vista:'lista',lista:0,busca:'',aleatorio:false,repetir:false};
const DURA=160;
const atual=()=>som.fila[som.i];
const recentes=()=>RECENTES[som.caso].map(([t,q])=>({...achar(t),quando:q}));
function nota(freq,dur,tipo,vol){const a=som.ac,o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=tipo;o.frequency.value=freq;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur)}
function tocarPasso(){const f=atual(),esc=ESCALAS[f.esc],n=som.passo,s=[...f.t].reduce((a,c)=>a+c.charCodeAt(0),0),seg=30/f.bpm,base=174.6*2**((s%7)/12),hz=x=>base*2**(x/12),grau=[[0,3,2,1],[0,2,3,1],[0,1,3,2]][s%3][(n/16|0)%4];
 if(n%16===0)[0,2,4].forEach(k=>nota(hz(esc[(grau+k)%esc.length]),seg*15,'sine',.035));
 if(n%4===0)nota(hz(esc[grau]-12),seg*3.5,'triangle',.11);
 if((n*(3+s%5)+s)%6>1)nota(hz(esc[(n*(1+s%3)+(n>>2)+s)%esc.length]+((n>>5)%2?12:0)),seg*1.8,s%2?'triangle':'sine',.07);
 if(f.bpm>80){if(n%4===0)nota(95,.09,'sine',.14);if(n%2===1)nota(5200,.025,'square',.006)}
 som.passo++;if(som.passo>=DURA){som.repetir?som.passo=0:trocar(1)}else atualiza()}
function parar(){clearInterval(som.relogio);som.on=false}
function tocar(){parar();try{som.ac=som.ac||new (window.AudioContext||window.webkitAudioContext)();som.ac.resume()}catch(e){toast('Som indisponível neste navegador');return}
 som.on=true;som.relogio=setInterval(tocarPasso,30000/atual().bpm);render()}
const alternar=()=>som.on?(parar(),render()):tocar();
function trocar(d){const n=som.fila.length;som.i=som.aleatorio&&d>0?(som.i+1+Math.random()*(n-1)|0)%n:(som.i+d+n)%n;som.passo=0;som.on?tocar():render()}
function escolher(fila,i){som.fila=fila;som.i=i;som.passo=0;tocar()}
const tempoDe=p=>{const s=Math.round(p*30/atual().bpm);return `${s/60|0}:${String(s%60).padStart(2,'0')}`};
function atualiza(){const b=document.querySelector('.progresso input');if(b&&document.activeElement!==b){b.value=som.passo;document.querySelector('.progresso .ja').textContent=tempoDe(som.passo)}}
const irMusica=(muda)=>{Object.assign(som,muda);render();scrollTo(0,0)};

APPS.musica=['Música',()=>ic('#2a1550','#0c0716','<circle cx="30" cy="30" r="23" fill="#27d07a"/><path d="M25 40V20l17-4v20" fill="none" stroke="#0c0716" stroke-width="3.5" stroke-linejoin="round"/><circle cx="21" cy="40" r="5" fill="#0c0716"/><circle cx="38" cy="36" r="5" fill="#0c0716"/>')];
function linha(f,fila,i,detalhe){const b=bt(`${capaF(f)}<span><b>${f.t}</b><br><span class="mut">${f.a}${detalhe?' · '+detalhe:''}</span></span>${som.gostei.has(f.t)?'<i>♥</i>':''}`,()=>escolher(fila,i),'faixa'+(atual()?.t===f.t?' ativa':''));return b}
function cartoes(titulo,itens){const t=h(`<h3 class="secao">${titulo}</h3>`),g=h('<div class="rolo"></div>');itens.forEach(x=>g.append(x));app.append(t,g)}
const cartaoLista=(p,i)=>bt(`${arteCapa(p.n,'playlist',p.arte,p.cor)}<small>${p.d}</small>`,()=>irMusica({vista:'playlist',lista:i}),'cartao');
function tocando(){const f=atual();
 app.append(bt('⌄ Fechar player',()=>irMusica({vista:'lista'}),'fecharp'),h(`<div class="agora">${capaF(f)}<h2>${f.t}</h2><p class="mut">${f.a}</p></div>`));
 const barra=h(`<div class="progresso"><input type="range" min="0" max="${DURA-1}" value="${som.passo}" aria-label="Posição na música"><span class="ja">${tempoDe(som.passo)}</span><span>${tempoDe(DURA)}</span></div>`);
 barra.querySelector('input').oninput=e=>{som.passo=+e.target.value;barra.querySelector('.ja').textContent=tempoDe(som.passo)};
 const ctr=h('<div class="controles"></div>');
 const c=(txt,rotulo,fn,cls='')=>{const b=bt(txt,fn,'c '+cls);b.setAttribute('aria-label',rotulo);return b};
 ctr.append(c('⇄','Aleatório',()=>irMusica({aleatorio:!som.aleatorio}),som.aleatorio?'sim':''),c('⏮︎','Anterior',()=>trocar(-1)),c(som.on?'❚❚':'▶︎',som.on?'Pausar':'Tocar',alternar,'tocarb'),c('⏭︎','Próxima',()=>trocar(1)),c('↻','Repetir',()=>irMusica({repetir:!som.repetir}),som.repetir?'sim':''));
 const g=som.gostei.has(f.t),cor=bt(g?'♥ Curtida':'♡ Curtir',()=>{g?som.gostei.delete(f.t):som.gostei.add(f.t);render()},'curtir'+(g?' sim':''));
 app.append(barra,ctr,cor,h('<h3 class="secao">A seguir</h3>'));
 som.fila.slice(som.i+1,som.i+5).forEach((x,k)=>app.append(linha(x,som.fila,som.i+1+k)))}
function inicio(){const h_=+C().hora.split(':')[0];app.append(h(`<h2 class="ola">${h_<12?'Bom dia':h_<18?'Boa tarde':'Boa noite'}</h2>`));
 const g=h('<div class="atalhos"></div>');PLAYLISTS.forEach((p,i)=>g.append(bt(`${arteCapa(p.n,'',p.arte,p.cor)}<b>${p.n}</b>`,()=>irMusica({vista:'playlist',lista:i}))));app.append(g);
 const r=recentes();cartoes('Tocadas recentemente',r.map((f,i)=>bt(`${capaF(f)}<small>${f.quando}</small>`,()=>escolher(r,i),'cartao')));
 cartoes('Feito para este aparelho',PLAYLISTS.map(cartaoLista).reverse());
 const artistas=[...new Set(TODAS.map(f=>f.a))];cartoes('Artistas',artistas.map(a=>bt(`<span class="bola">${arteCapa(a,'','disco',[...a].length)}</span><small>${a}</small>`,()=>irMusica({aba:'buscar',vista:'lista',busca:a}),'cartao')))}
function buscar(){const q=h(`<input type="search" class="campo" placeholder="Faixa ou artista" aria-label="Buscar música">`),res=h('<div></div>');q.value=som.busca;
 const filtra=()=>{som.busca=q.value;res.innerHTML='';const s=q.value.trim().toLowerCase();
  if(!s){const g=h('<div class="generos"></div>');PLAYLISTS.forEach((p,i)=>g.append(cartaoLista(p,i)));res.append(g);return}
  const L=TODAS.filter(f=>(f.t+' '+f.a).toLowerCase().includes(s));L.forEach((f,i)=>res.append(linha(f,L,i)));if(!L.length)res.append(h('<p class="mut">Nada encontrado.</p>'))};
 q.oninput=filtra;app.append(q,res);filtra()}
function biblioteca(){const curt=TODAS.filter(f=>som.gostei.has(f.t)),r=recentes();app.append(h('<h3 class="secao">Músicas curtidas</h3>'));
 curt.length?curt.forEach((f,i)=>app.append(linha(f,curt,i))):app.append(h('<p class="mut">Toque no coração de uma faixa para guardar aqui.</p>'));
 app.append(h('<h3 class="secao">Histórico do aparelho</h3>'));r.forEach((f,i)=>app.append(linha(f,r,i,f.quando)))}
TELAS.musica=function(){topo('Música','home');
 if(som.vista==='tocando')tocando();
 else{if(som.vista==='playlist'){const p=PLAYLISTS[som.lista];app.append(bt('‹ Voltar',()=>irMusica({vista:'lista'}),'fecharp'),h(`<div class="agora">${arteCapa(p.n,'playlist',p.arte,p.cor)}<p class="mut">${p.d} · ${p.f.length} faixas</p></div>`),bt('▶︎ Tocar tudo',()=>{som.vista='tocando';escolher(p.f,0)},'tocartudo'));p.f.forEach((f,i)=>app.append(linha(f,p.f,i)))}
  else ({inicio,buscar,biblioteca})[som.aba]();}
 const pe=h('<div class="pem"></div>');
 if(som.vista!=='tocando'){const f=atual(),m=h('<div class="agoramini"></div>');m.append(bt(`${capaF(f)}<span><b>${f.t}</b><br><span class="mut">${f.a}</span></span>`,()=>irMusica({vista:'tocando'}),'nome'));const p=bt(som.on?'❚❚':'▶︎',alternar,'pp');p.setAttribute('aria-label',som.on?'Pausar':'Tocar');m.append(p);pe.append(m)}
 const abas=h('<div class="abas"></div>');[['inicio','⌂','Início'],['buscar','⌕','Buscar'],['biblioteca','▤','Biblioteca']].forEach(([id,i,n])=>abas.append(bt(`<span>${i}</span>${n}`,()=>irMusica({aba:id,vista:'lista'}),som.aba===id?'sim':'')));pe.append(abas);app.append(pe)};

const renderMusica=render;
render=function(){if(ST.caso&&som.caso!==ST.caso){parar();Object.assign(som,{caso:ST.caso,i:0,passo:0,aba:'inicio',vista:'lista',busca:''});som.fila=recentes()}
 if(ST.tela==='menu'||ST.tela==='lock')parar();
 renderMusica();if(!C())return;
 if(ST.tela==='home'){const g=app.querySelector('.apps'),w=app.querySelectorAll('.widgets .wid')[1];
  if(g){g.prepend(icone('musica'));if(g.children.length>12)g.querySelector('[aria-label="Câmera"]')?.remove()}
  if(w){const f=atual();w.innerHTML=`<span class="capinha">${capaF(f)}</span><small>${som.on?'TOCANDO':'OUVIDO POR ÚLTIMO'}</small><b>${f.t}</b><span class="mut">${f.a}</span>`;w.onclick=()=>ir('musica')}}
 else if(som.on&&ST.tela!=='musica'){const f=atual(),m=h('<div class="mini"></div>');m.append(bt(`♫ <b>${f.t}</b> · ${f.a}`,()=>ir('musica'),'nome'),bt('❚❚',alternar,'pausa'));m.lastChild.setAttribute('aria-label','Pausar');app.prepend(m)}};
render();
