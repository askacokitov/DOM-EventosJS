const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
const mins=document.querySelectorAll('.thumbs img');
mins.forEach(m=>m.addEventListener('click',()=>{
  $('grande').src=m.dataset.g;
  $('titulo').textContent=m.dataset.t;
  mins.forEach(x=>x.classList.toggle('activa',x===m));
}));
