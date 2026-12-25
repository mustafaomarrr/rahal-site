const c=document.createElement('canvas');const g=c.getContext('webgl2');let r='gl='+!!g;if(g){const e=g.getExtension('WEBGL_debug_renderer_info');r+=' '+(e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'')}
try{const f=await fetch('https://tiles.openfreemap.org/styles/positron');r+=' style='+f.status}catch(e){r+=' style '+e.message}
r+=' hasgl='+!!document.querySelector('.has-gl');
throw new Error(r);
