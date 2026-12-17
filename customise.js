/* ---- Image upload (free ImgBB key: https://api.imgbb.com/) ----
   Paste your key between the quotes. With a key, the customer's design picture is
   uploaded and its link goes into the WhatsApp message, which WhatsApp shows as a picture preview.
   Without a key the page falls back to a design link (and the share sheet on phones). */
var IMGBB_KEY='8166048e71e41f30f1ad6c1d3db6a9dc';
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var yr=$('#y');if(yr)yr.textContent=new Date().getFullYear();
var bg=$('.burger'),ul=$('#menu');
bg.onclick=function(){var o=ul.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){ul.classList.remove('open');bg.setAttribute('aria-expanded',false)})});

/* ---------- colour helpers ---------- */
function h2r(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(function(x){return x+x}).join('');var n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255]}
function r2h(a){return '#'+a.map(function(v){v=Math.max(0,Math.min(255,Math.round(v)));return (v<16?'0':'')+v.toString(16)}).join('')}
function mix(a,b,t){var x=h2r(a),y=h2r(b);return r2h([0,1,2].map(function(i){return x[i]+(y[i]-x[i])*t}))}
var light=function(c,t){return mix(c,'#ffffff',t)},dark=function(c,t){return mix(c,'#1a0f08',t)};
function rnd(seed){var s=seed;return function(){s=(s*9301+49297)%233280;return s/233280}}

/* ---------- options ---------- */
var JARS=[
{id:'classic',name:'Classic jar',kind:'glass',xl:135,xr:265,xlb:135,xrb:265,top:240,bottom:400,r:18,wt:264},
{id:'tumbler',name:'Tumbler',kind:'glass',xl:126,xr:274,xlb:144,xrb:256,top:252,bottom:400,r:10,wt:274},
{id:'ribbed',name:'Ribbed glass',kind:'glass',ribs:1,xl:138,xr:262,xlb:138,xrb:262,top:232,bottom:400,r:24,wt:256},
{id:'bowl',name:'Wide bowl',kind:'glass',xl:88,xr:312,xlb:112,xrb:288,top:300,bottom:400,r:38,wt:320},
{id:'tin',name:'Tin',kind:'metal',xl:120,xr:280,xlb:120,xrb:280,top:322,bottom:400,r:8,wt:323},
{id:'pillar',name:'Pillar (no jar)',kind:'none',xl:152,xr:248,xlb:152,xrb:248,top:215,bottom:400,r:6,wt:215}
];
var FINISH=[['clear','Clear'],['frosted','Frosted'],['amber','Amber']];
var COLORS=[['Ivory','#f4ead3'],['Blush','#f1c6c6'],['Rose','#d98a9c'],['Red','#b23a48'],['Terracotta','#c77b55'],['Sunshine','#f2c94c'],['Sage','#a9b995'],['Forest','#4f6b4a'],['Sky','#9cc5e0'],['Ocean','#4a86b5'],['Lavender','#b9a4d6'],['Chocolate','#6b4430'],['Charcoal','#3f3b39']];
var FRAGS=[['Rose','#d9738a'],['Jasmine','#f1e29a'],['Lavender','#b9a4d6'],['Vanilla','#f1e0b8'],['Caramel','#c4893f'],['Coffee','#6b4430'],['Strawberry','#e2536b'],['Blueberry','#4a5aa8'],['Sandalwood','#b98c5f'],['White Oud','#d8d0c4'],['Cinnamon','#a65a32'],['Pine','#4f6b4a'],['Lemongrass','#c5d46b'],['Cranberry','#9c2742']];
var OTH='Other / custom';
var DESIGNS=[['plain','Plain'],['daisies','Wax daisies'],['hearts','Hearts'],['petals','Rose petals'],['layers','Layered pour'],['berries','Berries']];
var SIZES={S:{n:'Small',s:.8},M:{n:'Medium',s:.95},L:{n:'Large',s:1.1}};
var THEMES=[['everyday','Everyday','#fbf3e3','#f3e4c8','#e6d2b0'],['birthday','Birthday','#fde8ec','#f9d3dc','#f0bfcb'],['wedding','Wedding','#fffaf0','#efe2cc','#e3d3b8'],['festive','Festive','#1f4a3a','#143328','#0e261d'],['diwali','Diwali','#4a1d2a','#2a0f1a','#1d0a12'],['baby','Baby shower','#e3f0fa','#cfe3f3','#bcd3e8'],['corporate','Corporate','#e9e2d6','#d5ccbd','#c3b8a5']];

