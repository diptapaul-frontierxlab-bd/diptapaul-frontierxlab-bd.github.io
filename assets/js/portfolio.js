const menu=document.querySelector('.menu');const nav=document.querySelector('.navlinks');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
const evidence=[{title:'From model scores to clinical reliability',body:'A closer look at sensitivity, specificity, calibration and external validation—not accuracy alone.'},{title:'When the data distribution changes',body:'Testing whether a model remains dependable when acquisition settings, populations or environments shift.'},{title:'Confidence that matches reality',body:'Evaluating predicted confidence against observed outcomes to expose overconfidence and uncertainty.'},{title:'Knowledge beyond a single dataset',body:'Connecting evidence across datasets, methods and deployment contexts while making limitations explicit.'}];
document.querySelectorAll('.evidence-tab').forEach((tab,i)=>tab.addEventListener('click',()=>{document.querySelectorAll('.evidence-tab').forEach(t=>t.setAttribute('aria-pressed','false'));tab.setAttribute('aria-pressed','true');document.querySelector('#evidence-title').textContent=evidence[i].title;document.querySelector('#evidence-body').textContent=evidence[i].body;}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelector('#year').textContent=new Date().getFullYear();

/* Animate research metrics when they enter the viewport */
const metricObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)return;
 const node=entry.target;metricObserver.unobserve(node);
 const raw=node.textContent.trim();const end=parseInt(raw.replace(/\\D/g,''),10);
 if(!Number.isFinite(end))return;
 const suffix=raw.replace(/[0-9,]/g,'');const start=performance.now();const duration=1300;
 const tick=now=>{const p=Math.min((now-start)/duration,1);const eased=1-Math.pow(1-p,3);node.textContent=Math.round(end*eased).toLocaleString()+suffix;if(p<1)requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
}),{threshold:.65});
document.querySelectorAll('.stat b').forEach(el=>metricObserver.observe(el));
/* Gentle pointer parallax on the research panel; disabled for touch and reduced motion */
const panel=document.querySelector('.constellation');
if(panel&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 panel.addEventListener('pointermove',event=>{const r=panel.getBoundingClientRect();const x=(event.clientX-r.left)/r.width-.5;const y=(event.clientY-r.top)/r.height-.5;panel.style.transform=`perspective(900px) rotateY(${x*3}deg) rotateX(${-y*3}deg) translateY(-2px)`});
 panel.addEventListener('pointerleave',()=>{panel.style.transform=''});
}
