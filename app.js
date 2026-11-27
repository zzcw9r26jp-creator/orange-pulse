const players=[
 {id:"kiin",name:"KIIN",role:"TOP",image:"assets/kiin.jpg",number:"01",bio:"Top lane · HLE selected roster"},
 {id:"canyon",name:"CANYON",role:"JUNGLE",image:"assets/canyon.jpg",number:"02",bio:"Jungle · HLE selected roster"},
 {id:"zeka",name:"ZEKA",role:"MID",image:"assets/zeka.jpg",number:"03",bio:"Mid lane · HLE selected roster"},
 {id:"gumayusi",name:"GUMAYUSI",role:"ADC",image:"assets/gumayusi.jpg",number:"04",bio:"Bot lane · HLE selected roster"},
 {id:"career",name:"CAREER",role:"SUPPORT",image:"assets/career.webp",number:"05",bio:"Support · HLE selected roster"}
];
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
let favourites=JSON.parse(localStorage.getItem("orangePulseFavourites")||"[]");
let korean=false;
function save(){localStorage.setItem("orangePulseFavourites",JSON.stringify(favourites));$("#savedCount").textContent=String(favourites.length).padStart(2,"0")}
function card(p){return `<article class="player-card" data-player="${p.id}" tabindex="0" role="button" aria-label="Open ${p.name} profile"><img class="player-image" src="${p.image}" alt="${p.name} player photo"><span class="player-number">${p.number}</span><button class="favourite ${favourites.includes(p.id)?"saved":""}" data-fav="${p.id}" aria-label="Toggle ${p.name} favourite">${favourites.includes(p.id)?"★":"☆"}</button><div class="player-info"><div class="player-role">${p.role}</div><div class="player-name">${p.name}</div></div></article>`}
function renderRoster(){ $("#overviewRoster").innerHTML=players.map(card).join(""); renderFullRoster(); save()}
function renderFullRoster(query=""){const filtered=players.filter(p=>(p.name+" "+p.role).toLowerCase().includes(query.toLowerCase()));$("#fullRoster").innerHTML=filtered.map(card).join("")||'<p class="muted-copy">No players found.</p>'}
function openPlayer(id){const p=players.find(x=>x.id===id);if(!p)return;$("#modalContent").innerHTML=`<div class="modal-player"><img src="${p.image}" alt="${p.name} player photo"><div class="modal-details"><span class="role-label">${p.role} / 2027 ROSTER</span><h2>${p.name}</h2><p>${p.bio}. This profile is ready for verified player statistics, match history and links to official channels.</p><button class="primary-btn" data-fav="${p.id}">${favourites.includes(p.id)?"★ SAVED — REMOVE":"☆ ADD TO FAVOURITES"}</button></div></div>`;$("#playerModal").classList.remove("hidden")}
function showPage(page){const pages=["overview","players","schedule","videos","records"];pages.forEach(p=>$("#"+p+"Page").classList.toggle("hidden",p!==page));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#hero").classList.toggle("hidden",page!=="overview");$(".desktop-nav").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1700)}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]");if(nav)showPage(nav.dataset.page);
 const go=e.target.closest("[data-go]");if(go)showPage(go.dataset.go);
 const fav=e.target.closest("[data-fav]");if(fav){e.stopPropagation();const id=fav.dataset.fav;favourites=favourites.includes(id)?favourites.filter(x=>x!==id):[...favourites,id];save();renderRoster();if(!$("#playerModal").classList.contains("hidden"))openPlayer(id);toast(favourites.includes(id)?"Added to favourites":"Removed from favourites");return}
 const player=e.target.closest("[data-player]");if(player)openPlayer(player.dataset.player);
});
$("#playerSearch").addEventListener("input",e=>renderFullRoster(e.target.value));
$("#modalClose").addEventListener("click",()=>$("#playerModal").classList.add("hidden"));
$("#playerModal").addEventListener("click",e=>{if(e.target.id==="playerModal")$("#playerModal").classList.add("hidden")});
$("#menuBtn").addEventListener("click",()=>$(".desktop-nav").classList.toggle("open"));
$("#themeBtn").addEventListener("click",()=>document.body.classList.toggle("light"));
$("#languageBtn").addEventListener("click",()=>{korean=!korean;$("#languageBtn").textContent=korean?"EN":"한";$$("[data-en]").forEach(el=>el.textContent=korean?el.dataset.ko:el.dataset.en)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#playerModal").classList.add("hidden");if((e.key==="Enter"||e.key===" ")&&e.target.matches(".player-card"))openPlayer(e.target.dataset.player)});
renderRoster();