var state={jar:'classic',finish:'clear',color:{n:'Blush',c:'#f1c6c6'},frag:'Rose',fx:'',design:'daisies',size:'M',theme:'everyday',label:'',lit:true};
var jarOf=function(id){return JARS.filter(function(j){return j.id===id})[0]};
var nameOf=function(list,id){return list.filter(function(x){return x[0]===id})[0][1]};

/* ---------- geometry ---------- */
function hw(j,y){var t=(y-j.top)/(j.bottom-j.top);return ((j.xr-j.xl)/2)*(1-t)+((j.xrb-j.xlb)/2)*t}
function body(j){var r=j.r;return 'M'+j.xl+' '+j.top+'L'+j.xr+' '+j.top+'L'+j.xrb+' '+(j.bottom-r)+'Q'+j.xrb+' '+j.bottom+' '+(j.xrb-r)+' '+j.bottom+'L'+(j.xlb+r)+' '+j.bottom+'Q'+j.xlb+' '+j.bottom+' '+j.xlb+' '+(j.bottom-r)+'Z'}
function slots(rx){return rx>80?[-.84,-.6,-.36,.36,.6,.84]:rx>52?[-.72,-.4,.4,.72]:[-.6,.6]}
function star(x,y,r,f){x=+x;y=+y;r=+r;return '<path d="M'+x+' '+(y-r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y+r)+'Q'+x+' '+y+' '+(x-r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y-r)+'Z" fill="'+f+'"/>'}
function qpt(t,a,b,c){var p=(1-t)*(1-t),q=2*(1-t)*t,r=t*t;return [p*a[0]+q*b[0]+r*c[0],p*a[1]+q*b[1]+r*c[1]]}

/* ---------- top decorations ---------- */
function deco(d,cx,cy,rx){
var u=Math.max(5,Math.min(10,rx*.14)),s=slots(rx),o='';
s.forEach(function(k,i){
var x=(cx+rx*k*.9).toFixed(1),y=(cy-u*.45+(i%2?2:-1)).toFixed(1);
if(d==='daisies'){
o+='<g transform="translate('+x+' '+y+')">';
for(var a=0;a<8;a++)o+='<ellipse cy="'+(-u*.62)+'" rx="'+(u*.28)+'" ry="'+(u*.5)+'" fill="#fffdf6" stroke="rgba(60,34,20,.28)" stroke-width=".6" transform="rotate('+(a*45)+')"/>';
o+='<circle r="'+(u*.3)+'" fill="#f2b632"/></g>';
}else if(d==='hearts'){
var hc=['#c2415c','#e7899b','#a8324b'][i%3];
o+='<path transform="translate('+x+' '+y+')" d="M0 '+(u*.9)+'C'+(-u*1.6)+' '+(-u*.2)+' '+(-u*.9)+' '+(-u*1.1)+' 0 '+(-u*.3)+'C'+(u*.9)+' '+(-u*1.1)+' '+(u*1.6)+' '+(-u*.2)+' 0 '+(u*.9)+'Z" fill="'+hc+'" stroke="rgba(0,0,0,.18)" stroke-width=".6"/>';
}else if(d==='petals'){
var pc=['#d9738a','#c2415c','#f1b6c1','#e9a0b0','#fffaf0'][i%5];
o+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(u*.75)+'" ry="'+(u*.42)+'" fill="'+pc+'" stroke="rgba(60,34,20,.22)" stroke-width=".5" transform="rotate('+(-30+i*40)+' '+x+' '+y+')"/>';
o+='<circle cx="'+(+x+u*.9)+'" cy="'+(y-u*.7)+'" r="'+(u*.17)+'" fill="#fff" opacity=".95"/><circle cx="'+(+x+u*1.2)+'" cy="'+(y-u*.4)+'" r="'+(u*.13)+'" fill="#fff" opacity=".9"/>';
}else if(d==='berries'){
var bc=['#b02a4a','#3b4a9c','#d14b6a','#7a2a6a'][i%4];
if(i%2===0)o+='<ellipse cx="'+(+x+u*.5)+'" cy="'+(y-u*.7)+'" rx="'+(u*.5)+'" ry="'+(u*.22)+'" fill="#5b7a43" transform="rotate(-25 '+(+x+u*.5)+' '+(y-u*.7)+')"/>';
o+='<circle cx="'+x+'" cy="'+y+'" r="'+(u*.62)+'" fill="'+bc+'" stroke="rgba(0,0,0,.2)" stroke-width=".5"/><circle cx="'+(x-u*.2)+'" cy="'+(y-u*.22)+'" r="'+(u*.16)+'" fill="#fff" opacity=".55"/>';
}});
return o}

