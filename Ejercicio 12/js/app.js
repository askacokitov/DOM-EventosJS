const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
on('btn','click',()=>{
  const n=parseFloat($('num').value);
  if(isNaN(n)){$('res').textContent='Escribe un número primero.';return;}
  let h='<table>';
  for(let i=1;i<=10;i++)h+=`<tr><td>${n} × ${i}</td><td>= ${n*i}</td></tr>`;
  $('res').innerHTML=h+'</table>';
});
