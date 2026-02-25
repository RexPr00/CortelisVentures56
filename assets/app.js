
const q=(s,c=document)=>c.querySelector(s),qa=(s,c=document)=>[...c.querySelectorAll(s)];
qa('.lang-wrap').forEach(w=>{const b=q('.lang-btn',w);b?.addEventListener('click',()=>w.classList.toggle('open'));});
document.addEventListener('click',e=>{if(!e.target.closest('.lang-wrap')) qa('.lang-wrap').forEach(w=>w.classList.remove('open'));});
const drawer=q('.mobile-drawer'),burger=q('.burger'),back=q('.backdrop');let lastFocus=null;
function trap(e){if(e.key==='Escape')closeDrawer();if(e.key!=='Tab'||!drawer.classList.contains('open'))return;const f=qa('button,a,input',drawer).filter(el=>!el.disabled);if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
function openDrawer(){lastFocus=document.activeElement;drawer.classList.add('open');back.classList.add('show');document.body.classList.add('lock');burger.setAttribute('aria-expanded','true');drawer.setAttribute('aria-hidden','false');q('button,a',drawer)?.focus();}
function closeDrawer(){drawer.classList.remove('open');back.classList.remove('show');document.body.classList.remove('lock');burger?.setAttribute('aria-expanded','false');drawer.setAttribute('aria-hidden','true');lastFocus?.focus();}
burger?.addEventListener('click',openDrawer);q('.close-drawer')?.addEventListener('click',closeDrawer);back?.addEventListener('click',closeDrawer);document.addEventListener('keydown',trap);
const modal=q('.modal'),openP=q('[data-open-privacy]'),closeP=q('[data-close-privacy]'),x=q('.modal-x');
function openModal(e){e.preventDefault();modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('lock');x.focus();}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('lock');}
openP?.addEventListener('click',openModal);closeP?.addEventListener('click',closeModal);x?.addEventListener('click',closeModal);modal?.addEventListener('click',e=>{if(e.target===modal)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal?.classList.contains('open'))closeModal();});
qa('.faq-item').forEach(it=>it.addEventListener('toggle',()=>{if(!it.open)return;qa('.faq-item').forEach(o=>{if(o!==it)o.open=false;});}));
const calc=q('.calculator');
if(calc){let amount=10000;const months=q('.months',calc),pill=q('.months-pill',calc),locale=document.body.dataset.locale||'en',currency=document.body.dataset.currency||'USD';
function fmt(v){return new Intl.NumberFormat(locale,{style:'currency',currency: currency==='€'?'EUR':currency==='¥'?'JPY':currency==='₺'?'TRY':'USD',maximumFractionDigits:0}).format(v);} 
function update(){const m=Number(months.value),low=amount*Math.pow(1.08,m),base=amount*Math.pow(1.115,m),high=amount*Math.pow(1.15,m);pill.textContent=`${m} ${pill.textContent.split(' ').slice(1).join(' ')||'months'}`;q('[data-proj="low"]',calc).textContent=fmt(low);q('[data-proj="base"]',calc).textContent=fmt(base);q('[data-proj="high"]',calc).textContent=fmt(high);} 
qa('.seg',calc).forEach(b=>b.addEventListener('click',()=>{qa('.seg',calc).forEach(s=>s.classList.remove('active'));b.classList.add('active');amount=Number(b.dataset.amount);update();}));months.addEventListener('input',update);update();}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.15});qa('section').forEach(s=>{s.classList.add('reveal');io.observe(s);});
