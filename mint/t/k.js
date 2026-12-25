const $=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)],W=m=>new Promise(r=>setTimeout(r,m)),q=new URLSearchParams(location.search).get('s')||'';
for(const s of q.split('-')){
if(s=='two'){A('.fare')[1].click();await W(900)}
if(s=='three'){A('.fare')[2].click();await W(900)}
if(s=='add'){const b=A('[data-opt-btn]');b[0].click();await W(300);b.at(-1).click();await W(700)}
if(s=='top')scrollTo({top:0,behavior:'instant'});
if(s=='fares')scrollTo({top:A('.fare')[1].getBoundingClientRect().top+scrollY-110,behavior:'instant'});
if(s=='trip')scrollTo({top:$('.trip').getBoundingClientRect().top+scrollY-90,behavior:'instant'});
if(s=='sum')scrollTo({top:$('.sum').getBoundingClientRect().top+scrollY-330,behavior:'instant'});
}
document.activeElement?.blur();
