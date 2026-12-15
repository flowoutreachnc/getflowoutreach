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

// Tap-to-call. Shown in the header and footer. Leave empty to hide the Call button.
const FLOW_PHONE = '(919) 932-0644';

// Flow HQ CRM. Disabled while this is empty.
// When set to a URL, each lead submission is also POSTed as JSON.
// This call fails silently and never blocks the FormSubmit email.
const FLOW_HQ_LEADS_ENDPOINT = '';

// Free Viral Kit video. Paste a YouTube embed URL to replace the coming-soon placeholder.
// Example: https://www.youtube.com/embed/VIDEO_ID
const FLOW_KIT_VIDEO = '';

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
    if(FLOW_HQ_LEADS_ENDPOINT){
      try{
        fetch(FLOW_HQ_LEADS_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),keepalive:true}).catch(function(){});
      }catch(err){}
    }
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

// Header, menu and footer "Book a call" opens the same free 30-min calendar.
document.querySelectorAll('[data-book]').forEach(a=>{
  if(FLOW_CALENDAR){a.href=FLOW_CALENDAR;a.target='_blank';a.rel='noopener';}
  else{a.href='book-a-call.html?call=1#lead';a.removeAttribute('target');}
});

// Call button stays hidden until FLOW_PHONE is set. A 10-digit US number becomes tel:+1...
(function(){
  const raw=String(FLOW_PHONE||'').trim();
  document.querySelectorAll('[data-phone]').forEach(a=>{
    if(!raw){a.hidden=true;return;}
    let digits=raw.replace(/[^\d]/g,'');
    if(digits.length===10) digits='+1'+digits;
    else if(digits.length===11 && digits.charAt(0)==='1') digits='+'+digits;
    else if(raw.charAt(0)==='+') digits='+'+digits;
    a.href='tel:'+digits;
    a.hidden=false;
    a.setAttribute('aria-label','Call '+raw);
  });
})();

