const pe=(pt,en)=>({pt,en});
const P=[
 {q:pe("Como se diz “obrigado” em espanhol?","How do you say “thank you” in Spanish?"),o:["Obrigado","Gracias","Merci"],c:1},
 {q:pe("“Me llamo Ana” significa:","“Me llamo Ana” means:"),o:[pe("Eu me chamo Ana","My name is Ana"),pe("Eu ligo para Ana","I call Ana on the phone"),pe("Ana me ligou","Ana called me")],c:0},
 {q:pe("“Estoy constipado” significa:","“Estoy constipado” means:"),o:[pe("Estou com prisão de ventre","I'm constipated"),pe("Estou resfriado","I have a cold"),pe("Estou cansado","I'm tired")],c:1},
 {q:pe("Complete: “Yo ___ de Brasil.”","Complete: “Yo ___ de Canadá.”"),o:["estoy","soy","es"],c:1},
 {q:pe("“Estoy embarazada” significa:","“Estoy embarazada” means:"),o:[pe("Estou envergonhada","I'm embarrassed"),pe("Estou grávida","I'm pregnant"),pe("Estou atrapalhada","I'm confused")],c:1},
 {q:pe("Qual frase está correta?","Which sentence is correct?"),o:["Me gusta los idiomas","Me gustan los idiomas","Yo gusto los idiomas"],c:1},
 {q:pe("“Exquisito” em espanhol se usa para:","In Spanish, “exquisito” is mostly used for:"),o:[pe("Algo estranho","Something weird"),pe("Comida deliciosa","Delicious food"),pe("Algo exagerado","Something over the top")],c:1},
 {q:pe("Complete: “Ayer yo ___ a la playa.”","Complete: “Ayer yo ___ a la playa.”"),o:["voy","fui","iré"],c:1},
 {q:pe("“Todavía no he comido” significa:","“Todavía no he comido” means:"),o:[pe("Ainda não comi","I haven't eaten yet"),pe("Todo dia eu como","I eat every day"),pe("Já comi tudo","I ate everything")],c:0},
 {q:pe("Complete: “Cuando ___ a Madrid, te llamo.”","Complete: “Cuando ___ a Madrid, te llamo.”"),o:["llego","llegue","llegaré"],c:1},
 {q:pe("Complete: “Si tuviera tiempo, ___ más español.”","Complete: “Si tuviera tiempo, ___ más español.”"),o:["estudio","estudiaré","estudiaría"],c:2},
 {q:pe("“Me cae fatal” sobre uma pessoa significa:","Saying a person “me cae fatal” means:"),o:[pe("Ela caiu feio","They had a bad fall"),pe("Não vou com a cara dela","I can't stand them"),pe("Ela me derrubou","They knocked me over")],c:1}];
const OBJ={
 viajante:{nome:pe("Viajante","The Traveler"),d:pe("Você quer conhecer o mundo com o espanhol na ponta da língua.","You want to see the world with Spanish on the tip of your tongue."),
  dicas:[pe("Treine em voz alta as 20 frases de aeroporto, hotel e restaurante.","Practise the 20 key airport, hotel and restaurant phrases out loud."),pe("Assista a vlogs de viagem de criadores hispânicos.","Watch travel vlogs by Spanish-speaking creators."),pe("Ensaie como resolver imprevistos: perder um voo, pedir ajuda.","Rehearse the unexpected: a missed flight, asking for help.")]},
 profissional:{nome:pe("Profissional","The Professional"),d:pe("O espanhol vai abrir portas na sua carreira.","Spanish is going to open doors in your career."),
  dicas:[pe("Monte seu pitch de 1 minuto sobre sua experiência, em espanhol.","Prepare a 1-minute pitch about your experience in Spanish."),pe("Leia notícias da sua área em sites da Espanha e do México.","Read news about your field on Spanish and Mexican sites."),pe("Simule uma entrevista: segurança ao falar pesa mais que gramática perfeita.","Run a mock interview: confidence matters more than perfect grammar.")]},
 expat:{nome:pe("Vida nova no exterior","The Expat"),d:pe("Você está construindo uma vida nova em outro país.","You're building a new life in another country."),
  dicas:[pe("Aprenda o vocabulário de aluguel, banco e saúde antes de ir.","Learn the vocabulary for renting, banking and healthcare before you go."),pe("Escolha o sotaque do país de destino e treine o ouvido com ele.","Pick the accent of your destination and train your ear with it."),pe("Pratique telefonemas: são o maior desafio de quem acabou de se mudar.","Practise phone calls: they're the hardest part right after moving.")]}};
