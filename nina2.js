// Caso 1 ampliado e mais sombrio: a segunda desaparecida, o celular cheio, tudo tocável e a nova acusação
(()=>{
const N=CASOS.find(c=>c.id==='nina');
const add=(nome,m,topoLista)=>{let t=N.threads.find(x=>x.nome===nome);if(!t){t={nome,m:[]};topoLista?N.threads.unshift(t):N.threads.push(t)}return t};
// mensagens novas entram antes (mais antigas) ou depois, mantendo a ordem do tempo
const antes=(nome,...m)=>add(nome).m.unshift(...m), depois=(nome,...m)=>add(nome).m.push(...m);
antes('Bruno',['seg 23:02','Nina','Você passou na minha rua de novo. Eu vi o carro.'],['seg 23:05','Bruno','Só queria ver se você tava bem.'],['seg 23:06','Nina','Isso não é normal, Bruno.'],['ter 01:14','Bruno','Tem um homem parado na sua esquina. Não sou eu.','vulto']);
depois('Bruno',['sáb 03:40','Bruno','Nina? Me disseram que você sumiu. Eu não fiz nada. Eu juro.']);
antes('Raíssa',['seg 11:20','Raíssa','Achei uma câmera velha no armário do fundo. Não é de ninguém daqui.'],['seg 11:24','Nina','Tem cartão dentro?'],['seg 11:25','Raíssa','Tem. Etiqueta escrita "L.M."'],['seg 11:31','Nina','Não mostra pro Sílvio. Deixa comigo.','camera',1]);
add('Mãe').m.push(['qua 19:02','Mãe','Filha, você tá magra. Vem jantar domingo.'],['qua 19:40','Nina','Vou sim. Preciso te contar uma coisa do trabalho.'],['qui 07:15','Mãe','Sonhei que você me chamava de um lugar escuro. Acordei tremendo.'],['qui 07:20','Nina','Mãe... para. Tá tudo bem.'],['sex 20:06','Mãe','Você prometeu ligar.'],['sáb 06:12','Mãe','NINA ATENDE']);
add('Estúdio Lumen (grupo)').m.push(['ter 09:00','Sílvio','Ninguém mexe no armário do fundo. Material antigo.'],['ter 09:02','Raíssa','Ok!'],['qui 18:30','Sílvio','Nina, você ficou até tarde ontem. O que estava procurando?'],['qui 18:44','Nina','Um cabo. 🙂'],['sex 18:01','Sílvio','Fechei o estúdio. Bom fim de semana a todos.']);
add('Sílvio').m.push(['mar 14:10','Sílvio','Você tem um olhar bonito. A Lívia também tinha.','tinha',1],['ter 22:48','Sílvio','Sua luz da sala fica acesa até tarde.','luz',1],['qua 08:00','Sílvio','Bom dia! Separei os álbuns pra entrega.'],['qui 23:59','Sílvio','Algumas portas, quando a gente abre, não fecham mais.','porta']);
add('Lívia M.').m.push(['há 2 anos','Lívia','Nina, prazer! Vou te passar tudo antes de sair do estúdio.'],['há 2 anos','Lívia','Se um dia eu sumir, não acredita em cartão-postal.','postal'],['há 2 anos','Lívia','Oi!! Me mudei pra Portugal 🇵🇹 tô ótima, não me procura','portugal'],['há 1 ano','Nina','Saudade. Me manda uma foto daí?'],['há 1 ano','Lívia','Depois mando. Beijos'],['qui 22:31','Nina','Quem está usando o número da Lívia?'],['qui 22:33','Lívia','Você devia estar dormindo.','dormindo']);
add('Número desconhecido').m.unshift(['seg 02:11','??? (final 4471)','[foto] Você na sua janela. Nem me viu.','janela'],['ter 02:13','??? (final 4471)','Fecha a cortina.'],['qui 02:10','??? (final 4471)','A outra também era curiosa.','outra']);
depois('Número desconhecido',['sáb 04:02','??? (final 4471)','Quem está com o celular dela?']);
add('Dona Célia').m.push(['qui 10:02','Dona Célia','Filha, o Sílvio insistiu no Pix na conta dele.'],['qui 10:15','Nina','Me manda o comprovante? E não comenta com ele.'],['qui 10:20','Dona Célia','Mandei por e-mail. A outra moça também me pediu isso, a Lívia. Lembra dela?','celia']);
add('Caio').m.push(['qua 21:00','Nina','Se eu te mandar uma senha estranha, guarda.'],['qua 21:01','Caio','Vc anda vendo muito filme kkk'],['qui 21:30','Nina','Caio, acho que a Lívia nunca foi pra Portugal.','nunca'],['qui 21:31','Caio','Quem??'],['sex 21:14','Caio','Cadê vc?'],['sex 23:50','Caio','Nina, a Pipoca tá chorando na porta.']);
add('Pet Shop Focinho').m.push(['sex 09:00','Pet Shop','Banho da Pipoca confirmado sábado 10h 🐾']);
add('Banco').m.push(['sex 16:00','Banco','Compra aprovada: R$ 12,00 na padaria.']);

const M2=(t,s,c,id)=>({t,s,c,id});
N.mail.push(M2('Seu pedido de certidão','Cartório · quarta','Não consta registro de saída do país em nome de LÍVIA MOURA nos documentos apresentados. Procure a Polícia Federal.','certidao'),
 M2('RE: minha filha','Lúcia Moura · quinta','Moça, há dois anos só recebo mensagens escritas da Lívia. Ela nunca mais atendeu. Nunca mais mandou áudio. Me ajuda.','helena'),
 M2('Aviso de acesso','Segurança da conta · sexta 23:52','Novo acesso à sua nuvem a partir de um computador com o nome LUMEN-PC.','acesso'));
N.drive.push(M2('L.M._cartao_recuperado','recuperado segunda','38 fotos. Nas últimas, a mesma parede de madeira e o mesmo chaveiro amarelo. A última é escura.','cartaoLM'),
 M2('lista_de_horarios.txt','criado quinta','"02:10 ele passa. Carro prata. Não é o Bruno."','horarios'));
N.web.push(M2('Lívia Moura fotógrafa desaparecida','quinta 22:40','Nenhum boletim. Um perfil parado há dois anos.'),M2('como saber se alguém saiu do país','quinta 22:52','Pesquisa de Nina.'),M2('câmera escondida no quarto como achar','ter 02:30','Pesquisa de Nina.'),M2('medo de dormir sozinha','qua 03:05','Pesquisa de Nina.'));
N.ligacoes.push(['qui 02:09','Número desconhecido','recebida, 1min 12s · só respiração'],['qui 22:35','Lívia M.','recusada'],['sex 19:50','Mãe','perdida'],['sáb 04:04','Número desconhecido','perdida']);
N.notas.push({t:'Diário: seg',senha:'',id:'d1',c:'Achei o cartão da câmera. Tem foto de um galpão de madeira com uma porta trancada. Tem foto de uma moça dormindo.',livre:1},
 {t:'Diário: qui',senha:'',id:'d2',c:'Não é a primeira vez que ele faz isso. Liguei pro número da Lívia. Quem atendeu só respirou.',livre:1},
 {t:'🔒 L.M.',senha:'2908',dica:'O aniversário dela (dia e mês). A mãe nunca deixa de postar.',id:'albumLM',c:'Fotos do cartão: a porta de um depósito com o número 3; um casaco dela num prego; um calendário marcado até o dia em que ela "viajou". Na borda de uma foto, refletido num vidro, um homem de óculos segura a câmera.'});

const post=(t,s,c,img)=>({t,s,c,img});
NINA_POSTS.push(post('lucia.moura','29 de agosto','Parabéns, minha Lívia. Onde você estiver. 🕯️',cena('🕯️','#1a1216')),
 post('livia.fotografa','há 2 anos','Última publicação: "testando lente nova no depósito"',cena('▦','#15181c')));

// fotos novas: cenas desenhadas e variações escuras
const im=(n,e)=>`<span class="var" style="${e}">${foto(n)}</span>`;
const papel=(linhas,cor='#e9e4d6',tx='#1b1b1b')=>S(R(45,12,210,146,cor)+linhas.map((l,i)=>T(150,38+i*22,l,12,tx)).join(''),'#0b0c10');
const noite=(olho)=>S('<rect x="60" y="20" width="180" height="130" fill="#0d1017"/><rect x="72" y="32" width="156" height="106" fill="#2a1f14"/><path d="M150 32v106M72 85h156" stroke="#0d1017" stroke-width="6"/><path d="M100 138c4-34 22-46 34-30 14-6 36 4 46 30Z" fill="#090705"/>'+(olho?T(250,160,'02:11',11,'#ff5a5a'):''),'#020305');
const f=(d,t,svg,id)=>N.fotos.push({d,t,svg,id});
f('seg 02:11','Recebida: você dormindo',noite(1),'fotoJanela');
f('ter 02:13','Recebida: a mesma janela, mais perto',noite(0)+'<p class="mut">Ampliada, a lente pegou o reflexo de um carro prata.</p>','reflexo');
f('qui 01:58','A rua, vista da sua janela',im('serra','filter:brightness(.22) contrast(1.5) grayscale(1)'),'rua');
f('sex 16:40','Print: agenda do Sílvio',papel(['SEX 18h fechar','SEX 19h30 ligar p/ N.','SEX 21h G3','SÁB 02h buscar lona']),'agendaS');
f('qua 15:02','Armário do fundo',papel(['CAIXA L.M.','câmera · crachá · 1 brinco','NÃO ABRIR'],'#6b5236','#f4ead6'),'armario');
f('há 2 anos','Cartão-postal "de Lisboa"',papel(['LISBOA 🇵🇹','"Tô ótima, não me procura"','carimbo: Correios · MG'],'#d9c9a0'),'postalF');
f('recuperada','Parede de blocos',im('galpao','filter:brightness(.35) sepia(1) hue-rotate(-40deg) saturate(2)'),'blocos');
f('recuperada','Chaveiro, de novo',im('chaveiro','filter:grayscale(1) contrast(1.6) brightness(.6)'),'chave2');
f('qua 12:10','Raíssa no estúdio',im('raissa','filter:saturate(.7)'));f('sex 20:49','Bruno no show (enviada por ele)',im('show','filter:contrast(1.1)'),'showF');
f('sex 21:01','Sofá do Sílvio (print da rede)',im('tv','filter:brightness(.7)'),'tvF');f('ter 10:00','Caio dormindo no sofá',im('caio','filter:brightness(.8)'));
f('dom','Pipoca dormindo',im('pipoca','filter:brightness(.6) sepia(.3)'));f('qui 23:59','Foto tremida, sem foco',im('galpao','filter:blur(6px) brightness(.4)'));

N.mapa=[['sex 18:05','Estúdio Lumen','Saída registrada'],['sex 19:38','Casa','Recebe ligação do final 4471'],['sex 20:31','Carro prata visto saindo do centro','compartilhado por vizinho'],['sex 20:44','Ponto de ônibus da Praça','parado 6 min'],['sex 20:58','Estrada Velha, km 4','em movimento, como passageira'],['sex 21:04','Galpão 3','conectou ao Wi-Fi GALPAO3'],['sex 21:16','Galpão 3','desligamento manual'],['sáb 01:10','Aparelho religado no Estúdio Lumen','alguém deixou o celular na bolsa']];
N.banco=[['qui 09:12','Pix recebido · L. MOURA','R$ 0,01 · mensagem: "o G3"','pix'],['qui 14:40','Padaria','− R$ 9,50'],['sex 16:00','Padaria','− R$ 12,00'],['sex 20:46','Aplicativo de corrida','cancelada pelo passageiro'],['sex 23:52','Tentativa de acesso','bloqueada · LUMEN-PC']];
N.extra.push({precisa:'albumLM',label:'A Lívia não viajou. Ela esteve no mesmo galpão.',msgs:['Meu Deus. A mãe dela mora duas ruas daqui.','Dois anos... e ele mandando mensagem como se fosse ela?','Acha a minha irmã. Por favor. Agora.']});
N.intro='Nina Alves não voltou para casa. Dois anos atrás, outra fotógrafa do mesmo estúdio "se mudou" sem se despedir. Você é o Sr. Zero.';
N.ameaca='Eu sei que não é ela mexendo. Eu conheço o jeito que ela toca na tela.';
N.provas.push('isca','fotoJanela','rua','nunca','outra','janela','certidao','helena','acesso','cartaoLM','albumLM','horarios','pix','agendaS','blocos','reflexo','armario','postalF','portugal','postal','tinha','luz','celia','camera','dormindo','d1','d2','rota');
N.final='Sílvio Prado atraiu Nina com o número que ninguém conhecia. Há dois anos fez o mesmo com Lívia Moura, e depois passou a escrever no lugar dela. Nina foi encontrada viva na sala trancada do Galpão 3, às 06h12. No fundo do depósito, a polícia achou o casaco de Lívia ainda no prego. O caso dela foi reaberto. Na parede havia uma terceira foto, em branco, com uma etiqueta: R.';
N.dicas.push('Alguém pesquisou Lívia antes de sumir. Comece por essa conversa.','A senha do álbum L.M. está numa publicação de aniversário.');
})();

