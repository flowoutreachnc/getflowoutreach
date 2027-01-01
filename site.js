// FOUNDING DEALER SPOTS OPEN. Change this number when a founding spot is taken.
// 5 shows "5 of 5 founding spots open". 4 shows "4 of 5 founding spots open".
// Keep it between 0 and 5. Banner, pop-up, homepage, and the offer page all read this.
const FLOW_DEALER_SPOTS_OPEN = 5;
const FLOW_DEALER_SPOTS_TOTAL = 5;

// DEALER PAYMENT LINK. Used by "Pay deposit & lock it in" on /dealers/founding/.
const FLOW_DEALER_PAYMENT_LINK = 'https://buy.stripe.com/3cI8wQaXXcKl1yt2KL4ko01';

// DEALER ASSISTANT BACKEND. Leave empty to use the built-in FAQ on /dealers.
// Later: paste an endpoint that accepts {question} and returns {answer}.
const FLOW_DEALER_ASSISTANT_ENDPOINT = '';
const FLOW_DEALER_DEADLINE = '5 independent dealerships in North Carolina. Founding pricing ends January 31, 2027, or when all 5 spots fill.';
const FLOW_DEALER_PITCH_DEADLINE = 'Only 5 founding dealer spots in North Carolina.';

// DEALER DEMO WALKTHROUGH VIDEO. Paste one link, then save.
// YouTube: https://www.youtube.com/watch?v=VIDEO_ID
// Vimeo: https://vimeo.com/VIDEO_ID
// MP4: https://getflowoutreach.com/assets/lotline-walkthrough.mp4
// Leave empty to hide the video slot on the Demo section.
const FLOW_DEALER_DEMO_VIDEO = '';

// DEALER FOUNDERS VIDEO. Paste one link, then save. Same formats as above.
// Leave empty to hide the second video slot.
const FLOW_DEALER_FOUNDERS_VIDEO = '';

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
    const showConfirm=()=>{
      const fields=f.querySelector('.waitlist-fields');
      if(fields) fields.hidden=true;
      const ok=f.querySelector('.form-ok');
      if(ok){ok.hidden=false; ok.scrollIntoView({behavior:'smooth',block:'center'});}
      if(btn){btn.disabled=false;btn.textContent=btn.dataset.label||btn.textContent;}
    };
    if(!live || f.hasAttribute('data-preview')){
      if(f.dataset.lockin==='1'){ document.dispatchEvent(new CustomEvent('flow-lockin-sent')); return; }
      if(f.dataset.dealerAsk==='1'){ document.dispatchEvent(new CustomEvent('flow-dealer-ask-sent')); return; }
      if(f.dataset.waitlist==='1'){location.href=(f.elements['_next']&&f.elements['_next'].value)||'thanks/';return;}
      if(f.hasAttribute('data-confirm')){showConfirm();return;}
      const ok=f.querySelector('.form-ok'); if(ok) ok.hidden=false; return;
    }
    const v=n=>{const x=f.elements[n];return x?String(x.value||'').trim():'';};
    if(v('_honey')) return;
    const d={name:v('name'),email:v('email'),business:v('business'),phone:v('phone'),goal:v('goal'),best_time:v('best_time'),location:v('location'),message:v('message'),interest:v('interest'),source:v('source'),lot_size:v('lot_size'),heard:v('heard'),page_url:v('page_url')||location.href,utm_source:v('utm_source'),utm_medium:v('utm_medium'),utm_campaign:v('utm_campaign'),page:location.pathname};
    let marker='';
    try{
      const b=new TextEncoder().encode(JSON.stringify(d));let bin='';b.forEach(c=>bin+=String.fromCharCode(c));
      marker='FLOWLEAD:'+btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')+':END';
    }catch(err){}
    const waitlist=f.dataset.waitlist==='1';
    const lockin=f.dataset.lockin==='1';
    const dealerAsk=f.dataset.dealerAsk==='1';
    const base=lockin?'New Founding Dealer Lock-in':(dealerAsk?'New Dealer Question':(waitlist?'New Founding Dealer Waitlist':(/call/i.test(d.goal)?'New Book a call request':(f.dataset.subject||'New request'))));
    const subject=(lockin||dealerAsk||waitlist)?(base+': '+(d.business||d.name||d.email||d.phone||'dealership')):(base+': '+(d.business?d.name+' ('+d.business+')':(d.name||'website')));
    const fd=new FormData(f);
    fd.set('_subject',subject); fd.set('flow_lead',marker); fd.delete('_next');
    fd.delete('_autoresponse'); fd.delete('_cc');
    const next=(f.elements['_next']&&f.elements['_next'].value)||'thanks.html';
    const mailBody=['Name: '+d.name,'Email: '+d.email,'Business: '+d.business,'Phone: '+d.phone,'Interested in: '+d.goal,
      d.interest?'Interest: '+d.interest:'',d.source?'Source: '+d.source:'',
      d.lot_size?'Lot size: '+d.lot_size:'',d.heard?'Heard about us: '+d.heard:'',
      d.utm_source?'utm_source: '+d.utm_source:'',d.utm_medium?'utm_medium: '+d.utm_medium:'',d.utm_campaign?'utm_campaign: '+d.utm_campaign:'',
      d.best_time?'Best time: '+d.best_time:'',d.location?'Location: '+d.location:'','','Message:',d.message,'','(sent from '+(d.page_url||location.href)+')',marker].filter((x,i)=>x!==''||i>12).join('\n');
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
      .then(r=>r.json().catch(()=>({})).then(j=>{clearTimeout(timer); if(r.ok && String(j.success)==='true'){ if(lockin){ if(btn){btn.disabled=false;btn.textContent=btn.dataset.label||'Continue';} document.dispatchEvent(new CustomEvent('flow-lockin-sent')); } else if(dealerAsk){ if(btn){btn.disabled=false;btn.textContent=btn.dataset.label||'Send';} document.dispatchEvent(new CustomEvent('flow-dealer-ask-sent')); } else if(f.hasAttribute('data-confirm') && !waitlist) showConfirm(); else location.href=next; } else fallback();}))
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

