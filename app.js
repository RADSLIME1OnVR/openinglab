const $=id=>document.getElementById(id);$("sprite").innerHTML=SPRITE;
let cur=LIB.find(o=>o.n==="Italian Game"&&o.c),mode="learn",i=0,start=0,game=new Chess(),sel=null,errs=0,timer,score=[0,0],flipped=false,sound=true,shown=200,drag=null,actx;
let prog={};try{prog=JSON.parse(localStorage.getItem("prog3"))||{}}catch(e){}
const today=()=>new Date().toLocaleDateString("en-CA"),stars=o=>(prog[key(o)]||{}).stars||0,starText=n=>"★".repeat(n)+"☆".repeat(3-n);
function goal(o){const p=prog[key(o)]||{},n=p.stars||0;if(n===0)return "Next ★: a perfect full-line test.";if(n===1)return "Next ★: 3 perfect random parts ("+(p.part||0)+"/3).";if(n===2)return p.day===today()?"Last ★: a perfect full line on another day, to prove you remember it.":"Last ★: a perfect full-line test today.";return "Mastered."}
function award(){const k=key(cur),p=prog[k]||(prog[k]={stars:0,part:0}),before=p.stars;
if(mode==="test"){if(p.stars===0){p.stars=1;p.part=0}else if(p.stars===2&&p.day!==today())p.stars=3}
else if(p.stars===1){p.part++;if(p.part>=3){p.stars=2;p.day=today()}}
try{localStorage.setItem("prog3",JSON.stringify(prog));window.webkit&&window.webkit.messageHandlers.save.postMessage(JSON.stringify(prog))}catch(e){}return p.stars>before?" New star "+starText(p.stars):""}
const key=o=>o.n+"|"+o.m,line=()=>cur.m.split(" "),testing=()=>["test","part","mix"].includes(mode),playing=()=>testing()||mode==="practice";
for(const [v,t] of [["","Any elo"],["0-399","Under 400"],["400-799","400 to 799"],["800-1199","800 to 1199"],["1200-1599","1200 to 1599"],["1600-9999","1600 and up"]])$("elo").add(new Option(t,v));
function filtered(){const q=$("q").value.toLowerCase(),f=$("f").value,[lo,hi]=($("elo").value||"0-9999").split("-").map(Number);
return LIB.filter(o=>o.e>=lo&&o.e<=hi&&(o.n+" "+o.t).toLowerCase().includes(q)&&(!f||(f==="todo"?stars(o)>0&&stars(o)<3:f==="core"?o.c:f==="Gambit"?/Gambit/.test(o.n+o.t):o.s===f)))}
function list(){const all=filtered();$("count").textContent=all.length+" lines, lowest elo first. Core mastered: "+LIB.filter(o=>o.c&&stars(o)===3).length+"/"+LIB.filter(o=>o.c).length;$("list").textContent="";
const el=(t,c,x)=>{const d=document.createElement(t);if(c)d.className=c;if(x!==undefined)d.textContent=x;return d};
all.slice(0,shown).forEach(o=>{const d=el("div","op"+(o===cur&&mode!=="quiz"?" on":"")),b=el("b","",o.n+(stars(o)?" "+starText(stars(o)):""));
b.appendChild(el("small","",(o.s==="w"?"White":"Black")+" · "+Math.ceil(o.m.split(" ").length/2)+" moves · "+(o.c?"Core":o.t)));
d.append(el("span","elo",o.e+"+"),b);d.onclick=()=>{scrollTo(0,0);cur=o;if(mode==="quiz"||mode==="mix")mode="learn";reset()};$("list").appendChild(d)});
if(all.length>shown){const m=el("button","","Show more");m.onclick=()=>{shown+=300;list()};$("list").appendChild(m)}}
function beep(f){if(!sound)return;try{actx=actx||new AudioContext();const o=actx.createOscillator(),g=actx.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.15,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+.09);o.connect(g).connect(actx.destination);o.start();o.stop(actx.currentTime+.1)}catch(e){}}
const isFlip=()=>(mode!=="quiz"&&cur.s==="b")!==flipped;
function xy(sq){let f="abcdefgh".indexOf(sq[0]),r=8-+sq[1];if(isFlip()){f=7-f;r=7-r}return [f,r]}
const tr=sq=>{const [f,r]=xy(sq);return "translate("+f*100+"%,"+r*100+"%)"};
function draw(anim){const bd=$("bd");bd.textContent="";const h=game.history({verbose:true}),last=h[h.length-1];
const add=(c,sq)=>{const d=document.createElement("div"),[f,r]=xy(sq);d.className=c;d.style.left=f*12.5+"%";d.style.top=r*12.5+"%";bd.appendChild(d);return d};
for(const f of "abcdefgh")for(let r=1;r<=8;r++){const sq=f+r,c=("abcdefgh".indexOf(f)+r)%2?"d":"l",d=add("sq "+c,sq);
const [x,y]=xy(sq);d.textContent=(y===7?f:"")+(x===0?r:"");if(last&&(sq===last.from||sq===last.to))d.classList.add("hl");if(sq===sel)d.classList.add("sel")}
if(sel)game.moves({square:sel,verbose:true}).forEach(m=>add("dot"+(m.captured?" cap":""),m.to));
for(const row of game.board())for(const p of row){if(!p)continue;const d=document.createElement("div");d.className="pc";d.dataset.sq=p.square;d.style.transform=tr(p.square);
d.innerHTML='<svg viewBox="0 0 40 40"><use href="#'+p.color+p.type+'"/></svg>';bd.appendChild(d)}
if(anim&&last){const moves=[[last.from,last.to]];if(/^O-O/.test(last.san)){const r=last.to[1];moves.push(last.san.startsWith("O-O-O")?["a"+r,"d"+r]:["h"+r,"f"+r])}
for(const [a,b] of moves){const d=bd.querySelector('.pc[data-sq="'+b+'"]');if(!d)continue;d.style.transition="none";d.style.transform=tr(a);d.getBoundingClientRect();d.style.transition="";d.style.transform=tr(b)}}
$("mv").textContent=mode==="learn"?h.map((m,k)=>(k%2?"":(k/2+1)+". ")+m.san).join(" "):""}
const say=t=>$("msg").textContent=t;
function set(n){game=new Chess();line().slice(0,n).forEach(m=>game.move(m));i=n}
function play(san,anim){const m=game.move(san);i++;draw(anim);beep(m.captured?220:440)}
function reset(){clearTimeout(timer);sel=null;errs=0;drag=null;$("choices").textContent="";$("plan").textContent="";
document.querySelectorAll("[data-m]").forEach(b=>b.classList.toggle("on",b.dataset.m===mode));
$("back").style.display=$("next").style.display=mode==="learn"?"":"none";$("hint").style.display=mode==="practice"?"":"none";
if(mode==="quiz"){quiz();return}
if(mode==="mix"){const p=filtered().filter(o=>o.m.split(" ").length>1);if(p.length)cur=p[Math.floor(Math.random()*p.length)]}
const n=line().length,first=cur.s==="w"?0:1;start=0;
if(mode==="part"||mode==="mix"){const spots=[];for(let k=first;k<n;k+=2)if(k>=2)spots.push(k);if(spots.length)start=spots[Math.floor(Math.random()*spots.length)]}
$("name").textContent=cur.n;$("info").textContent=(cur.i?cur.i+" Watch out: "+cur.w:cur.t+" · suggested "+cur.e+"+ elo · "+cur.m);
if(playing()&&mode!=="practice")$("info").textContent="Suggested "+cur.e+"+ elo. You're "+(cur.s==="w"?"White":"Black")+".";
set(start);list();draw();
$("info").textContent+=" "+starText(stars(cur))+" "+goal(cur);if(mode==="learn")say("Press Next.");else{say(start?"Picking up at move "+(Math.floor(start/2)+1)+". Your turn.":"Play your moves: drag or click.");auto()}}
function auto(){if(i<line().length&&game.turn()!==cur.s)timer=setTimeout(()=>{play(line()[i],true);done()},450)}
function done(){if(i<line().length)return false;
showPlan();
if(!testing()){say("Line complete. Now try a test.");return true}
score[1]++;if(!errs)score[0]++;const got=errs?"":award();if(!errs)list();
say((errs?"Done with "+errs+" mistake(s).":"Perfect!")+" Clean runs: "+score[0]+"/"+score[1]+". "+(got||goal(cur)));
if(mode!=="test")timer=setTimeout(reset,6000);return true}
const myTurn=()=>playing()&&i<line().length&&game.turn()===cur.s;
function attempt(from,to,anim){let m;try{m=new Chess(game.fen()).move({from,to,promotion:"q"})}catch(e){sel=null;draw();return}
sel=null;const want=line()[i];let w=new Chess(game.fen()).move(want);
if(m.from===w.from&&m.to===w.to){play(want,anim);say("✓ "+want);if(!done())auto()}else{errs++;draw();beep(120);say(m.san+" isn't in this line. Try again.")}}
function sqAt(e){const r=$("bd").getBoundingClientRect();let f=Math.floor((e.clientX-r.left)/r.width*8),k=Math.floor((e.clientY-r.top)/r.height*8);if(f<0||f>7||k<0||k>7)return null;if(isFlip()){f=7-f;k=7-k}return "abcdefgh"[f]+(8-k)}
$("bd").onpointerdown=e=>{if(!myTurn())return;const sq=sqAt(e);if(!sq)return;const p=game.get(sq);
if(p&&p.color===cur.s){sel=sq;draw();const d=$("bd").querySelector('.pc[data-sq="'+sq+'"]');drag={sq,d,x:e.clientX,y:e.clientY,base:d.style.transform};d.classList.add("drag");$("bd").setPointerCapture(e.pointerId)}
else if(sel)attempt(sel,sq,true)};
$("bd").onpointermove=e=>{if(drag)drag.d.style.transform=drag.base+" translate("+(e.clientX-drag.x)/drag.d.offsetWidth*100+"%,"+(e.clientY-drag.y)/drag.d.offsetHeight*100+"%)"};
$("bd").onpointerup=$("bd").onpointercancel=e=>{if(!drag)return;const g=drag,to=sqAt(e);drag=null;g.d.classList.remove("drag");if(to&&to!==g.sq&&e.type==="pointerup")attempt(g.sq,to,false);else g.d.style.transform=g.base};
function quiz(){const pool=LIB.filter(o=>o.c);cur=pool[Math.floor(Math.random()*pool.length)];set(line().length);$("name").textContent="Which opening is this?";$("info").textContent="Score "+score[0]+" / "+score[1];list();draw();say("");
const picks=[cur];while(picks.length<4){const o=pool[Math.floor(Math.random()*pool.length)];if(!picks.includes(o))picks.push(o)}picks.sort(()=>Math.random()-.5);$("choices").textContent="";let done_=false;
picks.forEach(o=>{const b=document.createElement("button");b.textContent=o.n;b.onclick=()=>{if(done_)return;done_=true;score[1]++;if(o===cur)score[0]++;say(o===cur?"Correct!":"Nope, it's the "+cur.n+".");timer=setTimeout(quiz,1500)};$("choices").appendChild(b)})}
function next(){if(mode==="learn"&&i<line().length){play(line()[i],true);say(i===line().length?"That's the line. Now try Practice.":"");if(i===line().length)showPlan()}}
function prev(){if(mode==="learn"&&i>0){$("plan").textContent="";set(i-1);draw();say("")}}
document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{mode=b.dataset.m;score=[0,0];reset()});
$("next").onclick=next;$("back").onclick=prev;$("re").onclick=reset;$("flip").onclick=()=>{flipped=!flipped;draw()};
$("snd").onclick=()=>{sound=!sound;$("snd").textContent="Sound: "+(sound?"on":"off")};
$("hint").onclick=()=>{if(myTurn()){const m=new Chess(game.fen()).move(line()[i]);sel=m.from;draw();say("Hint: "+m.san)}};
$("q").oninput=$("f").onchange=$("elo").onchange=()=>{shown=200;list()};
onkeydown=e=>{if(e.target.tagName==="INPUT")return;if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev()};
reset();

