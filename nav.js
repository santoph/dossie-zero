// Voltar fixo no rodapé, e o "voltar" do próprio celular andando dentro do jogo
let pilha=[];
const irBase=ir;
ir=function(t,arg){const de=[ST.tela,ST.arg],ult=pilha[pilha.length-1];
 if(ult&&ult[0]===t&&ult[1]===arg)pilha.pop();else if(de[0]!==t||de[1]!==arg)pilha.push(de);
 if(t==='menu'||t==='home')pilha=t==='home'?[['menu',undefined]]:[];
 irBase(t,arg);armar()};
function armar(){try{if(ST.tela!=='menu'&&!history.state?.jogo)history.pushState({jogo:1},'')}catch(e){}}
function voltar(){if(document.querySelector('.folha')){fechar();return}
 if(ST.tela==='musica'&&som.vista!=='lista'){irMusica({vista:'lista'});return}
 let a=pilha.pop();while(a&&a[0]===ST.tela&&a[1]===ST.arg)a=pilha.pop();
 if(!a)a=[ST.tela==='home'||!ST.caso||!P().livre?'menu':'home'];
 irBase(a[0],a[1])}
addEventListener('popstate',()=>{if(ST.tela==='menu'&&!document.querySelector('.folha'))return;voltar();armar()});
addEventListener('click',armar);
const inicioBtn=document.getElementById('inicio'),nav=h('<nav id="nav"></nav>'),vb=bt('‹ Voltar',voltar,'nv');
inicioBtn.textContent='⌂ Início';nav.append(vb,inicioBtn);document.body.append(nav);