// Viral Kit video: empty FLOW_KIT_VIDEO keeps the coming-soon placeholder.
(function(){
  const raw=String(FLOW_KIT_VIDEO||'').trim();
  const ok=/^https:\/\/(www\.)?youtube(-nocookie)?\.com\/embed\/[A-Za-z0-9_-]{6,}(\?[^\s]*)?$/.test(raw);
  document.querySelectorAll('[data-kit-video]').forEach(slot=>{
    if(!ok) return;
    const frame=document.createElement('iframe');
    frame.src=raw;
    frame.title='How to get a viral video and grow your presence';
    frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen=true;
    frame.loading='lazy';
    frame.referrerPolicy='strict-origin-when-cross-origin';
    const soon=slot.querySelector('.video-soon');
    if(soon) soon.hidden=true;
    slot.appendChild(frame);
  });
  if(!ok) return;
  document.querySelectorAll('[data-kit-soon]').forEach(el=>{
    el.textContent='';
    el.append('Free video: ');
    const link=document.createElement('a');
    link.href='viral-kit.html#free-video';
    link.textContent='How to get a viral video and grow your presence';
    el.append(link);
    el.append('.');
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

/* Flow helper: answers the common questions, then ends at the free call */
(function(){
  if(document.getElementById('fh')) return;
  const CAL=FLOW_CALENDAR||'book-a-call.html?call=1#lead';
  const BOOK=['Book a free call',CAL];
  const steps={
    start:{q:"Hey. Flow helps local businesses with two things. First, organic leads. Then, better systems. What do you want to know?",a:[['What Flow does','what'],['Build, Content, Outreach','services'],['The free call','call'],['The Kit and Framework','products'],BOOK]},
    what:{q:"Organic leads come first: content and outreach that get you found. Then websites, booking and follow-up, so every lead gets an answer. We only take a few brands at a time, from Raleigh. The next step is a free 30-minute call.",a:[['Build, Content, Outreach','services'],['The free call','call'],BOOK]},
    services:{q:"Content and Outreach bring the organic leads. Build is the systems side: websites, apps, booking and follow-up. Guy leads Build. Ilyas leads Content. Outreach is done for you. You can start with one, or we can run all three.",a:[['Build','build'],['Content','content'],['Outreach','outreach'],BOOK]},
    build:{q:"Build is websites, apps, booking and follow-up, so a lead doesn't sit there. Guy leads it. Like the Salt n Cocoa site. A free call is how we see what you actually need.",a:[['See Build','build.html'],BOOK]},
    content:{q:"Content is us coming to your business, then shooting, editing and posting so people stop and watch. Ilyas leads it. Our own pages have 20M+ views. A free call is how we plan your shoot.",a:[['See Content','content.html'],BOOK]},
    outreach:{q:"Outreach is us reaching the people most likely to buy, then following up so new customers keep coming in. It's done for you. A free call is how we map who to contact.",a:[['See Outreach','outreach.html'],BOOK]},
    call:{q:"The call is 30 minutes, free, on Google Meet. We start with organic leads, then the systems that would help. You leave with clear next steps. No pressure, and we only take a few brands at a time.",a:[['Email us','mailto:guy@tryflowoutreach.com'],BOOK]},
    products:{q:"The Viral Kit is free: 50 hooks and a checklist. The 20M View Framework is $4.99, the playbook behind 20M+ views on our own pages. A free video, How to get a viral video and grow your presence, is coming soon. When you want a hand with it, book a free call.",a:[['Get the free Kit','shop.html#viral-kit'],['See the Framework','shop.html#framework'],BOOK]}
  };
  const w=document.createElement('div'); w.id='fh';
  w.innerHTML='<div class="fh-panel" role="dialog" aria-label="Flow helper" hidden><div class="fh-head"><b>Flow helper</b><button type="button" class="fh-x" aria-label="Close">×</button></div><div class="fh-body"></div></div><button type="button" class="fh-btn" aria-expanded="false">Need help? <span>Ask Flow</span></button>';
  document.body.appendChild(w);
  const panel=w.querySelector('.fh-panel'), body=w.querySelector('.fh-body'), btn=w.querySelector('.fh-btn');
  function say(t,me){const p=document.createElement('p');p.className=me?'fh-me':'fh-bot';p.textContent=t;body.appendChild(p);}
  function show(k){
    const s=steps[k]; say(s.q);
    const row=document.createElement('div'); row.className='fh-opts';
    if(k!=='start'){const b=document.createElement('button');b.type='button';b.className='fh-back';b.textContent='Start over';b.onclick=()=>{body.innerHTML='';show('start');};row.appendChild(b);}
    s.a.forEach(([label,go])=>{
      const el=document.createElement(steps[go]?'button':'a');
      el.textContent=label;
      if(steps[go]){el.type='button';el.onclick=()=>{row.remove();say(label,1);show(go);};}
      else{el.href=go; if(/^https?:/.test(go)){el.target='_blank';el.rel='noopener';}}
      row.appendChild(el);
    });
    body.appendChild(row); body.scrollTop=body.scrollHeight;
  }
  function open(o){panel.hidden=!o;btn.setAttribute('aria-expanded',o);if(o&&!body.children.length)show('start');}
  function place(){
    const spot=document.querySelector('.book-page .book-now');
    const narrow=matchMedia('(max-width:760px)').matches;
    if(spot && narrow){spot.after(w);w.classList.add('fh-inline');}
    else{document.body.appendChild(w);w.classList.remove('fh-inline');}
  }
  place();
  window.addEventListener('resize',place);
  btn.onclick=()=>open(panel.hidden);
  w.querySelector('.fh-x').onclick=()=>open(false);
  // Say hi once per visit after a little while
  try{ if(!sessionStorage.getItem('fhSeen')){ setTimeout(()=>{ if(panel.hidden && !document.body.classList.contains('menu-open')){ btn.classList.add('fh-wave'); } sessionStorage.setItem('fhSeen','1'); },8000);} }catch(e){}
})();
