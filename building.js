/* NVD isometric building. Draws one project from bare plot (0) to handover (6) on a canvas. No libraries. */
(function(){
'use strict';
var C={blue:'#004AAD',azure:'#1893F8',sky:'#76B9F0',ink:'#22303F',grey:'#647485',cloud:'#F2F6FB',line:'#DCE3EC'};
var PLOT=[16,14],FL=[],z=0,i;
for(i=0;i<2;i++){FL.push({f:[2,2,13,11],z:z,h:1.3});z+=1.3;}
for(i=0;i<4;i++){FL.push({f:[3,3,9.4,9.4],z:z,h:1.16});z+=1.16;}
for(i=0;i<3;i++){FL.push({f:[3,3,7.2,9.4],z:z,h:1.16});z+=1.16;}
var TOP=z,N=FL.length;
var cl=function(v){return v<0?0:v>1?1:v;},ease=function(v){v=cl(v);return v*v*(3-2*v);};
function Building(cv){this.cv=cv;this.x=cv.getContext('2d');this.p=0;this.t=0;this.size();}
var B=Building.prototype;
B.size=function(){var r=this.cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);this.W=r.width;this.H=r.height;this.cv.width=Math.round(r.width*d);this.cv.height=Math.round(r.height*d);this.x.setTransform(d,0,0,d,0,0);
  this.u=Math.min(this.W/27.5,this.H/27.6);this.ox=this.W/2-1*.866*this.u;this.oy=this.H-16.2*this.u;};
B.P=function(x,y,z){return[this.ox+(x-y)*.866*this.u,this.oy+(x+y)*.5*this.u-z*this.u];};
B.poly=function(a,fill,stroke,lw){var c=this.x,q,k;c.beginPath();for(k=0;k<a.length;k++){q=this.P(a[k][0],a[k][1],a[k][2]);k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);}c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke();}};
B.line=function(a,b,s,lw,dash){var c=this.x,p=this.P.apply(this,a),q=this.P.apply(this,b);c.beginPath();c.setLineDash(dash||[]);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.strokeStyle=s;c.lineWidth=lw||1;c.stroke();c.setLineDash([]);};
B.box=function(x0,y0,z0,x1,y1,z1,top,left,right){this.poly([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],left);this.poly([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],right);this.poly([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],top);};
function hull(p){p.sort(function(a,b){return a[0]-b[0]||a[1]-b[1];});var cr=function(o,a,b){return(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);},h=function(l){var r=[];l.forEach(function(q){while(r.length>1&&cr(r[r.length-2],r[r.length-1],q)<=0)r.pop();r.push(q);});r.pop();return r;};return h(p).concat(h(p.slice().reverse()));}
function rect(f,dx,dy){return[[f[0]+dx,f[1]+dy],[f[2]+dx,f[1]+dy],[f[2]+dx,f[3]+dy],[f[0]+dx,f[3]+dy]];}
B.tree=function(x,y,s,g){if(g<=0)return;var c=this.x,b=this.P(x,y,0),r=s*this.u*ease(g);c.globalAlpha=1;c.fillStyle='rgba(34,48,63,.10)';c.beginPath();c.ellipse(b[0]-r*.35,b[1],r*1.05,r*.45,0,0,7);c.fill();c.strokeStyle=C.grey;c.lineWidth=Math.max(1,r*.12);c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0],b[1]-r*1.2);c.stroke();
  var gr=c.createRadialGradient(b[0]+r*.3,b[1]-r*2.1,r*.1,b[0],b[1]-r*1.7,r*1.1);gr.addColorStop(0,'#D6EAFC');gr.addColorStop(1,C.sky);c.fillStyle=gr;c.beginPath();c.arc(b[0],b[1]-r*1.7,r,0,7);c.fill();};
