const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
on('color','change',e=>{$('tarjeta').style.background=e.target.value;});
