// Fotos desenhadas em SVG
const S=(c,bg='#232b3a')=>`<svg viewBox="0 0 300 170" role="img"><rect width="300" height="170" fill="${bg}"/>${c}<rect width="300" height="170" fill="url(#vin)"/><defs><radialGradient id="vin"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".45"/></radialGradient></defs></svg>`;
// capas dos casos
const capa=(c1,c2,arte)=>`<svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g${c1.slice(1)}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="320" height="130" fill="url(#g${c1.slice(1)})"/>${arte}</svg>`;
const T=(x,y,t,s=12,f='#e8ecf3')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-family="system-ui" text-anchor="middle">${t}</text>`;
const R=(x,y,w,h,f,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const quadro=crack=>S(R(70,15,160,140,'#8a6a2f')+R(82,27,136,116,'#7fa7c9',0)+'<path d="M82 112 L125 70 L160 105 L185 85 L218 115 V143 H82Z" fill="#41603f"/><circle cx="190" cy="52" r="11" fill="#f3d27a"/>'+(crack?'<path d="M218 143 L203 131 L207 126 L194 117" stroke="#1b1b1b" stroke-width="2" fill="none"/>':''));

const CASOS=[
{id:'nina',cor:'#d96a8b',capa:capa('#3b2a5e','#0f1626','<circle cx="255" cy="34" r="18" fill="#f4e7c1"/><path d="M0 130V92L40 62 62 90 95 48 130 92 160 70 200 105 240 80 320 112V130Z" fill="#0a0f1a"/><rect x="190" y="82" width="62" height="38" fill="#05080e"/><path d="M186 82L221 62 256 82Z" fill="#05080e"/><rect x="214" y="94" width="12" height="14" fill="#ffc247"/>'),nivel:'Iniciante',titulo:'Onde está a Nina?',resumo:'Uma fotógrafa some numa sexta à noite. O irmão dela te entrega o celular.',
contato:'Caio (irmão)',
chat:{
 ini:{msgs:['Você é a pessoa que investiga sumiços? Preciso de ajuda.','Minha irmã Nina, 22 anos, não voltou ontem. O celular ficou na bolsa, no estúdio de fotografia onde ela trabalha.','Te dei acesso a tudo. Olha mensagens, fotos, ligações e notas.'],
  opts:[['Quando você falou com ela pela última vez?','a'],['Ela brigou com alguém?','b']]},
 a:{msgs:['Sexta, umas 18h. Disse que ia fechar um trabalho.','O chefe dela, o Sílvio, falou que trancou o estúdio às 18h e foi pra casa.'],opts:[['Ela brigou com alguém?','b'],['Vou vasculhar o celular.','fim']]},
 b:{msgs:['Com o ex, o Bruno. Ele não aceitou o término.','E teve um climão com a Raíssa, amiga dela.'],opts:[['Quando falou com ela pela última vez?','a'],['Vou vasculhar o celular.','fim']]},
 fim:{msgs:['Uma coisa: ela tem uma nota com senha. Sei que usava uma data querida... dia e mês.','Me chama se achar algo.'],opts:[]}},
extra:[{precisa:'ultima',label:'Caio, a Nina esteve num galpão às 21h07.',msgs:['Galpão?! O Sílvio aluga um na estrada velha, pra guardar cenários.','Ele disse que foi pra casa às 18h...']}],
threads:[
 {nome:'Bruno',m:[['qui 22:10','Bruno','Você vai se arrepender de me largar assim.'],['qui 22:12','Nina','Para, Bruno. Acabou.'],['sex 20:50','Bruno','Tô no show com a galera. Só queria que você estivesse aqui.','bruno']]},
 {nome:'Raíssa',m:[['sex 17:30','Raíssa','Você pegou minha vaga no casamento de sábado. Sério?'],['sex 17:41','Nina','Foi o Sílvio que escalou. Depois a gente conversa.'],['sex 22:15','Raíssa','Tá bom. Desculpa o drama. Vamos tomar um açaí amanhã?']]},
 {nome:'Número desconhecido',m:[['sex 19:40','??? (final 4471)','Vem no galpão 21h. Vem sozinha. É sobre o Bruno.','isca',1]]}],
fotos:[
 {d:'07/03',t:'Parabéns, Pipoca!',svg:S(R(95,90,110,50,'#c98a6b')+R(95,85,110,12,'#f4e1d2')+R(146,60,8,28,'#7fd0ff')+'<circle cx="150" cy="54" r="6" fill="#ffc43d"/>'+T(150,122,'PIPOCA 🐶 5 anos',13,'#3a2014'))},
 {d:'qua 16:20',t:'Cartão na mesa do estúdio',id:'cartao',svg:S(R(55,40,190,95,'#f4f1ea')+T(150,68,'ESTÚDIO LUMEN',15,'#222')+T(150,90,'Sílvio Prado · diretor',12,'#444')+T(150,112,'pessoal: (32) 9xxxx-4471',13,'#222'))},
 {d:'sex 21:07',t:'Última foto tirada',id:'ultima',svg:S(R(20,20,260,130,'#2f3542')+R(35,45,70,90,'#1b1f28')+T(150,38,'GALPÃO 3 · ESTRADA VELHA',12,'#aab')+R(160,110,100,8,'#6b5236')+'<circle cx="200" cy="100" r="9" fill="none" stroke="#f5b942" stroke-width="3"/>'+R(207,95,58,16,'#f5b942')+T(236,107,'LUMEN',11,'#222'),'#10131a')+'<p class="mut">No balcão, um chaveiro amarelo.</p>'}],
ligacoes:[['sex 19:38','??? final 4471','recebida, 42s'],['sex 20:05','Mãe','recebida, 3min'],['sex 21:15','Caio','perdida']],
notas:[{t:'🔒 Se algo acontecer',senha:'0703',dica:'Uma data querida: dia e mês (4 números).',id:'nota',c:'Os valores dos álbuns que os clientes pagam não batem com o caixa. S. recebe por fora. Guardei cópias das notas. Segunda eu falo com ele ou vou à polícia.'}],
dicas:['A senha da nota é uma data que aparece na galeria.','Compare o final do número desconhecido com o que aparece nas fotos.','Quem disse que foi para casa às 18h? A última foto contradiz essa pessoa.'],
suspeitos:['Caio, o irmão','Bruno, o ex','Raíssa, a amiga','Sílvio, o chefe'],culpado:3,
provas:['cartao','ultima','nota'],
final:'Sílvio usou um segundo número para atrair Nina ao galpão: queria as cópias das notas. Confrontada com o chaveiro, a polícia foi ao Galpão 3 e encontrou Nina trancada numa sala, assustada, mas bem. Bruno estava no show e a briga com Raíssa era só trabalho.'},

{id:'vazamento',cor:'#35b6a8',capa:capa('#0d4a52','#0b1220','<g fill="#46d39a" font-family="monospace" font-size="11" opacity=".75"><text x="16" y="26">23:47 login OK 10.0.0.58</text><text x="16" y="48">23:52 export pacientes.sql</text><text x="16" y="70">00:03 logout</text></g><rect x="220" y="62" width="58" height="46" rx="7" fill="#ffc247"/><path d="M232 62V48a17 17 0 0 1 34 0v4" fill="none" stroke="#ffc247" stroke-width="7"/><circle cx="249" cy="84" r="6" fill="#0b1220"/>'),nivel:'Intermediário · computação forense',titulo:'Acesso das 23h47',resumo:'Os dados de pacientes de uma clínica vazaram. Siga os logs.',
contato:'Dra. Regina (diretora)',
chat:{
 ini:{msgs:['Boa noite. A base de pacientes da clínica foi copiada na terça à noite.','O log mostra o usuário do Henrique, nosso ex-TI, demitido há um mês. Já quero denunciar ele.'],
  opts:[['Calma. Usuário não é pessoa. Vou ver os logs.','a'],['A conta dele não foi desativada?','b']]},
 a:{msgs:['Certo. Te liberei os registros, o e-mail da TI e as fotos do grupo da equipe.','O Marcos, gerente, está viajando desde segunda. Sobraram a Paula e o Léo.'],opts:[['A conta do Henrique não foi desativada?','b']]},
 b:{msgs:['Não... o Marcos disse que ia cuidar disso.'],opts:[['Vou analisar tudo.','fim']]},
 fim:{msgs:['A senha do arquivo de backup é o ramal da TI. Está em alguma mensagem.'],opts:[]}},
extra:[{precisa:'dhcp',label:'O acesso saiu de um notebook de dentro da clínica.',msgs:['De dentro? Então não foi alguém de fora...','O inventário diz que NB-GER-02 é o notebook da gerência.']}],
threads:[
 {nome:'E-mail: Henrique',m:[['há 30 dias','Henrique','Me demitir sem acerto foi sacanagem. Vocês vão sentir falta de quem cuidava de tudo.'],['há 29 dias','Henrique','Em tempo: desativem meu acesso. Não quero problema depois.','aviso']]},
 {nome:'Grupo da equipe',m:[['ter 08:00','Paula','Bom dia! Meu ramal mudou, agora é 204. O da TI continua 317.'],['ter 14:05','Léo','Trouxe pendrive com música pra recepção 🎶'],['ter 18:10','Marcos','Aproveitando o congresso em Recife. Volto sexta!']]}],
fotos:[
 {d:'postada ter 18:10',t:'Marcos: "direto de Recife"',svg:S(R(0,110,300,60,'#d8c08a')+R(0,75,300,35,'#2f87b5')+'<circle cx="245" cy="35" r="18" fill="#ffd45a"/>'+T(150,155,'🏖️',30),'#8ccbe8')},
 {d:'detalhes do arquivo',t:'Propriedades da foto de Marcos',id:'exif',svg:S(T(150,45,'IMG_2291.jpg',14)+T(150,80,'Criada em: 14 dias antes do vazamento',12,'#f5b942')+T(150,108,'Reenviada: terça 18:10',12)+T(150,136,'Local: Recife',12))}],
registros:[
 {t:'Autenticação do servidor (terça)',id:'auth',l:[['14:02','leo · login · PC-RECEPCAO'],['23:47','henrique · login OK · origem 10.0.0.58'],['23:52','henrique · exportou pacientes.sql'],['00:03','henrique · logout']]},
 {t:'DHCP do roteador (terça)',id:'dhcp',l:[['14:00','10.0.0.21 · PC-RECEPCAO'],['23:44','10.0.0.58 · NB-GER-02']]},
 {t:'Catraca de entrada (terça)',id:'catraca',l:[['18:02','Paula · saída'],['18:05','Léo · saída'],['23:41','crachá MARCOS · entrada'],['00:09','crachá MARCOS · saída']]},
 {t:'VPN externa (terça)',l:[['—','Nenhuma conexão de fora no período.']]}],
notas:[{t:'🔒 backup.zip',senha:'317',dica:'Ramal da TI (3 números).',id:'backup',c:'Lista de usuários: henrique (ATIVO). Última alteração de senha da conta henrique: há 10 dias, feita pelo usuário "marcos.gerencia".'}],
dicas:['Cruze o IP do log de autenticação com o DHCP.','A catraca mostra quem estava no prédio.','Veja quando a foto de Recife foi realmente criada.'],
suspeitos:['Henrique, ex-TI','Paula, recepção','Léo, estagiário','Marcos, gerente'],culpado:3,
provas:['dhcp','catraca','backup'],
final:'Marcos manteve a conta de Henrique ativa e trocou a senha para usá-la como disfarce. Postou uma foto antiga para parecer que estava em Recife, entrou às 23h41 e copiou a base do próprio notebook, para vendê-la. Henrique, apesar do e-mail raivoso, tinha até pedido a desativação.'},

{id:'quadro',cor:'#e09a3e',capa:capa('#6b3a1f','#130f1c','<path d="M0 8Q80 40 160 8T320 8" fill="none" stroke="#f3d27a" stroke-width="1.5"/><path d="M28 19l8 18 9-15zM80 25l8 18 9-17zM205 12l8 18 9-15zM265 24l8 18 9-17z" fill="#e5554e"/><rect x="110" y="42" width="100" height="76" fill="#c2973f"/><rect x="118" y="50" width="84" height="60" fill="#7fa7c9"/><path d="M118 95L145 68 167 90 182 79 202 96V110H118Z" fill="#41603f"/><circle cx="184" cy="63" r="6" fill="#f3d27a"/>'),nivel:'Avançado',titulo:'O quadro da festa',resumo:'O alarme do museu tocou no meio da festa junina. Mas quando o quadro saiu de verdade?',
contato:'Marlene (curadora)',
chat:{
 ini:{msgs:['O quadro "Serra ao Entardecer" foi levado do museu no sábado, durante a festa. O alarme tocou às 22h.','Só que achamos a moldura com uma tela dentro. A polícia diz que é cópia.'],
  opts:[['Quem teve acesso ao quadro na semana?','a'],['Me mande fotos de antes.','b']]},
 a:{msgs:['O Tonho, vigia. O Igor, restaurador. E eu.','O Tonho saiu do posto pra ver a fogueira no sábado. Ele está arrasado.'],opts:[['Me mande fotos de antes.','b']]},
 b:{msgs:['Estão na galeria: a do catálogo, de segunda, e a da visita escolar, de quinta.','Compare com MUITA atenção. O cofre de documentos abre com o ano de fundação do museu.'],opts:[]}},
extra:[{precisa:'quinta',label:'A tela de quinta já não tem a rachadura.',msgs:['Meu Deus... então a troca foi ANTES da festa.','O alarme de sábado foi teatro?']}],
threads:[
 {nome:'Tonho',m:[['sáb 21:40','Tonho','Dona Marlene, vou ali na fogueira 10 minutinhos.'],['sáb 22:03','Tonho','Disparou o alarme! A porta do fundo tá aberta!']]},
 {nome:'Igor',m:[['qua 09:12','Igor','Vou levar a moldura da Serra pro ateliê, está soltando. Devolvo à tarde.'],['sáb 20:00','Igor','Estou em casa gripado, não vou à festa. Coitado de quem deixar o posto, hein.'],['sáb 22:30','Igor','Soube agora! Esse Tonho é um irresponsável.']]}],
fotos:[
 {d:'segunda',t:'Foto do catálogo',id:'segunda',svg:quadro(true)},
 {d:'quinta',t:'Visita da escola',id:'quinta',svg:quadro(false)},
 {d:'sala de entrada',t:'Placa do museu',svg:S(R(50,35,200,100,'#9c7a3c')+T(150,70,'MUSEU MUNICIPAL',15,'#fff')+T(150,97,'Casa de Cultura',12,'#fff')+T(150,120,'fundado em 1924',13,'#fff'))}],
registros:[
 {t:'Livro de saída de peças',id:'saida',l:[['qua 09:20','Igor · saiu com quadro e moldura'],['qua 17:45','Igor · devolveu']]},
 {t:'Alarme',l:[['sáb 22:00','porta dos fundos · aberta com chave reserva'],['sáb 22:00','sensor do quadro · SEM disparo']]}],
ligacoes:[['sáb 21:55','Igor → Tonho','não atendida']],
notas:[{t:'🔒 Cofre de documentos',senha:'1924',dica:'Ano de fundação (4 números).',id:'recibo',c:'Recibo anexado por engano nas despesas de restauro: 1 tela 60x50 e tintas a óleo. Comprador: Igor M. Data: três semanas antes da festa.'}],
dicas:['Olhe o canto inferior direito das duas fotos do quadro.','Se a troca foi antes de sábado, quem tirou o quadro do museu?','Há um documento no cofre. O ano está numa placa.'],
suspeitos:['Tonho, o vigia','Marlene, a curadora','Igor, o restaurador','Um visitante da festa'],culpado:2,
provas:['quinta','saida','recibo'],
final:'Igor comprou material, pintou a cópia e trocou as telas na quarta, quando levou o quadro ao ateliê. Esqueceu a rachadura no canto. No sábado abriu a porta com a chave reserva para forjar o roubo e culpar Tonho. O original estava atrás de um armário no ateliê.'}
];
