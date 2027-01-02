// Casos 2 e 3 no mesmo nível do Caso 1
(()=>{
const M=(t,s,c,id)=>({t,s,c,id});
const papel=(linhas,cor='#e9e4d6',tx='#1b1b1b')=>S(R(30,12,240,146,cor)+linhas.map((l,i)=>T(150,40+i*24,l,12,tx)).join(''),'#0b0c10');
const im=(n,e)=>`<span class="var" style="${e}">${foto(n)}</span>`;
const cesar=(s,n)=>s.replace(/[A-Z]/g,l=>String.fromCharCode((l.charCodeAt(0)-65+n)%26+65));
const limpo=s=>s.normalize('NFD').replace(/[^A-Za-z0-9]/g,'').toUpperCase();
const NOMES={};
const CFG={
vazamento:{
 threads:{'Grupo da equipe':[['qua 08:10','Marcos','Soube do problema. Daqui de Recife não consigo fazer nada.','recife'],['qua 08:12','Léo','Tava jogando ontem, nem vi nada.'],['qua 08:15','Paula','Eu saí 18h e não voltei mais. Só pra deixar claro.','alibi2'],['qua 08:16','Léo','Ninguém perguntou, Paula 😅']],
  'Seu Anselmo (paciente)':[['qua 11:02','Seu Anselmo','Moça, ligaram falando da minha cirurgia. Pediram Pix pra "liberar a vaga". Como sabiam?','golpe'],['qua 11:30','Seu Anselmo','O número termina em 9054.']],
  'Zeca (porteiro da rua)':[['qua 07:40','Zeca','O carro vinho do gerente tava no beco ontem, quase meia-noite. Achei que ele tava viajando.','carro']]},
 mail:[M('Confirmação de reserva','hotel em Recife · há 20 dias','Reserva em nome de Marcos cancelada sem custo.','hotel'),M('Reclamação','paciente · quarta','Recebi ligação citando meu exame. Quero explicações.','queixa')],
 drive:[M('ramais.pdf','documento','Recepção 204 · TI 317 · Gerência 101.'),M('acesso_ao_predio.txt','documento','Só três crachás abrem a porta depois das 22h: direção, gerência e TI (desativado).','cracha')],
 web:[M('quanto vale base de dados de pacientes','domingo','Pesquisa no navegador da gerência.'),M('multa LGPD clínica','quarta 07:10','Pesquisa da direção.')],
 ligacoes:[['ter 23:30','Corretor RV → Marcos','recebida, 2min'],['ter 23:41','Paula → Marcos','não atendida'],['qua 00:12','Marcos → Corretor RV','efetuada, 40s']],
 notas:[{t:'Anotação da recepção',senha:'',livre:1,id:'agenda_p',c:'Aula de dança terças, sala em cima da padaria, de frente pra clínica. Termina 23h30.'}],
 fotos:[['ter 23:58','Print do terminal',()=>papel(['$ mysqldump pacientes','3.014 registros','copiando para E:\\ ...'],'#08130c','#5dfc9b'),'printT'],
  ['qua 00:20','Recibo no bolso do casaco',()=>papel(['RV VIDA CORRETORA','sinal: R$ 4.000','ref.: RV-????'],'#f4f1ea'),'reciboRV'],
  ['há 14 dias','Marcos na praia (original)',()=>im('praia','filter:saturate(1.3)'),'praiaO'],['ter 09:10','Mesa de jogo do Léo',()=>im('jogo','filter:brightness(.8)'),'leoF'],['ter 18:05','Sala de dança',()=>im('danca','filter:contrast(1.1)'),'paulaF'],['qua 08:00','Clínica, manhã seguinte',()=>im('clinica','filter:grayscale(.7) brightness(.7)'),'clinF']],
 mapa:[['ter 18:00','Casa','saída do trabalho registrada mais cedo'],['ter 22:58','Casa','celular da gerência em movimento'],['ter 23:36','Beco da clínica','parado','beco'],['ter 23:41','Clínica','conectou ao Wi-Fi interno'],['qua 00:15','Posto da rodovia','parado 4 min'],['qua 00:40','Casa','']],pontos:['Casa','Clínica'],mapaTitulo:'Terça · aparelho sincronizado com NB-GER-02',saldo:'R$ 11.930,00',
 banco:[['seg 10:00','Parcela do carro','− R$ 1.480,00'],['ter 23:55','Pix recebido · RV VIDA','R$ 4.000,00 · "metade, cód. final 31"','pix2'],['qua 09:00','Agência de viagem','− R$ 0,00 · reserva cancelada']],
 posts:[['paula.rec','terça 23:42 · amigos próximos','Saindo da aula e a luz da gerência acesa? 👀',()=>im('danca','filter:brightness(.45)')],['leo_gamer','terça 23:50 · ao vivo','Chat, falta pouco pro chefe final!',()=>im('jogo','filter:brightness(.7)')],['rv.vidacorretora','há 1 dia','Planos e cirurgias com desconto. Ligamos pra você! 📞',()=>im('clinica','filter:hue-rotate(40deg)')]],
 bio:{'marcos.gestor':['Gestão em saúde. Sempre em movimento ✈️','640','212',['rv.vidacorretora','clinica.vidaplena','paula.rec']],'paula.rec':['Recepção de dia, forró e dança de noite 💃','488','391',['leo_gamer','clinica.vidaplena']],'leo_gamer':['Estagiário de TI. Lives terça e quinta.','1.020','77',['paula.rec']],'rv.vidacorretora':['Corretora independente · RV','37','2.900',['marcos.gestor','clinica.vidaplena']]},
 com:{'marcos.gestor|terça 18:10':[['leo_gamer','chefe, essa camisa não é a do ano passado?'],['paula.rec','aproveita!'],['rv.vidacorretora','👏 falamos mais tarde']]},
 dms:[['rv.vidacorretora',[['ela','domingo','Fechado nos 8. Metade quando chegar.'],['eu','domingo','Vai chegar terça. Ninguém vai olhar pra mim.'],['ela','ter 23:57','Chegou. Guarda meu código, começa com RV e o meio é 77.']]],['paula.rec',[['ela','qua 01:10','vi seu carro.'],['eu','qua 01:14','Você quer continuar empregada?']]]],
 lupa:{usuario:{rvvidacorretora:['Retrato · Reclame Bairro','Doze queixas: ligam citando exames e pedem Pix antecipado.','o_queixas'],marcosgestor:['Retrato · LeiloaJá','Anunciou o usuário "mg.dados": "listas segmentadas de saúde".','o_lista'],mgdados:['Fórum de vendas','"3 mil contatos com convênio e cirurgia marcada." Publicado terça 23:59.','o_forum'],semrosto:['Fórum Relatos','Única postagem: "Quem apagou o log esqueceu do roteador."']},
  telefone:{'9054':['Linha comercial · final 9054','RV Vida Corretora. Mesmo endereço fiscal de um parente de Marcos.','o_fone']},
  empresa:{rvvidacorretora:['Registro comercial · RV Vida','Aberta há 3 meses. Sócio único: R. Vidal, cunhado de Marcos.','o_cunhado'],rvvida:['Registro comercial · RV Vida','Aberta há 3 meses. Sócio único: R. Vidal, cunhado de Marcos.','o_cunhado']},
  exif:{praiaO:['Celular de Marcos','Criada 14 dias antes do vazamento. GPS: Recife, no feriado.'],printT:['Captura em NB-GER-02','Terça 23:58, usuário do sistema: marcos.'],reciboRV:['Celular de Marcos','Quarta 00:20 · GPS: posto da rodovia, a 12 km da clínica.','o_posto'],clinF:['Celular da TI','Quarta 08:00, dentro da clínica.']}},
 osint:{o_queixas:'OSINT: queixas de golpe contra a RV',o_lista:'OSINT: Marcos ligado ao usuário mg.dados',o_forum:'OSINT: base anunciada na terça 23:59',o_fone:'OSINT: final 9054 é da RV Vida',o_cunhado:'OSINT: RV Vida é do cunhado de Marcos',o_posto:'OSINT: recibo fotografado a 12 km da clínica'},
 anon:{abre:'Você achou um usuário e um IP. Achou quem comprou?',frase:'SIGA O DINHEIRO',n:3,dica:'Conte como o primeiro número do ramal da TI.',
  pede:'O comprador tem um código. Metade ele contou no Direct, a outra caiu no banco.',rotulo:'Código do comprador (RV + 4 números)',codigo:'RV7731',ficha:['Comprador identificado','RV-7731 · RV VIDA CORRETORA. Liga para pacientes pedindo Pix.'],
  pedaco:'Marcos ligou para o comprador e a chamada ficou gravada em pacotes soltos. Remonte.',marca:'pacote',pedacos:[['0x0A','…caiu o arquivo aí?…'],['0x0F','…três mil, com cirurgia marcada…'],['0x1C','…começa a ligar amanhã cedo…'],['0x21','…a menina da recepção viu o carro…'],['0x2E','…dela eu cuido.']],
  quem:'Paula',mentira:'Já disse: saí 18h e não voltei. Não me mete nisso.',opcoes:[['O e-mail antigo do Henrique',0],['A publicação dela de terça, 23:42',1],['A transmissão do Léo',0],['A foto de Marcos na praia',0]],confissao:'"Eu vi a luz e o carro dele. Liguei e ele não atendeu. De madrugada ele perguntou se eu queria continuar empregada."',fecha:'Enquanto você lia, três pacientes receberam a ligação. Acuse direito.'},
 perguntas:[['Quem comprou a base?',['Henrique, o ex-TI','Um corretor que aplica golpe em pacientes','Outra clínica da cidade','Léo, o estagiário'],1],['O que acontece se ninguém agir?',['Os pacientes começam a cair em golpes','Nada, era só uma cópia','Henrique é recontratado','O servidor apaga a base'],0]],
 final:'Marcos vendeu 3 mil fichas à RV Vida, corretora do próprio cunhado. Manteve a conta de Henrique ativa para ter um culpado pronto, fingiu estar em Recife com uma foto antiga e entrou às 23h41. Paula viu, foi ameaçada e se calou. Os pacientes foram avisados antes que o golpe se espalhasse.',
 dicas:['Um roteador guarda o que o servidor não conta.','Alguém se defendeu sem ninguém perguntar.','Os pacotes do áudio são numerados em hexadecimal.'],
 intrusao:[[3,'APAGUE O QUE VOCÊ COPIOU, SR. ZERO.'],[6,'EU TAMBÉM SEI LER SEU LOG.'],[9,'OS PACIENTES JÁ ESTÃO SENDO CHAMADOS.']]},
quadro:{
 threads:{'Comissão da festa':[['sáb 18:00','Marlene','Tonho, hoje ninguém deixa o posto.'],['sáb 18:01','Tonho','Pode deixar, dona Marlene.'],['dom 07:50','Tonho','Saí sozinho, porque quis. Ninguém me chamou pra fogueira.','alibi3'],['dom 07:52','Igor','Viu? Irresponsabilidade pura.']],
  'Bia (professora)':[['qui 15:30','Bia','As crianças adoraram! Uma perguntou cadê o risco no cantinho do quadro. Que risco?','risco']],
  'Nando (padaria)':[['sáb 22:05','Nando','A moto do restaurador tá parada aqui atrás desde as 21h30. Ele não tava gripado?','nando']]},
 mail:[M('Nota fiscal','loja de tintas · há 3 semanas','Tela 60x50, óleo de linhaça, secante rápido. Retirado por I. M.','nota'),M('Proposta de perícia','seguradora · domingo','Enviaremos um perito na terça. Não mexam na moldura.')],
 drive:[M('catalogo_1998.pdf','documento','"Serra ao Entardecer": rachadura diagonal, 4 cm, canto inferior direito.','catalogo'),M('chaves.xlsx','planilha','Chave reserva da porta dos fundos: emprestada ao restaurador em março. Sem devolução.','chave')],
 web:[M('secante para tinta óleo secar em 3 dias','há 3 semanas','Pesquisa no computador do ateliê.'),M('alarme de museu sensor de quadro','há 1 semana','Pesquisa no computador do ateliê.')],
 ligacoes:[['sáb 21:20','A. Bastos → Igor','recebida, 3min'],['sáb 22:41','Igor → A. Bastos','efetuada, 1min']],
 notas:[{t:'Orçamento de restauro',senha:'',livre:1,id:'orc',c:'Restauro de três molduras. Entrega na quarta.'}],
 fotos:[['há 9 dias','Cavalete do ateliê',()=>papel(['TELA PELA METADE','mesma serra, mesmo sol','sem rachadura'],'#6b5236','#f4ead6'),'cavalete'],['sáb 22:01','Porta dos fundos',()=>papel(['porta aberta','fechadura intacta','chave reserva'],'#20242c','#dfe6f5'),'porta'],
  ['sáb 21:52','Fogueira (selfie de Tonho)',()=>im('fogueira','filter:contrast(1.1)'),'fog'],['sáb 20:05','"Gripe" do Igor',()=>im('cobertor','filter:brightness(.8)'),'gripe'],['sáb 22:05','Moto atrás do museu',()=>im('moto','filter:brightness(.9)'),'motoF'],['sex 16:00','Sala antes da festa',()=>im('museu','filter:sepia(.3)'),'salaF']],
 mapa:[['sáb 20:05','Casa de Igor','publica "de cama"'],['sáb 21:25','Rua de baixo','em movimento'],['sáb 21:30','Atrás do museu','parado 38 min','rota3'],['sáb 22:12','Ateliê','parado 20 min'],['sáb 22:45','Casa de Igor','']],pontos:['Casa','Museu'],mapaTitulo:'Sábado · celular de Igor (backup do ateliê)',saldo:'R$ 5.412,60',
 banco:[['há 3 semanas','Loja de tintas','− R$ 286,00'],['sáb 21:35','Pix para TONHO','R$ 150,00 · "vai tomar um quentão, eu olho"','pix3'],['sáb 23:00','Pix recebido · A. BASTOS','R$ 10.000,00 · "sinal. lote final 11"','sinal']],
 posts:[['nando.padaria','sábado 21:45','Rua cheia hoje! 🔥',()=>im('moto','filter:brightness(.4)')],['bastos.colecionador','domingo 01:00','Nova aquisição a caminho. Arte mineira de verdade. 🖼️',()=>im('museu','filter:brightness(.45)')],['museu.oficial','quinta 11:00','Turma da escola visitando o acervo! 💛',()=>im('museu','filter:saturate(1.2)')]],
 bio:{'igor.restaura':['Restauro de obras e molduras. Ateliê na rua de baixo.','312','140',['bastos.colecionador','museu.oficial','tonho.vigia']],'tonho.vigia':['Vigia, pai do Juninho ⚽','96','130',['museu.oficial','nando.padaria']],'bastos.colecionador':['Coleciono o que ninguém mais vê.','58','12',['igor.restaura']],'nando.padaria':['Pão quente às 6h e às 16h 🥖','870','300',['museu.oficial']]},
 com:{'tonho.vigia|sábado 21:52':[['nando.padaria','aí sim, vigia de folga!'],['igor.restaura','aproveita a fogueira 😉']],'igor.restaura|sábado 20:05':[['museu.oficial','melhoras, Igor'],['nando.padaria','ué, te vi passando agora há pouco']]},
 dms:[['bastos.colecionador',[['ela','há um mês','Quero o original. Cópia eu reconheço.'],['eu','há 9 dias','A cópia fica no museu. Ninguém vai notar.'],['ela','sáb 21:18','Meu lote começa com AB e o meio é 03.']]],['tonho.vigia',[['eu','sáb 21:33','Vai lá ver a fogueira, eu fico de olho. Te mandei um agrado.'],['ela','sáb 21:36','Deus te pague, Igor'],['eu','dom 07:30','Não fala do Pix. Vão achar que foi você.']]]],
 lupa:{usuario:{bastoscolecionador:['Retrato · LeiloaJá','Apelido alternativo nos leilões: "abarte".','o_apelido'],abarte:['Leilões Regionais','Arrematou três obras "sem procedência" em dois anos.','o_leilao'],igorrestaura:['Retrato · Fórum de Pintores','Perguntou como envelhecer tinta a óleo em poucos dias.','o_forum3'],semrosto:['Fórum Relatos','Única postagem: "Moldura antiga não mente. Olhe o verso."']},
  telefone:{},empresa:{atelieigor:['Registro comercial · Ateliê','Dívida protestada de R$ 31.000 há dois meses.','o_divida'],abastos:['Imóvel · galpão de guarda','A. Bastos aluga cofre climatizado. Entrada marcada para terça.','o_cofre']},
  exif:{cavalete:['Câmera do ateliê','Nove dias antes da festa. Ao fundo, a tela original apoiada na parede.','o_cavalete'],gripe:['Imagem da internet','A mesma foto do cobertor aparece num banco de imagens. Não foi tirada no sábado.','o_gripe'],motoF:['Celular de Nando','Sábado 22:05, atrás do museu.'],fog:['Celular de Tonho','Sábado 21:52, no pátio.']}},
 osint:{o_apelido:'OSINT: Bastos usa o apelido abarte',o_leilao:'OSINT: abarte compra obras sem procedência',o_forum3:'OSINT: Igor perguntou como envelhecer tinta',o_divida:'OSINT: ateliê com dívida protestada',o_cofre:'OSINT: cofre de Bastos espera entrega terça',o_cavalete:'OSINT: original aparece na foto do cavalete',o_gripe:'OSINT: foto da gripe é de banco de imagens'},
 anon:{abre:'Todos olham para o vigia. Foi para isso que ele serviu.',frase:'O ORIGINAL AINDA ESTA AQUI',n:3,dica:'Conte como as molduras do orçamento.',
  pede:'Quem vai receber a tela usa um lote. Metade ele contou em particular, a outra veio junto com o sinal.',rotulo:'Lote do comprador (AB + 4 números)',codigo:'AB0311',ficha:['Comprador identificado','Lote AB-0311 · A. BASTOS. Retirada marcada para terça.'],
  pedaco:'Um recado apagado do Igor. Ao fundo, o sino da matriz marca cada pedaço. Monte.',marca:'badaladas',pedacos:[['1','…a cópia já está na parede…'],['2','…o vigia eu tiro com um Pix…'],['3','…abro o fundo e o alarme toca…'],['4','…todo mundo olha pro sábado…'],['5','…o original sai terça, atrás do armário.']],
  quem:'Tonho',mentira:'Saí porque quis, dona Marlene. Ninguém mandou eu sair.',opcoes:[['A selfie dele na fogueira',0],['O Pix de sábado 21:35',1],['A ligação não atendida',0],['A foto do cobertor',0]],confissao:'"O Igor me mandou cento e cinquenta e disse que olhava o posto. Depois falou que, se eu contasse, iam dizer que eu vendi o quadro."',fecha:'A terça está chegando. Acuse antes que o original suma.'},
 perguntas:[['Por que Tonho saiu do posto?',['Igor mandou dinheiro e se ofereceu para vigiar','Ele é cúmplice do roubo desde o início','Marlene mandou ele sair','Para desligar o alarme'],0],['Quem vai receber o original?',['Um visitante da festa','O colecionador A. Bastos','A seguradora','A escola'],1]],
 final:'Igor, endividado, vendeu o original a A. Bastos. Pintou a cópia, trocou as telas na quarta e forjou o roubo no sábado, tirando Tonho do posto com um Pix de R$ 150. O original estava atrás do armário do ateliê e foi recuperado na segunda, um dia antes da entrega.',
 dicas:['Uma criança percebeu antes de todos os adultos.','Dinheiro pequeno também deixa rastro.','Conte as badaladas.']}};

for(const [id,k] of Object.entries(CFG)){const N=CASOS.find(c=>c.id===id);
 for(const [nome,m] of Object.entries(k.threads)){let t=N.threads.find(x=>x.nome===nome);if(!t){t={nome,m:[]};N.threads.push(t)}t.m.push(...m)}
 N.mail.push(...k.mail);N.drive.push(...k.drive);N.web.push(...k.web);N.ligacoes=[...(N.ligacoes||[]),...k.ligacoes];N.notas.push(...k.notas);
 k.fotos.forEach(([d,t,svg,fid])=>N.fotos.push({d,t,svg:svg(),id:fid}));
 Object.assign(N,{mapa:k.mapa,banco:k.banco,pontos:k.pontos,mapaTitulo:k.mapaTitulo,saldo:k.saldo,qtd:8,exige:['placa_'+id,'audio_'+id,'confissao_'+id],final:k.final,dicas:k.dicas});
 EXTRA_POSTS[id].push(...k.posts.map(([t,s,c,img])=>({t,s,c,img:img()})));
 BIO[id]=k.bio;COM[id]=k.com;DMS[id]=k.dms;
 LUPA[id]={...k.lupa};INTRUSAO[id]=k.intrusao;EXTRA_Q[id]=k.perguntas;
 const ids=[...k.mail,...k.drive].map(x=>x.id).filter(Boolean).concat(Object.values(k.threads).flat().map(m=>m[3]).filter(Boolean),k.banco.map(l=>l[3]).filter(Boolean),k.mapa.map(l=>l[3]).filter(Boolean),Object.keys(k.osint),['cifra_','placa_','audio_','confissao_'].map(x=>x+id));
 N.provas=[...new Set([...N.provas,...ids])];
 Object.assign(NOMES,k.osint,{['cifra_'+id]:'Sem Rosto: "'+k.anon.frase.toLowerCase()+'"',['placa_'+id]:k.anon.ficha[1],['audio_'+id]:'Áudio reconstruído',['confissao_'+id]:'Confissão de '+k.anon.quem});
 for(const l of k.banco)if(l[3])NOMES[l[3]]='Banco: '+l[1];for(const l of k.mapa)if(l[3])NOMES[l[3]]='Mapa: '+l[1]+' '+l[0];}
const nomeAnt=nomeProva;nomeProva=(c,id)=>NOMES[id]||nomeAnt(c,id);
// o mapa marca como prova qualquer linha que tenha identificador
const mapaAnt=TELAS.mapa;TELAS.mapa=function(){mapaAnt();const c=C();if(!CFG[c.id])return;const cards=app.querySelectorAll('#app>.card:not(.photo)');c.mapa.forEach((l,i)=>{if(l[3])cards[i]?.append(marca(l[3]))})};

const anonNina=TELAS.anon;
TELAS.anon=function(){const c=C();if(!CFG[c.id])return anonNina();const id=c.id,a=CFG[id].anon,p=P();topo('Sem Rosto','home');p.m=p.m||{ordem:[]};const m=p.m;
 const fala=t=>app.append(h(`<div class="anonmsg"><small>Sem Rosto</small>${t}</div>`));
 const ganha=(pid,txt)=>{if(!p.provas.includes(pid))p.provas.push(pid);salvar();toast(txt);render()};
 const errou=txt=>{p.errouQ=(p.errouQ||0)+1;salvar();toast(txt+' (−3 pontos)')};
 const feito=(tit,txt,pid)=>{const d=h(`<div class="passo"><p class="kick">✓ ${tit}</p><p>${txt}</p></div>`);d.append(marca(pid));app.append(d)};
 const senha=(rot,certa,ok)=>{const f=h(`<form class="passo"><p class="kick">${rot}</p><input type="text" autocomplete="off" autocapitalize="characters" aria-label="${rot}"><button class="pri">Enviar</button></form>`);f.onsubmit=e=>{e.preventDefault();limpo(f.querySelector('input').value)===limpo(certa)?ok():errou('Errado. Olhe de novo.')};app.append(f)};
 fala(a.abre);fala(`<span class="code">${cesar(a.frase,a.n)}</span><br>${a.dica}`);
 if(!m.c)return senha('O que está escrito?',a.frase,()=>{m.c=1;ganha('cifra_'+id,'Mensagem decifrada')});
 feito('Decifrado',`"${a.frase.toLowerCase()}"`,'cifra_'+id);fala(a.pede);
 if(!m.p)return senha(a.rotulo,a.codigo,()=>{m.p=1;ganha('placa_'+id,'Cadastro encontrado')});
 feito(a.ficha[0],a.ficha[1],'placa_'+id);fala(a.pedaco);
 if(!m.a){const b=h('<div class="passo"><p class="kick">Áudio fragmentado · toque na ordem</p></div>');
  [2,4,0,3,1].forEach(i=>{const[mk,txt]=a.pedacos[i],u=m.ordem.indexOf(i);b.append(bt(`${u>=0?`<b>${u+1}.</b> `:'▶ '}${txt}<br><span class="mut">${a.marca}: ${mk}</span>`,()=>{if(u>=0)return;m.ordem.push(i);
   if(m.ordem.length===a.pedacos.length){if(m.ordem.every((x,n)=>x===n)){m.a=1;return ganha('audio_'+id,'Áudio reconstruído')}m.ordem=[];errou('Assim não faz sentido')}salvar();const y=scrollY;render();scrollTo(0,y)},'pedaco'+(u>=0?' on':'')))});app.append(b);return}
 feito('Áudio reconstruído','"'+a.pedacos.map(x=>x[1].replace(/…/g,'')).join(' ')+'"','audio_'+id);fala('Alguém sabe e está mentindo. Mostre o que prova isso.');
 if(!m.r){const b=h(`<div class="passo"><p class="kick">Conversa com ${a.quem}</p><p class="msg">${a.mentira}</p><p class="mut">O que você mostra?</p></div>`);
  a.opcoes.forEach(([t,ok])=>b.append(bt(t,()=>{if(ok){m.r=1;ganha('confissao_'+id,a.quem+' começou a falar')}else errou(a.quem+': "Isso não prova nada."')},'pedaco')));app.append(b);return}
 feito('Confissão de '+a.quem,a.confissao,'confissao_'+id);fala(a.fecha)};
const casaAnt=TELAS.home;TELAS.home=function(){casaAnt();const g=app.querySelector('.apps'),c=C();if(!g||!CFG[c?.id])return;const p=P();
 if(p.provas.length>=4){g.append(icone('anon',p.m?.r?0:1));if(!p.avisoAnon){p.avisoAnon=1;salvar();toast('Um aplicativo novo apareceu no celular…')}}};

// o Caso da Nina recomeça do zero uma única vez
if(!ST.novoNina){delete ST.casos.nina;for(const k in ST.vistos||{})if(k.startsWith('nina'))delete ST.vistos[k];ST.novoNina=1;if(ST.caso==='nina'){ST.caso=null;ST.tela='menu'}salvar()}
render();
})();
