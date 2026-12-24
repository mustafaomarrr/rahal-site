const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m));
if(innerWidth>1000)$('[aria-controls=fp-air]').click();await W(400);$('[data-group=air] input').click();await W(500);$('[data-more]').click();await W(600);
