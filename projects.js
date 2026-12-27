/* Five project models. Each builds itself from bare plot to handover against its own programme. Uses the drawing tools in building.js. */
(function(){
'use strict';
var Base=window.NVDBuilding;if(!Base)return;
var BL='#004AAD',AZ='#1893F8',INK='#22303F',cl=function(v){return v<0?0:v>1?1:v;},ez=function(v){v=cl(v);return v*v*(3-2*v);};
/* f footprint, z base, n floors, h floor height, s share of the structure phase, k look, w panel width */
function row(n,x,y,dx,dy,w,d,o){var a=[],i;for(i=0;i<n;i++){var b={f:[x+dx*i,y+dy*i,x+dx*i+w,y+dy*i+d],z:0,n:2,h:.95,k:'villa',w:.8};for(var q in o)b[q]=o[q];b.s=[.04*i,.04*i+.62];a.push(b);if(o.top!==0)a.push({f:[b.f[0]+(dx?0:.1),b.f[1]+.1,b.f[0]+w*(dx?1:.55),b.f[1]+d*(dx?.55:.9)],z:b.n*b.h,n:1,h:.7,k:'villa',w:.8,s:[b.s[1],b.s[1]+.18]});}return a;}
var M=[
{N:37,plot:[23,14],D:3,b:3,bf:[1.4,1.2,21.6,11.6],crane:[[11.4,1.3,16.2,2.3]],
 ph:[['Design and approvals',1,13,'de'],['Excavation and shoring',2,5,'ex'],['Raft and basements',7,14,'su'],['Structure',13,26,'st'],['Façade',13,29,'fa'],['Services and interiors',14,33,'in'],['Testing and handover',32,37,'ho']],
 it:[{f:[2,2,21,11],z:0,n:3,h:1.05,k:'shop',w:1.15,s:[0,.26]},{f:[2.8,2.8,8,9],z:3.15,n:14,h:.78,k:'glass',w:.95,s:[.18,.94]},{deck:[8.7,3.2,13.6,10.2,3.17]},{f:[9.4,3,13,6],z:3.15,n:2,h:.95,k:'glass',w:.95,s:[.26,.4]},{f:[14.4,2.8,19.8,8.4],z:3.15,n:13,h:.78,k:'home',w:1.1,s:[.14,1]},{tr:[[2,12.8],[4.6,12.8],[7.2,12.8],[9.8,12.8],[12.4,12.8],[15,12.8],[17.6,12.8],[20.2,12.8],[22.2,9.6],[22.2,6.6],[22.2,3.6]],r:.55}]},
{N:24,plot:[24,17],D:0,wall:1,crane:[],
 ph:[['Design and approvals',1,6,'de'],['Foundations',5,9,'su'],['Structure',8,14,'st'],['Stone and façade',12,18,'fa'],['Services and interiors',13,22,'in'],['Landscape and handover',20,24,'ho']],
 it:(function(){var a=[],i,j,x,y,n=0;for(j=0;j<2;j++)for(i=0;i<3;i++){x=1.8+i*7.3;y=1.6+j*8.4;var s=[.07*n,.07*n+.5];
   a.push({f:[x,y,x+5.6,y+2.6],z:0,n:2,h:1.45,k:'arch',w:.93,s:s},{f:[x,y+2.6,x+2.4,y+5],z:0,n:2,h:1.45,k:'arch',w:.8,s:s},{f:[x+.6,y+.4,x+3.4,y+2.2],z:2.9,n:1,h:1.05,k:'arch',w:.93,s:[s[1],s[1]+.14]},{pool:[x+3,y+3.3,x+5.4,y+4.7]},{tr:[[x+1.2,y+5.8]],r:.5,palm:1});n++;}
   a.push({tr:[[22.9,4.6],[22.9,8.2],[22.9,11.8],[22.9,15]],r:.5,palm:1});return a;})()},
{N:21,plot:[21,19],D:1.5,b:1,bf:[1,1,19.6,17.4],crane:[],
 ph:[['Feasibility, design and permits',1,6,'de'],['Excavation and basement',7,11,'su'],['Structure',9,15,'st'],['Façade',13,18,'fa'],['Services and interiors',14,20,'in'],['Landscape and handover',19,21,'ho']],
 it:[].concat(row(6,4.2,1.4,2.45,0,2.35,3.6,{}),row(5,1.4,6.3,0,1.6,4,1.5,{}),row(4,8.2,6.3,0,1.85,4.4,1.7,{}),row(4,14.9,6.3,0,1.85,4,1.7,{}),[{tr:[[6.5,7],[6.5,9.2],[6.5,11.4],[6.5,13.4],[13.8,7.4],[13.8,9.6],[13.8,11.8]],r:.42}],row(6,3.4,15,2.45,0,2.35,2.6,{}),[{tr:[[1.6,16.6],[19,16.4],[4.4,18.4],[8,18.4],[11.600,18.4],[15.2,18.4]],r:.45}])},
{N:0,plot:[11.5,10.5],D:3,b:2,bf:[1.2,1.2,10.2,9.2],crane:[[10.6,1,13,2.3]],
 ph:[['Design and approvals',0,22,'de'],['Shoring and excavation',16,32,'ex'],['Two basements',30,43,'su'],['Structure, ground to ninth',41,68,'st'],['Façade',55,82,'fa'],['Services and interiors',58,93,'in'],['Testing and handover',90,100,'ho']],
 it:[{f:[2.2,2,9.2,8],z:0,n:1,h:1.5,k:'shop',w:1.15,s:[0,.1]},{f:[2.2,2,9.2,8],z:1.5,n:7,h:1.02,k:'home',w:1.16,s:[.1,.78]},{f:[2.2,2,7.2,8],z:8.64,n:2,h:1.15,k:'glass',w:1,s:[.78,1]},{deck:[7.4,2.4,9,7.6,8.66]},{tr:[[10.4,9.2],[7.9,9.6],[5.2,9.6],[2.6,9.6],[10.6,5.8],[10.6,2.8]],r:.52}]},
{N:18,plot:[25,14],D:1.5,b:1,bf:[1.2,1.2,23.6,12],crane:[[12.4,1.1,8.8,2.3]],
 ph:[['Design and permits',1,5,'de'],['Enabling and excavation',2,5,'ex'],['Foundation and basement',5,8,'su'],['Structure',8,10,'st'],['Walls and façade',9,14,'fa'],['Services and interiors',10,17,'in'],['Handover',17,18,'ho']],
 it:[{f:[2,2,11.6,11],z:0,n:4,h:1.12,k:'flat',w:1.2,s:[0,.8]},{f:[2,2,11.6,6.6],z:4.48,n:1,h:1.05,k:'flat',w:1.2,s:[.8,.95]},{f:[13,2,22.6,11],z:0,n:4,h:1.12,k:'flat',w:1.2,s:[.08,.88]},{f:[13,2,22.6,6.6],z:4.48,n:1,h:1.05,k:'flat',w:1.2,s:[.88,1]},{tr:[[2.6,12.8],[5.4,12.8],[8.2,12.8],[11,12.8],[13.8,12.8],[16.6,12.8],[19.4,12.8],[22.2,12.8],[24,9.6],[24,6.4],[24,3.2]],r:.5}]}
];
function Model(cv,m){this.cv=cv;this.x=cv.getContext('2d');this.m=m;this.top=0;var s=this;m.it.forEach(function(o){if(o.f)s.top=Math.max(s.top,o.z+o.n*o.h);});this.size();}
var B=Model.prototype=Object.create(Base.prototype);
B.size=function(){var r=this.cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);if(!r.width)return false;this.W=r.width;this.H=r.height;this.cv.width=Math.round(r.width*d);this.cv.height=Math.round(r.height*d);this.x.setTransform(d,0,0,d,0,0);
  this.ox=this.oy=0;this.u=1;var X=this.m.plot[0],Y=this.m.plot[1],a=[[0,0,0],[X,0,0],[0,Y,-this.m.D-.5],[X,Y,-this.m.D-.5]],x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,s=this;
  this.m.it.forEach(function(o){if(o.f)a.push([o.f[0],o.f[1],o.z+o.n*o.h+.4]);});this.m.crane.forEach(function(c){a.push([c[0],c[1],c[2]+1.3]);});
  a.forEach(function(v){var p=s.P(v[0],v[1],v[2]);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);});
  this.u=Math.min((this.W-16)/(x1-x0),(this.H-12)/(y1-y0));this.ox=this.W/2-(x0+x1)/2*this.u;this.oy=this.H/2-(y0+y1)/2*this.u;return true;};