/* ---------- the candle ---------- */
function candle(o,id){
var j=o.jar,c=o.color,u=id+'-',h=[],B=body(j),bt=j.bottom;
var sy=j.kind==='metal'?j.top+1:(j.kind==='none'?j.top:j.wt),w=hw(j,sy);
var sh='<ellipse cx="200" cy="'+(bt+3)+'" rx="'+(hw(j,bt)+20)+'" ry="9" fill="#000" opacity=".16"/>';
h.push('<g transform="translate(200 400) scale('+(o.scale||1)+') translate(-200 -400)">');
h.push('<defs><clipPath id="'+u+'c"><path d="'+B+'"/></clipPath>'+
'<linearGradient id="'+u+'s" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".22" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>'+
'<linearGradient id="'+u+'m" x1="0" x2="1"><stop offset="0" stop-color="#9c7d46"/><stop offset=".3" stop-color="#ecd9a8"/><stop offset=".6" stop-color="#c2a366"/><stop offset="1" stop-color="#85662f"/></linearGradient>'+
'<linearGradient id="'+u+'f" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9b2f"/><stop offset=".6" stop-color="#ffc84a"/><stop offset="1" stop-color="#fff1a8"/></linearGradient>'+
'<radialGradient id="'+u+'g"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>');
h.push(sh);
var wax=function(y0,y1){
var s='<rect x="0" y="'+y0+'" width="400" height="'+(y1-y0+2)+'" fill="'+c+'"/>';
if(o.design==='layers'){var m=y0+(y1-y0)*.42;s+='<path d="M0 '+m+'Q100 '+(m-16)+' 200 '+m+'T400 '+m+'L400 '+(y1+2)+'L0 '+(y1+2)+'Z" fill="'+light(c,.4)+'"/>'}
s+='<rect x="'+j.xl+'" y="'+y0+'" width="'+(j.xr-j.xl)+'" height="'+(y1-y0+2)+'" fill="url(#'+u+'s)"/>';
return s};
var surf='<ellipse cx="200" cy="'+sy+'" rx="'+(w-(j.kind==='metal'?8:2))+'" ry="'+(j.kind==='metal'?7:9)+'" fill="'+light(c,.14)+'" stroke="'+dark(c,.15)+'" stroke-width=".8"/>';
var dx=deco(o.design,200,sy,w-(j.kind==='metal'?8:2));
if(j.kind==='glass'){
var gf=o.finish==='frosted'?['#fff',.4]:(o.finish==='amber'?['#c98a3d',.2]:['#fff',.3]);
h.push('<path d="'+B+'" fill="'+gf[0]+'" fill-opacity="'+gf[1]+'"/>');
h.push('<g clip-path="url(#'+u+'c)">'+wax(j.wt,bt));
if(o.finish==='frosted')h.push('<rect x="0" y="'+j.top+'" width="400" height="'+(bt-j.top+2)+'" fill="#fff" opacity=".24"/>');
if(o.finish==='amber')h.push('<rect x="0" y="'+j.top+'" width="400" height="'+(bt-j.top+2)+'" fill="#a85f12" opacity=".2"/>');
if(j.ribs)for(var x=j.xl+9;x<j.xr;x+=13)h.push('<line x1="'+x+'" y1="'+j.top+'" x2="'+x+'" y2="'+bt+'" stroke="#fff" stroke-opacity=".4" stroke-width="2"/><line x1="'+(x+2.5)+'" y1="'+j.top+'" x2="'+(x+2.5)+'" y2="'+bt+'" stroke="#000" stroke-opacity=".07" stroke-width="1.5"/>');
h.push('<rect x="'+(j.xl+10)+'" y="'+(j.top+10)+'" width="7" height="'+(bt-j.top-34)+'" rx="3.5" fill="#fff" opacity=".4"/></g>');
h.push(surf+dx);
h.push('<path d="'+B+'" fill="none" stroke="rgba(70,50,35,.42)" stroke-width="2.4" stroke-linejoin="round"/>');
h.push('<ellipse cx="200" cy="'+j.top+'" rx="'+hw(j,j.top)+'" ry="9" fill="none" stroke="rgba(70,50,35,.42)" stroke-width="2"/>');
}else if(j.kind==='metal'){
h.push('<path d="'+B+'" fill="url(#'+u+'m)" stroke="#6f5427" stroke-width="1.2"/>');
h.push('<line x1="'+(j.xl+1)+'" y1="'+(j.top+16)+'" x2="'+(j.xr-1)+'" y2="'+(j.top+16)+'" stroke="#6f5427" stroke-opacity=".45" stroke-width="1.2"/>');
h.push('<ellipse cx="200" cy="'+j.top+'" rx="'+w2(j)+'" ry="9" fill="#d6bd82" stroke="#6f5427" stroke-width="1.2"/>');
h.push(surf+dx);
}else{
h.push('<g clip-path="url(#'+u+'c)">'+wax(j.top,bt)+'<rect x="'+(j.xl+9)+'" y="'+(j.top+14)+'" width="6" height="'+(bt-j.top-40)+'" rx="3" fill="#fff" opacity=".28"/></g>');
h.push('<path d="'+B+'" fill="none" stroke="'+dark(c,.25)+'" stroke-opacity=".45" stroke-width="1.2"/>');
h.push(surf+dx);
}
function w2(j){return hw(j,j.top)}
/* label */
if(o.label){
var ly=j.kind==='glass'?(j.wt+bt)/2+4:(j.top+bt)/2+8,lw=Math.min(hw(j,ly)*2*.82,150),lh=j.kind==='metal'?22:28;
var fs=Math.max(8,Math.min(15,(lw-10)/(o.label.length*.46)));
h.push('<rect x="'+(200-lw/2)+'" y="'+(ly-lh/2)+'" width="'+lw+'" height="'+lh+'" rx="2" fill="#fffaf0" stroke="#c9b48e" stroke-width=".8"/>'+
'<text x="200" y="'+(ly+fs*.33)+'" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="'+fs.toFixed(1)+'" fill="#3a2214">'+esc(o.label)+'</text>');
}
/* wick, wisps, flame */
var fy=sy-14;
h.push('<path d="M200 '+sy+'L200 '+fy+'" stroke="#2a1a10" stroke-width="2.6" stroke-linecap="round"/>');
if(o.wisp){var wy=(o.lit?fy-46:sy-22),wc=o.wisp;h.push('<g class="wisps">');
[[190,.9],[200,1.15],[211,.8]].forEach(function(p,i){h.push('<path d="M'+p[0]+' '+(wy-i*3)+'c5 -8 -5 -14 0 -22s-5 -14 0 -22" fill="none" stroke="'+wc+'" stroke-width="2.2" stroke-linecap="round" opacity="'+(o.lit?.55:.38)+'" transform="translate('+p[0]+' '+(wy-i*3)+') scale(1 '+p[1]+') translate('+(-p[0])+' '+(-(wy-i*3))+')"/>')});h.push('</g>')}
if(o.lit){
h.push('<circle class="glow" cx="200" cy="'+(fy-18)+'" r="52" fill="url(#'+u+'g)"/>'+
'<path class="flame" d="M200 '+(fy-40)+'C212 '+(fy-24)+' 211 '+(fy-4)+' 200 '+fy+'C189 '+(fy-4)+' 188 '+(fy-24)+' 200 '+(fy-40)+'Z" fill="url(#'+u+'f)"/>'+
'<path class="flame2" d="M200 '+(fy-24)+'C205 '+(fy-15)+' 204 '+(fy-5)+' 200 '+(fy-3)+'C196 '+(fy-5)+' 195 '+(fy-15)+' 200 '+(fy-24)+'Z" fill="#fff6d0" opacity=".9"/>'+[[200,0],[204,1.1],[196,1.9]].map(function(e){return '<circle class="ember" cx="'+e[0]+'" cy="'+(fy-34)+'" r="1.7" fill="#ffd27a" style="animation-delay:'+e[1]+'s"/>'}).join(''));
}
h.push('</g>');
return h.join('')}
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- theme backdrops ---------- */
var MOTIF={
everyday:function(){return ''},
birthday:function(){var r=rnd(7),o='',cs=['#f4a6b8','#f7d46a','#9fd0e8','#b6e0c4','#e98aa5'],i;
var P0=[0,26],P1=[200,80],P2=[400,26];
o+='<path d="M0 26Q200 80 400 26" fill="none" stroke="#b08a6a" stroke-width="1.5"/>';
for(i=0;i<9;i++){var p=qpt(.06+i*.11,P0,P1,P2);o+='<path d="M'+(p[0]-13)+' '+p[1]+'L'+(p[0]+13)+' '+p[1]+'L'+p[0]+' '+(p[1]+30)+'Z" fill="'+cs[i%5]+'"/>'}
for(i=0;i<28;i++)o+='<rect x="'+(r()*390).toFixed(0)+'" y="'+(90+r()*290).toFixed(0)+'" width="6" height="3" rx="1" fill="'+cs[i%5]+'" opacity=".8" transform="rotate('+(r()*180).toFixed(0)+' '+(r()*390).toFixed(0)+' '+(90+r()*290).toFixed(0)+')"/>';
return o},
wedding:function(){var r=rnd(11),o='',i;for(i=0;i<14;i++)o+=star((20+r()*360).toFixed(0),(30+r()*330).toFixed(0),(5+r()*8).toFixed(1),'#d9b26a');return o},
festive:function(){var r=rnd(5),o='',i,a;for(i=0;i<16;i++){var x=(20+r()*360).toFixed(0),y=(20+r()*340).toFixed(0),s=(6+r()*7).toFixed(1);o+='<g stroke="#fff" stroke-opacity=".75" stroke-width="1.2" stroke-linecap="round" transform="translate('+x+' '+y+')">';for(a=0;a<3;a++)o+='<line x1="'+(-s)+'" y1="0" x2="'+s+'" y2="0" transform="rotate('+(a*60)+')"/>';o+='</g>'}
for(i=0;i<22;i++)o+='<circle cx="'+(r()*400).toFixed(0)+'" cy="'+(r()*380).toFixed(0)+'" r="1.6" fill="#fff" opacity=".5"/>';return o},
diwali:function(){var o='',i,P0=[0,18],P1=[200,74],P2=[400,22],cs=['#ffd27a','#ff9f5a','#ffe9a8'],r=rnd(3);
o+='<path d="M0 18Q200 74 400 22" fill="none" stroke="#a8814a" stroke-width="1.2"/>';
for(i=0;i<13;i++){var p=qpt(.04+i*.08,P0,P1,P2);o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+(p[1]+7).toFixed(1)+'" r="13" fill="'+cs[i%3]+'" opacity=".2"/><circle cx="'+p[0].toFixed(1)+'" cy="'+(p[1]+7).toFixed(1)+'" r="5.5" fill="'+cs[i%3]+'"/>'}
for(i=0;i<9;i++)o+=star((20+r()*360).toFixed(0),(110+r()*250).toFixed(0),(4+r()*5).toFixed(1),'#ffd27a');return o},
baby:function(){var o='',cl=function(x,y,s){return '<g fill="#fff" opacity=".85" transform="translate('+x+' '+y+') scale('+s+')"><circle cx="0" cy="0" r="18"/><circle cx="22" cy="-8" r="22"/><circle cx="48" cy="2" r="16"/><rect x="-18" y="0" width="82" height="18" rx="9"/></g>'};
o+=cl(30,80,1)+cl(270,130,.8)+cl(60,240,.7);var r=rnd(9),i;for(i=0;i<8;i++)o+=star((20+r()*360).toFixed(0),(30+r()*330).toFixed(0),(5+r()*5).toFixed(1),'#fff3b8');return o},
corporate:function(){return '<rect x="14" y="14" width="372" height="432" fill="none" stroke="rgba(58,34,20,.22)"/><rect x="22" y="22" width="356" height="416" fill="none" stroke="rgba(58,34,20,.12)"/>'}
};

