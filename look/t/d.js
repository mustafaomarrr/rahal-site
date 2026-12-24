const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m));
$('[data-trip-line]')?.click();$('[data-open-filters]').click();await W(600);