const NIV=[[0,3,"A1",pe("Primeiros passos","First steps"),pe("Você está começando, e esse é o melhor momento para criar bons hábitos.","You're just starting, the best moment to build good habits.")],
 [4,6,"A2",pe("Explorador","Explorer"),pe("Você já se vira em situações simples. Agora é ganhar confiança para conversar.","You can handle simple situations. Now it's time to gain confidence in conversation.")],
 [7,8,"B1",pe("Independente","Independent"),pe("Você se comunica bem. Falta lapidar os tempos verbais e soltar a fala.","You communicate well. Next: polish your verb tenses and let your speech flow.")],
 [9,10,"B2",pe("Fluência em construção","Fluency in progress"),pe("Você domina o essencial. O próximo passo são nuances, expressões e sotaque.","You've got the essentials. Next come nuance, idioms and accent.")],
 [11,12,"C1",pe("Quase nativo","Near native"),pe("Impressionante! Agora é refinar para soar natural em qualquer contexto.","Impressive! Now it's about sounding natural in any context.")]];
const UI={start:pe("Começar o teste","Start the test"),title:pe("Qual é o seu nível de espanhol?","What's your Spanish level?"),
 intro:pe("12 perguntas rápidas, incluindo os falsos amigos que mais confundem quem está aprendendo. Leva 3 minutos.","12 quick questions, including the false friends that trip up most learners. Takes 3 minutes."),
 of:pe("Pergunta {i} de {n}","Question {i} of {n}"),goalQ:pe("Última: por que você quer aprender espanhol?","Last one: why do you want to learn Spanish?"),
 g1:pe("Para viajar","To travel"),g2:pe("Para a minha carreira","For my career"),g3:pe("Vou morar fora","I'm moving abroad"),
 score:pe("Você acertou {p} de {n}","You got {p} out of {n}"),tips:pe("3 dicas para você","3 tips for you"),
 boxH:pe("Quer um plano feito para o seu nível?","Want a plan built for your level?"),box:pe("Na aula experimental eu avalio sua fala e monto seu caminho até o próximo nível.","In a trial lesson I'll assess your speaking and map your path to the next level."),
 cta:pe("Agendar aula experimental no Preply","Book a trial lesson on Preply"),share:pe("Compartilhe seu resultado","Share your result"),
 wa:pe("Compartilhar no WhatsApp","Share on WhatsApp"),dl:pe("Baixar imagem para stories","Download image for stories"),
 msg:pe("Fiz o teste e meu nível de espanhol é {n} ({t}) ✈️ Descubra o seu em 3 minutos: {l}","I took the test and my Spanish level is {n} ({t}) ✈️ Find out yours in 3 minutes: {l}"),
 img1:pe("Meu nível de espanhol é","My Spanish level is"),img2:pe("Descubra o seu em 3 minutos:","Find out yours in 3 minutes:")};
