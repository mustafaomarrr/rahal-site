const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],W=m=>new Promise(r=>setTimeout(r,m)),q=new URLSearchParams(location.search),s=(q.get('s')||'').split('-');
const h=k=>s.includes(k);
const vis=()=>$$('[data-next]').find(b=>b.offsetParent);
if(h('pick')){for(const i of [0,1]){$$('[data-saved-list] button')[i].click();await W(150)}
if(h('contact')){for(const [k,v] of [['[data-contact-phone]','+964 770 123 4567'],['#cemail','ali@example.com']]){const e=$(k);e.value=v;e.dispatchEvent(new Event('input'))}}}
if(!h('one')&&!h('pick')){$('[data-sample]').click();await W(200);vis().click();await W(1100)}
if(h('bad')){vis().click();await W(300)}
if(h('typo')){const c=$('[data-cc]');c.value='4242 4242 4242 4241';c.dispatchEvent(new Event('input'));c.dispatchEvent(new Event('blur'));const e=$('[data-exp]');e.value='11/20';e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('blur'))}
if(h('fill')||h('code')||h('wrong')||h('old')||h('no')||h('done')){$('[data-card-sample]').click();await W(100)}
if(h('sq')){$('input[value=superqi]').click();await W(200)}
if(h('fold')){$$('.fold').forEach(d=>d.open=true)}
const type=async v=>{const c=$('[data-code]');c.value=v;c.dispatchEvent(new Event('input'));await W(1100)};
if(h('code')||h('wrong')||h('old')||h('no')||h('done')||h('app')){vis().click();await W(1200);
 if(h('code')){const c=$('[data-code]');c.autocomplete='off';c.value='482';c.dispatchEvent(new Event('input'));c.focus()}
 if(h('wrong'))await type('000000'); if(h('old'))await type('111111'); if(h('no'))await type('222222');
 if(h('done')){await type('482915');await W(2300)}}
if(h('low'))window.scrollTo(0,document.body.scrollHeight);else if(h('mid'))window.scrollTo(0,h('pick')?$('#h-trav').getBoundingClientRect().top+scrollY-90:700);else window.scrollTo(0,0);
if(!h('code'))document.activeElement?.blur();await W(400);
