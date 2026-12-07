(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function chips(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var SYS='uk',N=6,RG={uk:[2,14,.5],eu:[34,49,1],usw:[4,13,.5],usm:[3,15,.5]},OFF={uk:0,eu:33,usw:2,usm:1};
var BANDS=[[2,3.5,'XS','2 to 3.5','34 to 36','4 to 5.5'],[4,7,'S / M','4 to 7','37 to 41','6 to 9'],[7.5,11,'L','7.5 to 11','41 to 45','8 to 12'],[11.5,14,'XL','11.5 to 14','46 to 49','12 to 15']];
function sz(){var uk=SYS==='uk'?N:SYS==='eu'?(N-33)/1.27+0:SYS==='usw'?N-2:N-1;if(SYS==='eu')uk=Math.round((N-33.5)/1.27*2)/2;$('sz-nv').textContent=N;var b=BANDS[0];for(var i=0;i<BANDS.length;i++)if(uk>=BANDS[i][0]-.25)b=BANDS[i];
 $('sz-k').textContent=b[2]==='XS'?'small':b[2]==='XL'?'extra large':b[2]==='L'?'large':'medium';$('sz-o').innerHTML='<span>'+b[2]+'<small>sock size</small></span><span>UK '+b[3]+'<small>shoe band</small></span><span>EU '+b[4]+'<small>shoe band</small></span>';
 $('sz-ft').style.transform='scale('+(0.75+(uk-2)/12*0.35)+')';var edge=Math.abs(uk-b[1])<=.5||Math.abs(uk-b[0])<=.25;$('sz-x').textContent=edge?'You are at the edge of a band: choose the larger size for thick or wool socks, the smaller for thin stretchy ones.':'You sit comfortably in this band, so most socks in this size will fit well.';}
if($('sz-o')){[].slice.call(document.querySelectorAll('#sz-s button')).forEach(function(b){b.addEventListener('click',function(){SYS=b.dataset.v;[].slice.call(document.querySelectorAll('#sz-s button')).forEach(function(x){x.classList.toggle('on',x===b);});var r=RG[SYS],el=$('sz-n');el.min=r[0];el.max=r[1];el.step=r[2];N=SYS==='eu'?39:SYS==='usw'?8:SYS==='usm'?9:6;el.value=N;sz();});});$('sz-n').addEventListener('input',function(){N=+this.value;sz();});sz();}
var A='office',W='m',FB={office:{h:['Bamboo viscose','linear-gradient(90deg,#B6E3C6,#E8F6EC)',1],m:['Cotton blend','linear-gradient(90deg,#F6E7D2,#FFF8EC)',2],c:['Fine merino wool','linear-gradient(90deg,#D9C7B0,#EFE2D0)',2]},run:{h:['Polyester and nylon mesh','linear-gradient(90deg,#3EC1B5,#9BE3DC)',1],m:['Synthetic blend with light cushion','linear-gradient(90deg,#3EC1B5,#FF8DB0)',2],c:['Merino blend running sock','linear-gradient(90deg,#9B8BD8,#C9BFF0)',3]},
 hike:{h:['Lightweight merino','linear-gradient(90deg,#C9B79C,#EBDDC8)',2],m:['Merino with cushioned sole','linear-gradient(90deg,#A88F6E,#D9C7B0)',4],c:['Heavy merino wool','linear-gradient(90deg,#7E6A55,#B69F84)',5]},lounge:{h:['Soft cotton','linear-gradient(90deg,#FFD23F,#FFF0B3)',1],m:['Brushed cotton','linear-gradient(90deg,#FFB86B,#FFE0B8)',3],c:['Chunky wool knit','linear-gradient(90deg,#FF5D8F,#FFC3D5)',5]},
 sleep:{h:['Thin bamboo','linear-gradient(90deg,#CDE8F6,#EEF7FC)',1],m:['Soft cotton','linear-gradient(90deg,#DCD4F5,#F2EEFC)',2],c:['Cashmere-feel knit','linear-gradient(90deg,#B9A8E8,#E2DAF7)',4]},travel:{h:['Light compression blend','linear-gradient(90deg,#2E2A5A,#6D66B0)',2],m:['Compression with cotton','linear-gradient(90deg,#2E2A5A,#8A84C8)',2],c:['Merino compression','linear-gradient(90deg,#2E2A5A,#9B8BD8)',3]}};
var FEAT={office:['Smooth toe seam for dress shoes','Reinforced heel and toe'],run:['Arch support band','Mesh vents for airflow','Seamless toe to prevent blisters'],hike:['Padded heel and ball of foot','Crew or mid-calf height above the boot'],lounge:['Loose cuff that will not mark','Grippy sole dots on smooth floors'],sleep:['No-pressure cuff','Choose a size up for comfort'],travel:['Graduated compression for circulation','Knee-high length']};
function fb(){var f=FB[A][W];$('fb-sw').style.background=f[1];$('fb-t').textContent=f[0];[].slice.call(document.querySelectorAll('.sk-thick i')).forEach(function(i,k){i.classList.toggle('on',k<f[2]);});$('fb-k').textContent=['','Thin','Light cushion','Medium cushion','Thick cushion','Extra thick'][f[2]]+' thickness';
 $('fb-l').innerHTML=FEAT[A].map(function(x){return '<li>'+x+'</li>';}).join('')+(W==='h'?'<li>Breathable, quick-drying fibres keep feet fresh</li>':W==='c'?'<li>Wool holds warmth even when slightly damp</li>':'');}
if($('fb-t')){chips('fb-a',function(v){A=v;},fb);chips('fb-w',function(v){W=v;},fb);fb();}
})();