B.draw=function(p,t){
  var s=this,c=s.x,u=s.u,k,j,f,q;p=Math.max(0,Math.min(6,p));s.p=p;t=t||0;c.clearRect(0,0,s.W,s.H);c.lineJoin='round';
  var st=[0,1,2,3,4,5].map(function(n){return cl(p-n);});
  var X=PLOT[0],Y=PLOT[1],fin=ease(st[5]);
  /* ground */
  var g0=ease(st[0]*2.2);c.globalAlpha=.25+.75*g0;
  s.box(0,0,-.35,X,Y,0,'#F6F9FD','#CBD8E8','#DDE7F2');c.globalAlpha=1;
  /* survey contours */
  var ca=ease(st[0]*1.6)*(1-ease(st[2]*1.4));if(ca>0){c.save();c.globalAlpha=ca;q=[[0,0],[X,0],[X,Y],[0,Y]].map(function(v){return s.P(v[0],v[1],0);});c.beginPath();q.forEach(function(v,n){n?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]);});c.clip();
    c.strokeStyle='#A9CBEE';c.lineWidth=1;for(k=0;k<9;k++){c.beginPath();for(j=0;j<=28;j++){var xx=X*j/28,yy=1.1+k*1.75+Math.sin(xx*.5+k*.6)*.75+Math.sin(xx*.23)*1.1;var w=s.P(xx,yy,0);j?c.lineTo(w[0],w[1]):c.moveTo(w[0],w[1]);}c.setLineDash([400*ca,900]);c.stroke();}c.setLineDash([]);c.restore();}
  /* boundary and pegs */
  var bd=ease(st[0]*1.5),per=[[.5,.5],[X-.5,.5],[X-.5,Y-.5],[.5,Y-.5],[.5,.5]];if(bd>0&&fin<1){c.globalAlpha=1-fin;for(k=0;k<4;k++){var bt=cl(bd*4-k);if(bt>0)s.line([per[k][0],per[k][1],0],[per[k][0]+(per[k+1][0]-per[k][0])*bt,per[k][1]+(per[k+1][1]-per[k][1])*bt,0],C.azure,1.6,[6,4]);if(cl(bd*4-k)>0){s.line([per[k][0],per[k][1],0],[per[k][0],per[k][1],.7],C.blue,2);}}c.globalAlpha=1;}
  /* paving, lawn at handover */
  if(fin>0){c.globalAlpha=fin;s.poly([[.6,.6,0],[X-.6,.6,0],[X-.6,Y-.6,0],[.6,Y-.6,0]],'#E3EEF9');s.poly([[5.2,11,0],[7.4,11,0],[7.4,Y,0],[5.2,Y,0]],'#fff');s.poly([[13,5,0],[X,5,0],[X,7,0],[13,7,0]],'#fff');c.globalAlpha=1;}
  /* structural grid with bubbles */
  var ga=ease((p-.55)*2.2)*(1-ease(st[3]*1.2));if(ga>0){c.globalAlpha=ga;[2,4.75,7.5,10.25,13].forEach(function(v,n){s.line([v,1.2,0],[v,1.2+11.2*ga,0],'#8DB9E8',1);if(ga>.7)s.bub(v,13.05,String(n+1));});[2,5,8,11].forEach(function(v,n){s.line([1.2,v,0],[1.2+12.8*ga,v,0],'#8DB9E8',1);if(ga>.7)s.bub(14.65,v,'ABCD'[n]);});c.globalAlpha=1;}
  /* shadow */
  var built=0;FL.forEach(function(l,n){built=Math.max(built,cl(st[3]*N-n)>0?l.z+l.h*cl(st[3]*N-n):0);});
  if(built>0){[[FL[0].f,Math.min(built,2.6)],[FL[3].f,built]].forEach(function(a){if(a[1]<=0)return;var dx=-a[1]*.3,dy=a[1]*.26,h=hull(rect(a[0],0,0).concat(rect(a[0],dx,dy)));s.poly(h.map(function(v){return[Math.max(0,v[0]),Math.min(Y,v[1]),0];}),'rgba(34,48,63,.07)');});}
  /* excavation and footings */
  var ex=ease(st[2]*1.7),F=FL[0].f;if(ex>0&&st[3]<1){var d=-1.1*ex;c.globalAlpha=Math.min(1,ex*2);s.poly([[F[0],F[1],0],[F[2],F[1],0],[F[2],F[1],d],[F[0],F[1],d]],'#B9CBE0');s.poly([[F[0],F[1],0],[F[0],F[3],0],[F[0],F[3],d],[F[0],F[1],d]],'#A7BDD6');
    c.save();c.beginPath();rect(F,0,0).forEach(function(v,n){var w=s.P(v[0],v[1],0);n?c.lineTo(w[0],w[1]):c.moveTo(w[0],w[1]);});c.clip();s.poly([[F[0],F[1],d],[F[2],F[1],d],[F[2],F[3],d],[F[0],F[3],d]],'#D3DFEC');var ft=ease((st[2]-.45)*2);if(ft>0)[2.5,5,7.5,10,12.4].forEach(function(xv){[2.5,5,7.6,10.4].forEach(function(yv){s.box(xv-.42,yv-.42,d,xv+.42,yv+.42,d+.34*ft,'#fff','#8FA9C6','#BCD0E6');s.box(xv-.14,yv-.14,d+.34*ft,xv+.14,yv+.14,d+1.05*ft,'#fff',C.blue,C.azure);});});c.restore();c.globalAlpha=1;}
  if(st[3]>0){c.globalAlpha=ease(st[3]*8);s.box(F[0],F[1],0,F[2],F[3],.12,'#fff','#C3D3E6','#DCE7F3');c.globalAlpha=1;}
  /* hoarding, back */
  var ho=ease((st[2]-.1)*2)*(1-ease(st[5]*2.4));if(ho>0)s.fence(ho,0);
  /* wireframe: the design */
  var wf=ease(st[1]*1.05),wa=1-ease((st[4])*1.3);
  /* floors */
  FL.forEach(function(l,n){
    var a=cl(st[3]*N-n),g=cl(st[4]*(N+.6)-n);f=l.f;if(a<=0)return;
    var zc=l.z+.12,zt=l.z+l.h,col=ease(cl(a*1.8)),sl=ease(cl((a-.5)*2)),nx=Math.max(2,Math.round((f[2]-f[0])/2.15)),ny=Math.max(2,Math.round((f[3]-f[1])/2.15)),pts=[];
    if(g<1){for(k=0;k<=nx;k++)for(j=0;j<=ny;j++)pts.push([f[0]+.2+(f[2]-f[0]-.4)*k/nx,f[1]+.2+(f[3]-f[1]-.4)*j/ny]);pts.sort(function(a,b){return a[0]+a[1]-b[0]-b[1];});
      var core=false;pts.forEach(function(v){if(!core&&v[0]+v[1]>11){core=true;if(n>1||1)s.box(4.6,4.8,zc,6.4,6.8,zc+(l.h-.12)*col,'#E9F1FA','#93ABC6','#B9CDE3');}s.box(v[0]-.11,v[1]-.11,zc,v[0]+.11,v[1]+.11,zc+(l.h-.26)*col,'#fff','#8EA6C1','#BACDE2');});}
    if(g>0)s.facade(f,zc-.02,zt-.12,g,n,fin,t);
    if(sl>0){c.globalAlpha=sl;var o=n===N-1?0:.0,zz=zt-.14+(1-sl)*.7;s.box(f[0]-.1,f[1]-.1,zz,f[2]+.1+o,f[3]+.1,zz+.14,'#EDF4FC','#BFD0E4','#DEE9F5');c.globalAlpha=1;}
    if(n===1&&st[3]*N>2){/* podium roof: terrace */ if(fin>0){c.globalAlpha=fin;s.poly([[10.1,3,zt],[12.4,3,zt],[12.4,8.2,zt],[10.1,8.2,zt]],'#CFE4FA');s.poly([[10.4,3.4,zt+.01],[12.1,3.4,zt+.01],[12.1,7.8,zt+.01],[10.4,7.8,zt+.01]],C.azure);s.line([10.7,4.5,zt+.02],[11.8,4.5,zt+.02],'rgba(255,255,255,.7)',1);s.line([10.7,5.9,zt+.02],[11.8,5.9,zt+.02],'rgba(255,255,255,.7)',1);c.globalAlpha=1;}}
  });
  if(st[3]>=1){c.globalAlpha=ease(st[4]*3);s.box(4.3,4.6,TOP,6.3,7,TOP+.7,'#F6FAFE','#BFD0E4','#DEE9F5');c.globalAlpha=1;}
  if(wf>0&&wa>0){c.globalAlpha=wa*(st[2]>0?.75:1);s.wire(wf*(TOP+.02));c.globalAlpha=1;}
  /* trees */
  if(fin>0)[[1.3,12.7,.62,0],[3.4,12.6,.5,.1],[9.2,12.6,.55,.15],[11.4,12.8,.66,.2],[14.6,3.2,.5,.1],[14.7,8.8,.62,.2],[14.6,11.4,.5,.3]].forEach(function(v){s.tree(v[0],v[1],v[2],cl((st[5]-v[3]-.15)*2.2));});
  if(ho>0)s.fence(ho,1);
  /* tower crane */
  var cr=ease((st[2]-.35)*1.7)*(1-ease(st[5]*1.8));if(cr>0)s.crane(cr,t,built);
  /* verification ticks */
  if(st[4]>0){var tk=1-ease(st[5]*2);[[9.4,6.2,4.2,.32],[7.2,9.4,6.8,.55],[7.2,5,9,.8],[8,11,1.2,.12]].forEach(function(v){var e=ease((st[4]-v[3])*7);if(e*tk<=0)return;var w=s.P(v[0],v[1],v[2]),r=u*.62*(e+(e<1?Math.sin(e*3.14)*.25:0));c.globalAlpha=tk;c.fillStyle='#fff';c.beginPath();c.arc(w[0],w[1],r+2,0,7);c.fill();c.fillStyle=C.azure;c.beginPath();c.arc(w[0],w[1],r,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=Math.max(1.5,u*.13);c.lineCap='round';c.beginPath();c.moveTo(w[0]-r*.42,w[1]+r*.02);c.lineTo(w[0]-r*.1,w[1]+r*.34);c.lineTo(w[0]+r*.46,w[1]-r*.32);c.stroke();c.lineCap='butt';c.globalAlpha=1;});}
};
B.bub=function(x,y,s){var c=this.x,w=this.P(x,y,0),r=Math.max(7,this.u*.62);c.fillStyle='#fff';c.strokeStyle=C.blue;c.lineWidth=1.2;c.beginPath();c.arc(w[0],w[1],r,0,7);c.fill();c.stroke();c.fillStyle=C.blue;c.font='600 '+Math.max(8,r*1.05)+'px Poppins,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,w[0],w[1]+.5);};
B.wire=function(h){var s=this,b=C.azure;FL.forEach(function(l,n){if(l.z>h)return;var f=l.f,zt=Math.min(l.z+l.h,h),lw=(n===0||n===2||n===6)?1.5:.9;[[f[0],f[3]],[f[2],f[3]],[f[2],f[1]],[f[0],f[1]]].forEach(function(v,m){s.line([v[0],v[1],l.z],[v[0],v[1],zt],m===3?'rgba(24,147,248,.35)':b,1.3,m===3?[3,3]:null);});
  if(h>=l.z+l.h||n===0){var zz=h>=l.z+l.h?l.z+l.h:0;s.line([f[0],f[3],zz],[f[2],f[3],zz],b,lw);s.line([f[2],f[3],zz],[f[2],f[1],zz],b,lw);s.line([f[0],f[3],zz],[f[0],f[1],zz],n===1||n===5||n===N-1?b:'rgba(24,147,248,.25)',lw);s.line([f[0],f[1],zz],[f[2],f[1],zz],n===1||n===5||n===N-1?b:'rgba(24,147,248,.25)',lw);}});};
B.facade=function(f,z0,z1,g,n,fin,t){var s=this,nx=Math.round((f[2]-f[0])/1.05),ny=Math.round((f[3]-f[1])/1.05),tot=nx+ny,k,a,b,m=.07,on=g*tot;
  if(g>=1){s.poly([[f[0],f[3],z0],[f[2],f[3],z0],[f[2],f[3],z1],[f[0],f[3],z1]],'#DCE8F5');s.poly([[f[2],f[1],z0],[f[2],f[3],z0],[f[2],f[3],z1],[f[2],f[1],z1]],'#EEF5FC');}
  for(k=0;k<nx&&k<on;k++){a=f[0]+(f[2]-f[0])*k/nx+m;b=f[0]+(f[2]-f[0])*(k+1)/nx-m;s.poly([[a,f[3],z0+.06],[b,f[3],z0+.06],[b,f[3],z1-.02],[a,f[3],z1-.02]],s.lit(k,n,fin,t)?'#9CCBF6':((k+n)%5===2?'#0B55B8':C.blue));}
  for(k=0;k<ny&&k+nx<on;k++){a=f[3]-(f[3]-f[1])*k/ny-m;b=f[3]-(f[3]-f[1])*(k+1)/ny+m;s.poly([[f[2],a,z0+.06],[f[2],b,z0+.06],[f[2],b,z1-.02],[f[2],a,z1-.02]],s.lit(k+7,n,fin,t)?'#BFE0FC':((k*2+n)%5===1?'#3AA3F9':C.azure));}};
B.lit=function(k,n,fin,t){if(fin<.4)return false;var h=(k*37+n*61+k*n*13)%17;return h<3||(h===5&&Math.sin(t*.0006+k)>.2);};
B.fence=function(a,front){var s=this,c=s.x,X=PLOT[0]-.25,Y=PLOT[1]-.25,h=.75*a;c.globalAlpha=front?.9:.8;if(!front){s.poly([[.25,.25,0],[X,.25,0],[X,.25,h],[.25,.25,h]],'#DDE8F4','#BCD0E6',.7);s.poly([[.25,.25,0],[.25,Y,0],[.25,Y,h],[.25,.25,h]],'#CEDCEB','#BCD0E6',.7);}
  else{var k,n=11;for(k=0;k<n;k++){if(k===5)continue;var a0=.25+(X-.25)*k/n,a1=.25+(X-.25)*(k+1)/n;s.poly([[a0,Y,0],[a1,Y,0],[a1,Y,h],[a0,Y,h]],k%2?'#0A52B5':C.blue,'#fff',.8);}for(k=0;k<10;k++){a0=.25+(Y-.25)*k/10;a1=.25+(Y-.25)*(k+1)/10;s.poly([[X,a0,0],[X,a1,0],[X,a1,h],[X,a0,h]],k%2?'#3AA3F9':C.azure,'#fff',.8);}}c.globalAlpha=1;};
B.crane=function(a,t,built){var s=this,c=s.x,x=14.3,y=2.2,h=(TOP+2.2)*a,z,an=Math.PI*.86+Math.sin(t*.00022)*.2,L=9.6*a,k,o=.26,ln=function(p,q,w){s.line(p,q,C.ink,w||1);};
  s.box(x-.7,y-.7,0,x+.7,y+.7,.3,'#fff','#AFC3DA','#D3E0EE');ln([x-o,y+o,.3],[x-o,y+o,h],1.3);ln([x+o,y+o,.3],[x+o,y+o,h],1.3);ln([x+o,y-o,.3],[x+o,y-o,h],1.3);
  for(z=.3;z<h-.8;z+=.8){ln([x-o,y+o,z],[x+o,y+o,z+.8],.7);ln([x+o,y+o,z],[x+o,y-o,z+.8],.7);}
  var dx=Math.cos(an),dy=Math.sin(an)*.55,E=[x+dx*L,y+dy*L,h],K=[x-dx*2.8,y-dy*2.8,h],A=[x,y,h+1.5*a];ln([x,y,h],E,2.2);ln([x,y,h],K,2.2);ln([x,y,h+.38],[E[0]-dx*.4,E[1]-dy*.4,h+.2],1);for(k=0;k<14;k++){var r0=L*k/14,r1=L*(k+.5)/14,r2=L*(k+1)/14;ln([x+dx*r0,y+dy*r0,h],[x+dx*r1,y+dy*r1,h+.34],.6);ln([x+dx*r1,y+dy*r1,h+.34],[x+dx*r2,y+dy*r2,h],.6);}
  ln([x,y,h],A,1.6);ln(A,[x+dx*L*.7,y+dy*L*.7,h+.3],.8);ln(A,K,.8);s.box(K[0]-.35,K[1]-.35,h-.7,K[0]+.35,K[1]+.35,h,'#fff',C.blue,C.azure);
  var tr=L*(.62+.12*Math.sin(t*.00035)),hx=x+dx*tr,hy=y+dy*tr,hz=Math.max(built+.9,h-3.4);if(a>.95){ln([hx,hy,h],[hx,hy,hz],.8);s.box(hx-.5,hy-.3,hz-.22,hx+.5,hy+.3,hz,'#fff',C.blue,C.azure);}};
window.NVDBuilding=Building;
})();
