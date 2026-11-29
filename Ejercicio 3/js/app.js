const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
on('t','input',e=>{$('v').textContent=e.target.value;});
