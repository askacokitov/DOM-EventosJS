const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
on('pw','input',e=>{
  const l=e.target.value.length,m=$('msg');
  if(!l){m.textContent='';return;}
  const [t,c]=l<6?['Contraseña muy corta','red']:l<10?['Contraseña aceptable','goldenrod']:['Contraseña fuerte','green'];
  m.textContent=t;m.style.color=c;
});
