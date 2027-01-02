// Estilo "celular de verdade": papel de parede, widgets, retratos e perguntas
const Q=(p,certa,...outras)=>({p,o:[certa,...outras]});
const PERGUNTAS={
nina:[Q('Que horas minha irmã recebeu o recado para ir ao galpão?','19h40','18h00','20h50','21h15'),Q('De quem é o número com final 4471?','Do Sílvio','Do Bruno','Da Raíssa','De um cliente'),
 Q('Onde o Bruno estava na sexta à noite?','No show','No galpão','No estúdio','Em casa'),Q('O que a Nina descobriu?','Desvio do dinheiro dos álbuns','Uma traição','Uma dívida do Bruno','Um roubo de câmeras'),
 Q('Quanto falta no caixa dos álbuns?','R$ 8.400','R$ 1.800','R$ 6.200','R$ 14.600'),Q('Que objeto aparece na última foto dela?','Um chaveiro amarelo','Uma aliança','Um cartão de memória','Uma coleira'),
 Q('Quem viu o carro do Sílvio saindo às 20h30?','O vizinho Geraldo','O Caio','A Dona Célia','A Raíssa'),Q('Em nome de quem está o aluguel do galpão?','Sílvio Prado','Estúdio Lumen','Bruno','Nina')],
vazamento:[Q('De qual IP saiu o acesso das 23h47?','10.0.0.58','10.0.0.21','10.0.0.23','De fora, pela VPN'),Q('Que máquina usava esse IP?','NB-GER-02','PC-RECEPCAO','O notebook do Léo','O servidor'),
 Q('Quem entrou no prédio às 23h41?','O crachá do Marcos','O crachá da Paula','O crachá do Léo','O Henrique'),Q('Quando a foto de Recife foi criada?','14 dias antes','Na terça','Na segunda','Há um ano'),
 Q('O que o Léo fazia na hora do vazamento?','Transmitia um jogo de casa','Estava na recepção','Viajava','Usava o servidor'),Q('O que houve com a inscrição do congresso?','Foi cancelada','Foi paga em dobro','Passou para a Paula','Mudou de cidade'),
 Q('Quanto o comprador ofereceu?','R$ 8.000','R$ 3.000','R$ 40.000','R$ 14.600'),Q('Para onde a base foi copiada?','Para um pendrive','Para o e-mail do Henrique','Para a impressora','Para a nuvem da clínica')],
quadro:[Q('Que marca o quadro original tem?','Rachadura no canto inferior direito','Assinatura no verso','Mancha no céu','Um selo na moldura'),Q('Em que dia a cópia já estava na moldura?','Na quinta','No sábado, às 22h','Na segunda','No domingo'),
 Q('Quem levou o quadro para fora na quarta?','Igor','Tonho','Marlene','A escola'),Q('O sensor do quadro disparou no sábado?','Não','Sim, às 22h','Sim, às 21h40','Disparou duas vezes'),
 Q('Onde Tonho estava quando o alarme tocou?','Na fogueira','No ateliê','Em casa','Na padaria'),Q('O que foi visto atrás do museu?','A moto do Igor','O carro da Marlene','Um caminhão','A bicicleta do Tonho'),
 Q('Quanto o colecionador ofereceu?','R$ 40 mil','R$ 8 mil','R$ 1.924','R$ 100 mil'),Q('O que o Igor comprou antes da festa?','Tela e tintas','Uma moldura nova','Uma chave','Um alarme')]};

// retratos desenhados: mesmo nome, mesmo rosto
av=(nome,i=0)=>{const n=[...String(nome)].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);const pele=['#e8b996','#c98e68','#a66f4c','#f0c8a8'][n%4],cab=['#1d1412','#3b2416','#6b4426','#14141a'][(n>>3)%4],fundo=['#5a2f45','#24486b','#3d3166','#1f5a4d','#6b4a22'][(n>>5)%5];
 const mulher=/Nina|Raíssa|Regina|Paula|Marlene|Célia|paula|raissa|Mãe/.test(nome);
 return `<span class="av" aria-hidden="true"><svg viewBox="0 0 40 40"><rect width="40" height="40" fill="${fundo}"/>${mulher?`<path d="M9 34C7 18 11 6 20 6s13 12 11 28Z" fill="${cab}"/>`:''}<path d="M7 40c1-9 7-11 13-11s12 2 13 11Z" fill="#10131a"/><rect x="17" y="24" width="6" height="7" fill="${pele}"/><ellipse cx="20" cy="18" rx="8" ry="10" fill="${pele}"/><path d="${mulher?'M11 18C11 8 17 7 20 7s10 2 9 12c-4-2-7-5-8-8-2 4-6 6-10 7Z':'M12 16c-1-7 4-10 9-10 5 0 9 3 7 10-1-3-2-5-3-6-3 2-9 2-11 0-1 2-2 3-2 6Z'}" fill="${cab}"/><circle cx="17" cy="19" r="1" fill="#2a1a14"/><circle cx="23" cy="19" r="1" fill="#2a1a14"/><path d="M17 24q3 2 6 0" stroke="#7a3b35" fill="none"/></svg></span>`};

