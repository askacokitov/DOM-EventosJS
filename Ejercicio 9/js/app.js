const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
const def=$('img').src;
on('nombre','input',e=>{$('cn').textContent=e.target.value||'Tu nombre';});
on('prof','input',e=>{$('cp').textContent=e.target.value||'Tu profesión';});
on('foto','input',e=>{$('img').src=e.target.value.trim()||def;});
$('img').addEventListener('error',()=>{$('img').src=def;});
