const $=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)],W=m=>new Promise(r=>setTimeout(r,m)),o={};
const vis=()=>A('[data-item]').filter(e=>!e.hidden).length,pill=id=>$('[data-pill='+id+']').textContent;
const ev=e=>e.dispatchEvent(new Event('input',{bubbles:true}));
if(innerWidth>1000){$('[aria-controls=fp-price]').click()}else $('[data-open-filters]').click();
const lo=$('[data-range-lo]'),hi=$('[data-range]');
lo.value=+lo.min+60000;ev(lo);await W(500);o.low=[vis(),pill('price')];
hi.value=+hi.max-200000;ev(hi);await W(500);o.both=[vis(),pill('price'),$('[data-range-out]').textContent];
lo.value=+hi.max;ev(lo);await W(400);o.cross=[lo.value===hi.value,vis()];
$('[data-clear]').click();await W(500);o.clear=[vis(),pill('price'),lo.value===lo.min,hi.value===hi.max];
lo.value=+lo.min+60000;ev(lo);hi.value=+hi.max-200000;ev(hi);await W(600);
throw new Error(JSON.stringify(o))
