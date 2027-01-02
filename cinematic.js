(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,d=document;
const c=d.body.appendChild(d.createElement('canvas'));c.id='fx';
const bar=d.body.appendChild(d.createElement('div'));bar.id='progress';
const g=c.getContext('2d'),N=48;let W,H,mode='home',pts=[];
const tint={home:'#050B18',about:'#081226',skills:'#0C1A33',projects:'#071428',certifications:'#0A1730',contact:'#03070F'};
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();addEventListener('resize',()=>{size();still&&draw(0)});
function target(i,t){const x=i/(N-1)*W,w=Math.sin(i*.5+t);
 if(mode==='skills')return[x,H*(.85-.3*Math.abs(Math.sin(i*.7+t*.4)))];
 if(mode==='projects'||mode==='certifications')return[(i*137.5%100)/100*W+w*20,(i*61.8%100)/100*H+Math.cos(i+t)*20];
 if(mode==='contact')return[x,H*.75+w*6];
 return[x,H*(.72-.25*i/N)+w*24+Math.sin(i*1.7)*30];}
function draw(ms){const t=ms/1600;g.clearRect(0,0,W,H);g.strokeStyle=g.fillStyle='#64FFBE';
 for(let i=0;i<N;i++){const q=target(i,t),p=pts[i]||(pts[i]=q.slice());p[0]+=(q[0]-p[0])*(still?1:.05);p[1]+=(q[1]-p[1])*(still?1:.05);g.fillRect(p[0]-2,p[1]-2,4,4);
  if(mode==='skills')g.fillRect(p[0]-3,p[1],6,H*.85-p[1]);
  else if(mode==='projects'||mode==='certifications'){for(let j=0;j<i;j++){const o=pts[j];if(Math.hypot(o[0]-p[0],o[1]-p[1])<150){g.beginPath();g.moveTo(...p);g.lineTo(...o);g.stroke()}}}
  else if(i){g.beginPath();g.moveTo(...pts[i-1]);g.lineTo(...p);g.stroke()}}
 if(!still)requestAnimationFrame(draw)}
draw(0);
const img=d.querySelector('.hero img');
const scroll=()=>{const max=d.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max?scrollY/max:0})`;
 let cur='home';for(const id in tint){const s=d.getElementById(id);if(s&&s.getBoundingClientRect().top<innerHeight*.5)cur=id}
 if(cur!==mode){mode=cur;still&&draw(0)}
 d.documentElement.style.backgroundColor=tint[cur];
 d.querySelectorAll('.nav-links a').forEach(a=>a.classList.toggle('here',a.hash==='#'+cur));
 if(img&&!still)img.style.setProperty('--py',Math.min(scrollY*.08,40)+'px')};
addEventListener('scroll',scroll,{passive:true});scroll();
if('IntersectionObserver'in window&&!still){d.documentElement.classList.add('js');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
 d.querySelectorAll('.section-heading,.project-card,.skill-card,.certification-card').forEach(e=>{e.classList.add('rv');io.observe(e)})}
})();