/* ---------- stage ---------- */
var stageEl=$('#stage');
function T(){return THEMES.filter(function(t){return t[0]===state.theme})[0]}
function wiscol(){if(state.frag===OTH)return '#a08a70';var f=FRAGS.filter(function(x){return x[0]===state.frag})[0];return mix(f[1],'#3a2214',.22)}
function drawStage(){
var t=T(),j=jarOf(state.jar);
var svg='<svg viewBox="0 0 400 460" role="img" aria-label="'+esc(summaryText())+'"><defs><linearGradient id="bgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+t[2]+'"/><stop offset="1" stop-color="'+t[3]+'"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#fff" stop-opacity="'+(t[0]==='festive'||t[0]==='diwali'?'.12':'.55')+'"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
'<rect width="400" height="460" fill="url(#bgg)"/>'+MOTIF[t[0]]()+'<circle cx="200" cy="270" r="190" fill="url(#gl)"/>'+
'<rect y="400" width="400" height="60" fill="'+t[4]+'"/><rect y="400" width="400" height="1.5" fill="#000" opacity=".1"/>'+
candle({jar:j,color:state.color.c,finish:state.finish,design:state.design,label:state.label.trim(),lit:state.lit,wisp:wiscol(),scale:SIZES[state.size].s},'main')+'</svg>';
stageEl.style.background='linear-gradient(180deg,'+t[2]+' 0%,'+t[3]+' 86.9%,'+t[4]+' 86.9%)';stageEl.innerHTML=svg}

