const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
on('btn','click',()=>{const v=$('nombre').value.trim();
$('salida').textContent=v?`¡Hola, ${v}! Bienvenid@.`:'Por favor, escribe primero tu nombre.';});
