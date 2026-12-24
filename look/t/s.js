const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m)),s=new URLSearchParams(location.search).get('s');
if(s=='open'){$('[data-more]').click();await W(700);$('[data-item]').scrollIntoView();window.scrollBy(0,-130)}
if(s=='cal'){$('[data-tc-all]').click();await W(600)}
if(s=='filter'){$('[data-open-filters]').click();await W(600);$('[data-group=stops] input').click();await W(600)}
if(s=='direct'){$('[data-group=stops] input').click();await W(700)}
document.activeElement?.blur();
