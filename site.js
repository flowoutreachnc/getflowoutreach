// Flow ring logo (same as Instagram and TikTok): white rays in a ring on a black circle
document.querySelectorAll('svg.sun').forEach((svg,k)=>{
  const n=35, c=100, R=99, ns='http://www.w3.org/2000/svg', id='fr'+k;
  const P=(r,a,o)=>{const x=c+Math.cos(a)*r-Math.sin(a)*o, y=c+Math.sin(a)*r+Math.cos(a)*o; return x.toFixed(2)+' '+y.toFixed(2);};
  let d='';
  for(let i=0;i<n;i++){
    const a=i/n*Math.PI*2-Math.PI/2;
    d+=`M${P(42,a,0)}L${P(76,a,2.1)}L${P(104,a,1.2)}L${P(104,a,-1.2)}L${P(76,a,-2.1)}Z`;
  }
  svg.innerHTML=`<defs><clipPath id="${id}"><circle cx="${c}" cy="${c}" r="${R}"/></clipPath></defs>`+
    `<circle cx="${c}" cy="${c}" r="${R}" fill="#000"/><path d="${d}" fill="#ececec" clip-path="url(#${id})"/>`;
});

// Hamburger menu
const burger=document.getElementById('burger');
function setMenu(open){
  document.body.classList.toggle('menu-open',open);
  burger.setAttribute('aria-expanded',open);
  burger.setAttribute('aria-label',open?'Close menu':'Open menu');
}
if(burger){
  burger.addEventListener('click',()=>setMenu(!document.body.classList.contains('menu-open')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
  window.addEventListener('resize',()=>{if(innerWidth>1080)setMenu(false)});
  // Close the menu when a link in it is tapped, so it never stays over the page
  document.querySelectorAll('#drawer a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  window.addEventListener('pageshow',()=>setMenu(false));
}

// Our calendar booking page. Leave it empty while the calendar is off.
// When a calendar link works again, paste it here and the "Pick a time" button shows up.
const FLOW_CALENDAR='https://calendar.google.com/calendar/appointments/schedules/AcZssZ0SdS5aKVClF0OBC7s775I8-Em9Qa6GlyNiSV28X-Ryr2a4uDoPQ56X6yP_rklwErSQlld8_T1F';
const FLOW_EMAIL='guy@tryflowoutreach.com';

// Stripe payment link for the 20M View Framework (starts with https://buy.stripe.com/).
// Leave it empty until the link exists. Once it is set, the Get the framework button
// goes straight to Stripe checkout instead of the request form.
const FLOW_STRIPE_FRAMEWORK='https://buy.stripe.com/28E7sMc218u5elf7114ko00';
if(/^https:\/\/buy\.stripe\.com\//.test(FLOW_STRIPE_FRAMEWORK)){document.querySelectorAll('[data-stripe="framework"]').forEach(a=>{a.href=FLOW_STRIPE_FRAMEWORK;a.dataset.stripeLive='1';a.textContent='Buy for $4.99 →';});}

// Lead forms: on getflowoutreach.com they send for real (FormSubmit emails them to Flow).
// If FormSubmit is down or slow, the visitor is never stuck: we open their email app
// with the same message filled in, and show other ways to reach us.
// Anywhere else (like a preview copy) show a note and send nothing.
const live=/(^|\.)getflowoutreach\.com$/.test(location.hostname);
document.querySelectorAll('form.lead').forEach(f=>{
  const btn=f.querySelector('button[type="submit"]');
  f.addEventListener('submit',e=>{
    e.preventDefault();
    if(!live || f.hasAttribute('data-preview')){const ok=f.querySelector('.form-ok'); if(ok) ok.hidden=false; return;}
    const v=n=>{const x=f.elements[n];return x?String(x.value||'').trim():'';};
    if(v('_honey')) return;
    const d={name:v('name'),email:v('email'),business:v('business'),phone:v('phone'),goal:v('goal'),best_time:v('best_time'),location:v('location'),message:v('message'),page:location.pathname};
    let marker='';
    try{
      const b=new TextEncoder().encode(JSON.stringify(d));let bin='';b.forEach(c=>bin+=String.fromCharCode(c));
      marker='FLOWLEAD:'+btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')+':END';
    }catch(err){}
    const base=(/call/i.test(d.goal)?'New Book a call request':(f.dataset.subject||'New request'));
    const subject=base+': '+(d.business?d.name+' ('+d.business+')':(d.name||'website'));
    const fd=new FormData(f);
    fd.set('_subject',subject); fd.set('flow_lead',marker); fd.delete('_next');
    const next=(f.elements['_next']&&f.elements['_next'].value)||'thanks.html';
    const mailBody=['Name: '+d.name,'Email: '+d.email,'Business: '+d.business,'Phone: '+d.phone,'Interested in: '+d.goal,
      d.best_time?'Best time: '+d.best_time:'',d.location?'Location: '+d.location:'','','Message:',d.message,'','(sent from '+location.hostname+d.page+')',marker].filter((x,i)=>x!==''||i>6).join('\n');
    const mailto='mailto:'+FLOW_EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(mailBody);
    const fallback=()=>{
      if(btn){btn.disabled=false;btn.textContent=btn.dataset.label||btn.textContent;}
      let box=f.querySelector('.form-fallback');
      if(!box){box=document.createElement('div');box.className='form-fallback';f.appendChild(box);}
      box.innerHTML='<b>Our form did not go through.</b> Please send it by email instead. We already filled it in for you.'+
        '<div class="ff-btns"><a class="btn" href="'+mailto.replace(/"/g,'&quot;')+'">Send by email →</a>'+
        '<a class="btn ghost" href="https://instagram.com/getflowoutreach" target="_blank" rel="noopener">DM us on Instagram</a></div>'+
        '<span>Or write to <a href="mailto:'+FLOW_EMAIL+'">'+FLOW_EMAIL+'</a></span>';
      box.hidden=false; box.scrollIntoView({behavior:'smooth',block:'center'});
      try{location.href=mailto;}catch(err){}
    };
    if(btn){btn.dataset.label=btn.dataset.label||btn.textContent;btn.disabled=true;btn.textContent='Sending…';}
    const ctl=('AbortController' in window)?new AbortController():null;
    const timer=setTimeout(()=>{if(ctl) ctl.abort();},12000);
    fetch('https://formsubmit.co/ajax/'+FLOW_EMAIL,{method:'POST',body:fd,headers:{'Accept':'application/json'},signal:ctl?ctl.signal:undefined})
      .then(r=>r.json().catch(()=>({})).then(j=>{clearTimeout(timer); if(r.ok && String(j.success)==='true'){location.href=next;} else fallback();}))
      .catch(()=>{clearTimeout(timer);fallback();});
  });
});

// Book a call page: pre-pick "Book a call" when someone came from a Book a call button,
// and show the calendar button only when FLOW_CALENDAR is set.
(function(){
  const goal=document.getElementById('f-goal');
  if(goal && /[?&]call=1/.test(location.search)){
    for(const o of goal.options){ if(/call/i.test(o.text)){ goal.value=o.value||o.text; break; } }
  }
  document.querySelectorAll('[data-calendar]').forEach(a=>{
    if(FLOW_CALENDAR){a.href=FLOW_CALENDAR;a.target='_blank';a.rel='noopener';a.hidden=false;} else a.hidden=true;
  });
  document.querySelectorAll('[data-calendar-text]').forEach(t=>{ t.hidden=!FLOW_CALENDAR; });
  document.querySelectorAll('[data-no-calendar]').forEach(a=>{
    if(FLOW_CALENDAR){a.hidden=true;return;}
    a.addEventListener('click',()=>{ if(goal){ for(const o of goal.options){ if(/call/i.test(o.text)){ goal.value=o.value||o.text; break; } } } });
  });
})();

// Reel tiles still waiting for a link do nothing when tapped
document.querySelectorAll('a[data-reel="add-link"]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));

/* Flow HQ demo: tick the open to-dos, then reset */
(function(){
  const card=document.querySelector('.hqcard'); if(!card) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rows=[...card.querySelectorAll('.hqrow.t1,.hqrow.t2')], n=card.querySelector('.hqn');
  let step=0;
  setInterval(()=>{
    step=(step+1)%4;
    rows.forEach((r,i)=>r.classList.toggle('done', step>i && step<3));
    n.textContent=3+rows.filter(r=>r.classList.contains('done')).length;
  },1500);
})();

/* Flow helper: a small guide in the corner that asks what you need and sends you to the right place */
(function(){
  if(document.getElementById('fh')) return;
  const CAL=FLOW_CALENDAR||'book-a-call.html?call=1#lead';
  const steps={
    start:{q:"Hey! I'm the Flow helper. What do you need help with?",a:[['More views and followers','content'],['A new website or app','build'],['More customers and leads','outreach'],['Free tips to go viral','free'],['Just want to talk','talk']]},
    content:{q:"We film, edit and post content for you. Our own pages have 20M+ views. Want to talk about your brand?",a:[['Book a call',CAL],['See our videos','index.html#work'],['Join the waitlist','book-a-call.html']]},
    build:{q:"We build websites, apps and systems that turn views into customers. Like the Salt n Cocoa site.",a:[['Book a call',CAL],['See our websites','index.html#websites'],['Join the waitlist','book-a-call.html']]},
    outreach:{q:"We reach out to the right people for you and follow up, so new customers keep coming in.",a:[['Book a call',CAL],['How outreach works','outreach.html'],['Join the waitlist','book-a-call.html']]},
    free:{q:"Start with the free Viral Kit: 50 hooks and a checklist. Want the full playbook too?",a:[['Get the free kit','shop.html#viral-kit'],['See the shop','shop.html'],['Talk to us','talk']]},
    talk:{q:"We only take a few brands at a time, so the fastest way is a quick call with Guy or Ilyas.",a:[['Book a call',CAL],['Email us','mailto:guy@tryflowoutreach.com'],['Join the waitlist','book-a-call.html']]}
  };
  const w=document.createElement('div'); w.id='fh';
  w.innerHTML='<div class="fh-panel" role="dialog" aria-label="Flow helper" hidden><div class="fh-head"><b>Flow helper</b><button type="button" class="fh-x" aria-label="Close">×</button></div><div class="fh-body"></div></div><button type="button" class="fh-btn" aria-expanded="false">Need help? <span>Ask Flow</span></button>';
  document.body.appendChild(w);
  const panel=w.querySelector('.fh-panel'), body=w.querySelector('.fh-body'), btn=w.querySelector('.fh-btn');
  function say(t,me){const p=document.createElement('p');p.className=me?'fh-me':'fh-bot';p.textContent=t;body.appendChild(p);}
  function show(k){
    const s=steps[k]; say(s.q);
    const row=document.createElement('div'); row.className='fh-opts';
    s.a.forEach(([label,go])=>{
      const el=document.createElement(steps[go]?'button':'a');
      el.textContent=label;
      if(steps[go]){el.type='button';el.onclick=()=>{row.remove();say(label,1);show(go);};}
      else{el.href=go; if(/^https?:/.test(go)){el.target='_blank';el.rel='noopener';}}
      row.appendChild(el);
    });
    if(k!=='start'){const b=document.createElement('button');b.type='button';b.className='fh-back';b.textContent='Start over';b.onclick=()=>{body.innerHTML='';show('start');};row.appendChild(b);}
    body.appendChild(row); body.scrollTop=body.scrollHeight;
  }
  function open(o){panel.hidden=!o;btn.setAttribute('aria-expanded',o);if(o&&!body.children.length)show('start');}
  btn.onclick=()=>open(panel.hidden);
  w.querySelector('.fh-x').onclick=()=>open(false);
  // Say hi once per visit after a little while
  try{ if(!sessionStorage.getItem('fhSeen')){ setTimeout(()=>{ if(panel.hidden && !document.body.classList.contains('menu-open')){ btn.classList.add('fh-wave'); } sessionStorage.setItem('fhSeen','1'); },8000);} }catch(e){}
})();
