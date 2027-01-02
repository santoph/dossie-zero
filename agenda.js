// Calendário de verdade: mês, dias marcados e compromissos com data
(()=>{
const AG={ // [dia, hora, compromisso]
 nina:{mes:'Abril 2027',vazios:3,hoje:17,ev:[[12,'09:00','Edição das fotos no estúdio'],[15,'18:00','Conferir caixa'],[16,'17:00','Entregar álbuns'],[17,'10:00','Banho da Pipoca'],[17,'16:00','Casamento (fotografar)']]},
 vazamento:{mes:'Abril 2027',vazios:3,hoje:14,ev:[[12,'22:00','Backup semanal'],[13,'19:00','Aula de dança (Paula)'],[14,'08:00','Reunião: vazamento'],[16,'09:00','Auditoria']]},
 quadro:{mes:'Junho 2027',vazios:1,hoje:27,ev:[[23,'09:00','Reparo da moldura'],[24,'10:00','Visita da escola'],[26,'19:00','Arraiá do museu'],[29,'09:00','Perito da seguradora']]}};
const SEM=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
let sel=0,caso='';
TELAS.agenda=function(){const a=AG[ST.caso];if(caso!==ST.caso){caso=ST.caso;sel=0}
 topo('Calendário','home');
 const g=h(`<div class="mes"><h2>${a.mes}</h2><div class="grade">${['S','T','Q','Q','S','S','D'].map(x=>`<i>${x}</i>`).join('')}${'<span></span>'.repeat(a.vazios)}</div></div>`),gr=g.querySelector('.grade');
 for(let d=1;d<=30;d++){const tem=a.ev.some(e=>e[0]===d);const b=bt(`${d}${tem?'<u></u>':''}`,()=>{sel=sel===d?0:d;render()},'dia'+(d===a.hoje?' hoje':'')+(d===sel?' sel':''));b.setAttribute('aria-label',`dia ${d}`);gr.append(b)}
 app.append(g);
 const lista=a.ev.filter(e=>!sel||e[0]===sel);
 app.append(h(`<p class="kick" style="margin:16px 0 8px">${sel?`Dia ${sel}`:'Compromissos'}</p>`));
 if(!lista.length)app.append(h('<p class="mut">Nada marcado neste dia.</p>'));
 lista.forEach(([d,hora,t])=>app.append(h(`<div class="comp"><b>${SEM[(a.vazios+d-1)%7]}, ${d}<br><small>${hora}</small></b><span>${t}</span></div>`)))};
})();
