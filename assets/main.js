/* مجمع الخالدية الطبي – shared site script */
{
const WA='966579772770';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const ic=(n,cls='i')=>`<svg class="${cls}" viewBox="0 0 24 24"><use href="#${n}"/></svg>`;
const dataEl=$('deps-data');
const deps=dataEl?JSON.parse(dataEl.textContent):[];
const track=(ev,data)=>{try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev},data))}catch(_){}};

/* date min = today */
if($('bDate')){const t=new Date(),z=n=>String(n).padStart(2,'0');$('bDate').min=`${t.getFullYear()}-${z(t.getMonth()+1)}-${z(t.getDate())}`}
if($('yr'))$('yr').textContent=new Date().getFullYear();

/* home: departments list band */
let cur=0,timer;
const show=i=>{cur=i;const x=deps[i];
 $('act').innerHTML=`<div class="top"><span class="ic">${ic(x.ic)}</span><h3>${esc(x.n)}</h3></div><p>${esc(x.d)}</p><div class="chips">${x.l.map(c=>`<span>${esc(c)}</span>`).join('')}</div><div class="acts2"><a class="pillbtn p-white" href="${wa('السلام عليكم، أريد حجز موعد في '+x.n)}" target="_blank" rel="noopener">احجز الآن</a><a class="pillbtn p-glass" href="${esc(x.url)}">تفاصيل القسم ${ic('arrow')}</a></div>`;
 document.querySelectorAll('.vlist button').forEach((b,j)=>b.classList.toggle('on',j===i));
};
if($('vlist')&&deps.length){
 $('vlist').innerHTML=deps.map((x,i)=>`<li><button type="button" data-i="${i}">${esc(x.sn)}</button></li>`).join('');
 $('vlist').addEventListener('click',e=>{const b=e.target.closest('button');if(b){clearInterval(timer);show(+b.dataset.i)}});
 show(0);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show((cur+1)%deps.length),4500);
}

/* home: doctor illustration */
const person=(x,o)=>{const coat=o.scrub?'#8fbfe6':'#ffffff',shirt=o.scrub?'#6aa6d8':'#d4e6f6';
 const hairBack=o.long?`<path d="M-36 98 Q-44 46 0 44 Q44 46 36 98 L40 168 Q18 160 22 112 L-22 112 Q-18 160 -40 168Z" fill="${o.hair}"/>`:'';
 const hairTop=o.long?`<path d="M-32 92 Q-34 52 0 50 Q34 52 32 92 Q22 68 0 66 Q-22 68 -32 92Z" fill="${o.hair}"/>`:`<path d="M-31 90 Q-34 48 0 48 Q34 48 31 90 Q28 66 4 64 Q-24 64 -31 90Z" fill="${o.hair}"/>`;
 return `<g transform="translate(${x} ${o.y||0}) scale(${o.s||1})"><ellipse cx="0" cy="298" rx="72" ry="6" fill="#1d5e9c" opacity=".12"/>${hairBack}<path d="M-74 300 V205 Q-74 150 -26 140 H26 Q74 150 74 205 V300Z" fill="${coat}" stroke="#d5e3f0" stroke-width="1.5"/><path d="M-20 140 L0 182 L20 140Z" fill="${shirt}"/>${o.scrub?'':'<path d="M-26 140 L-4 205 M26 140 L4 205" stroke="#d2e0ee" stroke-width="3" fill="none"/>'}<rect x="-10" y="116" width="20" height="28" fill="${o.skin}"/><ellipse cx="0" cy="94" rx="29" ry="35" fill="${o.skin}"/>${hairTop}${o.steth?'<path d="M-22 144 Q-34 200 -6 214 Q18 202 16 146" stroke="#22364f" stroke-width="3.2" fill="none"/><circle cx="-6" cy="220" r="7" fill="#22364f"/>':''}<rect x="-60" y="222" width="120" height="30" rx="15" fill="${coat}" stroke="#d2e0ee" stroke-width="1.5"/><circle cx="-48" cy="237" r="9" fill="${o.skin}"/><circle cx="48" cy="237" r="9" fill="${o.skin}"/></g>`;};