const nomeBase=nomeProva;
nomeProva=(c,id)=>id==='rota'?'Mapa: Nina no Galpão 3 às 21h04':id==='pix'?'Banco: Pix de R$ 0,01 "o G3"':nomeBase(c,id);

// notas sem senha já abertas
const notasBase=TELAS.notas;TELAS.notas=function(){const p=P();C().notas.forEach(n=>{const ch=ST.caso+':'+n.id;if(n.livre&&!p.abertas.includes(ch))p.abertas.push(ch)});notasBase()};

// apps novos: Mapa e Banco
APPS.mapa=['Mapa',()=>ic('#dff3d8','#a9d6f5','<path d="M8 42L24 30 34 38 52 18" fill="none" stroke="#2f6df0" stroke-width="4"/><path d="M40 10a10 10 0 0 1 10 10c0 8-10 18-10 18S30 28 30 20a10 10 0 0 1 10-10Z" fill="#e5342b"/><circle cx="40" cy="20" r="4" fill="#fff"/>')];
APPS.banco=['Banco',()=>ic('#1f8a70','#0b3d34','<path d="M10 24L30 12l20 12Z" fill="#fff"/><path d="M15 28v14M25 28v14M35 28v14M45 28v14M10 47h40" stroke="#fff" stroke-width="4"/>')];
const linhaProva=(l,id)=>{const d=h(`<div class="card"><p class="kick">${l[0]}</p><b>${l[1]}</b><p class="mut">${l[2]}</p></div>`);if(id)d.append(marca(id));return d};
TELAS.mapa=function(){topo('Mapa','home');const pts=[[30,30],[70,55],[110,45],[135,80],[180,95],[245,130],[248,132],[40,60]],[ini,fim]=C().pontos||['Estúdio','G3'];
 app.append(h(`<div class="card photo">${S('<path d="M0 60H300M0 120H300M80 0V170M200 0V170" stroke="#2b3140" stroke-width="7"/><polyline points="'+pts.slice(0,7).join(' ')+'" fill="none" stroke="#ff4d55" stroke-width="3" stroke-dasharray="6 4"/>'+pts.slice(0,7).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#ff4d55"/>`).join('')+T(245,155,fim,13,'#ff8a8f')+T(35,20,ini,11),'#11151d')}</div>`),h(`<p class="kick" style="margin-bottom:8px">${C().mapaTitulo||'Sexta-feira, histórico de localização'}</p>`));
 C().mapa.forEach(l=>app.append(linhaProva(l,l[1]==='Galpão 3'&&l[0]==='sex 21:04'?'rota':0)))};
TELAS.banco=function(){topo('Banco','home');app.append(h(`<div class="card"><p class="kick">Saldo</p><h3 style="font-size:28px">${C().saldo||'R$ 214,37'}</h3></div>`));C().banco.forEach(l=>app.append(linhaProva(l,l[3])))};
const casa2=TELAS.home;TELAS.home=function(){casa2();const g=app.querySelector('.apps');if(g&&C()?.mapa)g.append(icone('mapa'),icone('banco',1))};

// tudo que aparece na tela abre uma ficha de análise
const META={
 'Você devia estar dormindo.':'Enviada pela versão de computador. Aparelho conectado: LUMEN-PC.',
 'Oi!! Me mudei pra Portugal 🇵🇹 tô ótima, não me procura':'Enviada pela versão de computador, às 02:14 no horário do Brasil.',
 'Depois mando. Beijos':'Enviada por computador. Nenhum áudio ou foto desde a suposta mudança.',
 'Vem no galpão 21h. Vem sozinha. É sobre o Bruno.':'Número pré-pago, final 4471. Ativado há dois anos, na semana em que Lívia "viajou".',
 'Fechei o estúdio. Bom fim de semana a todos.':'Enviada com o aparelho em movimento, fora do estúdio.',
 'NINA ATENDE':'Entregue, não lida.'};
const analisavel=(el,titulo,extra)=>tocavel(el,()=>{const c=el.cloneNode(true);c.querySelectorAll('button').forEach(b=>b.remove());c.removeAttribute('role');c.removeAttribute('tabindex');c.classList.remove('toca','new');c.style.animationDelay='';folha(titulo,c,extra&&`<p class="kick">Análise do ZeroKit</p><p class="mut">${extra}</p>`)});
const renderTudo=render;
render=function(){renderTudo();if(!C()||['menu','lock','hack','perguntas','acusar','home'].includes(ST.tela))return;
 app.querySelectorAll('.chat .msg').forEach(el=>{const achou=Object.keys(META).find(k=>el.textContent.includes(k));analisavel(el,'Detalhes da mensagem',achou?META[achou]:ST.tela==='thread'?'Enviada pelo celular. Nada de incomum nos dados da mensagem.':'Conversa entre você e o cliente.')});
 app.querySelectorAll('#app>.card:not(button):not(.toca),#app>.q,.visor,.clock,.term+form p').forEach(el=>{if(!el.querySelector('form')&&!el.classList.contains('photo'))analisavel(el,'Detalhes','Item preservado. Marque como prova se ajudar a explicar o que aconteceu.')});
 app.querySelectorAll('.photo>.var,.photo>svg:not(.toca)').forEach(el=>tocavel(el,()=>{const g=el.cloneNode(true);g.classList.add('grande');folha('Ampliação',g)}))};

// acusação refeita: sem formulário, as escolhas não se perdem e há contador
const ACUSA={};
const EXTRA_Q={nina:[['Por que ele fez isso?',['Nina ia expor o desvio e descobrir o que houve com Lívia','Ciúme de um fim de namoro','Disputa por um trabalho de casamento'],0],['Onde ela está?',['No Estúdio Lumen','No Galpão 3, Estrada Velha','Na casa do ex'],1]]};
TELAS.acusar=function(){const c=C(),p=P();topo('Acusação','home');
 if(p.fim){const n=p.fim>=90?3:p.fim>=60?2:1;app.append(h(`<div class="card" style="text-align:center"><span class="stamp">Caso encerrado</span><h2 style="font-size:40px;color:var(--ac)">${'★'.repeat(n)}${'☆'.repeat(3-n)}</h2><p><b>${p.fim} pontos</b></p><p style="margin-top:10px;text-align:left">${c.final}</p></div>`),bt('Voltar aos casos',()=>ir('menu'),'pri'),bt('Jogar este caso de novo',()=>{delete ST.casos[c.id];delete ACUSA[c.id];vistas=0;salvar();ir('chat')},'card'));return}
 const qtd=c.qtd||(c.id==='nina'?5:3),qs=EXTRA_Q[c.id]||[];
 if(p.provas.length<qtd){app.append(h(`<div class="card"><h3>Ainda é cedo</h3><p class="mut">Você tem ${p.provas.length} de ${qtd} provas. Continue vasculhando o celular.</p></div>`));return}
 const a=ACUSA[c.id]||(ACUSA[c.id]={quem:null,r:[],provas:[]});a.provas=a.provas.filter(x=>p.provas.includes(x));
 const opc=(html,on,fn)=>{const b=bt(`<i class="marcador">${on?'✓':''}</i>${html}`,()=>{fn();const y=scrollY;render();scrollTo(0,y)},'card pick'+(on?' sel':''));b.setAttribute('aria-pressed',on);return b};
 app.append(h('<p class="kick" style="margin-bottom:8px">Quem é o culpado?</p>'),...c.suspeitos.map((s,i)=>opc(av(s,i)+`<b>${s}</b>`,a.quem===i,()=>a.quem=i)));
 qs.forEach(([perg,ops],q)=>app.append(h(`<p class="kick" style="margin:18px 0 8px">${perg}</p>`),...ops.map((o,k)=>opc(`<span>${o}</span>`,a.r[q]===k,()=>a.r[q]=k))));
 app.append(h(`<p class="kick" style="margin:18px 0 8px">Escolha ${qtd} provas · ${a.provas.length}/${qtd}</p>`),...p.provas.map(id=>opc(`<span>${nomeProva(c,id)}</span>`,a.provas.includes(id),()=>{const i=a.provas.indexOf(id);i>=0?a.provas.splice(i,1):a.provas.length<qtd?a.provas.push(id):toast(`Já são ${qtd}. Desmarque uma para trocar.`)})));
 app.append(bt('Apresentar acusação',()=>{
  if(a.quem===null||qs.some((_,q)=>a.r[q]===undefined)){toast('Responda todas as perguntas');return}
  if(a.provas.length!==qtd){toast(`Escolha ${qtd} provas`);return}
  const certas=a.provas.filter(x=>c.provas.includes(x)).length;
  const erro=a.quem!==c.culpado?'A acusação não se sustenta. Enquanto isso, o tempo passa.':qs.some((x,q)=>a.r[q]!==x[2])?'O nome fecha, mas a história não. Revise motivo e local.':certas<qtd?`Só ${certas} de ${qtd} provas são decisivas.`:(c.exige||[]).some(x=>!a.provas.includes(x))?'Você não provou como a segunda pessoa entra na história.':'';
  if(erro){p.erros++;salvar();toast(erro);return}
  p.fim=Math.max(10,100-p.dicas*10-p.erros*15-(p.dicas_hack?10:0)-(p.errouQ||0)*3);salvar();render();scrollTo(0,0)},'pri envia'))};

// intrusões: quem está do outro lado percebe que você está olhando
const INTRUSAO={nina:[[3,'EU ESTOU VENDO VOCÊ, SR. ZERO.'],[6,'VOCÊ ABRIU AS FOTOS DELA.'],[9,'ELA AINDA RESPIRA. POR ENQUANTO.']]};
function intrusao(texto){const d=h('<div class="intrusao" role="alertdialog" aria-label="Aparelho invadido"><p class="kick">conexão remota · LUMEN-PC</p><h2></h2></div>');d.append(bt('Cortar conexão',()=>d.remove()));document.body.append(d);
 let i=0;const t=setInterval(()=>{d.querySelector('h2').textContent=texto.slice(0,++i);if(i>=texto.length)clearInterval(t)},60);try{navigator.vibrate?.([120,80,120,80,400])}catch(e){}}
const renderEscuro=render;
render=function(){renderEscuro();const c=C();if(!c||['menu','lock','hack'].includes(ST.tela))return;const p=P();if(p.fim)return;p.sustos=p.sustos||0;
 const prox=INTRUSAO[c.id]?.[p.sustos];if(prox&&p.provas.length>=prox[0]&&!document.querySelector('.intrusao')){p.sustos++;salvar();intrusao(prox[1])}};
render();

// Lívia ganhou rosto (imagem enviada pelo jogador)
(()=>{const N=CASOS.find(c=>c.id==='nina');
const avAntes=av;av=(nome,i=0)=>ST.caso==='nina'&&/^l[ií]via/i.test(String(nome))?`<span class="av" aria-hidden="true">${foto('livia-rosto')}</span>`:avAntes(nome,i);
N.fotos.push({d:'há 2 anos',t:'Lívia no estúdio Lumen',svg:foto('livia','Lívia segurando uma câmera no estúdio')});
const p=NINA_POSTS.find(x=>x.t==='livia.fotografa');if(p){p.img=foto('livia','Lívia no estúdio');p.c='Primeiro mês no Lumen 📷'}
NINA_POSTS.push({t:'lucia.moura',s:'há 3 semanas',c:'Dois anos sem ouvir a sua voz, filha. Alguém viu a minha Lívia?',img:`<span class="var" style="filter:grayscale(1) brightness(.75)">${foto('livia','Foto de Lívia publicada pela mãe')}</span>`});
render()})();

// foto da janela (imagem enviada pelo jogador)
(()=>{const N=CASOS.find(c=>c.id==='nina');
const a=N.fotos.find(x=>x.id==='fotoJanela');Object.assign(a,{t:'Recebida: você na sua janela',svg:foto('janela','Casa à noite com uma silhueta na janela, fotografada de longe')});
const b=N.fotos.find(x=>x.id==='reflexo');Object.assign(b,{t:'Recebida: a mesma janela, mais perto',svg:foto('janela-zoom','Silhueta atrás da cortina, ampliada')+'<p class="mut">Duas noites depois. Ele está chegando mais perto.</p>'});
render()})();

// porta 3 (imagem enviada pelo jogador)
(()=>{const N=CASOS.find(c=>c.id==='nina');
Object.assign(N.fotos.find(x=>x.id==='blocos'),{d:'recuperada do cartão L.M.',t:'A porta número 3',svg:foto('porta3','Porta de madeira com o número 3, trancada com cadeado, no fundo do galpão')+'<p class="mut">Cadeado por fora. O que quer que esteja atrás não sai sozinho.</p>'});
render()})();

// casaco vermelho (imagem enviada pelo jogador), ligado ao que a mãe da Lívia contou
(()=>{const N=CASOS.find(c=>c.id==='nina');
N.fotos.push({d:'recuperada do cartão L.M.',t:'Casaco vermelho num prego',id:'casaco',svg:foto('casaco','Casaco vermelho pendurado atrás de uma porta aberta no galpão, iluminado por lanterna')});
N.mail.find(m=>m.id==='helena').c+=' No último dia ela saiu com o casaco vermelho que eu dei de aniversário. Em Portugal faz frio, e ela nunca apareceu com ele em foto nenhuma.';
N.provas.push('casaco');render()})();

// reflexo na janela (imagem enviada pelo jogador, escurecida)
(()=>{const N=CASOS.find(c=>c.id==='nina');
N.fotos.push({d:'recuperada do cartão L.M.',t:'Reflexo no vidro',id:'reflexoS',svg:foto('reflexo','Rua de pedra vista por uma janela, com o reflexo escuro de um homem segurando uma câmera')+'<p class="mut">Quem tirou esta foto apareceu no próprio vidro.</p>'});
N.provas.push('reflexoS');render()})();
