const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m));
$('[data-trip-line]')?.click();await W(300);$('#fld-to').click();await W(500);
