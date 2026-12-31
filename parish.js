(() => {
  'use strict';
  const one = (selector, el = document) => el.querySelector(selector);
  const all = (selector, el = document) => [...el.querySelectorAll(selector)];
  const bar = one('.parishbar');
  const opener = one('.opener');
  const menus = all('.fly, .forms-menu');
  const close = except => menus.forEach(m => { if (m !== except) m.open = false; });
  opener.addEventListener('click', () => {
    close();
    opener.setAttribute('aria-expanded', String(bar.classList.toggle('expanded')));
  });
  for (const menu of menus) {
    menu.addEventListener('toggle', () => {
      if (!menu.open) return;
      close(menu);
      const pop = one('div', menu);
      pop.style.removeProperty('--offset');
      const bounds = pop.getBoundingClientRect();
      const offset = Math.max(12 - bounds.left, Math.min(0, document.documentElement.clientWidth - 12 - bounds.right));
      pop.style.setProperty('--offset', offset + 'px');
    });
  }
  for (const event of ['click','focusin']) document.addEventListener(event, e => {
    if (!e.target.closest('.fly, .forms-menu')) close();
    if (!bar.contains(e.target)) {
      bar.classList.remove('expanded');
      opener.setAttribute('aria-expanded','false');
    }
  });
  window.addEventListener('resize', () => close());
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = menus.find(m => m.open);
    if (open) { open.open = false; one('summary',open).focus(); }
    else if (bar.classList.contains('expanded')) { opener.click(); opener.focus(); }
  });
  const slides = all('.slide');
  if (slides.length) {
    let current = slides.findIndex(s => !s.hidden);
    const move = delta => {
      current = (current + delta + slides.length) % slides.length;
      slides.forEach((s,i) => { s.hidden = i !== current; });
      one('.switch span').textContent = (current + 1) + ' / ' + slides.length;
    };
    all('.switch button').forEach((btn,i) => btn.addEventListener('click', () => move(i ? 1 : -1)));
    const gallery = one('.highnews');
    let start;
    gallery.addEventListener('touchstart', e => {start=e.touches[0].clientX;},{passive:true});
    gallery.addEventListener('touchend', e => {
      const d = start - e.changedTouches[0].clientX;
      if (Math.abs(d) > 64) move(d > 0 ? 1 : -1);
    },{passive:true});
  }
  const find = one('#find');
  if (find) {
    let index = {};
    const simple = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
    const filter = () => {
      const query=simple(find.value).split(' ');
      let count = 0;
      for (const entry of all('.dirblock li')) {
        const url=one('a',entry).getAttribute('href');
        const match=simple(entry.textContent+' '+url+' '+(index[url]||''));
        entry.hidden=!query.every(term => match.includes(term));
        if (!entry.hidden) count++;
      }
      for (const g of all('.dirblock')) g.hidden=!one('li:not([hidden])',g);
      one('.searchtotal').textContent = count ? count + (count === 1 ? ' page' : ' pages') : 'No matches. Try a different name or topic.';
    };
    find.addEventListener('input', filter);
    filter();
    fetch('/search.json').then(r=>r.json()).then(data=>{index=data;filter();}).catch(()=>{});
  }
  const viewer = one('.viewer');
  if (viewer && viewer.showModal) {
    let i=0;
    const photos=all('.photo');
    const display=n=>{
      i=(n+photos.length)%photos.length;
      const img=one('img',viewer);
      img.alt=one('img',photos[i]).alt;
      img.src=photos[i].href;
      one('span',viewer).textContent=(i+1)+' / '+photos.length;
    };
    photos.forEach((p,n)=>p.addEventListener('click',e=>{
      if (e.ctrlKey||e.metaKey||e.shiftKey) return;
      e.preventDefault(); display(n); viewer.showModal();
    }));
    one('.exit',viewer).onclick=()=>viewer.close();
    one('.prev',viewer).onclick=()=>display(i-1);
    one('.next',viewer).onclick=()=>display(i+1);
    viewer.onkeydown=e=>{if(e.key==='ArrowLeft') display(i-1); if(e.key==='ArrowRight')display(i+1);};
    viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
  }
  if (one('#broadcast')) {
    window.addEventListener('load', () => {
      if (window.boxcast) window.boxcast.noConflict()('#broadcast').loadChannel('nozktckt19ay4uyvmcw8', {
        showTitle:true,showDescription:true,showRelated:true,showHighlights:true,
        showIndex:true,showDocuments:true,defaultVideo:'next',market:'house-of-worship',
        showDonations:false,layout:'playlist-to-right'
      });
    });
  }
  all('.practice').forEach(form => {
    const feedback = one('.feedback',form);
    const es = document.documentElement.lang==='es';
    const sync = () => {
      for (const input of all('.replicatorCounter',form)) {
        const parent=input.closest('.ofReplicator');
        if (!parent) continue;
        const children=all('.ofReplicatorMaster,.ofReplicatorChild',parent);
        children.forEach((child,i)=>{
          child.hidden=i>=Number(input.value);
          all('input,select,textarea',child).forEach(field=>field.disabled=child.hidden);
        });
      }
      for (const group of all('.requiredCheckbox',form)) {
        const options=all('input[type=checkbox]',group);
        if (options.length) options[0].setCustomValidity(options.some(o=>o.checked)?'':es?'Seleccione una opción.':'Choose at least one option.');
      }
      feedback.textContent='';
    };
    form.addEventListener('submit', e=>e.preventDefault());
    form.addEventListener('reset',()=>setTimeout(sync,0));
    form.addEventListener('input', sync);
    sync();
    one('[data-check]',form).onclick=()=>{
      if (form.reportValidity()) feedback.textContent=es?'Campos revisados. No se envió nada.':'Entries checked. Nothing was submitted.';
    };
  });
})();