/* progress of a phase at programme position v (0 to 1) */
B.q=function(k,v){var n=this.m.N||100,o=this.m.N?1:0,i,p;for(i=0;i<this.m.ph.length;i++){p=this.m.ph[i];if(p[3]===k)return cl((v*n-(p[1]-o))/(p[2]-p[1]+o));}return null;};
B.pt=function(face,f,a,z){return face?[f[2],a,z]:[a,f[3],z];};
B.quad=function(face,f,a,b,z0,z1,fill,st,lw){this.poly([this.pt(face,f,a,z0),this.pt(face,f,b,z0),this.pt(face,f,b,z1),this.pt(face,f,a,z1)],fill,st,lw);};
B.skin=function(o,z0,z1,g,n,fin,t){
  var s=this,f=o.f,nx=Math.max(1,Math.round((f[2]-f[0])/o.w)),ny=Math.max(1,Math.round((f[3]-f[1])/o.w)),on=g*(nx+ny),i,face,k,a,b,h=z1-z0,W=['#CFDEEF','#EDF4FC'],G=[BL,AZ],G2=['#0B55B8','#3AA3F9'],E=['#9CCBF6','#CBE6FD'];
  for(i=0;i<nx+ny&&i<on;i++){face=i<nx?0:1;k=face?i-nx:i;if(face){a=f[3]-(f[3]-f[1])*(k+1)/ny;b=f[3]-(f[3]-f[1])*k/ny;}else{a=f[0]+(f[2]-f[0])*k/nx;b=f[0]+(f[2]-f[0])*(k+1)/nx;}
    var d=b-a,c=s.lit(i,n,fin,t)?E[face]:((k*2+n)%5===1?G2[face]:G[face]);
    s.quad(face,f,a,b,z0,z1,W[face]);
    if(o.k==='glass')s.quad(face,f,a+.06,b-.06,z0+.05,z1-.03,c);
    else if(o.k==='shop')s.quad(face,f,a+.07,b-.07,z0+.05,z1-.22,c);
    else if(o.k==='home'){s.quad(face,f,a+d*.12,b-d*.12,z0+.04,z1-.14,c);if((k+(n>>1))%2===0){var e=.42,y=z0+.02,p=face?[[f[2],a,y],[f[2],b,y],[f[2]+e,b,y],[f[2]+e,a,y]]:[[a,f[3],y],[b,f[3],y],[b,f[3]+e,y],[a,f[3]+e,y]];s.poly(p,'#fff',AZ,.6);p=face?[[f[2]+e,a,y],[f[2]+e,b,y],[f[2]+e,b,y+h*.38],[f[2]+e,a,y+h*.38]]:[[a,f[3]+e,y],[b,f[3]+e,y],[b,f[3]+e,y+h*.38],[a,f[3]+e,y+h*.38]];s.poly(p,'rgba(214,234,252,.72)',AZ,.6);}}
    else if(o.k==='arch'){var m=(a+b)/2,r=d*.29,zs=z0+h*.56,p2=[s.pt(face,f,m-r,z0+h*.14),s.pt(face,f,m+r,z0+h*.14)],j;for(j=0;j<=8;j++)p2.push(s.pt(face,f,m+r*Math.cos(Math.PI*j/8),zs+r*Math.sin(Math.PI*j/8)*1.1));s.poly(p2,c);}
    else if(o.k==='flat'){s.quad(face,f,a+d*.2,b-d*.2,z0+h*(k%3===1?.06:.3),z1-h*.16,c);}
    else s.quad(face,f,a+d*.18,b-d*.18,z0+h*(k%2?.32:.12),z1-h*.18,c);}
};
B.edge=function(o,z,c,lw,back){var f=o.f,s=this;if(back){s.line([f[0],f[1],z],[f[2],f[1],z],back,lw*.7);s.line([f[0],f[1],z],[f[0],f[3],z],back,lw*.7);}s.line([f[0],f[3],z],[f[2],f[3],z],c,lw);s.line([f[2],f[3],z],[f[2],f[1],z],c,lw);};
B.block=function(o,S){
  var s=this,c=s.x,f=o.f,n,sp=cl((S.st-o.s[0])/(o.s[1]-o.s[0]))*o.n,fs=cl((S.fa-o.s[0]*.55)/(1-o.s[0]*.55))*(o.n+.5),nx=Math.max(2,Math.round((f[2]-f[0])/1.9)),ny=Math.max(2,Math.round((f[3]-f[1])/1.9)),i,j,lim=S.wire*s.top;
  for(n=0;n<o.n;n++){var z0=o.z+n*o.h,z1=z0+o.h,a=cl(sp-n),g=cl(fs-n);
    if(a>0){var col=ez(a*1.7),sl=ez((a-.45)*2),zc=z0+(o.h-.1)*col;
      if(g<1){for(i=0;i<=nx;i++)for(j=0;j<=ny;j++){var cx=f[0]+.12+(f[2]-f[0]-.24)*i/nx,cy=f[1]+.12+(f[3]-f[1]-.24)*j/ny,fr=i===nx||j===ny;s.line([cx,cy,z0],[cx,cy,zc],fr?BL:'rgba(100,126,158,.55)',fr?1.5:1);}}
      if(g>0)s.skin(o,z0,z1-.1,g,n,S.ho,S.t);
      if(sl>0){c.globalAlpha=sl;var zz=z1-.1+(1-sl)*.5;s.box(f[0]-.06,f[1]-.06,zz,f[2]+.06,f[3]+.06,zz+.1,n===o.n-1?'#F3F8FE':'rgba(228,239,251,.82)','#9FBEE2','#C9DFF6');s.edge({f:[f[0]-.06,f[1]-.06,f[2]+.06,f[3]+.06]},zz+.1,AZ,.9,'rgba(24,147,248,.45)');c.globalAlpha=1;}}
    if(a<.7&&lim>z0){var zt=Math.min(z1,lim),al=S.dug?.5:.95;c.globalAlpha=al*(1-ez(a*1.4));[[f[0],f[3]],[f[2],f[3]],[f[2],f[1]]].forEach(function(v){s.line([v[0],v[1],z0],[v[0],v[1],zt],AZ,1.1);});if(o.k!=='villa'||n<1)for(i=1;i<nx;i++)s.line([f[0]+(f[2]-f[0])*i/nx,f[3],z0],[f[0]+(f[2]-f[0])*i/nx,f[3],zt],'rgba(24,147,248,.38)',.7);if(o.k!=='villa'||n<1)for(j=1;j<ny;j++)s.line([f[2],f[1]+(f[3]-f[1])*j/ny,z0],[f[2],f[1]+(f[3]-f[1])*j/ny,zt],'rgba(24,147,248,.38)',.7);if(n===0)s.edge(o,z0,AZ,1.2,'rgba(24,147,248,.3)');if(lim>=z1)s.edge(o,z1,AZ,n===o.n-1?1.4:.8,'rgba(24,147,248,.3)');c.globalAlpha=1;}}
};
B.below=function(S){
  var s=this,c=s.x,X=s.m.plot[0],Y=s.m.plot[1],D=s.m.D,f=s.m.bf,i,j,k,zb=-D-.5;
  if(!D){s.box(0,0,-.4,X,Y,0,'#F4F8FD','#CBD8E8','#DDE7F2');s.poly([[0,0,0],[X,0,0],[X,Y,0],[0,Y,0]],null,'#C3D5EA',1);return;}
  /* cut-away ground, so the basements stay in view */
  s.poly([[0,0,zb],[X,0,zb],[X,Y,zb],[0,Y,zb]],'#D5E1EF');s.poly([[0,0,zb],[X,0,zb],[X,0,0],[0,0,0]],'#E3ECF6');s.poly([[0,0,zb],[0,Y,zb],[0,Y,0],[0,0,0]],'#DAE5F1');
  var d=-D*ez(S.ex);if(S.ex>0){s.poly([[f[0],f[1],0],[f[2],f[1],0],[f[2],f[1],d],[f[0],f[1],d]],'#B4C8DF');s.poly([[f[0],f[1],0],[f[0],f[3],0],[f[0],f[3],d],[f[0],f[1],d]],'#A2BAD6');s.poly([[f[0],f[1],d],[f[2],f[1],d],[f[2],f[3],d],[f[0],f[3],d]],'#C6D6E8');
    var pn=Math.round((f[2]-f[0])/.9);for(i=0;i<=pn;i++)s.line([f[0]+(f[2]-f[0])*i/pn,f[1],0],[f[0]+(f[2]-f[0])*i/pn,f[1],d],'rgba(0,74,173,.28)',.8);pn=Math.round((f[3]-f[1])/.9);for(i=0;i<=pn;i++)s.line([f[0],f[1]+(f[3]-f[1])*i/pn,0],[f[0],f[1]+(f[3]-f[1])*i/pn,d],'rgba(0,74,173,.28)',.8);}
  var n=s.m.b,h=D/n,nx=Math.round((f[2]-f[0])/2.3),ny=Math.round((f[3]-f[1])/2.3);
  for(k=0;k<n;k++){var z0=-D+k*h,a=cl(S.su*(n+.4)-.4-k);if(k===0&&S.su>0){c.globalAlpha=ez(S.su*5);s.box(f[0]+.1,f[1]+.1,-D,f[2]-.1,f[3]-.1,-D+.16,'#F2F7FD','#8FB0D6','#BCD4EE');c.globalAlpha=1;}
    if(a>0){var cc=ez(a*1.7),sl=ez((a-.45)*2);for(i=0;i<=nx;i++)for(j=0;j<=ny;j++){var x=f[0]+.2+(f[2]-f[0]-.4)*i/nx,y=f[1]+.2+(f[3]-f[1]-.4)*j/ny,fr=i===nx||j===ny;s.line([x,y,z0+.1],[x,y,z0+(h-.08)*cc],fr?BL:'rgba(70,104,146,.6)',fr?1.6:1);}
      if(sl>0){c.globalAlpha=sl;s.box(f[0],f[1],z0+h-.1,f[2],f[3],z0+h,k===n-1?'#F6FAFE':'#E4EEF9','#7FA9DA','#A9CDF2');s.edge({f:f},z0+h,AZ,1);c.globalAlpha=1;}}
    else if(S.wire>.15){c.globalAlpha=.8*cl(S.wire*3-.4);s.edge({f:f},z0,AZ,.9);[[f[0],f[3]],[f[2],f[3]],[f[2],f[1]]].forEach(function(v){s.line([v[0],v[1],z0],[v[0],v[1],z0+h],AZ,.9);});c.globalAlpha=1;}}
  /* front of the cut and the ground surface around the pit */
  s.poly([[0,Y,zb],[X,Y,zb],[X,Y,0],[0,Y,0]],'rgba(190,208,229,.42)','#B4C9E1',1);s.poly([[X,0,zb],[X,Y,zb],[X,Y,0],[X,0,0]],'rgba(216,228,241,.42)','#B4C9E1',1);
  var pit=S.ex>0&&S.su<1,pl=function(p){p.forEach(function(v,i){var w=s.P(v[0],v[1],0);i?c.lineTo(w[0],w[1]):c.moveTo(w[0],w[1]);});c.closePath();};c.beginPath();pl([[0,0],[X,0],[X,Y],[0,Y]]);if(pit)pl([[f[0],f[1]],[f[2],f[1]],[f[2],f[3]],[f[0],f[3]]]);c.fillStyle=S.ex>0?'rgba(244,248,253,.58)':'#F4F8FD';c.fill('evenodd');c.strokeStyle='#C3D5EA';c.lineWidth=1;c.stroke();
};
B.crane=function(q,a,t){var s=this,x=q[0],y=q[1],h=q[2]*a,L=q[2]*.5*a,an=q[3]+Math.sin(t*.0009)*.22,o=.2,z,k,ln=function(p,r,w){s.line(p,r,INK,w);},dx=Math.cos(an),dy=Math.sin(an);
  [[-o,o],[o,o],[o,-o]].forEach(function(v){ln([x+v[0],y+v[1],0],[x+v[0],y+v[1],h],1.1);});for(z=0;z<h-.8;z+=.8){ln([x-o,y+o,z],[x+o,y+o,z+.8],.6);ln([x+o,y+o,z],[x+o,y-o,z+.8],.6);}
  var E=[x+dx*L,y+dy*L,h],K=[x-dx*2.2,y-dy*2.2,h],A=[x,y,h+1.2*a];ln([x,y,h],E,1.9);ln([x,y,h],K,1.9);ln([x,y,h+.32],[E[0],E[1],h+.12],.8);for(k=0;k<10;k++){var u=L*k/10,v=L*(k+.5)/10,w=L*(k+1)/10;ln([x+dx*u,y+dy*u,h],[x+dx*v,y+dy*v,h+.27],.5);ln([x+dx*v,y+dy*v,h+.27],[x+dx*w,y+dy*w,h],.5);}ln(A,[x+dx*L*.7,y+dy*L*.7,h+.2],.7);ln(A,K,.7);ln([x,y,h],A,1.3);s.box(K[0]-.3,K[1]-.3,h-.6,K[0]+.3,K[1]+.3,h,'#fff',BL,AZ);
  var r=L*.72;ln([x+dx*r,y+dy*r,h],[x+dx*r,y+dy*r,h-1.6],.7);s.box(x+dx*r-.35,y+dy*r-.25,h-1.8,x+dx*r+.35,y+dy*r+.25,h-1.6,'#fff',BL,AZ);};
