const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
on('f','submit',e=>{
  e.preventDefault();
  const nombre=$('nombre').value.trim(),correo=$('correo').value.trim(),edad=parseInt($('edad').value);
  const err={
    nombre:nombre?'':'Escribe tu nombre',
    correo:correo.includes('@')?'':'Escribe un correo válido',
    edad:edad>=18?'':'Escribe una edad válida (mínimo 18)'
  };
  let ok=true;
  for(const k in err){$('e-'+k).textContent=err[k];if(err[k])ok=false;}
  $('ok').textContent=ok?'Registro completado correctamente':'';
});
