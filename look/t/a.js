const $=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)],W=m=>new Promise(r=>setTimeout(r,m)),o={};
const tx=s=>$(s)?.textContent.trim();
const vis=()=>A('[data-item]').filter(e=>!e.hidden);
o.start=[vis().length,vis()[0].dataset.name,$('#fld-fdates').innerText.replace(/\s+/g,' ')];
A('.tc-chip')[5].click();await W(900);
o.day=[location.search,$('#fld-fdates').innerText.replace(/\s+/g,' '),A('.tc-chip').map(b=>b.getAttribute('aria-pressed')[0]).join(''),vis()[0].querySelector('.price').textContent];
$('[data-sort=cheap]').click();await W(700);o.cheap=[vis()[0].dataset.name,vis()[0].dataset.price];
$('[data-sort=fast]').click();await W(700);o.fast=[vis()[0].dataset.name];
$('[data-group=stops] input').click();await W(700);o.direct=[vis().length,tx('[data-count]'),$('[data-clear-inline]').hidden];
$('[data-clear]').click();await W(700);o.clear=[vis().length,$('[data-clear-inline]').hidden];
const r=$('[data-range]');r.value=+r.min+50000;r.dispatchEvent(new Event('input',{bubbles:true}));await W(700);o.range=[vis().length,tx('[data-range-out]')];
$('[data-clear]').click();await W(700);
$('[data-sort=best]').click();await W(600);
vis()[0].querySelector('[data-more]').click();$('[data-group=stops] input').click();
throw new Error(JSON.stringify(o))
