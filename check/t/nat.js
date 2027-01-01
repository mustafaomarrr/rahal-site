const S=m=>new Promise(r=>setTimeout(r,m));const E=[...document.querySelectorAll('[data-reveal]')].filter(e=>e.getClientRects().length);const op=e=>+getComputedStyle(e).opacity;
const before=E.filter(e=>op(e)<.9).length;for(let y=0;y<document.documentElement.scrollHeight;y+=300){scrollTo({top:y,behavior:'instant'});await S(120)}await S(1200);
const low=e=>op(e)<.95||[...e.children].some(c=>op(c)<.05);
const left=E.filter(low).map(e=>(e.closest('section')?.querySelector('h2')?.textContent||e.className).trim().slice(0,40));
throw Error('reveal blocks '+E.length+', hidden before scroll '+before+', still hidden after '+left.length+' '+left.join('|')+' H2: '+[...document.querySelectorAll('main h2')].filter(h=>h.getClientRects().length).map(h=>h.textContent.trim().slice(0,24)).join(' / '))
