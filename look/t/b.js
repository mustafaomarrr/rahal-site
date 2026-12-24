const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m));
$('[data-tc-all]').click();await W(500);const d=[...document.querySelectorAll('.tc-day:not(:disabled)')];d[12].click();await W(400);[...document.querySelectorAll('.tc-day:not(:disabled)')].find(x=>+x.dataset.i===+d[12].dataset.i+4).click();await W(900);
throw new Error(location.search+' '+$('#fld-fdates').innerText.replace(/\s+/g,' '))
