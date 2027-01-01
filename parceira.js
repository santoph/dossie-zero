// a parceira: Investigadora Maya Nogueira, Polícia Civil
const MAYA={
 oi:{nina:['Sr. Zero? Investigadora Maya Nogueira, Polícia Civil. Não pergunte como achei seu contato.','O caso da Lívia parou na minha mesa como "saiu porque quis". Eu não acredito.','Você entra no celular. Eu cuido da rua. O que você achar aí não vale como prova sozinho: eu preciso de caminho para pedir ao juiz.'],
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
function opcoes(){const c=C(),p=P(),m=est(),d=document.createElement('div');d.className='mopc';
 d.append(bt('O que temos até agora?',()=>{minha('O que temos até agora?');dela(p.provas.length?`${p.provas.length} prova(s): ${p.provas.map(id=>nomeProva(c,id)).join('; ')}.`:'Nada ainda. Comece pelas mensagens e pelas fotos.');roda()}),
  bt('Como você faria?',()=>{minha('Como você faria?');dela(MAYA.metodo[m.met++%MAYA.metodo.length]);roda()}),
  bt('A polícia consegue algo?',()=>{minha('A polícia consegue algo?');dela(MAYA.policia[m.pol++%MAYA.policia.length]);roda()}),
  bt('Tenho um suspeito',()=>{const f=h('<div class="lista"></div>');c.suspeitos.forEach(s=>f.append(bt(s,()=>{fechar();minha('Acho que foi: '+s);dela(MAYA.suspeito);roda()},'card')));folha('Quem você suspeita?',f)}));
 if(p.dicas<c.dicas.length)d.append(bt('Estou travado (−10 pontos)',()=>{minha('Estou travado.');dela(c.dicas[p.dicas++]);roda()},'trava'));
 return d}
TELAS.maya=function(){const m=est();atualiza();
 app.innerHTML='';app.append(bt('‹ Início',()=>ir('home'),'mvoltar'),bt('<span class="mfoto"><img src="img/maya-rosto.jpg" alt=""></span><span><b>Inv. Maya Nogueira</b><br><span class="mut">Polícia Civil · sua parceira</span></span>',()=>folha('Inv. Maya Nogueira',h('<img class="mgrande" src="img/maya.jpg" alt="Maya na porta da delegacia, à noite">')),'mtopo'));
 m.msgs.forEach(([eu,t])=>{const b=h(`<div class="mmsg${eu?' eu':''}"></div>`);b.textContent=t;app.append(b)});
 app.append(opcoes());m.lidas=m.msgs.length;salvar();setTimeout(()=>scrollTo(0,document.body.scrollHeight),0)};
APPS.maya=['Maya',()=>'<span class="ic mayaic"><img src="img/maya-rosto.jpg" alt=""></span>'];
const ant=render;render=function(){ant();const c=C();if(!c||ST.tela!=='home')return;const p=P();if(!p.livre)return;
 const novas=atualiza();const g=app.querySelector('.apps');if(g&&!p.fim){const n=naoLidas();g.prepend(icone('maya',n));if(novas)toast('Maya mandou mensagem')}
 else if(g)g.prepend(icone('maya',naoLidas()))};
// Maya em todas as telas dos casos e no menu
const flutua=render;render=function(){flutua();document.querySelector('.maya-bola')?.remove();const c=C();if(!c||['menu','maya'].includes(ST.tela))return;if(ST.tela==='home'&&app.querySelector('.apps'))return;
 const m=est(),n=m.vistos.length?naoLidas():MAYA.oi[c.id].length;
 const x=bt(`<img src="img/maya-rosto.jpg" alt="">${n?`<i>${n}</i>`:''}`,()=>ir('maya'),'maya-bola');x.setAttribute('aria-label','Falar com a Maya');document.body.append(x)};
const menuAntes=TELAS.menu;TELAS.menu=function(){menuAntes();const alvo=app.querySelector('.ghost-card')||app.querySelector('.hero');if(!alvo)return;
 alvo.after(bt('<span class="ghost-mini mayamini"><img src="img/maya-rosto.jpg" alt=""></span><span><b>INV. MAYA</b><br><span class="mut">Sua parceira nos três casos</span></span>',()=>folha('Inv. Maya Nogueira',h('<div><img class="mgrande" src="img/maya.jpg" alt="Maya na porta da delegacia, à noite"><p class="texto">Investigadora da Polícia Civil. Trabalha com você em todos os casos: abra um deles e toque na foto dela.</p></div>')),'card ghost-card'))};
render();
})();
