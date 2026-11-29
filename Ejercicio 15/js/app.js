const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
let ts=[],filtro='todas';
function pintar(){
  $('pend').textContent=ts.filter(t=>!t.h).length;
  const l=$('lista');l.innerHTML='';
  ts.filter(t=>filtro==='todas'||(filtro==='pendientes')===!t.h).forEach(t=>{
    const li=document.createElement('li');
    li.title='Prioridad '+t.p;li.className=t.h?'hecha':'';
    li.textContent=`${t.n} (${t.p}) `;
    const c=document.createElement('button');c.textContent='Completar';c.disabled=t.h;
    c.addEventListener('click',()=>{t.h=true;pintar();});
    const e=document.createElement('button');e.textContent='Eliminar';
    e.addEventListener('click',()=>{ts=ts.filter(x=>x!==t);pintar();});
    li.append(c,e);l.appendChild(li);
  });
}
on('btn','click',()=>{
  const n=$('tarea').value.trim();
  if(!n)return;
  ts.push({n,p:$('prio').value,h:false});$('tarea').value='';pintar();
});
on('filtro','change',e=>{filtro=e.target.value;pintar();});
pintar();
