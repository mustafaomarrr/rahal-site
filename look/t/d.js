const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m)),s=new URLSearchParams(location.search).get('s')||'';
for(const k of s.split('-')){
 if(k==='edit')$('[data-stay-open]').click();
 if(k==='cal'){$('[data-stay-open]').click();await W(400);$('#fld-hdates').click()}
 if(k==='ppl'){$('[data-stay-open]').click();await W(400);$('#fld-hpeople').click()}
 if(k==='r3')$('[data-room-id=deluxe]').click();
 if(k==='add')document.querySelectorAll('[data-opt-btn]').forEach((b,i)=>i&&b.click());
 if(k==='photos')$('[data-g-item="2"]').click();
 if(k==='rooms')scrollTo(0,$('#rooms').getBoundingClientRect().top+scrollY-90);
 if(k==='loc')scrollTo(0,$('#location').getBoundingClientRect().top+scrollY-90);
 if(k==='sum')scrollTo(0,$('.sum').getBoundingClientRect().top+scrollY-90);
 if(k==='chg')$('[data-stay-change]').click();
 await W(600)
}
document.activeElement?.blur();