function nextSteps(){const g=new Chess();line().forEach(m=>g.move(m));const s=cur.s,o=s==="w"?"b":"w",r=s==="w"?"1":"8",out=[],mine=[],hang=[],free=[];
const nm={p:"pawn",n:"knight",b:"bishop",r:"rook",q:"queen"},val={p:1,n:3,b:3,r:5,q:9,k:99};
for(const row of g.board())for(const p of row){if(!p||p.type==="k")continue;const sq=p.square,att=g.attackers(sq,p.color===s?o:s);if(!att.length)continue;
const weak=!g.attackers(sq,p.color).length||att.some(a=>val[g.get(a).type]<val[p.type]);if(weak)(p.color===s?hang:free).push(nm[p.type]+" on "+sq)}
if(hang.length)out.push("Careful: your "+hang.join(" and ")+" can be attacked profitably. Deal with that first.");
if(free.length)out.push("Look at their "+free.join(" and ")+": you may be able to win material.");
for(const [f,t] of [["b","n"],["g","n"],["c","b"],["f","b"]]){const p=g.get(f+r);if(p&&p.color===s&&p.type===t)mine.push(nm[t]+" on "+f+r)}
if(mine.length)out.push("Still to develop: "+mine.join(", ")+".");
const c=g.getCastlingRights(s),k=g.get("e"+r);if(k&&k.type==="k"&&(c.k||c.q))out.push("Castle soon to get your king safe.");
if(!mine.length)out.push("Your minor pieces are out: connect your rooks and put them on open files.");
out.push("Before every move: what did their last move attack?");return out}
function showPlan(){const d=$("plan");d.textContent="";const el=(t,x)=>{const e=document.createElement(t);e.textContent=x;d.appendChild(e);return e};
const ul=a=>{const u=el("ul","");a.forEach(x=>{const l=document.createElement("li");l.textContent=x;u.appendChild(l)})};
const core=cur.c&&PLANS[cur.n];if(core){el("h3","What to do next: the plan");ul(core)}el("h3",core?"Check the position":"What to do next");ul(nextSteps());d.scrollIntoView({block:"nearest",behavior:"smooth"})}
$("what").onclick=()=>{if(mode==="quiz")return;if(testing()&&i<line().length){say("Finish the test first.");return}if($("plan").textContent)$("plan").textContent="";else showPlan()};
if(window.opLab){const b=$("upd");b.hidden=false;opLab.version().then(v=>b.textContent="Install update (v"+v+")");b.onclick=async()=>{const m=await opLab.update();if(m)say(m)}}
