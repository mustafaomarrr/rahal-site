const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],W=m=>new Promise(r=>setTimeout(r,m)),q=new URLSearchParams(location.search),s=(q.get('s')||'').split('-');
const h=k=>s.includes(k);
const vis=()=>$$('[data-next]').find(b=>b.offsetParent);
if(h('pick')){for(const i of [0,1]){$$('[data-saved-list] button')[i].click();await W(150)}
if(h('contact')){for(const [k,v] of [['[data-contact-phone]','+964 770 123 4567'],['#cemail','ali@example.com']]){const e=$(k);e.value=v;e.dispatchEvent(new Event('input'))}}}
if(!h('one')&&!h('pick')){$('[data-sample]').click();await W(200);vis().click();await W(1100)}
if(h('bad')){vis().click();await W(300)}
if(h('fold')){$$('.fold,.promo').forEach(d=>d.open=true)}
const wide=innerWidth>=1024;
if(h('aq')){$('input[value=aqsati]').click();await W(300)}
if(h('app')&&!wide){vis().click();await W(1200)}
if(h('no')){if(!wide){vis().click();await W(1200)}$$('[data-gw-refuse]').find(b=>b.offsetParent).click();await W(300)}
if(h('old')){$('[data-scan]').classList.add('is-old');$('[data-scan-on]').hidden=true;$('[data-scan-old]').hidden=false}
if(h('done')){if(!wide){vis().click();await W(1200)}$$('[data-gw-approve]').find(b=>b.offsetParent).click();await W(3200)}
if(h('low'))window.scrollTo(0,document.body.scrollHeight);else if(h('mid'))window.scrollTo(0,h('pick')?$('#h-trav').getBoundingClientRect().top+scrollY-90:700);else window.scrollTo(0,0);
document.activeElement?.blur();await W(400);