const u=k=>L(UI[k]);
let i=0,pts=0,obj=null;const app=document.getElementById("app");
function inicio(){app.innerHTML=`<h1>${u("title")}</h1><p>${u("intro")}</p><button class="btn" id="go">${u("start")}</button>`;go.onclick=pergunta}
function pergunta(){
 if(i===P.length)return objetivo();
 const p=P[i];app.innerHTML=`<div class="barra"><i style="width:${i/P.length*100}%"></i></div><p class="muted">${u("of").replace("{i}",i+1).replace("{n}",P.length)}</p><h2>${L(p.q)}</h2><div class="opcoes">${p.o.map((o,k)=>`<button class="opcao" data-k="${k}">${L(o)}</button>`).join("")}</div>`;
 app.querySelectorAll(".opcao").forEach(b=>b.onclick=()=>{const k=+b.dataset.k,bs=app.querySelectorAll(".opcao");
  bs.forEach(x=>x.disabled=true);b.classList.add(k===p.c?"certa":"errada");bs[p.c].classList.add("certa");
  if(k===p.c)pts++;i++;setTimeout(pergunta,800)});}
function objetivo(){app.innerHTML=`<h2>${u("goalQ")}</h2><div class="opcoes"><button class="opcao" data-o="viajante">${u("g1")}</button><button class="opcao" data-o="profissional">${u("g2")}</button><button class="opcao" data-o="expat">${u("g3")}</button></div>`;
 app.querySelectorAll(".opcao").forEach(b=>b.onclick=()=>{obj=b.dataset.o;resultado()})}
function resultado(){
 const n=NIV.find(x=>pts>=x[0]&&pts<=x[1]),o=OBJ[obj],link=CONFIG.siteUrl+"quiz/?lang="+LANG;
 const txt=u("msg").replace("{n}",n[2]).replace("{t}",L(n[3])).replace("{l}",link);
 app.innerHTML=`<p class="muted">${u("score").replace("{p}",pts).replace("{n}",P.length)}</p><h1>${n[2]}: ${L(n[3])}</h1><h2>${L(o.nome)}</h2><p>${L(n[4])} ${L(o.d)}</p>
 <h3>${u("tips")}</h3><ol>${o.dicas.map(d=>`<li>${L(d)}</li>`).join("")}</ol>
 <div class="caixa"><h2>${u("boxH")}</h2><p>${u("box")}</p><a class="btn" data-preply="quiz-${n[2]}-${obj}">${u("cta")}</a></div>
 <h3 style="margin-top:32px">${u("share")}</h3><canvas id="cv" width="1080" height="1920"></canvas>
 <div class="acoes"><a class="btn zap" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">${u("wa")}</a><a class="btn sec" href="https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Telegram</a><button class="btn sec" id="baixar">${u("dl")}</button></div>`;
 aplicar(app);desenhar(n,o);
 baixar.onclick=()=>{const a=document.createElement("a");a.download="spanish-level.png";a.href=cv.toDataURL("image/png");a.click()};window.scrollTo(0,0);}
function desenhar(n,o){const c=cv.getContext("2d");
 c.fillStyle="#24479a";c.fillRect(0,0,1080,1920);
 for(let x=0;x<1080;x+=60)for(let y=0;y<120;y+=60){c.fillStyle=((x+y)/60)%2?"#dfe7f7":"#24479a";c.fillRect(x,y,60,60);c.fillRect(x,1800+y,60,60)}
 c.textAlign="center";c.fillStyle="#fff";c.font="600 54px Figtree, sans-serif";c.fillText(u("img1"),540,520);
 c.fillStyle="#e3a23a";c.font="380px Gloock, serif";c.fillText(n[2],540,900);
 c.fillStyle="#fff";c.font="80px Gloock, serif";c.fillText(L(n[3]),540,1060);
 c.fillStyle="#f6b8d3";c.font="64px Gloock, serif";c.fillText(L(o.nome),540,1200);
 c.fillStyle="#fff";c.font="600 46px Figtree, sans-serif";c.fillText(u("img2"),540,1500);
 c.font="700 40px Figtree, sans-serif";c.fillText(CONFIG.siteUrl.replace(/^https?:\/\//,"")+"quiz",540,1570);}
document.addEventListener("pronto",()=>document.fonts.ready.then(inicio));
