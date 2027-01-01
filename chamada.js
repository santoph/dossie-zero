// chamadas recebidas no meio da investigação
(()=>{
const CH={
 nina:[
  [2,'t1','trote','Número desconhecido','final 0000',['Alô? É da pizzaria?','Uma grande, meia calabresa, meia mistério.','Ué, não é? Então quem tá com o celular da moça?','(risadas) (desligou)']],
  [5,'m1','misterio','Número desconhecido','final 4471',['…','(respiração)','Você está olhando as fotos erradas.','Ela gostava de deixar a cortina aberta.','(a ligação cai)']],
  [7,'m2','misterio','Sem identificação','chamada de voz',['(goteira)','Está frio aqui dentro.','Não. Não sou ela.','Você quase chegou. Quase.','(desligou)']]],
 vazamento:[
  [2,'t1','trote','Número privado','chamada de voz',['Boa tarde, aqui é do suporte do seu suporte.','O senhor já tentou desligar e ligar de novo?','A sua vida, no caso.','(risadas) (desligou)']],
  [5,'m1','misterio','Número privado','chamada de voz',['Você é o novo TI?','Log se apaga. Emprego também.','Larga isso até sexta.','(desligou)']],
  [7,'m2','misterio','Sem identificação','chamada de voz',['(teclado digitando)','Eu vejo quando você abre os arquivos.','Fecha o último. Agora.','(desligou)']]],
 quadro:[
  [2,'t1','trote','Número desconhecido','orelhão da praça',['Alô, é da casa do pintor?','O quadro tá aqui em casa, combinando com o sofá.','Mentira, uai. Tô sem sofá.','(risadas) (desligou)']],
  [5,'m1','misterio','Número privado','chamada de voz',['Quadro velho, cidade pequena.','Deixa o vigia levar.','Todo mundo volta a dormir tranquilo.','(desligou)']],
  [7,'m2','misterio','Sem identificação','chamada de voz',['(sino ao longe)','Quem pinta por cima, esconde por baixo.','Não procure o que está embaixo.','(desligou)']]]};
window.CHAMADAS=CH;
function tocar(nome,sub,falas){const d=h(`<div class="chamada" role="alertdialog" aria-label="Chamada recebida"><p class="mut">chamada recebida</p><h2>${nome}</h2><p class="mut">${sub}</p><div class="legenda" aria-live="polite"></div></div>`),bts=h('<div class="bts"></div>');
 const fim=()=>{calar();d.remove()};
 bts.append(bt('Recusar',fim,'nao'),bt('Atender',()=>{const l=d.querySelector('.legenda');bts.innerHTML='';bts.append(bt('Desligar',fim,'nao'));let i=0;const p1=()=>{if(!d.isConnected||i>=falas.length)return;const f=falas[i++];l.append(h(`<p>${f}</p>`));falar(f,p1)};p1()},'sim'));
 d.append(bts);document.body.append(d);try{navigator.vibrate?.([600,300,600,300,600])}catch(e){}}
let ultima=0;
const ant=render;render=function(){ant();const c=C();if(!c||ST.tela!=='home')return;const p=P(),x=CH[c.id];if(p.fim||!x)return;
 p.ligacoes=p.ligacoes||(p.chamadas>0?['m1']:[]);
 const prox=x.find(l=>!p.ligacoes.includes(l[1])&&p.provas.length>=l[0]);
 if(prox&&Date.now()-ultima>45000&&!document.querySelector('.chamada,.intrusao')){ultima=Date.now();p.ligacoes.push(prox[1]);salvar();tocar(prox[3],prox[4],prox[5])}};
})();
