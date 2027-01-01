// Caso 1, segunda camada: Sem Rosto, cifra, placa, áudio em pedaços e quem mentiu
(()=>{
const N=CASOS.find(c=>c.id==='nina');
const th=(nome,...m)=>{let t=N.threads.find(x=>x.nome===nome);if(!t){t={nome,m:[]};N.threads.push(t)}t.m.push(...m)};
th('Turma do Lumen 🍕',['sex 18:10','Raíssa','Hoje não saio de casa nem arrastada.'],['sex 23:10','Caio','Alguém viu minha irmã?'],['sex 23:14','Raíssa','Não vejo desde as 18h. Tô em casa desde as 19h, juro.','alibi'],['sex 23:15','Bruno','Eu tava no show. Tem foto.'],['sáb 08:30','Raíssa','Gente, não chama a polícia ainda. Ela deve aparecer.'],['sáb 08:31','Caio','Por que NÃO chamar??'],['sáb 08:40','Raíssa','Esquece. Apaga isso.']);
th('Sandra (vizinha)',['ter 07:30','Sandra','Nina, aquele carro prata parou aí de novo de madrugada.'],['sex 20:31','Sandra','Passou agora. A placa começa com RNK e termina com 17. O meio o poste não deixou ver.','sandra']);
N.mail.push({t:'Sua corrida foi cancelada',s:'App de corrida · sexta 20:46',c:'Você cancelou. Motivo informado: "já tenho carona". Carro que estava a caminho: branco. Aviso de segurança: um veículo PRATA, dígitos centrais 4E, foi denunciado por abordar passageiros na Praça se passando por motorista.',id:'corrida'});
NINA_POSTS.push({t:'raissa.m',s:'sexta 20:44 · Praça',c:'esperando com a minha doida favorita ✌️ (apagar depois)',img:`<span class="var" style="filter:brightness(.45) contrast(1.2)">${foto('raissa','Selfie de Raíssa à noite na praça')}</span>`});

N.qtd=8;N.exige=['placa','audio','confissao'];
N.provas.push('alibi','sandra','corrida','cifra','placa','audio','confissao');
EXTRA_Q.nina.push(['Quem o ajudou?',['Raíssa','Renan, o sobrinho que faz corrida','Bruno','Ninguém, ele agiu sozinho'],1],['Quem é o "R." da terceira foto, ainda em branco?',['Renan, o outro culpado','Raíssa, a próxima da lista','Uma cliente antiga','Rafaela, irmã de Lívia'],1]);
N.final='Sílvio Prado escolhia e vigiava. Renan, o sobrinho, buscava no carro prata RNK4E17. Há dois anos levaram Lívia Moura, e Sílvio passou a escrever no lugar dela. Nina embarcou na Praça achando que era carona do chefe. Raíssa viu e se calou: tinha contado a Sílvio sobre a câmera e passou a ser ameaçada. A foto em branco, com a etiqueta R., já era dela. Nina foi encontrada viva no Galpão 3, às 06h12. O caso de Lívia foi reaberto.';
N.dicas.length=0;N.dicas.push('Nem tudo que disseram na turma é verdade. Compare horários com a rede social.','Duas pessoas viram partes da mesma placa.','No áudio, repare no que muda de um pedaço para o outro.');

const nomes={cifra:'Sem Rosto: "Pergunte quem dirigia"',placa:'Cadastro: placa RNK4E17, Renan Prado',audio:'Áudio de Nina recuperado: "não é só ele"',confissao:'Confissão de Raíssa'};
const nomeAnt=nomeProva;nomeProva=(c,id)=>nomes[id]||nomeAnt(c,id);

const cesar=(s,n)=>s.replace(/[A-Z]/g,l=>String.fromCharCode((l.charCodeAt(0)-65+n)%26+65));
const limpo=s=>s.normalize('NFD').replace(/[^A-Za-z0-9]/g,'').toUpperCase();
const FRASE='PERGUNTE QUEM DIRIGIA';
// pedaços do áudio, na ordem certa (a bateria vai caindo)
const AUDIO=[[9,'…entrei no carro prata, na praça…'],[8,'…ele disse que o Sílvio mandou me buscar…'],[6,'…quando virou pra estrada velha eu entendi…'],[4,'…se alguém ouvir, não é só ele…'],[2,'…a Rai viu. Ajudem a Rai…']];
const MISTURA=[2,4,0,3,1];

const ganha=(id,txt)=>{const p=P();if(!p.provas.includes(id))p.provas.push(id);salvar();toast(txt);render()};
const errou=txt=>{const p=P();p.errouQ=(p.errouQ||0)+1;salvar();toast(txt+' (−3 pontos)')};
const bloco=html=>h(`<div class="passo">${html}</div>`);
const anon=t=>app.append(h(`<div class="anonmsg"><small>Sem Rosto</small>${t}</div>`));
function senha(rotulo,certa,ok){const f=h(`<form class="passo"><p class="kick">${rotulo}</p><input type="text" autocomplete="off" autocapitalize="characters" aria-label="${rotulo}"><button class="pri">Enviar</button></form>`);
 f.onsubmit=e=>{e.preventDefault();limpo(f.querySelector('input').value)===limpo(certa)?ok():errou('Errado. Ele está rindo de você.')};return f}
const resolvido=(titulo,txt,id)=>{const d=bloco(`<p class="kick">✓ ${titulo}</p><p>${txt}</p>`);d.append(marca(id));app.append(d)};

APPS.anon=['???',()=>ic('#3a0b10','#050506','<path d="M30 10c11 0 17 9 17 21 0 13-8 23-17 23S13 44 13 31c0-12 6-21 17-21Z" fill="#000" stroke="#ff2b36" stroke-width="2"/><path d="M20 29h7M33 29h7" stroke="#ff2b36" stroke-width="3" stroke-linecap="round"/>')];
TELAS.anon=function(){topo('Sem Rosto','home');const p=P();p.m=p.m||{ordem:[]};const m=p.m;
 anon('Você está olhando só para um homem. Foi isso que a polícia fez há dois anos.');
 anon(`<span class="code">${cesar(FRASE,3)}</span><br>Conte como a porta dela.`);
 if(!m.c){app.append(senha('O que está escrito?',FRASE,()=>{m.c=1;ganha('cifra','Mensagem decifrada')}));return}
 resolvido('Decifrado','"Pergunte quem dirigia."','cifra');
 anon('Nina não foi andando até a estrada velha. Me diga a placa inteira e eu te dou um nome.');
 if(!m.p){app.append(senha('Placa (7 caracteres)','RNK4E17',()=>{m.p=1;ganha('placa','Cadastro encontrado')}));return}
 resolvido('Cadastro do veículo','Prata · RNK4E17 · RENAN PRADO, 24 anos. Motorista por conta própria. Sobrinho de Sílvio.','placa');
 anon('Ela tentou gravar um áudio no caminho. O celular salvou em pedaços. Monte.');
 if(!m.a){const b=bloco('<p class="kick">Áudio fragmentado · toque na ordem</p>');
  MISTURA.forEach(i=>{const [bat,txt]=AUDIO[i],usado=m.ordem.indexOf(i);b.append(bt(`${usado>=0?`<b>${usado+1}.</b> `:'▶ '}${txt}<br><span class="mut">🔋 ${bat}%</span>`,()=>{if(usado>=0)return;m.ordem.push(i);
   if(m.ordem.length===AUDIO.length){if(m.ordem.every((x,k)=>x===k)){m.a=1;ganha('audio','Áudio reconstruído');return}m.ordem=[];errou('O áudio não faz sentido assim')}salvar();const y=scrollY;render();scrollTo(0,y)},'pedaco'+(usado>=0?' on':'')))});app.append(b);return}
 resolvido('Áudio reconstruído','"'+AUDIO.map(x=>x[1].replace(/…/g,'')).join(' ')+'"','audio');
 anon('Alguém viu e ficou calada. Não adianta pedir. Mostre que você sabe que ela mentiu.');
 if(!m.r){const b=bloco('<p class="kick">Conversa com Raíssa</p><p class="msg">Já falei: fiquei em casa a noite toda. Para de me perguntar.</p><p class="mut">O que você mostra a ela?</p>');
  [['A foto do Bruno no show',0],['A publicação dela na Praça, sexta 20:44',1],['A mensagem da vaga no casamento',0],['A agenda do Sílvio',0]].forEach(([t,ok])=>b.append(bt(t,()=>{if(ok){m.r=1;ganha('confissao','Raíssa começou a falar')}else errou('Raíssa: "Isso não prova nada."')},'pedaco')));app.append(b);return}
 resolvido('Confissão de Raíssa','"Eu contei ao Sílvio que ela pegou a câmera. Depois vi a Nina entrar no carro do Renan. Ele sabe onde eu moro. Hoje chegou uma foto da minha janela."','confissao');
 anon('Três fotos na parede dele. Duas com rosto. Agora você sabe de quem é a terceira. Corra.')};
const casaAnt=TELAS.home;TELAS.home=function(){casaAnt();const g=app.querySelector('.apps');if(!g||C()?.id!=='nina')return;const p=P();
 if(p.provas.length>=4){const m=p.m||{};g.append(icone('anon',m.r?0:1));if(!p.avisoAnon){p.avisoAnon=1;salvar();toast('Um aplicativo novo apareceu no celular…')}}};
render();
})();
