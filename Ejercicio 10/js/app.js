const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
const info={rojo:'Detente',amarillo:'Precaución',verde:'Puedes avanzar'};
document.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  const act=b.dataset.c;
  Object.keys(info).forEach(c=>$('l-'+c).classList.toggle(c,c===act));
  $('msg').textContent=info[act];
}));
