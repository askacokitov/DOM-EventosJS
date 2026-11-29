const $=i=>document.getElementById(i);
const on=(i,e,f)=>$(i).addEventListener(e,f);
on('btn','click',()=>{
  const v=$('prod').value.trim();
  if(!v){$('aviso').textContent='Escribe un producto antes de agregar.';return;}
  $('aviso').textContent='';
  const li=document.createElement('li');li.textContent=v;$('lista').appendChild(li);
  $('prod').value='';$('prod').focus();
});
