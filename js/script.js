(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.title=CONFIG.websiteTitle;
$$('[data-cfg]').forEach(e=>{const v=CONFIG[e.dataset.cfg];if(v)e.textContent=v});
// Snow
const cv=$('#snow'),cx=cv.getContext('2d');let W,H,fl=[];
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener('resize',size);
if(!reduce){fl=Array.from({length:innerWidth<600?35:70},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.5+.8,v:Math.random()*.6+.3,d:Math.random()*6}));
(function t(){cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.85)';fl.forEach(f=>{f.y+=f.v;f.d+=.01;f.x+=Math.sin(f.d)*.4;if(f.y>H){f.y=-5;f.x=Math.random()*W}cx.beginPath();cx.arc(f.x,f.y,f.r,0,7);cx.fill()});requestAnimationFrame(t)})()}
// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
const watch=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));
// Open story
const story=$('#story');
$('#openBtn').onclick=()=>{story.hidden=false;story.classList.add('cine');watch();$('#s2').scrollIntoView({behavior:reduce?'auto':'smooth'});};
// Letter
const env=$('#env'),paper=$('#paper'),again=$('#again');let timers=[];
function openLetter(){env.classList.add('open');env.setAttribute('aria-expanded','true');paper.hidden=false;paper.innerHTML='';
LETTER.forEach((t,i)=>{const p=document.createElement('p');p.textContent=t;if(i===LETTER.length-1)p.className='sig';p.style.animationDelay=(reduce?0:i*1.4)+'s';paper.appendChild(p)});
timers.push(setTimeout(()=>{again.hidden=false},reduce?0:LETTER.length*1400+600));}
function resetLetter(){timers.forEach(clearTimeout);timers=[];env.classList.remove('open');env.setAttribute('aria-expanded','false');paper.hidden=true;paper.innerHTML='';again.hidden=true}
env.onclick=openLetter;again.onclick=()=>{resetLetter();env.scrollIntoView({block:'center'})};
// Question
const go=id=>$(id).scrollIntoView({behavior:reduce?'auto':'smooth'});
function confetti(){if(reduce)return;for(let i=0;i<40;i++){const h=document.createElement('span');h.className='heart';h.textContent=['♥','❤','✿'][i%3];h.style.cssText=`left:${Math.random()*100}vw;font-size:${14+Math.random()*22}px;color:${['#D8A5B5','#8D5366','#ff9ab5'][i%3]};animation-duration:${2.5+Math.random()*2.5}s;animation-delay:${Math.random()*1.2}s`;document.body.appendChild(h);setTimeout(()=>h.remove(),6500)}}
$('#yes').onclick=()=>{$('#timeBox').hidden=true;document.body.classList.add('happy');$('#yesBox').hidden=false;$('#yesBox').focus();confetti()};
$('#time').onclick=()=>{$('#yesBox').hidden=true;document.body.classList.remove('happy');$('#timeBox').hidden=false;$('#timeBox').focus()};
$('#more').onclick=$('#more2').onclick=()=>go('#s7');
// Restart
$('#restart').onclick=()=>{resetLetter();$('#yesBox').hidden=$('#timeBox').hidden=true;document.body.classList.remove('happy');
$$('.rv').forEach(e=>{e.classList.remove('in')});story.hidden=true;story.classList.remove('cine');scrollTo({top:0,behavior:'auto'});$('#openBtn').focus()};
// Music (optional file; site works without it)
const au=new Audio();au.loop=true;au.volume=.5;au.src=CONFIG.musicPath;let ok=true;au.onerror=()=>{ok=false};
const mb=$('#music'),pl=$('.player');
mb.onclick=()=>{if(!ok){mb.title='Tambahkan assets/music/background.mp3';return}
if(au.paused){au.play().then(()=>{pl.classList.add('on');mb.setAttribute('aria-pressed','true')}).catch(()=>{ok=false})}else{au.pause();pl.classList.remove('on');mb.setAttribute('aria-pressed','false')}};
$('#vol').oninput=e=>{au.volume=e.target.value};
})();
