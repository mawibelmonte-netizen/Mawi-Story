/* ===== NAVIGATION, VIDEO AND VINYL ===== */
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");menuButton.textContent=open?"✕":"☰";});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.textContent="☰";}));
document.getElementById("year").textContent=new Date().getFullYear();

const video=document.querySelector(".background-video");
const videoToggle=document.getElementById("videoToggle");
let manuallyPaused=false;
video.addEventListener("playing",()=>video.classList.add("ready"));
video.addEventListener("error",()=>video.classList.remove("ready"));
async function attemptVideo(){if(manuallyPaused||!video.paused)return;try{await video.play()}catch(e){}}
attemptVideo();
["pointerdown","touchstart","keydown","scroll"].forEach(evt=>window.addEventListener(evt,attemptVideo,{once:true,passive:true}));
videoToggle.addEventListener("click",async()=>{if(video.paused){manuallyPaused=false;try{await video.play();videoToggle.textContent="Ⅱ";videoToggle.setAttribute("aria-label","Pause background video")}catch(e){}}else{manuallyPaused=true;video.pause();videoToggle.textContent="▶";videoToggle.setAttribute("aria-label","Play background video")}});

const audio=document.getElementById("song"),vinyl=document.getElementById("vinyl"),hint=document.getElementById("vinylHint");
let songEnabled=false;
vinyl.addEventListener("click",async()=>{if(!songEnabled){audio.muted=false;audio.volume=.7;try{await audio.play();songEnabled=true;vinyl.classList.add("playing");vinyl.setAttribute("aria-pressed","true");vinyl.setAttribute("aria-label","Mute song (stop the record)");hint.hidden=true}catch(e){audio.muted=true;}}else{audio.muted=true;audio.pause();songEnabled=false;vinyl.classList.remove("playing");vinyl.setAttribute("aria-pressed","false");vinyl.setAttribute("aria-label","Play song (unmute)");}});
