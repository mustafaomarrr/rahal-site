const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m)),q=new URLSearchParams(location.search),s=q.get('s')||'';
if(s.includes('round')){const e=document.createElement('style');e.textContent='.tk{--radius-control:99px}';document.head.append(e)}
if(s.includes('std')){$('[data-fare=standard] input').click();await W(200)}
if(s.includes('bag')){$('[data-bag-step="1"]').click();await W(200)}
if(s.includes('add')){$('[data-opt-btn]').click();await W(300)}
if(s.includes('low'))window.scrollTo(0,document.body.scrollHeight);
if(s.includes('mid'))window.scrollTo(0,$('.fares').getBoundingClientRect().top+scrollY-80);
document.activeElement?.blur();await W(300);
