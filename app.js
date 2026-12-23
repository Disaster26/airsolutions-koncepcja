(function(){
var d=document,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return [].slice.call((e||d).querySelectorAll(s))};
// menu na telefonie
var b=q('.burger'),m=q('.menu');
var y0=0;
function menu(o){m.classList.toggle('on',o);y0=scrollY;b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')}
if(b){b.onclick=function(){menu(!m.classList.contains('on'))};
d.addEventListener('click',function(e){if(m.classList.contains('on')&&(!e.target.closest('.menu,.burger')||e.target.closest('.menu a')))menu(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('on')){menu(false);b.focus()}});
addEventListener('scroll',function(){if(m.classList.contains('on')&&Math.abs(scrollY-y0)>40)menu(false)},{passive:true});
matchMedia('(min-width:1024px)').addEventListener('change',function(){menu(false)})}
// stacja: numery na zdjęciu i lista
var t=q('.tor');
if(t){var ls=qa('.lista details'),pk=qa('.pk'),st=qa('.strz button'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,akt=1;
var pokaz=function(n,p){akt=n;pk.forEach(function(x){x.classList.toggle('on',+x.dataset.n===n)});st[0].disabled=n===1;st[1].disabled=n===ls.length;
if(p){var a=pk.filter(function(x){return +x.dataset.n===n}),s=0;a.forEach(function(x){s+=x.offsetLeft+x.offsetWidth/2});t.scrollTo({left:s/a.length-t.clientWidth/2,behavior:rm?'auto':'smooth'})}};
var wyb=function(n,p){ls.forEach(function(x){x.open=+x.dataset.n===n});pokaz(n,p)};
ls.forEach(function(x){var n=+x.dataset.n,s=q('summary',x);s.addEventListener('click',function(e){e.preventDefault();if(n===akt&&x.open&&innerWidth<1024)x.open=false;else wyb(n,true)});
s.addEventListener('mouseenter',function(){pk.forEach(function(z){z.classList.toggle('hov',+z.dataset.n===n)})});s.addEventListener('mouseleave',function(){pk.forEach(function(z){z.classList.remove('hov')})})});
pk.forEach(function(x){var n=+x.dataset.n;x.onclick=function(){wyb(n,false)};x.addEventListener('mouseenter',function(){ls[n-1].classList.add('hov')});x.addEventListener('mouseleave',function(){ls[n-1].classList.remove('hov')})});
st.forEach(function(x,i){x.onclick=function(){wyb(Math.min(ls.length,Math.max(1,akt+(i?1:-1))),true)}});
pokaz(1,false);
// przeciąganie myszą
t.classList.add('lap');var x0=null,s0=0,r=false;
t.addEventListener('pointerdown',function(e){r=false;if(e.pointerType!=='mouse'||e.button)return;x0=e.clientX;s0=t.scrollLeft});
addEventListener('pointermove',function(e){if(x0===null)return;if(Math.abs(e.clientX-x0)>5){r=true;t.classList.add('ciag')}if(r)t.scrollLeft=s0-(e.clientX-x0)});
addEventListener('pointerup',function(){x0=null;t.classList.remove('ciag')});
t.addEventListener('click',function(e){if(r){e.preventDefault();e.stopPropagation();r=false}},true);t.addEventListener('dragstart',function(e){e.preventDefault()})}
// podpowiedź przesuwania przy tabelach szerszych niż ekran
function tab(){var z=qa('.tw').map(function(x){return x.scrollWidth>x.clientWidth+4});qa('.palec').forEach(function(p,i){p.classList.toggle('on',z[i])})}
if(q('.tw')){requestAnimationFrame(function(){requestAnimationFrame(tab)});addEventListener('resize',tab)}
// spis treści karty
var sp=qa('.spis a');
if(sp.length&&window.IntersectionObserver){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)sp.forEach(function(a){var o=a.hash==='#'+e.target.id;a.classList.toggle('tu',o);if(o){var c=a.parentNode;c.scrollLeft=a.offsetLeft-c.offsetLeft-16}})})},{rootMargin:'-30% 0px -65% 0px'});sp.forEach(function(a){io.observe(q(a.hash))})}
// wyszukiwarka symboli
var f=q('#szukaj'),D=window.AAF;
if(f&&D){var inp=q('input',f),out=q('.wynik'),K=Object.keys(D.k);
var nor=function(s){return s.toUpperCase().replace(/²/g,'2').replace(/[^A-Z0-9]/g,'')},sup=function(k){return k.replace(/^(A|H|MS)2$/,'$1²')},esc=function(s){return s.replace(/[&<>"]/g,function(c){return '&#'+c.charCodeAt(0)+';'})};
var poz=function(kod,k){return '<li><b>'+kod+' '+sup(k)+'</b><span>'+D.k[k]+'</span></li>'};
var pas=function(kod,k){return D.o.filter(function(o){return o[3]===kod&&(!k||o[4].indexOf(k)>=0)})};
var ob=function(a){return a.map(function(o){return o[0]}).join(', ')};
var szukaj=function(s){var n=nor(s),h='';if(!n){out.innerHTML='<p>Wpisz symbol wkładu albo obudowy.</p>';return}
var o=D.o.filter(function(x){return n===nor(x[0])||n===nor(x[0]).slice(3)})[0];
if(o)h='<h3>Obudowa '+o[0]+'</h3><p>Przyłącze '+o[1]+' cala, przepływ '+o[2]+' Nm³/h przy 7 bar(g). Pasujące wkłady:</p><ul>'+o[4].map(function(k){return poz(o[3],k)}).join('')+'</ul>';
else{var z=n.match(/^0?(\d{4,5})([A-Z]+2?)?$/);if(z){var a=pas(z[1]);if(a.length){var g=K.filter(function(k){return a.some(function(x){return x[4].indexOf(k)>=0})}),k=z[2];
if(k&&g.indexOf(k)>=0){var p=pas(z[1],k);h='<h3>Wkład '+z[1]+' '+sup(k)+'</h3><p>'+D.k[k].charAt(0).toUpperCase()+D.k[k].slice(1)+'. Pasuje do obudowy: <strong>'+ob(p)+'</strong>.</p><p style="margin-top:1rem">Inne wkłady w tym rozmiarze:</p><ul>'+g.filter(function(x){return x!==k}).map(function(x){return poz(z[1],x)}).join('')+'</ul>'}
else if(!k)h='<h3>Wkłady w rozmiarze '+z[1]+'</h3><p>Pasują do obudowy: <strong>'+ob(a)+'</strong>.</p><ul>'+g.map(function(x){return poz(z[1],x)}).join('')+'</ul>'}}}
out.innerHTML=h||'<h3>Brak symbolu „'+esc(s.trim())+'” w przykładzie</h3><p>Pokaz zawiera tylko obudowy i wkłady serii AAF, np. 6050 XM albo AAF 0106.</p>'};
f.onsubmit=function(e){e.preventDefault();szukaj(inp.value)};
inp.addEventListener('input',function(){if(nor(inp.value).length>3)szukaj(inp.value)});
qa('.przyk button').forEach(function(p){p.onclick=function(){inp.value=p.textContent;szukaj(inp.value)}});
var u=new URLSearchParams(location.search).get('wklad');inp.value=u||'6050 XM';szukaj(inp.value)}
})();