/* ---------- build option controls ---------- */
function opt(name,val,box,checked,cls,aria){return '<label class="opt '+(cls||'')+'"><input type="radio" name="'+name+'" value="'+esc(val)+'"'+(checked?' checked':'')+'><span class="box">'+box+'</span></label>'}
function jarIcon(j,scale,vb){return '<svg viewBox="'+vb+'" aria-hidden="true">'+candle({jar:j,color:'#f1c6c6',finish:'clear',design:'plain',label:'',lit:false,wisp:false,scale:scale},'i'+j.id+Math.round(scale*100))+'</svg>'}
function dIcon(d){var c='#f1c6c6',o='<ellipse cx="60" cy="40" rx="50" ry="10" fill="'+light(c,.14)+'" stroke="'+dark(c,.15)+'" stroke-width=".8"/>';
if(d==='layers')o='<rect x="10" y="22" width="100" height="34" rx="4" fill="'+c+'"/><path d="M10 40Q35 32 60 40T110 40V52Q110 56 106 56H14Q10 56 10 52Z" fill="'+light(c,.4)+'"/><ellipse cx="60" cy="22" rx="50" ry="9" fill="'+light(c,.14)+'" stroke="'+dark(c,.15)+'" stroke-width=".8"/>';
return '<svg viewBox="0 0 120 64" aria-hidden="true">'+o+deco(d,60,d==='layers'?22:40,50)+'</svg>'}
function build(){
$('#g-jar').innerHTML=JARS.map(function(j){return opt('jar',j.id,jarIcon(j,1,'70 185 260 225')+'<b>'+j.name+'</b>',j.id===state.jar)}).join('');
$('#g-finish').innerHTML=FINISH.map(function(f){return opt('finish',f[0],f[1],f[0]===state.finish,'chip')}).join('');
$('#g-color').innerHTML=COLORS.map(function(c){return opt('color',c[1],'<span class="dot" style="background:'+c[1]+'"></span><span class="vh">'+c[0]+'</span>',c[0]===state.color.n,'sw')}).join('');
$('#g-frag').innerHTML=FRAGS.concat([[OTH,'#e8dcc4']]).map(function(f){return opt('frag',f[0],'<i style="background:'+f[1]+'"></i>'+f[0],f[0]===state.frag,'chip')}).join('');
$('#g-design').innerHTML=DESIGNS.map(function(d){return opt('design',d[0],dIcon(d[0])+'<b>'+d[1]+'</b>',d[0]===state.design)}).join('');
var cj=jarOf('classic');
$('#g-size').innerHTML=['S','M','L'].map(function(k){return opt('size',k,jarIcon(cj,SIZES[k].s,'40 110 320 310')+'<b>'+SIZES[k].n+'</b>',k===state.size)}).join('');
$('#g-theme').innerHTML=THEMES.map(function(t){return opt('theme',t[0],'<i style="background:linear-gradient(135deg,'+t[2]+','+t[3]+')"></i>'+t[1],t[0]===state.theme,'chip')}).join('')}

