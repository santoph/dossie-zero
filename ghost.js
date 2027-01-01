// o perfil do jogador: Sr. Zero
(()=>{
const ROSTO=`<svg viewBox="0 0 120 120" role="img" aria-label="Sr. Zero: figura encapuzada sem rosto"><rect width="120" height="120" fill="#07090d"/><path d="M0 30h120M0 62h120M0 94h120" stroke="#123" stroke-width="1"/><path d="M12 120c3-26 16-34 27-38-11-10-15-24-12-40C31 20 45 9 60 9s29 11 33 33c3 16-1 30-12 40 11 4 24 12 27 38Z" fill="#171c26" stroke="#2c3444" stroke-width="2"/><path d="M60 24c15 0 23 13 23 30 0 19-11 34-23 34S37 73 37 54c0-17 8-30 23-30Z" fill="#000"/><path d="M45 53l11 3M75 53l-11 3" stroke="#46d39a" stroke-width="4" stroke-linecap="round"/><path d="M50 92l-3 22M70 92l3 22" stroke="#e0a43a" stroke-width="2"/></svg>`;
function perfil(){const s=Object.values(ST.casos),n=s.filter(p=>p.fim).length,pts=s.reduce((a,p)=>a+(p.fim||0),0),provas=s.reduce((a,p)=>a+p.provas.length,0);
 folha('SR. ZERO',h(`<div><div class="ghost-rosto">${ROSTO}</div><p class="kick">Detetive hacker · nível: ${['Sombra','Rastreador','Espectro','Lenda'][Math.min(n,3)]}</p>
 <p class="texto">Ninguém sabe seu nome nem viu seu rosto. Começou consertando internet no interior de Minas, subindo em poste e lendo log de madrugada. Aprendeu que todo aparelho guarda rastro, e que quase ninguém sabe apagar o próprio.</p>
 <p class="mut">Hoje recebe pedidos de quem já não tem a quem recorrer. Entra, descobre a verdade e some.</p>
 <div class="lista"><div><span>Especialidade</span><span class="mut">redes e celulares</span></div><div><span>Ferramenta</span><span class="mut">ZeroKit</span></div><div><span>Regra</span><span class="mut">sem prova, sem acusação</span></div><div><span>Casos resolvidos</span><span class="mut">${n} de ${CASOS.length}</span></div><div><span>Pontos</span><span class="mut">${pts}</span></div><div><span>Provas reunidas</span><span class="mut">${provas}</span></div></div></div>`))}
const antes=TELAS.menu;TELAS.menu=function(){antes();const hero=app.querySelector('.hero');if(!hero)return;
 hero.after(bt(`<span class="ghost-mini">${ROSTO}</span><span><b>SR. ZERO</b><br><span class="mut">Seu perfil</span></span>`,perfil,'card ghost-card'))};
render();
})();
