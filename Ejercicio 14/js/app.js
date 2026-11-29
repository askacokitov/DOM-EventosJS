const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
const gastos=[];
const f=x=>'$'+x.toLocaleString('es-CO');
function pintar(){
  const pres=parseFloat($('pres').value)||0,tot=gastos.reduce((s,g)=>s+g.v,0),rest=pres-tot;
  $('lista').innerHTML='';
  gastos.forEach(g=>{const li=document.createElement('li');li.textContent=`${g.n}: ${f(g.v)}`;$('lista').appendChild(li);});
  $('resumen').innerHTML=`Presupuesto: ${f(pres)}<br>Gastado: ${f(tot)}<br>Restante: <b id="rest">${f(rest)}</b>`;
  $('rest').style.color=rest<0?'red':'';
  $('alerta').textContent=rest<0?'Has superado tu presupuesto':'';
}
on('btn','click',()=>{
  const n=$('gasto').value.trim(),v=parseFloat($('valor').value);
  if(!n||!(v>0)){$('alerta').textContent='Escribe el nombre y un valor mayor a 0.';return;}
  gastos.push({n,v});$('gasto').value=$('valor').value='';pintar();
});
on('pres','input',pintar);
pintar();
