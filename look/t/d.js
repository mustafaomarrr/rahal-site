(async()=>{const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m)),s=new URLSearchParams(location.search).get('s')||'';
for(const k of s.split('-')){
 if(k==='edit')$('[data-stay-open]').click();
 if(k==='cal'){$('[data-stay-open]').click();await W(400);$('#fld-hdates').click()}
 if(k==='ppl'){$('[data-stay-open]').click();await W(400);$('#fld-hpeople').click()}
 if(k==='r3')$('[data-room-id=deluxe]').click();
 if(k==='add')document.querySelectorAll('[data-opt-btn]').forEach((b,i)=>i&&b.click());
 if(k==='upd'){$('[data-stay-open]').click();await W(300);$('#fld-hpeople').click();await W(400);[...document.querySelectorAll('#pop-hpeople button')].filter(b=>b.getClientRects().length).slice(0,20).find(b=>/\+|زيد|add|more|زيادة/i.test((b.getAttribute('aria-label')||'')+b.textContent)||b.dataset.step==='1')?.click();await W(300);$('[data-stay-edit] .go').click();return}
 if(k==='photos')$('[data-g-item="2"]').click();
 if(k==='rooms')scrollTo(0,$('#rooms').getBoundingClientRect().top+scrollY-90);
 if(k==='loc')scrollTo(0,$('#location').getBoundingClientRect().top+scrollY-90);
 if(k==='sum')scrollTo(0,$('.sum').getBoundingClientRect().top+scrollY-90);
 if(k==='chg')$('[data-stay-change]').click();
 await W(600)
}
document.activeElement?.blur();
})()