// Fotos: rostos, papéis de parede e o galpão
const foto=(n,alt='')=>`<img src="img/${n}.jpg" alt="${alt}">`;
const avDesenhado=av;
av=(nome,i=0)=>{const m=ST.caso==='nina'&&String(nome).match(/^(nina|caio|bruno|ra[ií]ssa|s[ií]lvio)/i);
 if(!m)return avDesenhado(nome,i);
 return `<span class="av" aria-hidden="true">${foto(m[1].toLowerCase().replace(/í/g,'i'))}</span>`};
const nina=CASOS.find(c=>c.id==='nina');
nina.capa=foto('nina','Nina Alves');
nina.fotos.find(f=>f.t.startsWith('Parabéns')).svg=foto('pipoca','A cachorra Pipoca no quintal');
const ultima=nina.fotos.find(f=>f.id==='ultima');
ultima.svg=foto('galpao','Galpão escuro com um chaveiro no balcão')+`<span class="zoom">${foto('chaveiro','Chaveiro amarelo escrito LUMEN')}<small>Ampliação do balcão</small></span>`;
ultima.d='sex 21:07 · Galpão 3, Estrada Velha';
document.getElementById('papel').replaceWith(h('<div id="papel" aria-hidden="true"></div>'));
const renderFoto=render;
render=function(){document.body.dataset.caso=ST.caso||'';renderFoto()};
render();