// papel de parede: serra ao entardecer
document.body.prepend(h(`<svg id="papel" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#141a33"/><stop offset=".22" stop-color="#5b2f4e"/><stop offset=".36" stop-color="#d4603a"/><stop offset=".44" stop-color="#f2a65a"/></linearGradient><linearGradient id="nevoa" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7a5470"/><stop offset="1" stop-color="#1a1424"/></linearGradient></defs><rect width="390" height="844" fill="url(#ceu)"/><circle cx="92" cy="338" r="34" fill="#ffd58a"/><g fill="#3b2244" opacity=".55"><ellipse cx="270" cy="150" rx="140" ry="9"/><ellipse cx="120" cy="205" rx="120" ry="7"/><ellipse cx="320" cy="255" rx="100" ry="6"/></g><path d="M0 390L40 368 95 372 130 395 200 360 262 364 300 392 390 350V844H0Z" fill="url(#nevoa)"/><path d="M0 470L70 430 140 478 215 440 300 500 390 455V844H0Z" fill="#2c1c2e"/><path d="M0 560C80 520 120 600 200 580S320 520 390 560V844H0Z" fill="#171019"/><path d="M0 690L90 640 170 665 260 635 390 700V844H0Z" fill="#0a070c"/></svg>`));

// ícones próprios
const G=(a,b,d)=>`<span class="ic" style="background:linear-gradient(150deg,${a},${b})"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
const ICONES={mail:['E-mail','#63c7ff','#1767d8','<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>'],fotos:['Galeria','#ffd36b','#e8487c','<circle cx="12" cy="12" r="3.4" fill="#fff"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M5.6 18.4l2-2M16.4 7.6l2-2"/>'],
 social:['Retrato','#ff9a3d','#a63ad6','<rect x="3" y="6" width="18" height="14" rx="4"/><path d="M8 6l1.5-3h5L16 6M12 17s-3.5-2-3.5-4.2a1.8 1.8 0 0 1 3.5-.6 1.8 1.8 0 0 1 3.5.6C15.500 15 12 17 12 17Z"/>'],
 web:['Bússola','#7fd8ff','#2160c4','<circle cx="12" cy="12" r="9"/><path d="M16 8l-2.5 5.500L8 16l2.500-5.500Z" fill="#fff"/>'],drive:['Nuvem','#58e0c0','#127a78','<path d="M7 18a5 5 0 1 1 1-9.900A6 6 0 0 1 19.500 10 4 4 0 0 1 18 18Z" fill="#fff"/>'],
 notas:['Arquivos','#ffd257','#c77d0a','<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'],pc:['Notebook','#8b93a5','#2c313d','<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 20h20"/>'],
 reg:['Registros','#333a47','#07090d','<path d="M2 12h4l2-6 4 13 3-10 2 3h5" stroke="#4dff88"/>'],dossie:['Dossiê','#e0525a','#7a1220','<path d="M12 17v5M8 3h8l-1 6 3 4H6l3-4Z"/>'],acusar:['Acusar','#555','#111','<path d="m14 4 6 6M11 7l6 6M16 8 7 17M4 21h10"/>'],
 lig:['Ligações','#6df07c','#0fae3c','<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2" fill="#fff"/>'],msgs:['Mensagens','#6fd3ff','#1281f0','<path d="M21 11.500c0 4-4 7.500-9 7.500-1 0-2-.1-3-.4L4 21l1.200-4C3.800 15.600 3 13.700 3 11.500 3 7.400 7 4 12 4s9 3.400 9 7.500Z" fill="#fff"/>']};
dock=function(){};
const tempo=s=>String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
setInterval(()=>{if(document.hidden||ST.tela==='menu'||!C()||P().fim)return;const p=P();p.seg=(p.seg||0)+1;const e=document.querySelector('.tempo');if(e)e.textContent='⧗ '+tempo(p.seg);if(p.seg%5===0)salvar()},1000);

TELAS.home=function(){const c=C(),p=P();if(!p.livre){ST.tela='lock';return TELAS.lock()}
 const t=h(`<div class="topo-h"><span class="tempo">⧗ ${tempo(p.seg||0)}</span></div>`);t.prepend(bt('‹ Casos',()=>ir('menu'),'pill'));app.append(t);
 if(p.provas.length>=2&&!p.calou)app.append(bt(`<span class="kick" style="color:#ff7a80">Número oculto · agora</span><br>${c.ameaca}`,()=>{p.calou=1;salvar();render()},'card notif'));
 const [dia,hoje]={nina:['sábado',17],vazamento:['quarta',14],quadro:['domingo',27]}[c.id];
 const w=h('<div class="widgets"></div>');
 w.append(h(`<div class="wid"><p class="kick" style="margin-bottom:8px">${dia} · ${c.hora}</p><div class="cal">${'STQQSSD'.split('').map(x=>`<i>${x}</i>`).join('')}${'<span></span>'.repeat(3)}${Array.from({length:30},(_,i)=>`<span class="${i+1===hoje?'hoje':''}">${i+1}</span>`).join('')}</div></div>`),
  bt(`<span class="capinha">${c.capa}</span><small>REPRODUZINDO</small><b>${{nina:'chuva na estrada velha',vazamento:'plantão noturno',quadro:'forró de fim de festa'}[c.id]}</b><span class="mut">toque para ouvir o ambiente</span>`,()=>document.getElementById('som').click(),'wid'));
 app.append(w);
 const app_=(k,n)=>{const[nome,a,b,d]=ICONES[k];const x=bt(G(a,b,d)+nome+(n?`<i class="badge" style="font-style:normal">${n}</i>`:''),()=>ir(k),'app');x.setAttribute('aria-label',nome);return x};
 const g=h('<div class="apps"></div>');
 g.append(app_('social'),app_('mail',c.mail.length),app_('web'),app_('fotos'),app_('drive'),app_('notas'),app_('pc'));if(c.registros)g.append(app_('reg'));g.append(app_('dossie',p.provas.length),app_('acusar'));
 const d=h('<div class="doca"></div>');if(c.ligacoes)d.append(app_('lig'));else d.append(h('<span></span>'));const ch=app_('chat'in ICONES?'chat':'msgs',c.threads.length);d.append(ch);
 const cli=bt(G('#b06bff','#5b2bbd','<path d="M4 5h16v11H9l-5 4Z"/><path d="M8 9h8M8 12h5"/>')+'Cliente',()=>ir('chat'),'app');cli.setAttribute('aria-label','Chat do cliente');d.append(cli);
 app.append(g,d);
 c.dicas.slice(0,p.dicas).forEach((x,i)=>app.append(h(`<div class="card" style="margin-top:12px"><p class="kick">Dica ${i+1}</p>${x}</div>`)));
 if(p.dicas<c.dicas.length){const q=bt(`Pedir dica (−10 pontos)`,()=>{p.dicas++;salvar();render()},'pill');q.style.margin='16px auto 0';q.style.display='block';app.append(q)}};

// conversas no estilo mensagem direta
function direta(nome){const hd=app.querySelector('header'),box=app.querySelector('.chat');if(!hd||!box)return;
 hd.querySelector('h1').innerHTML=`${nome}<small>Online</small>`;
 box.before(h(`<div class="perfil">${av(nome)}<b>${nome}</b><span class="mut">Perfil</span></div>`));
 box.after(h(`<div class="entrada" aria-hidden="true"><i>${IC.fotos}</i><span>Enviar mensagem…</span></div>`))}
const chatAntigo=TELAS.chat,threadAntiga=TELAS.thread;
TELAS.chat=function(){chatAntigo();direta(C().contato)};
TELAS.thread=function(){const nome=C().threads[ST.arg].nome;threadAntiga();direta(nome)};

TELAS.perguntas=function(){const c=C(),p=P(),L=PERGUNTAS[c.id];p.resp=p.resp||{};topo(c.contato,'home',av(c.contato));
 const feitas=Object.keys(p.resp).length;app.append(h(`<div class="bar"><i style="width:${feitas/L.length*100}%"></i></div><p class="mut" style="margin-bottom:14px">${feitas} de ${L.length} respostas certas. Investigue o celular para responder.</p>`));
 const prox=L.findIndex((_,i)=>!p.resp[i]);
 L.forEach((q,i)=>{if(p.resp[i])app.append(h(`<div class="q"><p class="certo">✓ ACERTOU</p><p>${q.p}</p><p class="mut">${q.o[0]}</p></div>`));
  else if(i===prox){const d=h(`<div class="q"><p class="kick">Pergunta ${i+1}</p><p>${q.p}</p></div>`);q.o.map((o,k)=>[o,k]).sort((a,b)=>(a[0]+i).split('').reverse().join('').localeCompare((b[0]+i).split('').reverse().join(''))).forEach(([o,k])=>d.append(bt(o,()=>{if(k===0){p.resp[i]=1;toast('✓ Acertou')}else{p.errouQ=(p.errouQ||0)+1;toast('Não é isso. Procure de novo.')}salvar();render()})));app.append(d)}});
 if(prox<0)app.append(bt('Fazer a acusação',()=>ir('acusar'),'pri'))};

const renderAntigo=render;
render=function(){renderAntigo();document.body.dataset.tela=ST.tela;const c=C();
 if(c&&!['menu','lock','hack','perguntas','chat','acusar'].includes(ST.tela)){const p=P();if(!p.livre||p.fim)return;const L=PERGUNTAS[c.id],n=Object.keys(p.resp||{}).length;
  const b=bt(av(c.contato)+`<b>${n}/${L.length}</b>`,()=>ir('perguntas'),'bolha'+(n<L.length?' nova':''));b.style.background=`conic-gradient(var(--ok) ${n/L.length*360}deg,#55565c 0)`;b.setAttribute('aria-label',`Perguntas: ${n} de ${L.length}`);app.append(b)}};
render();
