(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));},D=document.documentElement;
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,IO='IntersectionObserver' in window;
/* header, progress, back to top */
var hd=$('.hd'),prog=$('#prog'),up=$('.up'),mb=$('.mb');
mb.addEventListener('click',function(){var o=hd.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
$$('.nav a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('open');mb.setAttribute('aria-expanded',false);});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&hd.classList.contains('open')){hd.classList.remove('open');mb.setAttribute('aria-expanded',false);mb.focus();}});
up.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:still?'auto':'smooth'});});
var links=$$('.nav a[data-s]'),secs=links.map(function(a){return $('#'+a.dataset.s);});
function scr(){var y=window.pageYOffset,h=D.scrollHeight-innerHeight,cur=-1;prog.style.transform='scaleX('+(h>0?Math.min(1,y/h):0)+')';hd.classList.toggle('on',y>10);up.classList.toggle('on',y>700);secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<200)cur=i;});links.forEach(function(a,i){a.classList.toggle('on',i===cur);});story();}
/* building: hero and story */
var hero=$('#bh'),hb,story=function(){};
function range(r){r.style.setProperty('--v',(100*(r.value-r.min)/(r.max-r.min))+'%');}
if(hero&&window.NVDBuilding){
  var names=['Feasibility','Planning and design','Pre-construction','Execution','Monitoring and control','Closure'],nm=$('#bn'),seg=$$('#bs i'),RUN=15000,HOLD=2600,FADE=500,clock=700,last=0,vis=true,play=!still,shown=-1;hb=new NVDBuilding(hero);
  /* continuous loop: feasibility to handover, a pause on the finished building, then from the start again */
  var paint=function(t){var T=RUN+HOLD+FADE,k=clock%T,p=still?6:Math.min(6,6*k/RUN),n=Math.min(5,Math.floor(p));if(n!==shown){shown=n;nm.textContent=(n+1)+'. '+names[n];}seg.forEach(function(s,i){s.style.transform='scaleX('+Math.max(0,Math.min(1,p-i))+')';});hero.style.opacity=k>RUN+HOLD?1-(k-RUN-HOLD)/FADE:Math.min(1,k/FADE+(still?1:0));hb.draw(p,t);};
  var loop=function(t){if(!vis)return;if(t-last>30){var dt=Math.min(60,t-last);last=t;if(play){clock+=dt;paint(t);}}requestAnimationFrame(loop);};
  paint(0);if(!still){$('[data-pause=hero]').addEventListener('click',function(){play=!play;this.classList.toggle('off',!play);this.setAttribute('aria-label',play?'Pause animation':'Play animation');});
    if(IO)new IntersectionObserver(function(e){var w=vis;vis=e[0].isIntersecting;if(vis&&!w)requestAnimationFrame(loop);}).observe(hero);requestAnimationFrame(loop);}
}
var sc=$('#bx');
if(sc&&window.NVDBuilding){
  var steps=$$('.step'),sb=new NVDBuilding(sc),cur=0,tgt=0,run=false,on=false;
  story=function(){var m=innerWidth<=900?innerHeight*.74:innerHeight*.55,v=0;steps.forEach(function(s,i){var r=s.getBoundingClientRect(),k=(m-r.top)/r.height;if(k>0)v=i+Math.min(1,k*1.25);s.classList.toggle('on',r.top<m&&r.bottom>=m||(i===0&&r.top>=m)||(i===5&&r.bottom<m));});tgt=v;if(still){sb.draw(Math.max(1,Math.ceil(v)),0);}else if(on&&!run){run=true;requestAnimationFrame(tick);}};
  var tick=function(t){cur+=(tgt-cur)*.14;if(Math.abs(tgt-cur)<.002)cur=tgt;sb.draw(cur,t);if(on)requestAnimationFrame(tick);else run=false;};
  if(IO)new IntersectionObserver(function(e){on=e[0].isIntersecting;story();}).observe(sc);else on=true;sb.draw(0,0);
}
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(hb){hb.size();hb.draw(hb.p,0);}if(sb){sb.size();sb.draw(sb.p,0);}scr();},120);});
addEventListener('scroll',scr,{passive:true});
/* services */
var tb=$$('.svc-list button'),pn=$$('.pan');function svc(i){tb.forEach(function(t,k){t.classList.toggle('on',k===i);t.setAttribute('aria-pressed',k===i);pn[k].classList.toggle('on',k===i);});}
tb.forEach(function(t,i){t.addEventListener('click',function(){svc(i);if(innerWidth<=900)$('.svc-pan').scrollIntoView({block:'start',behavior:still?'auto':'smooth'});});t.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover)').matches)svc(i);});});if(tb.length)svc(0);
/* portfolio */
var pb=$$('.plist button'),pc=$$('.pcard');pb.forEach(function(b,i){b.addEventListener('click',function(){pb.forEach(function(x,k){x.classList.toggle('on',k===i);x.setAttribute('aria-pressed',k===i);pc[k].classList.toggle('on',k===i);});if(innerWidth<=900)pc[i].scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'});});});
/* the cost of not knowing: 24-month plan, work slows to 83% of the planned rate from month 6 until someone acts */
$$('[data-slip]').forEach(function(root){
  var R=$('input[type=range]',root),svg=$('svg',root),M=24,S=6,k=.83,now=still?14:0,W=760,H=360,L=46,B=34,mx=30,X=function(m){return L+(W-L-14)*m/mx;},Y=function(v){return 16+(H-B-16)*(1-v);};
  var plan=function(m){var t=Math.max(0,Math.min(1,m/M));t=Math.pow(t,.88);return t*t*(3-2*t);};
  var path=function(f,a,b){var s='',m;for(m=a;m<b;m+=.25)s+=(s?'L':'M')+X(m).toFixed(1)+' '+Y(f(m)).toFixed(1);return s+(s?'L':'M')+X(b).toFixed(1)+' '+Y(f(b)).toFixed(1);};
  function go(){var sm=svg.parentNode.clientWidth<520;W=sm?400:760;H=sm?290:360;L=sm?40:46;svg.setAttribute('viewBox','0 0 '+W+' '+H);var A=R?+R.value:now,lost=Math.max(0,A-S)*(1-k),fin=M+lost,eff=function(m){return m<=S||A<=S?m:m<=A?S+(m-S)*k:Math.min(M,S+(A-S)*k+(m-A));},act=function(m){return plan(eff(m));},g='',i,v;
    if(R)range(R);for(i=0;i<=4;i++)g+='<line x1="'+L+'" x2="'+(W-14)+'" y1="'+Y(i/4)+'" y2="'+Y(i/4)+'" stroke="#DCE3EC"/><text x="'+(L-8)+'" y="'+(Y(i/4)+4)+'" text-anchor="end">'+i*25+'%</text>';
    [0,6,12,18,24,30].forEach(function(m){g+='<text x="'+X(m)+'" y="'+(H-10)+'" text-anchor="middle">'+(m?m:sm?'0':'Month 0')+'</text>';});
    var area=path(plan,0,A)+path(function(m){return act(A-m);},0,A).replace(/M/,'L').replace(/([\d.]+) ([\d.]+)/g,function(_,a,b){return (X(A)-(+a-L)).toFixed(1)+' '+b;})+'Z';
    g+='<path d="'+area+'" fill="rgba(24,147,248,.16)"/><path d="'+path(plan,0,M)+'" fill="none" stroke="#76B9F0" stroke-width="3"/><path d="'+path(act,0,A)+'" fill="none" stroke="#004AAD" stroke-width="3.5"/><path d="'+path(act,A,fin)+'" fill="none" stroke="#004AAD" stroke-width="3" stroke-dasharray="7 6"/>';
    g+='<line x1="'+X(A)+'" x2="'+X(A)+'" y1="16" y2="'+(H-B)+'" stroke="#22303F" stroke-dasharray="3 4"/><circle cx="'+X(A)+'" cy="'+Y(act(A))+'" r="7" fill="#004AAD" stroke="#fff" stroke-width="3"/><circle cx="'+X(fin)+'" cy="'+Y(1)+'" r="6" fill="#004AAD"/><circle cx="'+X(M)+'" cy="'+Y(1)+'" r="6" fill="#76B9F0"/>';
    g+='<text x="'+(X(A)+(A>19?-12:12))+'" y="'+(H-B-14)+'" text-anchor="'+(A>19?'end':'start')+'" style="fill:#18232F;font-weight:600">'+(A<=S?'On plan':'Slippage acted on')+'</text>';svg.innerHTML=g;
    var wk=Math.round(lost*52/12),spi=A<=S?1:act(A)/plan(A);$('[data-a]',root).textContent='Month '+Math.floor(A+1e-6);var ss=$('[data-s]',root);if(ss){v=A<=S?'Work is on plan':'If someone acts now';if(ss.textContent!==v)ss.textContent=v;}$('[data-d]',root).textContent=wk<1?'None':wk+(wk===1?' week':' weeks');$('[data-i]',root).textContent=spi.toFixed(2);
    var c=$('[data-c]',root),o=$('[data-o]',root);if(c){v=parseFloat(c.value);o.textContent=v>0?(v*lost).toLocaleString('en-IN',{maximumFractionDigits:1}):'–';}}
  if(R)R.addEventListener('input',go);addEventListener('resize',go);var c=$('[data-c]',root);if(c)c.addEventListener('input',go);go();
  /* month 0 to month 22, hold, repeat */
  if(!R&&!still){var on=!IO,run=true,ck=0,lt=0,TT=13000,HD=2600;var tk=function(t){if(!on)return;if(t-lt>30){var dt=Math.min(60,t-lt);lt=t;if(run){ck=(ck+dt)%(TT+HD);now=Math.min(22,22*ck/TT);go();}}requestAnimationFrame(tk);};if(IO)new IntersectionObserver(function(e){var w=on;on=e[0].isIntersecting;if(on&&!w)requestAnimationFrame(tk);}).observe(root);else requestAnimationFrame(tk);
    $('[data-pause=slip]',root).addEventListener('click',function(){run=!run;this.classList.toggle('off',!run);this.setAttribute('aria-label',run?'Pause animation':'Play animation');});}
});
/* enquiry form */
var f=$('#enquiry');if(f)f.addEventListener('submit',function(e){e.preventDefault();var o=$('.msg',f),b=$('button',f),bad='We could not send your enquiry. Please email naved@nvdpmc.com or call +91 97302 66903.';
  if(!f.name.value.trim()){o.textContent='Please enter your name.';f.name.focus();return;}if(!f.email.value.trim()||!f.email.checkValidity()){o.textContent='Please enter a valid email address.';f.email.focus();return;}
  b.disabled=true;o.textContent='Sending your enquiry…';fetch('/',{method:'POST',body:new URLSearchParams(new FormData(f)).toString(),headers:{'Content-Type':'application/x-www-form-urlencoded'}}).then(function(r){if(r.ok){f.reset();o.textContent='Thank you. Your enquiry has been sent and a director will reply to you.';}else o.textContent=bad;}).catch(function(){o.textContent=bad;}).then(function(){b.disabled=false;});});
/* reveal */
if(!still&&IO){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);x.target.classList.add(x.target.classList.contains('plist')?'seen':'in');}});},{threshold:.08,rootMargin:'0px 0px -30px 0px'});$$('.rv,.plist').forEach(function(n){io.observe(n);});}else $$('.rv,.plist').forEach(function(n){n.classList.add('in','seen');});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(scr);scr();
})();
