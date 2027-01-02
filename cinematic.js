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

(()=>{const box=document.querySelector('.hero-photo');if(!box)return;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const c=box.appendChild(document.createElement('canvas'));c.className='rose';c.setAttribute('aria-hidden','true');const g=c.getContext('2d');
// one shaded, cupped petal per tone, drawn once and reused
const petal=([a,b,e])=>{const s=document.createElement('canvas');s.width=s.height=160;const x=s.getContext('2d');
 const shape=()=>{x.beginPath();x.moveTo(80,150);x.bezierCurveTo(15,125,0,50,40,20);x.bezierCurveTo(60,4,74,18,80,24);x.bezierCurveTo(88,14,104,4,123,20);x.bezierCurveTo(162,52,145,126,80,150)};
 const r=x.createRadialGradient(80,140,8,80,90,100);r.addColorStop(0,a);r.addColorStop(.55,b);r.addColorStop(1,e);shape();x.fillStyle=r;x.fill();x.save();x.clip();
 const l=x.createLinearGradient(20,0,140,0);l.addColorStop(0,'#0008');l.addColorStop(.4,'#0000');l.addColorStop(.65,'#ff8a9a33');l.addColorStop(1,'#0007');x.fillStyle=l;x.fillRect(0,0,160,160);
 x.strokeStyle='#3a000822';for(let i=-4;i<5;i++){x.beginPath();x.moveTo(80,148);x.quadraticCurveTo(80+i*16,90,80+i*18,20);x.stroke()}
 x.restore();x.strokeStyle='#ff7d8c55';x.lineWidth=2;shape();x.stroke();return s};
const tones=[['#2b0005','#8e0719','#d8172f'],['#240004','#760314','#bd0f27'],['#380008','#a90c22','#ee3048']].map(petal);
const R=Math.random;let W,H,t0;
const img=box.querySelector('img');const size=()=>{const iw=img.offsetWidth,ih=img.offsetHeight;Object.assign(c.style,{left:img.offsetLeft-iw*.07+'px',top:img.offsetTop-ih*.07+'px',width:iw*1.14+'px',height:ih*1.14+'px'});const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;W=w;H=h;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)};
const put=(img,x,y,rot,s,sx=1,al=1)=>{g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(rot);g.scale(sx,1);g.shadowColor='#0009';g.shadowBlur=10;g.shadowOffsetY=4;g.drawImage(img,-s/2,-s/2,s,s);g.restore()};
const bud=[];[[56,1,1],[20,.72,1.1],[14,.48,1],[9,.27,.85],[5,.1,.7]].forEach(([n,r,s],k)=>{for(let i=0;i<n;i++)bud.push({k,r,s,a:i/n*6.283+k*.6})});
const fall=Array.from({length:26},(_,i)=>({x:i%2?R()*.28:.72+R()*.28,y:R(),v:.05+R()*.06,s:10+R()*14,p:R()*6.28}));
function draw(ms){t0??=ms;const t=(ms-t0)/1000,k=still?1:Math.min(t/3.6,1),o=1-Math.pow(1-k,3);g.clearRect(0,0,W,H);
 for(const b of bud){const outer=b.k===0,a=b.a+o*(1.4-b.k*.15);
  const r=b.r*(.42+(outer?.5:1.3)*o);let x=W/2+Math.cos(a)*r*W*.5,y=H/2+Math.sin(a)*r*H*.5,rot=a+1.571;
  if(outer){const w=W/1.14,h=H/1.14,L=(W-w)/2,T=(H-h)/2;let d=(b.a-.0)/6.283%1*2*(w+h),ex,ey,er;
   if(d<w){ex=L+d;ey=T;er=0}else if((d-=w)<h){ex=L+w;ey=T+d;er=1.571}else if((d-=h)<w){ex=L+w-d;ey=T+h;er=3.142}else{ex=L;ey=T+h-(d-w);er=4.712}
   x+=(ex-x)*o;y+=(ey-y)*o;rot=er+Math.sin(b.a*29)*.5}
  const al=outer?1:1-Math.max(0,(k-.35)/.5);
  if(al>0)put(tones[(b.k+Math.round(b.a*9))%3],x,y,rot,W*(outer?.17-.08*o:.3*b.s),1,al)}
 if(!still){const q=Math.max(0,Math.min((t-2)/2,1));for(const p of fall){const y=((p.y+t*p.v)%1.1-.05)*H,x=p.x*W+Math.sin(t+p.p)*18;
  put(tones[p.s>18?2:0],x,y,p.p+t*.7,p.s,.25+.75*Math.abs(Math.cos(t*1.6+p.p)),q)}
  requestAnimationFrame(draw)}}
const start=()=>{size();img.complete||img.addEventListener('load',size);requestAnimationFrame(draw)};
addEventListener('resize',()=>{size();still&&requestAnimationFrame(draw)});start()})();
