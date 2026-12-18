const P = [
 {q:"Como se diz “obrigada” em espanhol?",o:["Obrigada","Gracias","Merci"],c:1},
 {q:"“Me llamo Ana” significa:",o:["Eu me chamo Ana","Eu ligo para Ana","Ana me ligou"],c:0},
 {q:"Na Espanha, “polvo” quer dizer:",o:["Polvo (o animal)","Pó / poeira","Povo"],c:1},
 {q:"Complete: “Yo ___ brasileña.”",o:["estoy","soy","es"],c:1},
 {q:"“Estoy embarazada” significa:",o:["Estou envergonhada","Estou grávida","Estou embaraçada"],c:1},
 {q:"Qual frase está correta?",o:["Me gusta los idiomas","Me gustan los idiomas","Yo gusto los idiomas"],c:1},
 {q:"“Exquisito” em espanhol significa:",o:["Estranho","Delicioso","Exagerado"],c:1},
 {q:"Complete: “Ayer yo ___ a la playa.”",o:["voy","fui","iré"],c:1},
 {q:"“Todavía no he comido” significa:",o:["Ainda não comi","Todo dia eu como","Já comi tudo"],c:0},
 {q:"Complete: “Cuando ___ a Madrid, te llamo.”",o:["llego","llegue","llegaré"],c:1},
 {q:"Complete: “Si tuviera tiempo, ___ más español.”",o:["estudio","estudiaré","estudiaría"],c:2},
 {q:"“Me cae fatal” sobre uma pessoa significa:",o:["Ela caiu feio","Não vou com a cara dela","Ela me derrubou"],c:1}
];
const OBJ = {
 viajante:{nome:"A Viajante",d:"Você quer conhecer o mundo de espanhol na ponta da língua.",dicas:["Treine as 20 frases de aeroporto, hotel e restaurante em voz alta.","Assista vlogs de viagem de criadoras hispânicas.","Ensaie como resolver imprevistos: perder um voo, pedir ajuda."]},
 profissional:{nome:"A Profissional",d:"O espanhol vai abrir portas na sua carreira.",dicas:["Monte seu pitch de 1 minuto sobre sua experiência em espanhol.","Leia notícias da sua área em sites da Espanha e do México.","Simule uma entrevista: falar com segurança pesa mais que gramática perfeita."]},
 expatriada:{nome:"A Expatriada",d:"Você está construindo uma vida nova em outro país.",dicas:["Aprenda o vocabulário de aluguel, banco e saúde antes de ir.","Escolha o sotaque do país de destino e treine o ouvido com ele.","Pratique telefonemas: são o maior desafio de quem acabou de se mudar."]}
};
const NIV=[[0,3,"A1","Primeiros passos","Você está começando, e esse é o melhor momento para criar bons hábitos, sem vícios de portunhol."],
 [4,6,"A2","Exploradora","Você já se vira em situações simples. Agora é ganhar confiança para conversar."],
 [7,8,"B1","Independente","Você se comunica bem. Falta lapidar os tempos verbais e soltar a fala."],
 [9,10,"B2","Fluente em construção","Você domina o essencial. O próximo passo são nuances, expressões e sotaque."],
 [11,12,"C1","Quase nativa","Impressionante! Agora é refinar para soar natural em qualquer contexto."]];
