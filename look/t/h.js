const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m)),s=new URLSearchParams(location.search).get('s')||'';
const vis=q=>[...document.querySelectorAll(q)].find(e=>e.getClientRects().length);
for(const k of s.split('-')){
 if(k==='price')vis('[aria-controls=fp-price]')?.click();
 if(k==='stars')vis('[aria-controls=fp-stars]')?.click();
 if(k==='opts')vis('[aria-controls=fp-opts]')?.click();
 if(k==='sheet')vis('[data-open-filters]').click();
 if(k==='sort')vis('.sort [data-pop-btn]')?.click();
 if(k==='cheap')$('[data-sort=cheap]').click();
 if(k==='map')vis('[data-map-switch]').click();
 if(k==='line')vis('[data-trip-line]').click();
 if(k==='p2'){scrollTo(0,99999);await W(300);[...document.querySelectorAll('.pager button')].find(b=>b.getAttribute('aria-label')?.match(/2|٢/))?.click();await W(900)}
 if(k==='low')scrollTo(0,700);
 if(k==='end')scrollTo(0,99999);
 if(k==='five')vis('[data-chip="stars:5"]')?.click();
 if(k.startsWith('n~')){const b=$('[data-name-find]');b.value=k.slice(2);b.dispatchEvent(new Event('input',{bubbles:true}))}
 if(k==='two'){const a=$('[data-range-lo]'),b=$('[data-range]');a.value=(+a.min+ +a.max)*.35;a.dispatchEvent(new Event('input',{bubbles:true}));b.value=b.max*.7;b.dispatchEvent(new Event('input',{bubbles:true}))}
 await W(500)
}
document.activeElement?.blur();
