(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var yr=$('#y');if(yr)yr.textContent=new Date().getFullYear();
var b=$('.burger'),ul=$('#menu');
b.onclick=function(){var o=ul.classList.toggle('open');b.setAttribute('aria-expanded',o)};
$$('#menu a').forEach(function(a){a.onclick=function(){ul.classList.remove('open');b.setAttribute('aria-expanded',false)}});
var sel=$('#p');
var fmt=function(p){return /^\d+(\.\d+)?$/.test(p)?'\u20B9'+p:p};
var fl=$('#fl'),fr=$('#fr');
$$('.card').forEach(function(c){var h=$('h3',c),p=(c.dataset.price||'').trim(),f=(c.dataset.frag||'').split('|').map(function(x){return x.trim()}).filter(Boolean);
var o=document.createElement('option');o.value=h.textContent;o.textContent=h.textContent+(p?' \u2014 '+fmt(p):'');sel.appendChild(o);
var at=$('button',c);
if(c.dataset.code){var k=document.createElement('p');k.className='code';k.textContent='Code: '+c.dataset.code;c.insertBefore(k,at)}
if(p){var d=document.createElement('p');d.className='price';d.textContent=fmt(p);c.insertBefore(d,at)}
if(f.length){var g=document.createElement('p');g.className='frag';g.innerHTML='<b>Fragrances</b>';g.appendChild(document.createTextNode(f.join(' \u00B7 ')));c.insertBefore(g,at)}});
var OTH='Other / custom',fc=$('#fc'),fx=$('#fx');
var upd=function(){var card=$$('.card').filter(function(c){return $('h3',c).textContent===sel.value})[0];
var f=card?(card.dataset.frag||'').split('|').map(function(x){return x.trim()}).filter(Boolean):[];
var show=card?f.length>0:!!sel.value;
$('#c').value=card?(card.dataset.code||''):'';
fr.innerHTML='';
if(show){var e=document.createElement('option');e.value='';e.textContent='Choose a fragrance';fr.appendChild(e);
f.concat([OTH]).forEach(function(x){var o=document.createElement('option');o.textContent=x;fr.appendChild(o)})}
fl.hidden=!show;fr.required=show;fr.value='';fx.value='';fc.hidden=true;fx.required=false};
fr.onchange=function(){var o=fr.value===OTH;fc.hidden=!o;fx.required=o;if(o)fx.focus()};
sel.onchange=upd;
var o=document.createElement('option');o.textContent='Custom / not listed';sel.appendChild(o);
$$('.filters button').forEach(function(btn){btn.onclick=function(){
$$('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===btn)});
var f=btn.dataset.f;
$$('.card').forEach(function(c){c.hidden=!(f==='all'||c.dataset.c.split(' ').indexOf(f)>-1)})}});
$$('.card button').forEach(function(btn){btn.onclick=function(){var cd=btn.closest('.card');sel.value=cd?$('h3',cd).textContent:btn.dataset.p;upd();$('#contact').scrollIntoView();setTimeout(function(){$('#n').focus({preventScroll:true})},500)}});
var priceOf=function(){var card=$$('.card').filter(function(c){return $('h3',c).textContent===sel.value})[0];var p=card?(card.dataset.price||'').trim():'';return p?' ('+fmt(p)+')':''};
$('#f').onsubmit=function(e){e.preventDefault();
var t='Hello Eloria Candle Co.,\nI hope you are doing well!\nI would like to place an order and am sharing my requirements below\n━━━━━━━━━━━━━━━━━━━━\n_*ORDER ENQUIRY*_\n━━━━━━━━━━━━━━━━━━━━\n\nYour Name: '+$('#n').value+'\nSelected Product: '+sel.value+priceOf()+($('#c').value?'\nProduct Code: '+$('#c').value:'')+(fr.value?'\nPreferred Fragrance: '+(fr.value===OTH?'Custom - '+fx.value:fr.value):'')+'\nQuantity: '+$('#q').value+($('#m').value?'\nNotes: '+$('#m').value:'')+'\n\n━━━━━━━━━━━━━━━━━━\n\n'+'Kindly review my requirements and share the product availability, final pricing, and further details to proceed with the order.\n\n'+'Looking forward to your response!\n\n'+'Warm regards,\n'+$('#n').value;
window.open('https://wa.me/918368041226?text='+encodeURIComponent(t),'_blank','noopener');
  $('#f').reset();upd()};
})();