// Fill waitlist tracking fields from the current URL. Empty UTMs stay blank.
(function(){
  const forms=document.querySelectorAll('form[data-waitlist="1"]');
  if(!forms.length) return;
  const q=new URLSearchParams(location.search);
  forms.forEach(form=>{
    const set=(name,val)=>{ if(form.elements[name]) form.elements[name].value=val||''; };
    set('page_url', location.href);
    set('utm_source', q.get('utm_source'));
    set('utm_medium', q.get('utm_medium'));
    set('utm_campaign', q.get('utm_campaign'));
  });
})();

// Dealer videos stay hidden until FLOW_DEALER_DEMO_VIDEO or FLOW_DEALER_FOUNDERS_VIDEO is set.
(function(){
  function embed(raw){
    const url=String(raw||'').trim();
    if(!url) return null;
    let m=url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if(m) return {type:'iframe', src:'https://www.youtube.com/embed/'+m[1]};
    m=url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if(m) return {type:'iframe', src:'https://player.vimeo.com/video/'+m[1]};
    if(/^https:\/\/\S+\.mp4(?:\?\S*)?$/.test(url) || /^\/\S+\.mp4(?:\?\S*)?$/.test(url) || /^\.\.\/\S+\.mp4(?:\?\S*)?$/.test(url)) return {type:'video', src:url};
    return null;
  }
  function mount(slot, raw, title){
    const item=embed(raw);
    if(!slot || !item) return;
    slot.hidden=false;
    if(item.type==='video'){
      const v=document.createElement('video');
      v.src=item.src; v.controls=true; v.playsInline=true; v.preload='metadata';
      slot.appendChild(v);
    }else{
      const frame=document.createElement('iframe');
      frame.src=item.src; frame.title=title;
      frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen=true; frame.loading='lazy';
      frame.referrerPolicy='strict-origin-when-cross-origin';
      slot.appendChild(frame);
    }
  }
  mount(document.querySelector('[data-dealer-video="demo"]'), FLOW_DEALER_DEMO_VIDEO, 'Lotline demo walkthrough');
  mount(document.querySelector('[data-dealer-video="founders"]'), FLOW_DEALER_FOUNDERS_VIDEO, 'Flow Outreach founders');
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

// Founding Dealer Launch: spots text, slim banner, and a one-time pop-up.
(function(){
  const open=Math.max(0,Math.min(FLOW_DEALER_SPOTS_TOTAL, Number(FLOW_DEALER_SPOTS_OPEN)||0));
  const spotsText=open+' of '+FLOW_DEALER_SPOTS_TOTAL+' left';
  const path=location.pathname.replace(/\/+$/,'') || '/';
  const onPitch=/(?:^|\/)dealers(?:\.html|\/index\.html)?$/.test(path);
  const onFounding=/(?:^|\/)dealers\/founding(?:\.html|\/index\.html)?$/.test(path);
  const onThanks=/(?:^|\/)dealers\/thanks(?:\.html|\/index\.html)?$/.test(path);
  const onOffer=onPitch||onThanks;
  const dealersRoot=(function(){
    const p=location.pathname;
    if(/\/dealers\/(?:founding|thanks)(?:\/|$)/.test(p)) return '../';
    if(/\/dealers(?:\/|$)/.test(p)) return './';
    if(/\/call(?:\/|$)/.test(p)) return '../dealers/';
    return 'dealers/';
  })();
  const offerHref=dealersRoot;
  const foundingHref=dealersRoot+'founding/';
  if(onPitch || onFounding || onThanks){
    const sticky=document.createElement('div');
    sticky.className='dealer-sticky';
    sticky.setAttribute('role','region');
    sticky.setAttribute('aria-label', onPitch?'See if your dealership qualifies':'Lock in your spot');
    const stickyCta=onPitch
      ? '<a class="btn sm" href="'+foundingHref+'">See if you qualify</a>'
      : (onFounding
        ? '<a class="btn sm" href="#offer">See the offer</a>'
        : '<a class="btn sm" data-reserve href="#lock">Lock in your spot</a>');
    sticky.innerHTML='<div class="wrap"><div class="dealer-sticky-actions"><a class="btn sm ghost" data-book href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0SdS5aKVClF0OBC7s775I8-Em9Qa6GlyNiSV28X-Ryr2a4uDoPQ56X6yP_rklwErSQlld8_T1F" target="_blank" rel="noopener">Book a live demo</a>'+stickyCta+'</div></div>';
    sticky.querySelectorAll('[data-book]').forEach(a=>{
      if(FLOW_CALENDAR){a.href=FLOW_CALENDAR;a.target='_blank';a.rel='noopener';}
    });
    document.body.appendChild(sticky);
    const hero=document.querySelector('.dealer-hero-short, .dealer-hero');
    const syncSticky=()=>{
      const past=hero?hero.getBoundingClientRect().bottom<72:window.scrollY>420;
      sticky.classList.toggle('is-on', past);
      document.body.classList.toggle('sticky-on', past);
    };
    syncSticky();
    window.addEventListener('scroll', syncSticky, {passive:true});
    window.addEventListener('resize', syncSticky);
  }
  document.querySelectorAll('[data-dealer-spots]').forEach(el=>{ el.textContent=spotsText; });
  document.querySelectorAll('[data-dealer-spots-short]').forEach(el=>{ el.textContent=open+' of '+FLOW_DEALER_SPOTS_TOTAL; });
  const pay=String(FLOW_DEALER_PAYMENT_LINK||'').trim();
  const stripe=/^https:\/\/buy\.stripe\.com\//.test(pay);
  document.querySelectorAll('[data-reserve]').forEach(a=>{
    a.href='#lock'; a.removeAttribute('target');
  });
  document.querySelectorAll('#dealer-pay-deposit, [data-pay-deposit]').forEach(payBtn=>{
    if(stripe){ payBtn.href=pay; payBtn.target='_blank'; payBtn.rel='noopener'; }
  });
  const spotEl=document.querySelector('[data-spots-animate]');
  if(spotEl && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    let n=0;
    const tick=()=>{ n+=1; spotEl.textContent=Math.min(n, open)+' of '+FLOW_DEALER_SPOTS_TOTAL+' left'; if(n<open) requestAnimationFrame(tick); };
    spotEl.textContent='0 of '+FLOW_DEALER_SPOTS_TOTAL+' left';
    requestAnimationFrame(tick);
  }
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{
      entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('is-in'); io.unobserve(en.target); } });
    },{threshold:0.16});
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-in'));
  }
  document.querySelectorAll('[data-dealer-deadline]').forEach(el=>{ el.textContent=FLOW_DEALER_DEADLINE; });
  const store={
    get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
    set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  };

  if(store.get('flowDealerBanner')!=='1'){
    const bar=document.createElement('div');
    bar.className='dealer-banner';
    bar.setAttribute('role','region');
    bar.setAttribute('aria-label','Founding Dealer Launch');
    const bannerHref=onThanks?'../#lock':(onPitch?foundingHref:(onFounding?'#offer':offerHref));
    const bannerCta=onPitch?'See if you qualify':(onFounding?'See the offer':(onThanks?'Lock in your spot':'See the offer →'));
    bar.innerHTML='<div class="wrap dealer-banner-inner"><p><span class="dealer-badge">Founding Dealer Launch</span> <span class="deadline"></span></p><div class="dealer-banner-actions"><a class="btn sm"'+(onThanks?' data-reserve':'')+' href="'+bannerHref+'">'+bannerCta+'</a><button type="button" class="dealer-x" aria-label="Dismiss announcement">×</button></div></div>';
    bar.querySelector('.deadline').textContent=onPitch?FLOW_DEALER_PITCH_DEADLINE:FLOW_DEALER_DEADLINE;
    const skip=document.querySelector('.skip');
    if(skip) skip.after(bar); else document.body.insertBefore(bar, document.body.firstChild);
    const syncBanner=()=>{
      const h=bar.isConnected?bar.offsetHeight:0;
      document.documentElement.style.setProperty('--banner-h', h+'px');
    };
    syncBanner();
    window.addEventListener('resize', syncBanner);
    bar.querySelector('.dealer-x').onclick=()=>{ bar.remove(); store.set('flowDealerBanner','1'); syncBanner(); };
    if(onThanks && document.getElementById('dealer-waitlist')){
      bar.querySelector('[data-reserve]').addEventListener('click', e=>{
        e.preventDefault();
        document.dispatchEvent(new CustomEvent('flow-open-waitlist'));
      });
    }
  } else {
    document.documentElement.style.setProperty('--banner-h', '0px');
  }

  const dealerPage=document.body.classList.contains('dealer-page');
  const lockScroll=on=>{
    document.body.classList.toggle('modal-open', on);
  };
  const closeModals=()=>{
    document.querySelectorAll('.dealer-modal').forEach(m=>{ m.hidden=true; });
    lockScroll(false);
  };
  const openModal=modal=>{
    if(!modal) return;
    closeModals();
    modal.hidden=false;
    lockScroll(true);
    const focusable=modal.querySelector('button, a, input');
    if(focusable) focusable.focus();
  };
  if(dealerPage){
    let demo=document.getElementById('dealer-demo-modal');
    if(!demo){
      demo=document.createElement('div');
      demo.className='dealer-modal';
      demo.id='dealer-demo-modal';
      demo.hidden=true;
      demo.innerHTML='<div class="dealer-modal-card" role="dialog" aria-modal="true" aria-labelledby="dealer-demo-title"><button type="button" class="dealer-x" data-close-modal aria-label="Close">×</button><p class="eyebrow">Live demo</p><h2 id="dealer-demo-title">See it by phone or in person.</h2><p>We walk you through the live demo by phone, or in person at your lot in the Raleigh, Wake Forest, or Cary area. Weekday mornings, around 11 AM ET.</p><a class="btn" data-demo-go href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0SdS5aKVClF0OBC7s775I8-Em9Qa6GlyNiSV28X-Ryr2a4uDoPQ56X6yP_rklwErSQlld8_T1F" target="_blank" rel="noopener">Pick a time</a></div>';
      document.body.appendChild(demo);
    }
    const go=demo.querySelector('[data-demo-go]');
    if(go && FLOW_CALENDAR){ go.href=FLOW_CALENDAR; go.target='_blank'; go.rel='noopener'; }
    document.addEventListener('click', e=>{
      const book=e.target.closest('[data-book]');
      if(!book || book.hasAttribute('data-demo-go')) return;
      e.preventDefault();
      if(document.body.classList.contains('menu-open')){
        document.body.classList.remove('menu-open');
        const burger=document.getElementById('burger');
        if(burger){ burger.setAttribute('aria-expanded','false'); burger.setAttribute('aria-label','Open menu'); }
      }
      openModal(demo);
    });
  }
  const waitModal=document.getElementById('dealer-waitlist-modal');
  const showLockConfirm=()=>{
    const formStep=document.getElementById('dealer-lock-form-step');
    const confirmStep=document.getElementById('dealer-lock-confirm');
    if(formStep) formStep.hidden=true;
    if(confirmStep) confirmStep.hidden=false;
  };
  const openWaitlist=()=>{
    const form=document.getElementById('dealer-waitlist');
    if(!waitModal || !form){
      const target=document.getElementById('lock')||document.getElementById('dealer-waitlist');
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
      const first=form && form.querySelector('input[name="business"]');
      if(first) first.focus();
      return;
    }
    const formStep=document.getElementById('dealer-lock-form-step');
    const confirmStep=document.getElementById('dealer-lock-confirm');
    if(formStep) formStep.hidden=false;
    if(confirmStep) confirmStep.hidden=true;
    openModal(waitModal);
    const first=form.querySelector('input[name="business"]');
    if(first) first.focus();
  };
  document.addEventListener('flow-open-waitlist', openWaitlist);
  document.addEventListener('flow-lockin-sent', showLockConfirm);
  document.querySelectorAll('[data-reserve]').forEach(a=>{
    a.addEventListener('click', e=>{
      if(onPitch){ e.preventDefault(); location.href=foundingHref; return; }
      if(!document.getElementById('dealer-waitlist')) return;
      e.preventDefault();
      openWaitlist();
    });
  });
  if((location.hash==='#waitlist' || location.hash==='#lock') && document.getElementById('dealer-waitlist')) openWaitlist();
  document.querySelectorAll('.dealer-modal').forEach(modal=>{
    modal.addEventListener('click', e=>{
      if(e.target===modal || e.target.closest('[data-close-modal]')) closeModals();
    });
  });
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape') closeModals();
    if(e.key!=='Tab') return;
    const open=[...document.querySelectorAll('.dealer-modal')].find(m=>!m.hidden);
    if(!open) return;
    const nodes=[...open.querySelectorAll('a,button,input,select,textarea')].filter(el=>!el.hidden && el.offsetParent!==null);
    if(!nodes.length) return;
    const first=nodes[0], last=nodes[nodes.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  });

  if(onOffer || onFounding || store.get('flowDealerPopup')==='1') return;
  const pop=document.createElement('div');
  pop.className='dealer-pop';
  pop.hidden=true;
  pop.setAttribute('role','dialog');
  pop.setAttribute('aria-labelledby','dealer-pop-title');
  pop.innerHTML='<button type="button" class="dealer-x" aria-label="Close">×</button><span class="dealer-badge">Founding Dealer Launch</span><b id="dealer-pop-title"></b><p></p><div class="dealer-pop-actions"><a class="btn sm ghost" data-book href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0SdS5aKVClF0OBC7s775I8-Em9Qa6GlyNiSV28X-Ryr2a4uDoPQ56X6yP_rklwErSQlld8_T1F" target="_blank" rel="noopener">Book a live demo</a><a class="btn sm" href="'+offerHref+'">See the dealers page</a></div>';
  pop.querySelector('b').textContent=spotsText;
  pop.querySelector('p').textContent=FLOW_DEALER_DEADLINE;
  pop.querySelectorAll('[data-book]').forEach(a=>{
    if(FLOW_CALENDAR){a.href=FLOW_CALENDAR;a.target='_blank';a.rel='noopener';}
  });
  document.body.appendChild(pop);
  let shown=false;
  const show=()=>{
    if(shown || document.body.classList.contains('menu-open')) return;
    shown=true;
    pop.hidden=false;
    store.set('flowDealerPopup','1');
  };
  const timer=setTimeout(show, 5000);
  const onScroll=()=>{ if(window.scrollY>220){ show(); window.removeEventListener('scroll', onScroll); } };
  window.addEventListener('scroll', onScroll, {passive:true});
  pop.querySelector('.dealer-x').onclick=()=>{ pop.hidden=true; shown=true; store.set('flowDealerPopup','1'); clearTimeout(timer); };
})();

