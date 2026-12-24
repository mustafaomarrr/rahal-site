const $=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)],W=m=>new Promise(r=>setTimeout(r,m)),q=new URLSearchParams(location.search).get('s')||'';
const ev=e=>e.dispatchEvent(new Event('input',{bubbles:true}));
for(const s of q.split('-')){
if(s=='open'){$('[data-item]:not([hidden]) [data-more]').click();await W(700)}
if(s=='see'){$('[data-item]:not([hidden])').scrollIntoView();scrollBy(0,-130)}
if(s=='cal'){$('[data-tc-all]').click();await W(600)}
if(s=='filter'){$('[data-open-filters]').click();await W(600)}
if(s=='chip'){A('[data-chip]')[0].click();await W(600)}
if(s=='picks'){$('[data-group=stops] input').click();await W(200);A('[data-group=slot] input')[0].click();A('[data-group=slot] input')[2].click();await W(600)}
if(s=='stops'){$('[aria-controls=fp-stops]').click();await W(300);$('[data-group=stops] input').click();await W(600)}
if(s=='line'){$('[data-trip-line]').click();await W(500)}
if(s=='people'){$('#fld-fpeople').click();await W(700)}
if(s=='to'){$('#fld-to').click();await W(900)}
if(s=='dates'){$('#fld-fdates').click();await W(700)}
if(s=='sort'){$('[aria-controls=fr-sort]').click();await W(500)}
}
document.activeElement?.blur();
