const $=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)],W=m=>new Promise(r=>setTimeout(r,m)),q=new URLSearchParams(location.search).get('s')||'';
const vis=e=>e&&e.offsetParent!==null;const to=(e,d)=>scrollTo({top:e.getBoundingClientRect().top+scrollY-(d||90),behavior:'instant'});
for(const s of q.split('-')){
if(s=='fill'){$('[data-sample]').click();await W(500)}
if(s=='extra'){$('.fold').open=true;await W(200);A('[data-extra]').filter(vis)[0]?.click();await W(400);to($('.more'))}
if(s=='saved'){to($('[data-saved]'))}
if(s=='pick'){A('.pick')[0]?.click();await W(600)}
if(s=='form'){to($('[data-trav]'))}
if(s=='next'){A('[data-next]').find(vis).click();await W(900)}
if(s=='aq'){A('input[name=method]')[1].click();await W(400)}
if(s=='sum'){$('[data-sum-open]').click();await W(600)}
if(s=='app'){A('[data-next]').find(vis).click();await W(900)}
if(s=='done'){A('[data-gw-approve]').find(vis).click();await W(2600)}
if(s=='top')scrollTo({top:0,behavior:'instant'});
if(s=='rc')to($('.receipt'));
}
document.activeElement?.blur();
