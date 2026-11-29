const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
on('tarea','keydown',e=>{
  const v=e.target.value.trim();
  if(e.key==='Enter'&&v){$('salida').textContent='Nueva tarea: '+v;e.target.value='';}
});