// Dealer preview: muted inline playback while visible.
(function(){
  const wrap=document.getElementById('dealer-preview');
  if(!wrap) return;
  const video=document.getElementById('dealer-preview-video');
  const toggle=wrap.querySelector('.dealer-preview-toggle');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused=reduced.matches;
  let visible=false;
  video.removeAttribute('controls');
  video.muted=true;
  video.defaultMuted=true;
  video.playsInline=true;

  function sync(){
    const playing=!video.paused;
    wrap.classList.toggle('is-playing',playing);
    toggle.setAttribute('aria-label',playing?'Pause preview video':'Play preview video');
  }
  function play(){
    video.muted=true;
    const promise=video.play();
    if(promise && promise.catch) promise.catch(sync);
  }
  video.addEventListener('play',sync);
  video.addEventListener('pause',sync);
  video.addEventListener('ended',sync);
  toggle.addEventListener('click',()=>{
    if(video.paused){userPaused=false;play();}
    else{userPaused=true;video.pause();}
  });
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      if(visible && !userPaused && !document.hidden) play();
      else if(!visible) video.pause();
    },{threshold:.25});
    io.observe(wrap);
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) video.pause();
    else if(visible && !userPaused) play();
  });
  reduced.addEventListener('change',e=>{
    if(e.matches){userPaused=true;video.pause();}
  });
  sync();
})();

