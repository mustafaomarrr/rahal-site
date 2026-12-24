const $=s=>document.querySelector(s),W=m=>new Promise(r=>setTimeout(r,m)),q=new URLSearchParams(location.search),s=q.get('s')||'';
const c=$('[data-tc-cal]'),R=getComputedStyle(c).direction==='rtl'?-1:1;
const box=()=>c.getBoundingClientRect();
const lastSeen=()=>[...c.querySelectorAll('.tc-chip')].filter(b=>{const r=b.getBoundingClientRect(),m=r.left+r.width/2;return m>box().left+4&&m<box().right-4}).at(-1);
for(const k of s.split('-')){
 const n=parseInt(k.slice(1))||1;
 if(k[0]==='t'){for(let i=0;i<n;i++){lastSeen().click();await W(700)}}
 if(k[0]==='r'){for(let i=0;i<n;i++){c.scrollBy({left:R*c.clientWidth*.9,behavior:'instant'});await W(60)}}
 if(k[0]==='l'){c.scrollBy({left:-R*n,behavior:'instant'});await W(60)}
 if(k[0]==='m'){c.scrollBy({left:R*n,behavior:'instant'});await W(60)}
 if(k[0]==='d'){const r=lastSeen().getBoundingClientRect(),e=document.createElement('i');e.style.cssText=`position:fixed;z-index:9;left:${r.left+r.width/2-22}px;top:${r.top+r.height/2-22}px;width:44px;height:44px;border-radius:99px;background:#003E2B33;border:2px solid #003E2B66`;document.body.append(e)}
 if(k[0]==='a'){for(let i=0;i<n;i++){$('[data-tc-turn="1"]').click();await W(700)}}
}
const p=c.querySelector('[aria-pressed=true]');
console.log(s);document.title=s;
window.name='chips='+c.querySelectorAll('.tc-chip').length+' picked='+p?.textContent;
document.activeElement?.blur();await W(200);
