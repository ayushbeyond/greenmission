/* Green Mission · unlisted catalogue pages
   ?for=School+Name  -> shows "Prepared for …" and adds it to every WhatsApp message
   ?ref=CODE         -> short tracking code (e.g. C2-14) added to WhatsApp messages */
{
  const els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
    els.forEach(el=>io.observe(el));
  }else els.forEach(el=>el.classList.add('in'));

  const q=new URLSearchParams(location.search);
  const clean=s=>(s||'').replace(/[<>]/g,'').trim().slice(0,80);
  const who=clean(q.get('for')), ref=clean(q.get('ref'));
  const page=document.body.dataset.page||'catalogue';
  const badge=document.getElementById('forbadge');
  if(who&&badge){badge.textContent='Prepared for '+who;badge.classList.add('on');document.title=who+' · '+document.title}

  document.querySelectorAll('a[data-wa]').forEach(a=>{
    let msg=a.dataset.wa;
    const tail=[who&&('School/Org: '+who),ref&&('Ref: '+ref),'Link: '+page].filter(Boolean).join('\n');
    msg+='\n\n'+tail;
    a.href='https://wa.me/919920713135?text='+encodeURIComponent(msg);
    a.target='_blank';a.rel='noopener';
  });
}
