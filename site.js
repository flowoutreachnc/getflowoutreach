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

// Lead form: on getflowoutreach.com it sends for real (FormSubmit emails it to Flow).
// Anywhere else (like a preview copy) show a note and send nothing.
const live=/(^|\.)getflowoutreach\.com$/.test(location.hostname);
document.querySelectorAll('form.lead').forEach(f=>{
  f.addEventListener('submit',e=>{
    if(live && !f.hasAttribute('data-preview')){
      // Tuck a copy of the answers into the email so Flow HQ can add the lead by itself.
      try{
        const v=n=>{const x=f.elements[n];return x?String(x.value||'').trim():'';};
        const d={name:v('name'),email:v('email'),business:v('business'),phone:v('phone'),goal:v('goal'),location:v('location'),message:v('message'),page:location.pathname};
        const b=new TextEncoder().encode(JSON.stringify(d));let bin='';b.forEach(c=>bin+=String.fromCharCode(c));
        const code=btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
        let h=f.querySelector('input[name="flow_lead"]');
        if(!h){h=document.createElement('input');h.type='hidden';h.name='flow_lead';f.appendChild(h);}
        h.value='FLOWLEAD:'+code+':END';
        const sub=f.querySelector('input[name="_subject"]');
        if(sub && d.name) sub.value=(f.dataset.subject||'New Book a call request')+': '+(d.business?d.name+' ('+d.business+')':d.name);
      }catch(err){}
      return;
    }
    e.preventDefault();
    const ok=f.querySelector('.form-ok'); if(ok) ok.hidden=false;
  });
});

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
  const CAL='https://calendar.google.com/calendar/appointments/schedules/AcZssZ0SdS5aKVClF0OBC7s775I8-Em9Qa6GlyNiSV28X-Ryr2a4uDoPQ56X6yP_rklwErSQlld8_T1F';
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