/* ---------- sync UI ---------- */
function summaryParts(){var j=jarOf(state.jar);return [['Jar',j.name+(j.kind==='glass'&&state.finish!=='clear'?' ('+nameOf(FINISH,state.finish).toLowerCase()+')':'')],['Colour',state.color.n],['Fragrance',state.frag===OTH?(state.fx.trim()||'Custom'):state.frag],['Design',nameOf(DESIGNS,state.design)],['Size',SIZES[state.size].n],['Theme',nameOf(THEMES,state.theme)]]}
function summaryText(){return 'Your candle: '+summaryParts().map(function(p){return p[1]}).join(', ')}
function sync(){
var p=summaryParts();
['jar','color','frag','design','size','theme'].forEach(function(k,i){var v=$('#v-'+k);if(v)v.textContent=p[i][1]});
$('#sum').innerHTML=p.map(function(x){return '<li><span>'+x[0]+'</span>'+esc(x[1])+'</li>'}).join('');
$('#fin').hidden=jarOf(state.jar).kind!=='glass';
var oc=state.frag===OTH;$('#fcw').hidden=!oc;$('#fx').required=oc;
var lit=$('#lit');lit.setAttribute('aria-pressed',state.lit);lit.textContent=state.lit?'Blow out':'Light candle';
drawStage()}

