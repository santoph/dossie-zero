// Interações nas redes (conta falsa nobody.zz) e o enigma da linha do tempo
(()=>{
const EU='nobody.zz';
// perfil: lista de [id, sua mensagem, respostas, prova necessária]
const PAPO={
nina:{
 'renan.corridas':[['a','Boa noite, faz corrida pra estrada velha?',['Faço. Quem indicou?','Pra lá só à noite e adiantado.']],['b','Você fez alguma corrida na sexta?',['Rodo todo dia, parceiro. Não anoto cara de passageiro.','Por que a pergunta?']],['c','Seu carro foi visto parado na praça.',['Tem muito carro prata nessa cidade.','Não me procura mais.','__bloq'],'camPraca']],
 'raissa.clicks':[['a','Oi, viu a Nina depois de sexta?',['quem é vc?','não vi. tô preocupada também.']],['b','Você parecia chateada com ela.',['era trabalho. amiga briga e faz as pazes.','não distorce.']],['c','Você apagou um post da praça. Por quê?',['...','como vc sabe disso?','eu tô com medo. não escreve mais aqui.'],'camera']],
 'silvio.lumen':[['a','Vi seu estúdio. Estão contratando fotógrafa?',['Sempre há vaga para quem sabe olhar.','Mande fotos suas. De preferência, de perto.']],['b','Soube da sua funcionária sumida?',['Jovens vão embora. A anterior foi para Portugal.','Quem é você?']],['c','O que tem no galpão da estrada velha?',['Cenários. Lona. Poeira.','Curiosidade costuma sair cara.','__bloq'],'aluguel']],
 'bruno_drums':[['a','E aí, falou com a Nina?',['não fala dela comigo.','ela me largou, ok?']],['b','Onde você estava sexta à noite?',['tocando. tem vídeo, tem 200 pessoas de testemunha.','se aconteceu algo com ela me avisa. sério.']]],
 'lucia.moura':[['a','Dona Lúcia, posso ajudar a procurar a Lívia.',['Meu filho, faz dois anos que espero alguém dizer isso.','Ela mandou um cartão de Lisboa. Minha menina nunca teve passaporte.']],['b','A senhora lembra do que ela reclamava?',['De um homem que sabia a hora que ela chegava em casa.','E falava de um carro que esperava na esquina.']]],
 'livia.fotografa':[['a','Lívia, você está aí?',['✓ entregue','(a conta não é acessada há dois anos)']]]},
vazamento:{
 'paula.rec':[['a','Oi! A aula de dança de terça vai até que horas?',['até umas onze e meia. por quê? quer entrar na turma? 😂']],['b','Você viu alguma coisa na clínica terça?',['eu saí às 18h.','já falei isso.']],['c','Sua publicação das 23h42 diz outra coisa.',['apaguei a notificação, não respondo mais.','(digitando…)','eu preciso desse emprego.'],'alibi2']],
 'leo_gamer':[['a','Live boa terça! Jogou até tarde?',['até meia noite e vinte, chat inteiro viu kkk']],['b','Você tinha a senha do servidor?',['estagiário mal tem a senha do wifi.','a conta do TI antigo nunca foi desativada, falei pro gerente.']]],
 'marcos.gestor':[['a','Boa viagem! Como está Recife?',['Maravilhoso! Volto semana que vem. 🌴']],['b','O tempo aí hoje está como?',['Sol o dia todo.','Nos conhecemos?']],['c','Essa foto da praia não é de agora.',['Não te devo explicação.','__bloq'],'exif']],
 'rv.vidacorretora':[['a','Vi o anúncio. Tem desconto em cirurgia?',['Temos! Me passa nome completo e o exame marcado.','Com Pix antecipado a vaga fica garantida. 😉']],['b','Como vocês conseguem os contatos?',['Parceria com clínicas.','Não podemos informar.']]],
 'clinica.vidaplena':[['a','Vocês atendem à noite?',['Atendimento até 18h. Obrigado pelo contato! 💙','(resposta automática)']]]},
quadro:{
 'igor.restaura':[['a','Você restaura quadro antigo?',['Restauro. Traz que eu avalio.','Só não prometo prazo.']],['b','Melhorou da gripe de sábado?',['Melhorei, fiquei de cama a noite toda.','Quem é você mesmo?']],['c','Sua moto não ficou de cama.',['Muita moto igual por aí.','Cuidado com o que insinua.','__bloq'],'nando']],
 'tonho.vigia':[['a','Boa a fogueira, Tonho?',['Boa demais. Queria nem ter ido.']],['b','Quem te chamou pra festa?',['Ninguém. Fui porque quis.','Não gosto desse assunto.']],['c','E o Pix das 21h35?',['Moço, eu tenho filho pequeno...','Me deixa.'],'pix3']],
 'bastos.colecionador':[['a','Tenho uma peça antiga mineira. Interessa?',['Depende da procedência.','Quanto menos papel, melhor o preço.']],['b','Vai receber coisa nova essa semana?',['Terça é um bom dia.','Não converso com estranhos.']]],
 'nando.padaria':[['a','O pão sai que horas?',['6h e 16h, quentinho! Passa aqui. 🥖']],['b','Viu movimento estranho sábado?',['Moto parada atrás do museu um tempão.','E o dono dela disse que tava doente, uai.']]],
 'museu.oficial':[['a','O museu abre amanhã?',['Estamos fechados para perícia. Agradecemos a compreensão. 💛']]]}};
const COMENTS=['Que foto!','Onde foi isso?','Vi isso de perto.'];
const REAGE={'tonho.vigia':'Valeu.','museu.oficial':'Obrigado pela visita! 💛','bruno_drums':'vlw','clinica.vidaplena':'Obrigado pelo contato! 💙 (resposta automática)','silvio.lumen':'Não te conheço. Mas agora vou lembrar.','renan.corridas':'👍 chama no direct','raissa.clicks':'perfil sem foto comentando... estranho','lucia.moura':'Obrigada por olhar, meu filho. 🕯️','marcos.gestor':'Valeu! 🌴','paula.rec':'te conheço?','igor.restaura':'Obrigado.','bastos.colecionador':'Quem pergunta demais não compra.','nando.padaria':'Aqui na padaria, uai! 🥖','leo_gamer':'salve!! cola na live','rv.vidacorretora':'Chama no privado que temos desconto! 📞'};
const soc=()=>{const p=P();return p.soc||(p.soc={dm:{},com:{},bloq:{},segue:{}})};
const avatar=n=>window.FACE[n]?`<span class="av" aria-hidden="true">${foto(window.FACE[n])}</span>`:av(n,0);
function conversa(nome){const s=soc(),m=s.dm[nome]=s.dm[nome]||[],p=P();
 const caixa=h('<div class="dmfake"></div>');
 const pinta=digitando=>{caixa.innerHTML='';m.forEach(([eu,t])=>{const b=h(`<div class="msg ${eu?'me':''}"></div>`);b.textContent=t;caixa.append(b)});
  if(digitando){caixa.append(h('<p class="mut">digitando…</p>'));return}
  if(s.bloq[nome]){caixa.append(h('<p class="mut bloq">Este perfil bloqueou você.</p>'));return}
  const livres=(PAPO[ST.caso]?.[nome]||[]).filter(q=>!s.dm[nome+'#'+q[0]]&&(!q[3]||p.provas.includes(q[3])));
  if(!livres.length)caixa.append(h('<p class="mut">Nada mais a perguntar por enquanto. Novas provas liberam novas perguntas.</p>'));
  livres.forEach(q=>caixa.append(bt(q[1],()=>{s.dm[nome+'#'+q[0]]=1;m.push([1,q[1]]);const bloq=q[2].includes('__bloq');q[2].filter(t=>t!=='__bloq').forEach(t=>m.push([0,t]));if(bloq)s.bloq[nome]=1;salvar();pinta(true);setTimeout(()=>pinta(),1100)},'resp')))};
 pinta();folha(`${nome} · você é ${EU}`,caixa,bt('Ver perfil',()=>perfilRede(nome),'linha'))}
const perfilBase=perfilRede;perfilRede=function(nome){perfilBase(nome);const m=document.querySelector('.folha .miolo');if(!m||!PAPO[ST.caso]?.[nome])return;const s=soc();
 m.querySelectorAll('.linha').forEach(b=>{if(b.textContent==='Seguir')b.remove()});
 const d=h('<div class="acoes-rede"></div>');
 const seg=bt(s.segue[nome]?'Seguindo ✓':'Seguir',()=>{s.segue[nome]=!s.segue[nome];salvar();seg.textContent=s.segue[nome]?'Seguindo ✓':'Seguir';if(s.segue[nome])toast(nome==='raissa.m'?'Pedido enviado':`Você segue ${nome} como ${EU}`)});
 d.append(seg,bt('Enviar mensagem',()=>conversa(nome),'pri'));m.querySelector('.cabperfil').after(d)};
const chave=x=>x.t+'|'+x.s;
const cartaoB=cartaoPost;cartaoPost=function(x){const card=cartaoB(x);if(!PAPO[ST.caso]?.[x.t])return card;const s=soc(),k=chave(x);
 const area=h('<div class="meus"></div>');const pinta=()=>{area.innerHTML='';const c=s.com[k];
  if(c){area.append(h(`<p><b>${EU}</b> ${c}</p>`));if(REAGE[x.t])area.append(h(`<p class="rep"><b>${x.t}</b> ${REAGE[x.t]}</p>`));return}
  area.append(bt(`Comentar como ${EU}`,()=>folha('Seu comentário',...COMENTS.map(t=>bt(t,()=>{s.com[k]=t;salvar();fechar();pinta();toast(`${x.t} respondeu`)},'card'))),'vercom'))};
 pinta();card.append(area);return card};
const socialB=TELAS.social;TELAS.social=function(){socialB();const on=app.querySelector('.abas .on');if(!on||on.textContent!=='Directs')return;const s=soc();
 app.append(h(`<p class="kick" style="margin:18px 0 8px">Sua conta falsa · ${EU}</p>`));
 Object.keys(PAPO[ST.caso]||{}).forEach(n=>{const m=s.dm[n],u=s.bloq[n]?'bloqueou você':m?.length?m.at(-1)[1]:'iniciar conversa';
  app.append(bt(`${avatar(n)}<span><b>${n}</b><br><span class="mut">${u}</span></span>`,()=>conversa(n),'coment'))})};

// ---------- linha do tempo ----------
const LINHA={ // na ordem certa; a tela mostra embaralhado
 nina:['Ligação do final 4471','Pesquisa: rota até o galpão','Publicação na Praça','Mensagem do Bruno no show','Última foto tirada','Celular é desligado'],
 vazamento:['Paula avisa que vai para a dança','Marcos publica foto em Recife','Celular da gerência para no beco','Paula publica sobre a luz acesa','Pix da RV VIDA cai','Recibo é fotografado no posto'],
 quadro:['Criança pergunta pelo risco no quadro','Igor publica que está de cama','A. Bastos liga para Igor','Pix de R$ 150 para Tonho','Tonho tira selfie na fogueira','Nando avisa sobre a moto']};
const MIX=[3,0,5,2,4,1];
CASOS.forEach(c=>{c.provas.push('tempo_'+c.id)});
const nomeB=nomeProva;nomeProva=(c,id)=>id==='tempo_'+c.id?'Linha do tempo montada':nomeB(c,id);
if(window.FALA_EXTRA!==0&&typeof FALA_PROVA!=='undefined')CASOS.forEach(c=>FALA_PROVA['tempo_'+c.id]='Agora sim. Com a ordem certa, dá para ver quem teve tempo e quem mentiu sobre a hora.');
let escolha=[],caso='';
TELAS.linha=function(){const c=C(),p=P(),ev=LINHA[c.id];if(caso!==c.id){caso=c.id;escolha=[]}
 topo('Linha do tempo','home');const feito=p.provas.includes('tempo_'+c.id)||p.tempo;
 if(feito){p.tempo=1;ev.forEach((t,i)=>app.append(h(`<div class="evt ok"><b>${i+1}</b><span>${t}</span></div>`)));app.append(h('<p class="mut">Ordem confirmada. Os horários você já viu no aparelho.</p>'));return}
 app.append(h('<p class="mut">Toque nos fatos do primeiro ao último. Procure o horário de cada um no celular.</p>'));
 escolha.forEach((i,k)=>app.append(bt(`<b>${k+1}</b><span>${ev[i]}</span>`,()=>{escolha.splice(k,1);render()},'evt posto')));
 MIX.filter(i=>!escolha.includes(i)).forEach(i=>app.append(bt(`<b>?</b><span>${ev[i]}</span>`,()=>{escolha.push(i);render()},'evt')));
 if(escolha.length===ev.length)app.append(bt('Conferir ordem',()=>{const certos=escolha.filter((x,k)=>x===k).length;
  if(certos===ev.length){p.provas.push('tempo_'+c.id);p.tempo=1;salvar();toast('Linha do tempo correta: prova no dossiê');render()}
  else{toast(`${certos} de ${ev.length} no lugar certo`);escolha=[];render()}},'pri'))};
APPS.linha=['Linha',()=>ic('#6b4fd8','#2b1c66','<path d="M30 10v40" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="17" r="5" fill="#ffd166"/><circle cx="30" cy="30" r="5" fill="#fff"/><circle cx="30" cy="43" r="5" fill="#ff7b8a"/><path d="M38 17h10M12 30h10M38 43h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>')];
const ant=render;render=function(){ant();
 // avisos do cliente não acompanham a navegação
 if(ST.tela!=='home')document.querySelectorAll('.aviso.banner').forEach(x=>x.remove());
 const c=C();if(!c||ST.tela!=='home'||!P().livre)return;const g=app.querySelector('.apps');if(g)g.append(icone('linha',0))};
render();
})();