let i=0,pts=0,obj=null;const app=document.getElementById("app");
function inicio(){app.innerHTML=`<h1>Qual é o seu nível de espanhol?</h1><p>12 perguntas rápidas, incluindo as pegadinhas que mais confundem brasileiras. Leva 3 minutos.</p><button class="btn" id="go">Começar o teste</button>`;go.onclick=pergunta}
function pergunta(){
 if(i===P.length) return objetivo();
 const p=P[i];app.innerHTML=`<div class="barra"><i style="width:${i/P.length*100}%"></i></div><p class="muted">Pergunta ${i+1} de ${P.length}</p><h2>${p.q}</h2><div class="opcoes">${p.o.map((o,k)=>`<button class="opcao" data-k="${k}">${o}</button>`).join("")}</div>`;
 app.querySelectorAll(".opcao").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
  app.querySelectorAll(".opcao").forEach(x=>x.disabled=true);
  b.classList.add(k===p.c?"certa":"errada");app.querySelectorAll(".opcao")[p.c].classList.add("certa");
  if(k===p.c)pts++;i++;setTimeout(pergunta,800)});
}
function objetivo(){app.innerHTML=`<h2>Última: por que você quer aprender espanhol?</h2><div class="opcoes">
 <button class="opcao" data-o="viajante">Para viajar</button><button class="opcao" data-o="profissional">Para a minha carreira</button><button class="opcao" data-o="expatriada">Vou morar fora</button></div>`;
 app.querySelectorAll(".opcao").forEach(b=>b.onclick=()=>{obj=b.dataset.o;resultado()})}
function resultado(){
 const n=NIV.find(x=>pts>=x[0]&&pts<=x[1]),o=OBJ[obj];
 const link=CONFIG.siteUrl+"quiz/?ref=compartilhado";
 const txt=`Fiz o teste e meu nível de espanhol é ${n[2]} (${n[3]}), perfil ${o.nome} ✈️ Descubra o seu em 3 minutos: ${link}`;
 app.innerHTML=`<p class="muted">Você acertou ${pts} de ${P.length}</p><h1>${n[2]}: ${n[3]}</h1><h2>${o.nome}</h2><p>${n[4]} ${o.d}</p>
 <h3>3 dicas para você</h3><ol>${o.dicas.map(d=>`<li>${d}</li>`).join("")}</ol>
 <div class="caixa"><h2>Quer um plano feito para o seu nível?</h2><p>Na aula experimental eu avalio sua fala e monto seu caminho até o próximo nível.</p><a class="btn" data-preply="quiz-${n[2]}-${obj}">Agendar aula experimental no Preply</a></div>
 <h3 style="margin-top:32px">Compartilhe seu resultado</h3><canvas id="cv" width="1080" height="1920" aria-label="Imagem do seu resultado"></canvas>
 <div class="acoes"><a class="btn zap" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">Compartilhar no WhatsApp</a><a class="btn sec" href="https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Telegram</a><button class="btn sec" id="baixar">Baixar imagem para o status</button></div>`;
 app.querySelectorAll("[data-preply]").forEach(a=>{a.href=preplyLink(a.dataset.preply);a.target="_blank"});
 desenhar(n,o);baixar.onclick=()=>{const a=document.createElement("a");a.download="meu-nivel-espanhol.png";a.href=cv.toDataURL("image/png");a.click()};
 window.scrollTo(0,0);
}
function desenhar(n,o){const c=cv.getContext("2d");
 c.fillStyle="#24479a";c.fillRect(0,0,1080,1920);
 for(let x=0;x<1080;x+=60)for(let y=0;y<120;y+=60){c.fillStyle=((x+y)/60)%2?"#dfe7f7":"#24479a";c.fillRect(x,y,60,60);c.fillRect(x,1800+y,60,60)}
 c.fillStyle="#fff";c.textAlign="center";c.font="600 54px Figtree, sans-serif";c.fillText("Meu nível de espanhol é",540,520);
 c.fillStyle="#e3a23a";c.font="380px Gloock, serif";c.fillText(n[2],540,900);
 c.fillStyle="#fff";c.font="80px Gloock, serif";c.fillText(n[3],540,1060);
 c.fillStyle="#f6b8d3";c.font="64px Gloock, serif";c.fillText(o.nome,540,1200);
 c.fillStyle="#fff";c.font="600 46px Figtree, sans-serif";c.fillText("Descubra o seu em 3 minutos:",540,1500);
 c.font="700 40px Figtree, sans-serif";c.fillText(CONFIG.siteUrl.replace(/^https?:\/\//,"")+"quiz",540,1570);}
document.fonts.ready.then(inicio);