/* ---------- events ---------- */
$('#opts').addEventListener('change',function(e){
var t=e.target,n=t.name;if(!n)return;
if(n==='jar')state.jar=t.value;
else if(n==='finish')state.finish=t.value;
else if(n==='color'){state.color={n:COLORS.filter(function(c){return c[1]===t.value})[0][0],c:t.value}}
else if(n==='frag')state.frag=t.value;
else if(n==='design')state.design=t.value;
else if(n==='size')state.size=t.value;
else if(n==='theme')state.theme=t.value;
if(n==='frag'&&t.value===OTH)setTimeout(function(){$('#fx').focus({preventScroll:true})},50);
sync()});
$('#cc').addEventListener('input',function(){state.color={n:'Custom ('+this.value+')',c:this.value};$$('input[name=color]').forEach(function(r){r.checked=false});sync()});
$('#lt').addEventListener('input',function(){state.label=this.value;drawStage()});
$('#fx').addEventListener('input',function(){state.fx=this.value;sync()});
$('#lit').onclick=function(){state.lit=!state.lit;sync()};

function png(){return new Promise(function(res,rej){
var svg=$('#stage svg').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width',400);svg.setAttribute('height',460);
var img=new Image();
img.onload=function(){var c=document.createElement('canvas');c.width=800;c.height=920;c.getContext('2d').drawImage(img,0,0,800,920);c.toBlob(function(b){b?res(b):rej()},'image/png')};
img.onerror=rej;
img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))})}
function download(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='eloria-custom-candle.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},1500)}
$('#save').onclick=function(){png().then(download)};

function link(){
var q=['j='+state.jar,'f='+state.finish,'c='+state.color.c.replace('#',''),'fr='+encodeURIComponent(state.frag),'d='+state.design,'s='+state.size,'t='+state.theme];
if(state.frag===OTH&&state.fx.trim())q.push('fx='+encodeURIComponent(state.fx.trim()));
if(state.label.trim())q.push('l='+encodeURIComponent(state.label.trim()));
return location.href.split(/[?#]/)[0]+'?'+q.join('&')}
function msg(attached,img){
var p=summaryParts(),nm=$('#n').value.trim();
return 'Hello Eloria Candle Co.,\nI hope you are doing well!\nI would like to order a customised candle and am sharing my design below\n━━━━━━━━━━━━━━━━━━━━\nCUSTOM CANDLE REQUEST\n━━━━━━━━━━━━━━━━━━━━\n\nYour Name: '+nm+'\n'+
p.map(function(x){return x[0]+': '+x[1]}).join('\n')+
(state.label.trim()?'\nLabel Text: '+state.label.trim():'')+
'\nQuantity: '+$('#q').value+($('#m').value?'\nNotes: '+$('#m').value:'')+
(img?'\n\nMy design image:\n'+img:'')+'\n\nView my exact design here:\n'+link()+
'\n\n━━━━━━━━━━━━━━━━━━\n\n'+(attached?'My design preview image is attached.\n':'')+'Kindly review my requirements and share the availability, final pricing, and further details to proceed with the order.\n\nLooking forward to your response!\n\nWarm regards,\n'+nm}

var st=$('#stat');
function canShareFiles(){try{return !!(navigator.canShare&&navigator.share&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]}))}catch(x){return false}}
function openChat(){var u='https://wa.me/918368041226?text='+encodeURIComponent(msg(false));var w=window.open(u,'_blank','noopener');if(!w)location.href=u;st.textContent='WhatsApp is opening with your design details and a link to your exact design.'}
$('#f').onsubmit=function(e){e.preventDefault();
if(IMGBB_KEY){
var w=window.open('about:blank','_blank');if(w)w.opener=null;
var go=function(u){if(w)w.location.href=u;else location.href=u};
st.textContent='Preparing your design image…';
png().then(function(b){var fd=new FormData();fd.append('image',b,'eloria-custom-candle.png');fd.append('expiration','7776000');
return fetch('https://api.imgbb.com/1/upload?key='+encodeURIComponent(IMGBB_KEY),{method:'POST',body:fd})})
.then(function(r){return r.json()})
.then(function(j){var u=j&&j.data&&(j.data.url||j.data.display_url);if(!u)throw 0;
go('https://wa.me/918368041226?text='+encodeURIComponent(msg(false,u)));st.textContent='WhatsApp is opening with your design image link. Just press send.'})
.catch(function(){go('https://wa.me/918368041226?text='+encodeURIComponent(msg(false)));st.textContent='We could not upload the image, so WhatsApp opened with a link to your exact design instead.'});
return}
if(!canShareFiles()){openChat();return}
png().then(function(b){return navigator.share({files:[new File([b],'eloria-custom-candle.png',{type:'image/png'})],title:'My custom candle',text:msg(true)})})
.then(function(){st.textContent='Choose WhatsApp, then Eloria Candle Co., and send.'},function(err){if(err&&err.name==='AbortError')return;openChat()})};

/* open a shared design link */
(function(){
var q=new URLSearchParams(location.search);if(!q.has('j'))return;
var j=q.get('j'),c=(q.get('c')||'').toLowerCase(),fr=q.get('fr');
if(jarOf(j))state.jar=j;
if(FINISH.some(function(x){return x[0]===q.get('f')}))state.finish=q.get('f');
if(/^[0-9a-f]{6}$/.test(c)){var h='#'+c,m=COLORS.filter(function(x){return x[1]===h})[0];state.color=m?{n:m[0],c:h}:{n:'Custom ('+h+')',c:h};$('#cc').value=h}
if(fr===OTH||FRAGS.some(function(x){return x[0]===fr}))state.frag=fr;
if(q.get('fx')){state.fx=q.get('fx').slice(0,40);$('#fx').value=state.fx}
if(DESIGNS.some(function(x){return x[0]===q.get('d')}))state.design=q.get('d');
if(SIZES[q.get('s')])state.size=q.get('s');
if(THEMES.some(function(x){return x[0]===q.get('t')}))state.theme=q.get('t');
if(q.get('l')){state.label=q.get('l').slice(0,22);$('#lt').value=state.label}
})();

build();sync();
})();