B.palm=function(x,y,r,g){if(g<=0)return;var c=this.x,b=this.P(x,y,0),u=this.u*r*2*ez(g),k;c.strokeStyle='#647485';c.lineWidth=Math.max(1,u*.09);c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0],b[1]-u*1.5);c.stroke();c.strokeStyle='#3F9BEF';c.lineWidth=Math.max(1,u*.1);for(k=0;k<7;k++){var a=Math.PI*(k/6),X=Math.cos(a)*u*.8,Y=Math.sin(a)*u*.35;c.beginPath();c.moveTo(b[0],b[1]-u*1.5);c.quadraticCurveTo(b[0]+X*.6,b[1]-u*1.55-Y-u*.2,b[0]+X,b[1]-u*1.35-Y);c.stroke();}};
B.water=function(f,z,a){var s=this,c=s.x;if(a<=0)return;c.globalAlpha=a;s.poly([[f[0]-.25,f[1]-.25,z],[f[2]+.25,f[1]-.25,z],[f[2]+.25,f[3]+.25,z],[f[0]-.25,f[3]+.25,z]],'#fff','#C3D5EA',.8);s.poly([[f[0],f[1],z],[f[2],f[1],z],[f[2],f[3],z],[f[0],f[3],z]],AZ);var m=(f[1]+f[3])/2;s.line([f[0]+.3,m,z],[f[2]-.3,m,z],'rgba(255,255,255,.75)',1);c.globalAlpha=1;};
B.draw=function(v,t){
  var s=this,c=s.x,m=s.m,X=m.plot[0],Y=m.plot[1];s.v=v;t=t||0;c.clearRect(0,0,s.W,s.H);c.lineJoin='round';
  var su=s.q('su',v),ex=s.q('ex',v),S={t:t,de:s.q('de',v),st:s.q('st',v),fa:s.q('fa',v),ho:ez(s.q('ho',v)*1.15)};
  if(ex===null){ex=cl(su*2.6);su=cl((su-.36)/.64);}S.ex=ex;S.su=su;S.dug=ex>0||su>0;S.wire=ez(S.de*(m.N===37?3.2:m.N===18?2.4:1.7));
  s.below(S);
  /* setting-out grid and boundary */
  var ga=(1-ez(S.st*2))*ez(S.de*3),k;if(ga>0){c.globalAlpha=ga*(S.dug?.35:.9);for(k=1;k<X;k+=2.4)s.line([k,.3,0],[k,.3+(Y-.6)*ez(S.de*3),0],'#A9CBEE',.8);for(k=1;k<Y;k+=2.4)s.line([.3,k,0],[.3+(X-.6)*ez(S.de*3),k,0],'#A9CBEE',.8);c.globalAlpha=1;}
  if(S.ho>0){c.globalAlpha=S.ho;s.poly([[.4,.4,.005],[X-.4,.4,.005],[X-.4,Y-.4,.005],[.4,Y-.4,.005]],'#E3EEF9');c.globalAlpha=1;}
  if(!m.D&&su>0&&S.st<1)m.it.forEach(function(o){if(o.f&&!o.z){c.globalAlpha=ez(su*3);s.box(o.f[0]-.25,o.f[1]-.25,0,o.f[2]+.25,o.f[3]+.25,.14*ez(su),'#DDE9F6','#8FB0D6','#BCD4EE');c.globalAlpha=1;}});
  var wl=m.wall?ez(S.fa*1.6):0;if(wl>0){s.poly([[.3,.3,0],[X-.3,.3,0],[X-.3,.3,.9*wl],[.3,.3,.9*wl]],'#E6EFF9','#B4C9E1',.8);s.poly([[.3,.3,0],[.3,Y-.3,0],[.3,Y-.3,.9*wl],[.3,.3,.9*wl]],'#D6E3F1','#B4C9E1',.8);}
  var ca=ez((S.dug?Math.max(su,ex-.4):0)*3)*(1-ez((S.fa-.72)*4));if(ca>0)m.crane.forEach(function(q){s.crane(q,ca,t);});
  m.it.forEach(function(o){if(o.f)s.block(o,S);else if(o.pool)s.water(o.pool,.01,ez((S.fa-.3)*2));else if(o.deck){var a=ez((S.fa-.5)*2.4),d=o.deck;if(S.st>=(d[4]>5?1:.45))s.water([d[0]+.5,d[1]+(d[3]-d[1])*.52,d[2]-.4,d[3]-.5],d[4],a);}else if(o.tr)o.tr.forEach(function(w,i){var g=cl(S.ho*2-.05*i-.1);o.palm?s.palm(w[0],w[1],o.r,g):s.tree(w[0],w[1],o.r,g);});});
  if(wl>0){var g0=X*.46,g1=X*.55;[[.3,g0],[g1,X-.3]].forEach(function(w){s.poly([[w[0],Y-.3,0],[w[1],Y-.3,0],[w[1],Y-.3,.9*wl],[w[0],Y-.3,.9*wl]],'rgba(190,210,233,.92)','#fff',.8);});s.poly([[X-.3,.3,0],[X-.3,Y-.3,0],[X-.3,Y-.3,.9*wl],[X-.3,.3,.9*wl]],'rgba(232,241,251,.92)','#B4C9E1',.8);[g0,g1].forEach(function(w){s.box(w-.25,Y-.55,0,w+.25,Y-.05,1.5*wl,'#fff',BL,AZ);});}
};
/* the card: model, month counter and programme */
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,RUN=4000,HOLD=1300,FADE=250,T=RUN+HOLD+FADE,figs=[],cur=-1,clock=0,last=0,vis=false,play=!still,raf=0;
[].forEach.call(document.querySelectorAll('[data-pm]'),function(el){
  var m=M[+el.getAttribute('data-pm')],n=m.N||100,o=m.N?1:0,h='',i,tk=m.N?(n===37?[1,7,13,19,25,31,37]:n===24?[1,6,12,18,24]:n===21?[1,6,11,16,21]:[1,6,12,18]):[0,25,50,75,100];
  m.ph.forEach(function(p){h+='<div class="pr"><span>'+p[0]+'</span><i><b style="left:'+(100*(p[1]-o)/n)+'%;width:'+(100*(p[2]-p[1]+o)/n)+'%"><u></u></b></i></div>';});
  h+='<div class="pr ax"><span></span><i>'+tk.map(function(k){return '<em style="left:'+(m.N?100*(k-.5)/n:k)+'%">'+(m.N?'M'+k:k+'%')+'</em>';}).join('')+'</i></div><s></s>';
  var g=el.querySelector('.prog5');g.innerHTML=h;
  var f={el:el,m:m,mo:new Model(el.querySelector('canvas'),m),cv:el.querySelector('canvas'),bars:[].slice.call(g.querySelectorAll('u')),now:g.querySelector('s'),mn:el.querySelector('[data-m]'),nm:el.querySelector('[data-n]'),btn:el.querySelector('.pause')};figs.push(f);
  f.btn.addEventListener('click',function(){play=!play;figs.forEach(function(x){x.btn.classList.toggle('off',!play);x.btn.setAttribute('aria-label',play?'Pause animation':'Play animation');});});
});
if(!figs.length)return;
function paint(f,k,t){var v=Math.min(1,k/RUN),n=f.m.N||100,o=f.m.N?1:0,x=v*n,a,ph=f.m.ph[0];
  f.mo.draw(v,t);f.cv.style.opacity=k>RUN+HOLD?1-(k-RUN-HOLD)/FADE:1;
  f.m.ph.forEach(function(p,i){f.bars[i].style.transform='scaleX('+cl((x-p[1]+o)/(p[2]-p[1]+o))+')';if(x>=p[1]-o)ph=p;});f.now.style.setProperty('--v',v);
  a=f.m.N?'M'+Math.min(n,Math.floor(x)+1):Math.round(x)+'%';if(f.mn.textContent!==a)f.mn.textContent=a;if(f.nm.textContent!==ph[0])f.nm.textContent=ph[0];}
function show(i){var f=figs[i];if(!f||!f.mo.size())return;cur=i;clock=0;paint(f,play?0:RUN,0);kick();}
function loop(t){raf=0;if(!vis||cur<0||still)return;if(t-last>15){var dt=Math.min(60,t-last);last=t;if(play){clock=(clock+dt)%T;paint(figs[cur],clock,t);}}kick();}
function kick(){if(!raf&&vis&&!still)raf=requestAnimationFrame(loop);}
[].forEach.call(document.querySelectorAll('.plist button'),function(b,i){b.addEventListener('click',function(){cur=-1;setTimeout(function(){show(i);},0);});});
var box=document.querySelector('.port');if('IntersectionObserver' in window)new IntersectionObserver(function(e){var w=vis;vis=e[0].isIntersecting;if(vis&&!w)clock=0;kick();}).observe(box);else vis=true;
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(cur>=0&&figs[cur].mo.size())paint(figs[cur],play&&!still?clock:Math.max(clock,still?RUN:0),0);},130);});
window.NVDProjects={figs:figs,paint:paint,show:show};show(0);
})();
