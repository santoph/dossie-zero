// a parceira: Investigadora Maya Nogueira, Polícia Civil
const MAYA={
 oi:{nina:['Sr. Zero? Investigadora Maya Nogueira, Polícia Civil. Não pergunte como achei seu contato.','A Nina não voltou. Há dois anos, outra moça do mesmo estúdio, a Lívia, foi arquivada como "saiu porque quis". Não acredito em coincidência.','Você entra no celular. Eu cuido da rua. O que você achar aí não vale como prova sozinho: eu preciso de caminho para pedir ao juiz.'],
  vazamento:['Maya de novo. A empresa quer achar um culpado até sexta, e culpado rápido costuma ser o errado.','Anote sempre horário e origem de cada coisa. Sem isso a prova morre na audiência.'],
  quadro:['Cidade pequena, quadro sumido e todo mundo com opinião. Sou eu, Maya.','Não me traga fofoca. Traga horário, dinheiro e quem tinha a chave.']},
 marcos:[
  [p=>p.provas.length>=2,'Primeiras provas na mão. Agora monte a linha do tempo: o que aconteceu, a que horas, e quem diz isso.'],
  [p=>p.provas.length>=4,'Olhei seu material. Cada álibi precisa de uma segunda fonte. Quem só tem a própria palavra continua na lista.'],
  [p=>p.m?.c,'Você quebrou a cifra. Bom trabalho. Mas quem manda charada quer escolher para onde você olha. Não olhe só para lá.'],
  [p=>p.m?.p,'Achou a placa. Registro mostra de quem é o carro, não quem estava dirigindo. Não confunda as duas coisas.'],
  [p=>p.m?.a,'Ouvi o áudio que você remontou. Gravação fora de ordem engana. Agora procure quem sabe e está calado.'],
  [p=>p.m?.r,'Alguém começou a falar. Confira cada frase contra o que você já tem. Quem confessa um pedaço esconde outro.'],
  [p=>p.provas.length>=8,'Já dá para fechar. Antes de acusar, responda: por quê, como e quando. Se faltar um, ainda não acabou.']],
 erro:'Acusação furada, parceiro. Acontece. Volte no que você deu como certo sem conferir.',
 metodo:['Separe o que você viu do que você deduziu. Escreva em duas colunas.','Foto tem fundo. Olhe relógio, sombra, cartaz, placa e reflexo.','Mensagem apagada, horário estranho e resposta rápida demais também são informação.','Compare o que a pessoa disse no privado com o que ela publicou.','Dinheiro deixa rastro: valor, data e para quem.','Tente derrubar a sua própria teoria. Se ela aguentar, aí sim.'],
 policia:['Dados de operadora e de banco eu só consigo com ordem judicial. Para pedir, preciso de um motivo escrito, e é isso que suas provas constroem.','Câmera de rua costuma apagar as imagens em poucos dias. Se achar um lugar com hora, me diga logo.','Não responda ameaça. Guarde o print com data e hora: isso também é prova.'],
 suspeito:'Então me convença. Qual o motivo? Como essa pessoa fez? Onde estava na hora? E qual prova sustenta cada resposta? Eu não assino palpite.'
};
(()=>{
const est=()=>{const p=P();return p.maya||(p.maya={msgs:[],vistos:[],lidas:0,met:0,pol:0,erros:0})};
const dela=t=>est().msgs.push([0,t]),minha=t=>est().msgs.push([1,t]);
function atualiza(){const c=C(),p=P(),m=est();let n=0;
 if(!m.vistos.includes('oi')){m.vistos.push('oi');MAYA.oi[c.id].forEach(dela);n++}
 MAYA.marcos.forEach(([cond,t],i)=>{if(!m.vistos.includes(i)&&cond(p)){m.vistos.push(i);dela(t);n++}});
 if(p.erros>m.erros){m.erros=p.erros;dela(MAYA.erro);n++}
 if(n)salvar();return n}
const naoLidas=()=>est().msgs.slice(est().lidas).filter(x=>!x[0]).length;
const roda=()=>{salvar();render();scrollTo(0,document.body.scrollHeight)};
let digitando=0;
function envia(texto,respostas,foco){const m=est();minha(texto);digitando++;roda();if(foco)app.querySelector('.menvia input')?.focus();
 const id=ST.caso;setTimeout(()=>{digitando--;respostas.forEach(r=>m.msgs.push([0,r]));salvar();if(ST.tela==='maya'&&ST.caso===id){const tinha=document.activeElement?.closest('.menvia'),rasc=app.querySelector('.menvia input')?.value;render();const i=app.querySelector('.menvia input');if(i&&rasc)i.value=rasc;if(tinha)i.focus();scrollTo(0,document.body.scrollHeight)}},700+Math.random()*600)}
function opcoes(){const c=C(),p=P(),m=est(),d=document.createElement('div');d.className='mopc';
 d.append(bt('O que temos até agora?',()=>{minha('O que temos até agora?');dela(p.provas.length?`${p.provas.length} prova(s): ${p.provas.map(id=>nomeProva(c,id)).join('; ')}.`:'Nada ainda. Comece pelas mensagens e pelas fotos.');roda()}),
  bt('Como você faria?',()=>{minha('Como você faria?');dela(MAYA.metodo[m.met++%MAYA.metodo.length]);roda()}),
  bt('A polícia consegue algo?',()=>{minha('A polícia consegue algo?');dela(MAYA.policia[m.pol++%MAYA.policia.length]);roda()}),
  bt('E agora?',()=>envia('E agora, o que eu faço?',[proximoPasso(c,p)])),
  bt('Mostrar uma prova',()=>{if(!p.provas.length)return envia('Quero te mostrar uma prova.',['Você ainda não guardou nenhuma.']);const f=h('<div class="lista"></div>');p.provas.forEach(id=>f.append(bt(nomeProva(c,id),()=>{fechar();envia('Olha essa: '+nomeProva(c,id),[reagePrava(c,id)])},'card')));folha('Qual prova?',f)}),
  bt('Falar de alguém',()=>{const f=h('<div class="lista"></div>');Object.entries(GENTE[c.id]).forEach(([k,v])=>{const N=k==='mae'?'A mãe':v.match(/^(Dona |Seu |A )?[A-ZÀ-Ú][a-zà-ú]+/)?.[0]||k;f.append(bt(N,()=>{fechar();envia('E sobre '+N+'?',[v])},'card'))});folha('Sobre quem?',f)}),
  bt('Tenho um suspeito',()=>{const f=h('<div class="lista"></div>');c.suspeitos.forEach(s=>f.append(bt(s,()=>{fechar();m.teoria={nome:s,r:[]};envia('Acho que foi: '+s,['Então me convença. Primeiro: qual o motivo?'])},'card')));folha('Quem você suspeita?',f)}));
 if(p.dicas<c.dicas.length)d.append(bt('Estou travado (−10 pontos)',()=>{minha('Estou travado.');dela(c.dicas[p.dicas++]);roda()},'trava'));
 return d}
TELAS.maya=function(){const m=est();atualiza();
 app.innerHTML='';document.querySelector('.bolha')?.remove();app.append(bt(doMenu?'‹ Casos':'‹ Voltar',()=>ir(doMenu?'menu':'home'),'mvoltar'),bt('<span class="mfoto"><img src="img/maya-rosto.jpg" alt=""></span><span><b>Inv. Maya Nogueira</b><br><span class="mut">Polícia Civil · sua parceira</span></span>',()=>folha('Inv. Maya Nogueira',h('<img class="mgrande" src="img/maya.jpg" alt="Maya na porta da delegacia, à noite">')),'mtopo'));
 if(doMenu){const f=h('<div class="mcasos"></div>');CASOS.forEach(c=>f.append(bt(c.titulo||c.nome||c.id,()=>abrir(c.id,true),c.id===ST.caso?'on':'')));app.append(f)}
 m.msgs.forEach(([eu,t])=>{const b=h(`<div class="mmsg${eu?' eu':''}"></div>`);b.textContent=t;app.append(b)});
 if(digitando)app.append(h('<div class="mmsg digitando">digitando…</div>'));
 app.append(opcoes());
 const f=h('<form class="menvia"><input type="text" placeholder="Escreva para a Maya" aria-label="Mensagem" autocomplete="off" maxlength="200"><button>Enviar</button></form>');
 f.onsubmit=e=>{e.preventDefault();const v=f.querySelector('input').value.trim();if(!v)return;envia(v,responde(C(),P(),est(),v),true)};app.append(f);m.lidas=m.msgs.length;salvar();setTimeout(()=>scrollTo(0,document.body.scrollHeight),0)};
let doMenu=false;
const abrir=(id,menu)=>{doMenu=menu;ST.caso=id;ir('maya')};
const linha=render;render=function(){linha();const c=C();if(!c||ST.tela!=='home')return;const p=P();if(!p.livre)return;
 const topo=app.querySelector('.topo-h');if(!topo)return;const novas=atualiza(),n=naoLidas();
 topo.querySelector('.pill').after(bt(`<img src="img/maya-rosto.jpg" alt="">Maya${n?`<i>${n}</i>`:''}`,()=>abrir(c.id,false),'pill mpill'));if(novas&&!p.fim)toast('Maya mandou mensagem')};
const menuAntes=TELAS.menu;TELAS.menu=function(){menuAntes();const alvo=app.querySelector('.ghost-card')||app.querySelector('.hero');if(!alvo)return;
 alvo.after(bt('<span class="ghost-mini mayamini"><img src="img/maya-rosto.jpg" alt=""></span><span><b>INV. MAYA</b><br><span class="mut">Contato direto com você</span></span>',()=>abrir(CASOS.some(c=>c.id===ST.caso)?ST.caso:CASOS[0].id,true),'card ghost-card'))};
render();
})();
// sem a bolha do cliente por cima da conversa
(()=>{const ant=render;render=function(){ant();if(ST.tela==='maya')document.querySelectorAll('.bolha').forEach(x=>x.remove())}})();
