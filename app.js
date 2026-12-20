const surveys=[
 {id:"s1",title:"Tus hábitos digitales",description:"Encuesta de prueba sobre aplicaciones y tecnología.",points:120,questions:["¿Qué tipo de aplicación usás más?","¿Preferís aprender con videos o textos?"]},
 {id:"s2",title:"Música y entretenimiento",description:"Contanos qué formatos de entretenimiento te gustan.",points:90,questions:["¿Qué escuchás más: música, podcasts o ambos?","¿Preferís contenido corto o largo?"]},
 {id:"s3",title:"Ideas para una ciudad",description:"Una encuesta ficticia sobre espacios públicos.",points:150,questions:["¿Qué espacio público te gustaría mejorar?","¿Qué actividad comunitaria sumarías?"]}
];
const $=id=>document.getElementById(id);
let state={balance:0,completed:[],history:[]};
try{state={...state,...JSON.parse(localStorage.getItem("ar-demo-state")||"{}")}}catch{}
function save(){localStorage.setItem("ar-demo-state",JSON.stringify(state));render()}
function render(){
 $("balance").textContent=state.balance+" ARP";
 $("surveyList").innerHTML=surveys.map(s=>{const done=state.completed.includes(s.id);return '<article class="survey"><span class="pill">Encuesta de prueba</span><h3>'+s.title+'</h3><p>'+s.description+'</p><div class="reward">+'+s.points+' ARP</div><button class="primary" data-survey="'+s.id+'" '+(done?"disabled":"")+'>'+(done?"Completada":"Responder")+'</button></article>'}).join("");
 $("historyList").innerHTML=state.history.length?state.history.slice().reverse().map(h=>'<div class="history-item"><span>'+h.title+'</span><b>+'+h.points+' ARP</b></div>').join(""):"Todavía no completaste encuestas.";
}
function show(view){["home","history","withdraw","about"].forEach(v=>$(v+"View").classList.toggle("hidden",v!==view));$("menu").classList.add("hidden");$("menuButton").setAttribute("aria-expanded","false");}
$("menuButton").addEventListener("click",()=>{const open=$("menu").classList.toggle("hidden")===false;$("menuButton").setAttribute("aria-expanded",String(open))});
$("menu").addEventListener("click",e=>{if(e.target.dataset.view)show(e.target.dataset.view)});
$("surveyList").addEventListener("click",e=>{const id=e.target.dataset.survey;if(!id)return;const s=surveys.find(x=>x.id===id);if(!s||state.completed.includes(id))return;const answers=s.questions.map((q,i)=>prompt(q));if(answers.some(a=>a===null))return;state.completed.push(id);state.balance+=s.points;state.history.push({title:s.title,points:s.points});save();alert("¡Listo! Sumaste "+s.points+" ARP ficticios.")});
$("redeemButton").addEventListener("click",()=>{$("redeemMessage").textContent="Solicitud de ejemplo registrada solo en pantalla. No se envió ningún dato ni dinero."});
render();