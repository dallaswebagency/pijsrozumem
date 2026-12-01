(function(){
var P={six:{rate:4.7,n:86,dist:[72,19,6,2,1],name:'Skinny B!tch - Six Pack',price:474,cans:6,imgs:['pack-grass','pack-night','pack-front'],alt:['SKINNY B!TCH Six Pack box on grass','SKINNY B!TCH Six Pack box at dusk','SKINNY B!TCH Six Pack box front'],blurb:'SKINNY B!TCH Six Pack. 4.5% ABV, 330 ml per can, no sugars, low calorie, lime flavor.',title:'SKINNY B!TCH Six Pack | Vodka soda lime, 4.5% ABV, 85 kcal per can'},
mega:{rate:4.8,n:142,dist:[78,16,4,1,1],name:'Skinny B!tch - MEGA Pack',price:1499,cans:24,imgs:['mega'],alt:['SKINNY B!TCH MEGA Pack of 24 cans held by a man'],blurb:'You asked. We listened. The MEGA pack is here: 24 cans, best value, zero excuses to run out.',title:'SKINNY B!TCH MEGA Pack | 24 cans of vodka soda lime'}};
var HI={'pack-night':'FOT01088_copy.jpg','pack-grass':'FOT00969_copy.jpg','pack-front':'FOT00970_copy.jpg','mega':'1E5EEF1E-E82B-4B99-A88A-74C94E1A9D82.jpg'};
var CDN='https://www.skinnyb.cz/cdn/shop/files/';
function fmt(n){return n>=1000?Math.floor(n/1000)+'.'+String(n%1000).padStart(3,'0')+' Kč':n+' Kč'}
function upgrade(root){(root||document).querySelectorAll('img[data-hi]').forEach(function(i){var h=i.getAttribute('data-hi');var t=new Image();t.onload=function(){i.src=h};t.src=h})}
upgrade();
var cc=document.querySelectorAll('.cc'),toast=document.querySelector('.toast');
function count(){var n=0;try{n=+localStorage.getItem('sbcart')||0}catch(e){}cc.forEach(function(c){c.textContent=n});return n}
function add(q,name){var n=0;try{n=(+localStorage.getItem('sbcart')||0)+q;localStorage.setItem('sbcart',n)}catch(e){}count();if(toast){toast.textContent=q+' x '+name+' added to cart';toast.classList.add('on');setTimeout(function(){toast.classList.remove('on')},2200)}}
count();
document.addEventListener('click',function(e){var b=e.target.closest('[data-add]');if(b){add(1,P[b.dataset.add].name)}
var m=e.target.closest('.burger');if(m){document.querySelector('.pill').classList.toggle('open')}});
var chips=document.querySelectorAll('.chip');chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;document.querySelectorAll('#grid .pc').forEach(function(p){p.hidden=!(f==='all'||p.dataset.cat===f)})})});
var sel=document.getElementById('sel');if(sel){var cur='six',qty=1;var th=document.getElementById('thumbs'),mi=document.getElementById('main-img');
function show(k,idx){var p=P[k];var im=mi.querySelector('img');im.removeAttribute('data-hi');im.src='assets/'+p.imgs[idx]+'.jpg';im.alt=p.alt[idx];var h=HI[p.imgs[idx]];if(h){im.setAttribute('data-hi',CDN+h+'?width=1200');upgrade(mi)}
th.querySelectorAll('button').forEach(function(b,i){b.setAttribute('aria-current',i===idx)})}
function rating(p){var w=Math.round(p.rate/5*100)+'%';document.getElementById('rt-i').style.width=w;document.getElementById('rv-i').style.width=w;document.getElementById('rt-v').textContent=p.rate;document.getElementById('rt-n').textContent='('+p.n+' ratings)';document.getElementById('rv-score').textContent=p.rate;document.getElementById('rv-n').textContent='Based on '+p.n+' ratings';var h='';for(var s=5;s>=1;s--){var d=p.dist[5-s];h+='<div class="bar"><span>'+s+' ★</span><i><b style="width:'+d+'%"></b></i><em>'+d+'%</em></div>'}document.getElementById('rv-bars').innerHTML=h}
function set(k){cur=k;var p=P[k];document.getElementById('t').textContent=p.name;document.getElementById('pr').textContent=fmt(p.price);document.getElementById('per').textContent=Math.round(p.price/p.cans)+' Kč per can';document.getElementById('spr').textContent=fmt(p.price);document.getElementById('sper').textContent=Math.round(p.price/p.cans)+' Kč per can';document.getElementById('blurb').textContent=p.blurb;document.title=p.title;rating(p);
sel.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.p===k)});
th.innerHTML='';p.imgs.forEach(function(n,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Photo '+(i+1));b.innerHTML='<img src="assets/'+n+'.jpg" alt="">';b.onclick=function(){show(k,i)};th.appendChild(b)});th.style.display=p.imgs.length>1?'flex':'none';show(k,0)}
sel.addEventListener('click',function(e){var b=e.target.closest('button');if(b)set(b.dataset.p)});
document.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){qty=Math.max(1,Math.min(24,qty+ +b.dataset.q));document.getElementById('q').textContent=qty}});
function addm(){add(qty,P[cur].name)}document.getElementById('addmain').onclick=addm;document.getElementById('addsticky').onclick=addm;
var u=new URLSearchParams(location.search).get('pack');set(u==='mega'?'mega':'six');
var st=document.getElementById('sticky'),mb=document.getElementById('addmain');if('IntersectionObserver' in window){new IntersectionObserver(function(en){st.classList.toggle('on',!en[0].isIntersecting&&en[0].boundingClientRect.top<0)},{threshold:0}).observe(mb)}}
})();