// Dealer questions helper: built-in FAQ now, with a swap-in point for a later backend.
(function(){
  if(!document.body.classList.contains('dealer-short')) return;
  const foundingPage=document.body.classList.contains('dealer-founding');
  const faq=[
    {id:'what', label:'What is it?', keys:['what is','what do i get','system','offer','lot-to-lead'], answer:'The Flow Outreach Lot-to-Lead System films and posts every unit on your lot on Instagram and TikTok, sends ready-to-buy customers to your desk, and handles follow-up. It is done for you.'},
    {id:'leads', label:'How do leads come in?', keys:['lead','instagram','tiktok','buyer','come in','dm','comment'], answer:'We film and post every unit on Instagram and TikTok, answer every DM and comment, follow up, and send ready-to-buy customers to your desk.'},
    {id:'camera', label:'Do I need to be on camera?', keys:['camera','film','face','on camera','social'], answer:'No. You never get on camera or learn social media. We shoot the units on your lot.'},
    {id:'speed', label:'How fast do I see results?', keys:['fast','result','soon','60','when'], answer:'The founding guarantee is 10 real buyer leads in 60 days, or we work free.'},
    {id:'guarantee', label:'Guarantee', keys:['guarantee','free','60 days'], answer:'10 real buyer leads in 60 days, or we work free.'},
    {id:'area', label:'Which areas?', keys:['area','where','nc','carolina','raleigh','serve'], answer:'Founding spots are for independent dealers in North Carolina. Live demos are by phone, or in person in the Raleigh, Wake Forest, and Cary area.'}
  ];
  if(foundingPage){
    faq.splice(4,0,
      {id:'price', label:'Pricing', keys:['price','cost','month','5000','5,000','deposit'], answer:'Founding price is $5,000 upfront + $1,500/mo, locked for life. 3-month commitment. Deposit is $2,500, or as low as $1,000. The rest is due at kickoff. Founding pricing ends January 31, 2027. Only 5 NC spots.'},
      {id:'contract', label:'Contract length', keys:['contract','commit','month to month','length'], answer:'3-month commitment. The founding monthly price stays locked for life.'}
    );
  } else {
    faq.splice(4,0,
      {id:'qualify', label:'How do I qualify?', keys:['qualify','qualifies','founding','spot','claim'], answer:'See if your dealership qualifies on the founding page. Founding spots are for independent North Carolina dealers with inventory to feature who are ready to start this month.'},
      {id:'offer', label:'Founding offer', keys:['price','cost','month','deposit','how much'], answer:'See if your dealership qualifies first. The founding offer is on the next page for dealers who are a fit.'}
    );
  }
  function localAnswer(question){
    const q=String(question||'').toLowerCase();
    let best=null, score=0;
    faq.forEach(item=>{
      const hit=item.keys.reduce((n,k)=>n+(q.includes(k)?1:0),0);
      if(hit>score){ score=hit; best=item; }
    });
    return best?best.answer:(foundingPage?'I can help with what this is, how leads come in, camera, timing, pricing, the guarantee, the contract, or the areas we serve.':'I can help with what this is, how leads come in, camera, timing, the guarantee, qualifying, or the areas we serve.');
  }
  async function answerQuestion(question){
    const endpoint=String(FLOW_DEALER_ASSISTANT_ENDPOINT||'').trim();
    if(endpoint){
      try{
        const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:question})});
        const data=await res.json();
        if(data && data.answer) return String(data.answer);
      }catch(err){}
    }
    return localAnswer(question);
  }

  const root=document.createElement('div');
  root.id='dealer-chat';
  root.innerHTML='<div class="dealer-chat-panel" role="dialog" aria-label="Questions" hidden><div class="dealer-chat-head"><b>Questions?</b><button type="button" class="dealer-x" aria-label="Close">×</button></div><div class="dealer-chat-body"></div></div><button type="button" class="dealer-chat-btn" aria-expanded="false">Questions?</button>';
  document.body.appendChild(root);
  const panel=root.querySelector('.dealer-chat-panel');
  const body=root.querySelector('.dealer-chat-body');
  const btn=root.querySelector('.dealer-chat-btn');
  function say(text, me){
    const p=document.createElement('p');
    p.className=me?'dealer-chat-me':'dealer-chat-bot';
    p.textContent=text;
    body.appendChild(p);
    body.scrollTop=body.scrollHeight;
  }
  function actions(){
    const row=document.createElement('div');
    row.className='dealer-chat-opts';
    const lockLabel=foundingPage?'Lock in your spot':'See if you qualify';
    [['Book a live demo','book'],[lockLabel,'lock'],['Text/call Guy 919-932-0644','call'],['Leave a question','ask']].forEach(([label,kind])=>{
      const el=document.createElement(kind==='call'?'a':'button');
      el.textContent=label;
      if(kind==='call'){ el.href='tel:+19199320644'; }
      else{
        el.type='button';
        el.onclick=()=>{
          if(kind==='book'){ document.querySelector('[data-book]').click(); }
          if(kind==='lock'){
            if(foundingPage) document.dispatchEvent(new CustomEvent('flow-open-waitlist'));
            else location.href='founding/';
          }
          if(kind==='ask'){ showAsk(); }
        };
      }
      row.appendChild(el);
    });
    body.appendChild(row);
  }
  function showStart(){
    body.innerHTML='';
    say('Ask about the Lot-to-Lead System, or pick a question.');
    const row=document.createElement('div');
    row.className='dealer-chat-opts';
    faq.forEach(item=>{
      const b=document.createElement('button');
      b.type='button';
      b.textContent=item.label;
      b.onclick=async()=>{
        say(item.label, true);
        say(await answerQuestion(item.label+' '+item.keys.join(' ')));
        actions();
      };
      row.appendChild(b);
    });
    body.appendChild(row);
    const form=document.createElement('form');
    form.className='dealer-chat-ask';
    form.innerHTML='<label>Or type a question<input name="q" placeholder="'+(foundingPage?'Pricing, camera, guarantee…':'Camera, guarantee, demo…')+'"></label><button class="btn sm" type="submit">Ask</button>';
    form.addEventListener('submit', async e=>{
      e.preventDefault();
      const q=String(form.elements.q.value||'').trim();
      if(!q) return;
      say(q, true);
      say(await answerQuestion(q));
      actions();
    });
    body.appendChild(form);
  }
  function showAsk(){
    const form=document.createElement('form');
    form.className='lead dealer-chat-leave';
    form.dataset.dealerAsk='1';
    form.innerHTML='<input type="hidden" name="goal" value="Dealer question"><input type="hidden" name="source" value="Dealer questions"><input type="hidden" name="_subject" value="New Dealer Question"><p hidden><label>Leave this empty<input name="_honey" tabindex="-1" autocomplete="off"></label></p><label>Your question<textarea name="message" required placeholder="What do you want to know?"></textarea></label><label>Phone or email<input name="email" required placeholder="Phone or email"></label><button class="btn sm" type="submit">Send to Guy</button>';
    body.appendChild(form);
    form.addEventListener('submit', e=>{
      // Reuse the site lead handler by letting the existing listener run.
    });
    // Bind the same FormSubmit path used by other lead forms.
    form.addEventListener('submit', async e=>{
      e.preventDefault();
      const contact=String(form.elements.email.value||'').trim();
      if(contact && contact.indexOf('@')===-1){
        form.elements.email.removeAttribute('type');
        let phone=form.querySelector('[name="phone"]');
        if(!phone){ phone=document.createElement('input'); phone.type='hidden'; phone.name='phone'; form.appendChild(phone); }
        phone.value=contact;
      }
      const btnSend=form.querySelector('button');
      const liveHost=/(^|\.)getflowoutreach\.com$/.test(location.hostname);
      if(!liveHost){
        say('Thanks. Guy will get this question.');
        form.hidden=true;
        return;
      }
      btnSend.disabled=true;
      const fd=new FormData(form);
      fd.set('_subject','New Dealer Question');
      try{
        const res=await fetch('https://formsubmit.co/ajax/guy@tryflowoutreach.com',{method:'POST',body:fd,headers:{Accept:'application/json'}});
        const data=await res.json().catch(()=>({}));
        if(res.ok && String(data.success)==='true'){ say('Sent. Guy will follow up.'); form.hidden=true; }
        else { btnSend.disabled=false; say('That did not send. Call or text Guy at 919-932-0644.'); }
      }catch(err){ btnSend.disabled=false; say('That did not send. Call or text Guy at 919-932-0644.'); }
    });
  }
  function open(on){
    panel.hidden=!on;
    btn.setAttribute('aria-expanded', on?'true':'false');
    if(on && !body.children.length) showStart();
  }
  btn.onclick=()=>open(panel.hidden);
  root.querySelector('.dealer-x').onclick=()=>open(false);
})();
