const $=id=>document.getElementById(id);
const opening=$("openingVideo"),video=$("introVideo"),continueIntro=$("continueIntro");
let userStarted=false;
function revealContinue(){
 continueIntro.disabled=false;
 continueIntro.classList.add("visible");
 $("openingHint").textContent="Cuando estés lista, Michi… ❤️";
}
function updateOpening(){
 const t=video.currentTime||0;
 $("openingProgress").style.width=Math.min(100,t/16*100)+"%";
 if(t>=15.7) revealContinue();
}
async function attemptAutoplay(){
 try{
  video.muted=true;
  const p=video.play();
  if(p) await p;
  opening.classList.remove("needs-tap");
 }catch(err){opening.classList.add("needs-tap");}
}
window.addEventListener("load",attemptAutoplay);
video.addEventListener("timeupdate",updateOpening);
video.addEventListener("ended",revealContinue);
$("startVideoFallback").addEventListener("click",async()=>{
 userStarted=true;opening.classList.remove("needs-tap");
 try{await video.play();}catch(e){}
});
$("openingSound").addEventListener("click",async()=>{
 video.muted=!video.muted;
 $("openingSound").textContent=video.muted?"♫ ACTIVAR SONIDO":"♫ SONIDO ACTIVADO";
 if(!video.paused){return;}
 try{await video.play();}catch(e){opening.classList.add("needs-tap");}
});
continueIntro.addEventListener("click",()=>{
 if(continueIntro.disabled)return;
 video.pause();opening.classList.add("dismissed");
 setTimeout(()=>{opening.style.display="none";showScreen("memories");},720);
});
function showScreen(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));$(id).classList.add("active");window.scrollTo({top:0,behavior:"smooth"});}
$("beginMemories").addEventListener("click",()=>showScreen("memories"));
$("toQuiz").addEventListener("click",()=>showScreen("distanceStory"));
$("distanceStory").querySelector("#toQuiz").addEventListener("click",()=>showScreen("quiz"));

const gallery=$("gallery"), lightbox=$("lightbox");
gallery.querySelectorAll("[data-full]").forEach(btn=>btn.addEventListener("click",()=>{
 $("lightboxImage").src=btn.dataset.full;lightbox.classList.add("open");
}));
$("closeLightbox").addEventListener("click",()=>lightbox.classList.remove("open"));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.classList.remove("open");});

const questions=[
 {q:"¿Qué plan repetirías feliz conmigo?",opts:["Nuestro picnic, porque contigo lo sencillo se vuelve especial 🌿","Una salida improvisada, sin saber a dónde iremos 🚗","Cualquier plan, con tal de estar juntitos ❤️"],reply:"Yo también repetiría cualquiera… si es contigo."},
 {q:"¿Qué crees que más me gusta de nuestros recuerdos?",opts:["Verte sonreír en las fotos 🥹","Las tonterías y risas que compartimos 😂","Saber que estuvimos juntos en ese momento 💗"],reply:"La respuesta correcta es: todo lo que tenga que ver contigo."},
 {q:"Si mañana pudiéramos escaparnos, ¿qué elegirías?",opts:["Un pueblito mágico y caminar sin prisa 🏘️","Un picnic con comida rica y cobijita 🧺","Un viaje sorpresa, tú y yo y muchas fotos ✨"],reply:"Anotado, Michi. Tenemos planes pendientes."},
 {q:"¿Qué te gustaría que nunca nos faltara?",opts:["La confianza para hablar de todo 🤍","Las risas, incluso en los días pesados 😄","Las ganas de seguir eligiéndonos ❤️"],reply:"Eso quiero cuidar contigo: confianza, risas y ganas de seguir."}
];
let qIndex=0,chosen=false;
function renderQuestion(){
 const q=questions[qIndex];chosen=false;$("questionNumber").textContent=`PREGUNTA ${qIndex+1} DE ${questions.length}`;
 $("quizProgress").style.width=`${(qIndex+1)/questions.length*100}%`;$("questionText").textContent=q.q;$("quizFeedback").textContent="Elige la que más te guste.";$("nextQuestion").disabled=true;
 const box=$("options");box.innerHTML="";
 q.opts.forEach((opt,i)=>{const b=document.createElement("button");b.className="option";b.textContent=opt;b.addEventListener("click",()=>{if(chosen)return;chosen=true;box.querySelectorAll("button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("quizFeedback").textContent=q.reply;$("nextQuestion").disabled=false;});box.appendChild(b);});
}
let carouselIndex=0,carouselTimer=null,closingTimer=null;
const carouselSlides=[...document.querySelectorAll(".carousel-slide")];
const dots=$("carouselDots");
carouselSlides.forEach((_,i)=>{const d=document.createElement("i");if(i===0)d.classList.add("active");dots.appendChild(d);});
function moveCarousel(){
 carouselIndex=(carouselIndex+1)%carouselSlides.length;
 $("carouselTrack").style.transform=`translateX(-${carouselIndex*100}%)`;
 [...dots.children].forEach((d,i)=>d.classList.toggle("active",i===carouselIndex));
}
function startMemoryCarousel(){if(carouselTimer)clearInterval(carouselTimer);carouselIndex=0;$("carouselTrack").style.transform="translateX(0)";[...dots.children].forEach((d,i)=>d.classList.toggle("active",i===0));carouselTimer=setInterval(moveCarousel,3600);}
function beginClosing(){
 if(carouselTimer)clearInterval(carouselTimer);
 $("edenSticker").classList.remove("show");
 showScreen("closingScreen");
 $("thanksContent").classList.remove("hidden-content");
 $("welcomeContent").classList.add("hidden-content");
 closingTimer=setTimeout(()=>{
  $("thanksContent").classList.add("hidden-content");
  $("welcomeContent").classList.remove("hidden-content");
 },5200);
}
$("finalSong").addEventListener("ended",beginClosing);
$("finalSong").addEventListener("error",()=>{$("musicStatus").textContent="No se pudo cargar la canción. Revisa que el archivo esté en la carpeta assets.";});
$("nextQuestion").addEventListener("click",()=>{
 if(!chosen)return;
 qIndex++;
 if(qIndex<questions.length)renderQuestion();
 else{
  showScreen("finale");
  const song=$("finalSong");
  song.volume=0.85;
  startMemoryCarousel();
  song.play().then(()=>{
    $("musicStatus").textContent="Nuestra canción, nuestras fotos… y todos los recuerdos que nos faltan. ❤️";
  }).catch(()=>{
    $("musicStatus").textContent="Toca la pantalla o el navegador para permitir que comience nuestra canción. ❤️";
    const startAudio=()=>{song.play().catch(()=>{});document.removeEventListener("click",startAudio);};
    document.addEventListener("click",startAudio,{once:true});
  });
  setTimeout(()=>$("edenSticker").classList.add("show"),1200);
 }
});
renderQuestion();
