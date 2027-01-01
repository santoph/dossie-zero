// chamadas recebidas no meio da investigação
(()=>{
const CH={
 nina:[[5,'Número desconhecido','final 4471',['…','(respiração)','Você está olhando as fotos erradas.','Ela gostava de deixar a cortina aberta.','(a ligação cai)']]],
 vazamento:[[5,'Número privado','chamada de voz',['Você é o novo TI?','Log se apaga. Emprego também.','Larga isso até sexta.','(desligou)']]],
 quadro:[[5,'Número privado','chamada de voz',['Quadro velho, cidade pequena.','Deixa o vigia levar.','Todo mundo volta a dormir tranquilo.','(desligou)']]]};
window.CHAMADAS=CH;
function tocar(nome,sub,falas){const d=h(`<div class="chamada" role="alertdialog" aria-label="Chamada recebida"><p class="mut">chamada recebida</p><h2>${nome}</h2><p class="mut">${sub}</p><div class="legenda" aria-live="polite"></div></div>`),bts=h('<div class="bts"></div>');
 const fim=()=>{calar();d.remove()};
 bts.append(bt('Recusar',fim,'nao'),bt('Atender',()=>{const l=d.querySelector('.legenda');bts.innerHTML='';bts.append(bt('Desligar',fim,'nao'));let i=0;const p1=()=>{if(!d.isConnected||i>=falas.length)return;const f=falas[i++];l.append(h(`<p>${f}</p>`));falar(f,p1)};p1()},'sim'));
 d.append(bts);document.body.append(d);try{navigator.vibrate?.([600,300,600,300,600])}catch(e){}}
const ant=render;render=function(){ant();const c=C();if(!c||ST.tela!=='home')return;const p=P(),x=CH[c.id];if(p.fim||!x)return;p.chamadas=p.chamadas||0;const prox=x[p.chamadas];
 if(prox&&p.provas.length>=prox[0]&&!document.querySelector('.chamada,.intrusao')){p.chamadas++;salvar();tocar(prox[1],prox[2],prox[3])}};
})();
