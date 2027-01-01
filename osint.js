// Lupa: OSINT dentro do jogo. Toda a base de dados é inventada.
(()=>{
const N=CASOS.find(c=>c.id==='nina');
const USERS={'renanprata':['ClassiCarros (anúncio)','"Vendo rodas originais do meu sedã prata. Buscar na Estrada Velha, ao lado do galpão 3." Vendedor: Renan P., 24.','o_anuncio'],
 'renancorridas':['Retrato · RotaJá','Perfil de motorista por conta própria. Contato alternativo divulgado: usuário "renanprata".'],
 'semrosto':['Fórum Relatos','Conta criada há 2 anos. Única postagem: "Procurem quem assina os cartões-postais."'],
 'liviafotografa':['Retrato · FotoClube','Última atividade há 2 anos. Nenhum acesso de fora do estado.'],
 'silviolumen':['Retrato · Guia Comercial','Diretor do Estúdio Lumen. Avaliação antiga: "Ofereceu carona do sobrinho e insistiu demais."']};
const FONES={'4471':['Chip pré-pago · final 4471','Ativado há 2 anos numa loja a 200 m do Estúdio Lumen. Cadastrado como "L. Moura", na semana em que ela "viajou".','o_chip']};
const EMPRESAS={'estudiolumen':['Estúdio Lumen · registro comercial','Responsável: Sílvio Prado. Endereços: Rua Central (estúdio) e Estrada Velha, Galpão 3 (depósito). Ajudante sem registro: R. P.','o_registro'],
 'galpao3':['Imóvel · Estrada Velha, Galpão 3','Conta de luz em nome de Sílvio Prado. Consumo de madrugada quase triplicou na sexta.']};
const EXIF={camPraca:['Câmera residencial · canal 02','Sexta 20:44. Aponta para o ponto de ônibus da Praça.'],postalF:['Escaneado no Estúdio Lumen','Arquivo criado há 2 anos em LUMEN-PC. O "carimbo de Lisboa" foi colado por cima de um carimbo de MG.','o_postal'],
 fotoJanela:['Celular Aurora A14','Sem GPS. Hora: 02:11. Mesmo modelo cadastrado no perfil de motorista de renan.corridas.','o_camera'],
 blocos:['Câmera Lumi 500 · nº de série 0381','Mesma câmera da caixa "L.M.". Data gravada: dois dias depois da "viagem" da Lívia.'],
 ultima:['Celular de Nina','Sexta 21:07 · GPS: Estrada Velha, km 4. Flash desligado: ela fotografou escondida.']};
const nomes={o_anuncio:'OSINT: anúncio de Renan cita o galpão 3',o_chip:'OSINT: chip 4471 registrado como "L. Moura"',o_registro:'OSINT: Galpão 3 é depósito do Lumen',o_postal:'OSINT: cartão-postal falso, feito no Lumen',o_camera:'OSINT: foto da janela veio de um Aurora A14'};
const nomeAnt=nomeProva;nomeProva=(c,id)=>nomes[id]||nomeAnt(c,id);N.provas.push(...Object.keys(nomes));

const LUPA=window.LUPA={nina:{usuario:USERS,telefone:FONES,empresa:EMPRESAS,exif:EXIF}};
const REVERSA={nina:{postalF:['1 correspondência','O desenho do "postal de Lisboa" é um modelo pronto de cartão, vendido por uma gráfica de Minas.','r_postal'],camPraca:['Lugar reconhecido','Praça da Matriz da cidade, vista do sobrado da vizinha. O carro está virado para a saída da Estrada Velha.','r_praca']},
 vazamento:{praiaO:['2 correspondências','A mesma foto foi publicada 14 dias antes, num álbum de feriado.','r_praia']},
 quadro:{gripe:['Banco de imagens','O cobertor é uma foto gratuita publicada há 3 anos. Não foi tirada no sábado.','r_gripe']}};
Object.assign(nomes,{r_postal:'Busca reversa: postal é modelo de gráfica',r_praca:'Busca reversa: carro virado para a Estrada Velha',r_praia:'Busca reversa: foto de Recife é antiga',r_gripe:'Busca reversa: foto da gripe não é de sábado'});
for(const c of CASOS)c.provas.push(...Object.values(REVERSA[c.id]||{}).map(r=>r[2]));
const limpo=s=>s.normalize('NFD').replace(/[^A-Za-z0-9]/g,'').toLowerCase();
APPS.lupa=['Lupa',()=>ic('#12343b','#06181c','<circle cx="26" cy="26" r="13" fill="none" stroke="#5dfc9b" stroke-width="4"/><path d="M36 36l12 12" stroke="#5dfc9b" stroke-width="5" stroke-linecap="round"/><path d="M20 26h12M26 20v12" stroke="#5dfc9b" stroke-width="2"/>')];
let aba='usuario',achado=null,termo='';
const resultado=r=>{const d=h(`<div class="passo"><p class="kick">${r[0]}</p><p>${r[1]}</p></div>`);if(r[2])d.append(marca(r[2]));return d};
const ABAS={usuario:['Usuário','Nome de usuário, sem @','Procura o mesmo apelido em vários sites. Experimente variações.',USERS],
 telefone:['Telefone','Número ou final','Consulta de registro do chip.',FONES],
 empresa:['Registro','Empresa ou imóvel','Registro comercial e de imóveis.',EMPRESAS]};
TELAS.lupa=function(){topo('Lupa','home');const p=P();p.buscas=p.buscas||[];
 app.append(h('<p class="mut" style="margin-bottom:10px">Fontes abertas. Tudo o que existe aqui é fictício.</p>'));
 const abas=h('<div class="abas"></div>');[...Object.entries(ABAS).map(([k,v])=>[k,v[0]]),['imagem','Imagem']].forEach(([k,t])=>abas.append(bt(t,()=>{aba=k;achado=null;termo='';render()},aba===k?'on':'')));app.append(abas);
 if(aba==='imagem'){app.append(h('<p class="mut" style="margin-bottom:8px">Escolha uma foto para ler os metadados.</p>'));
  const g=h('<div class="grade3"></div>');C().fotos.forEach(f=>{const b=bt(f.svg.split('<p')[0],()=>folha('Metadados',h(`<div class="lupa-foto">${f.svg.split('<p')[0]}</div>`),h(`<p class="kick">${f.t}</p>`),resultado(LUPA[ST.caso].exif[f.id]||['Sem metadados úteis',`Data informada: ${f.d}. O aplicativo de origem apagou o restante.`]),bt('🔎 Busca reversa desta imagem',e=>{const r=REVERSA[ST.caso]?.[f.id]||['Nenhuma cópia encontrada','A imagem não aparece em outro lugar. Provavelmente é original deste aparelho.'];const b=document.querySelector('.folha .reversa');b.disabled=true;b.textContent='Procurando…';setTimeout(()=>{if(b.isConnected){b.replaceWith(resultado(r))}},900)},'linha reversa')));b.setAttribute('aria-label',f.t);g.append(b)});app.append(g);return}
 const [,rotulo,ajuda]=ABAS[aba],base=LUPA[ST.caso][aba];
 const f=h(`<form><input class="buscar" autocomplete="off" autocapitalize="off" placeholder="${rotulo}" aria-label="${rotulo}"><button class="pri">Pesquisar</button></form>`);
 f.querySelector('input').value=termo;
 f.onsubmit=e=>{e.preventDefault();termo=f.querySelector('input').value;let k=limpo(termo);if(aba==='telefone')k=k.slice(-4);achado=base[k]||['Nenhum resultado','Nada para essa busca. Confira a grafia ou tente outra variação.'];if(k&&!p.buscas.includes(termo)){p.buscas.push(termo);salvar()}render()};
 app.append(f,h(`<p class="mut" style="margin:8px 0 12px">${ajuda}</p>`));if(achado)app.append(resultado(achado));
 if(p.buscas.length)app.append(h(`<p class="mut">Buscas anteriores: ${p.buscas.slice(-6).map(x=>x.replace(/[<>&]/g,'')).join(' · ')}</p>`))};
const casaAnt=TELAS.home;TELAS.home=function(){casaAnt();const g=app.querySelector('.apps');if(g&&LUPA[C()?.id])g.append(icone('lupa'))};
render();
})();
