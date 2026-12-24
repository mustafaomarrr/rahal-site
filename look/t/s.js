const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m)),s=new URLSearchParams(location.search).get('s');
const ev=e=>e.dispatchEvent(new Event('input',{bubbles:true}));
const price=()=>{const lo=$('[data-range-lo]'),hi=$('[data-range]');lo.value=+lo.min+60000;ev(lo);hi.value=+hi.max-200000;ev(hi)};
if(s=='open'){$('[data-more]').click();await W(700);$('[data-item]').scrollIntoView();window.scrollBy(0,-62)}
if(s=='cal'){$('[data-tc-all]').click();await W(600)}
if(s=='filter'){$('[data-open-filters]').click();await W(600);price();await W(600)}
if(s=='price'){$('[aria-controls=fp-price]').click();await W(300);price();await W(700)}
if(s=='air'){$('[aria-controls=fp-air]').click();await W(300);$('[data-group=air] input').click();await W(700)}
if(s=='laptop'){$('[data-more]').click();await W(700)}
document.activeElement?.blur();
