const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
on('btn','click',()=>{
  const p=parseFloat($('peso').value),h=parseFloat($('est').value),r=$('res');
  if(!(p>0)){r.textContent='Falta el peso en kilogramos.';r.style.color='#c00';return;}
  if(!(h>0)){r.textContent='Falta la estatura en metros.';r.style.color='#c00';return;}
  const imc=p/(h*h);
  r.textContent='Tu IMC es '+imc.toFixed(2);
  r.style.color=imc<18.5?'#06c':imc<25?'#080':imc<30?'#d80':'#c00';
});
