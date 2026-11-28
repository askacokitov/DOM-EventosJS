const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
let c=0;
function pintar(){$('n').textContent=c;$('n').style.color=c>=10?'green':'';}
on('sumar','click',()=>{c++;pintar();});
on('reset','click',()=>{c=0;pintar();});