if($('team'))$('team').innerHTML=
 person(120,{skin:'#e9b998',hair:'#3a2a22',long:1,scrub:1,y:14,s:.92})+
 person(520,{skin:'#f1c8a8',hair:'#c89a5c',long:1,y:10,s:.94,steth:1})+
 person(250,{skin:'#d9a27f',hair:'#2a211c',long:1,y:4,s:.97})+
 person(385,{skin:'#e2ad8a',hair:'#2b2420',steth:1});

/* hero + why illustrations */
if($('heroDocs'))$('heroDocs').innerHTML=
 person(318,{skin:'#f1c8a8',hair:'#3a2a22',long:1,scrub:1,y:88,s:1.04})+
 person(190,{skin:'#e2ad8a',hair:'#2b2420',steth:1,y:40,s:1.2});
if($('whyDoc'))$('whyDoc').innerHTML=person(0,{skin:'#e9b998',hair:'#2a211c',long:1,scrub:1});

/* home: about building windows */
if($('wins')){let w='';for(let r=0;r<4;r++)for(let c=0;c<5;c++)w+=`<rect x="${176+c*44}" y="${80+r*38}" width="32" height="26" rx="4"/>`;
 for(let r=0;r<3;r++)for(let c=0;c<2;c++)w+=`<rect x="${84+c*40}" y="${130+r*38}" width="28" height="24" rx="4" opacity=".5"/>`;
 $('wins').innerHTML=w;}

/* dropdowns (click) + mobile drawer */
const btns=[...document.querySelectorAll('button.nl[aria-controls]')];
const closeAll=ex=>btns.forEach(b=>{if(b!==ex){b.setAttribute('aria-expanded','false');$(b.getAttribute('aria-controls')).classList.remove('open')}});
btns.forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const o=b.getAttribute('aria-expanded')==='true';closeAll(b);b.setAttribute('aria-expanded',String(!o));$(b.getAttribute('aria-controls')).classList.toggle('open',!o)}));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))closeAll()});
const drawer=$('drawer'),scrim=$('scrim');
const openD=()=>{drawer.classList.add('show');scrim.classList.add('show')};
const closeD=()=>{drawer.classList.remove('show');scrim.classList.remove('show')};
$('dopen').addEventListener('click',openD);$('dclose').addEventListener('click',closeD);scrim.addEventListener('click',closeD);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();closeD()}});
document.addEventListener('click',e=>{if(e.target.closest('nav a'))closeD()});

/* header shadow + reveal */
const hdr=$('hdr');
const onScroll=()=>{hdr.classList.toggle('solid',scrollY>60)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const revObs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');revObs.unobserve(en.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revObs.observe(el));

/* GTM events: phone / whatsapp clicks */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.dataset.nt)return;const h=a.getAttribute('href');
 const where=a.closest('.fab')?'floating':a.closest('header')?'header':a.closest('section,footer')?.id||'page';
 const page=document.body.dataset.page||'home';
 if(h.startsWith('tel:'))track('phone_click',{click_location:where,page_section:page});
 else if(h.includes('wa.me'))track('whatsapp_click',{click_location:where,page_section:page});},true);

/* booking -> WhatsApp */
if($('booking'))$('booking').addEventListener('submit',e=>{e.preventDefault();
 const p=$('bPhone').value.replace(/\s/g,'');
 if(!$('bDep').value){$('bMsg').style.color='#e2574c';$('bMsg').textContent='من فضلك اختر القسم أولًا';$('bDep').focus();return}
 if(!/^(05\d{8}|\+?9665\d{8})$/.test(p)){$('bMsg').style.color='#e2574c';$('bMsg').textContent='من فضلك اكتب رقم جوال صحيح يبدأ بـ 05';$('bPhone').focus();return}
 const msg=`السلام عليكم، أرغب بحجز موعد في مجمع الخالدية الطبي\nالقسم: ${$('bDep').value}`+($('bDate').value?`\nالتاريخ: ${$('bDate').value}`:'')+`\nرقم الجوال: ${p}`;
 track('booking_submit',{department:$('bDep').value});
 const a=document.createElement('a');a.dataset.nt=1;a.href=wa(msg);a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
 $('bMsg').style.color='';$('bMsg').textContent='تم تجهيز رسالة الحجز في واتساب — اضغط إرسال هناك لتأكيد موعدك.';
});
}
