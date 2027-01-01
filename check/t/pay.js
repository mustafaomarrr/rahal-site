const S=m=>new Promise(r=>setTimeout(r,m)),vis=e=>e&&e.getClientRects().length,A=x=>[...document.querySelectorAll(x)],nx=()=>A('[data-next]').find(vis)?.click();
sessionStorage.removeItem('rahal-demo-form');document.querySelector('[data-sample]').click();await S(600);nx();await S(1100);
const k=new URL(parent.location).searchParams.get('k')||'';
if(k.includes('m')){document.querySelector('[name=method][value=aqsati]').click();await S(600)}
if(k.includes('d')){nx();await S(900);A('[data-gw-approve]').find(vis)?.click();await S(4500)}
document.activeElement?.blur();
