const $=id=>document.getElementById(id);
let items=JSON.parse(localStorage.getItem('eraAgenda')||'[]');
function fmt(mins){mins=((mins%1440)+1440)%1440;let h=Math.floor(mins/60),m=mins%60;const ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+ap;}
function startMins(){const[a,b]=$('start').value.split(':').map(Number);return(a||0)*60+(b||0);}
function save(){localStorage.setItem('eraAgenda',JSON.stringify(items));}
function render(){let t=startMins(),total=0;const list=$('list');list.innerHTML='';
 if(!items.length)list.innerHTML='<p class="muted">No items yet. Add your first agenda item above, or load the template.</p>';
 items.forEach((it,i)=>{total+=it.mins;const div=document.createElement('div');div.className='item';
  div.innerHTML='<h3></h3><p class="muted"></p><div class="row"><button class="btn small ghost" data-a="up">↑ Up</button><button class="btn small ghost" data-a="down">↓ Down</button><button class="btn small ghost" data-a="del">Delete</button></div>';
  div.querySelector('h3').textContent=(i+1)+'. '+it.title;
  div.querySelector('p').textContent=fmt(t)+' – '+fmt(t+it.mins)+' · '+it.mins+' min'+(it.owner?' · Owner: '+it.owner:'');
  div.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
   if(a==='del')items.splice(i,1);
   if(a==='up'&&i>0)[items[i-1],items[i]]=[items[i],items[i-1]];
   if(a==='down'&&i<items.length-1)[items[i+1],items[i]]=[items[i],items[i+1]];
   save();render();});
  list.appendChild(div);t+=it.mins;});
 $('totalMins').textContent=total;$('itemCount').textContent=items.length;$('endTime').textContent=items.length?fmt(startMins()+total):'—';}
$('addItem').onclick=()=>{const title=$('itemTitle').value.trim(),mins=Math.max(1,Math.min(240,+$('itemMins').value||15));
 if(!title){$('msg').textContent='Write an agenda item first.';return;}
 items.push({title,mins,owner:$('itemOwner').value.trim()});$('itemTitle').value='';$('itemOwner').value='';$('msg').textContent='✓ Item added.';save();render();};
$('template').onclick=()=>{items=[{title:'Welcome and goals',mins:5,owner:''},{title:'Progress updates',mins:15,owner:''},{title:'Problems and blockers',mins:10,owner:''},{title:'Decisions needed',mins:15,owner:''},{title:'Action items and owners',mins:10,owner:''},{title:'Wrap up',mins:5,owner:''}];save();render();$('msg').textContent='✓ Template loaded — edit owners and times as you like.';};
$('clearAll').onclick=()=>{items=[];save();render();$('msg').textContent='Agenda cleared.';};
$('copyBtn').onclick=async()=>{let t=startMins();const lines=[$('title').value,'Starts '+fmt(t),''];
 items.forEach((it,i)=>{lines.push((i+1)+'. '+it.title+' ('+fmt(t)+'–'+fmt(t+it.mins)+', '+it.mins+' min'+(it.owner?', '+it.owner:'')+')');t+=it.mins;});
 lines.push('','Total: '+items.reduce((s,i)=>s+i.mins,0)+' minutes, ends '+fmt(t));
 try{await navigator.clipboard.writeText(lines.join('\n'));$('msg').textContent='✓ Agenda copied — paste it anywhere.';}catch(e){$('msg').textContent='Copy was blocked by the browser.';}};
$('printBtn').onclick=()=>window.print();
$('start').onchange=render;render();
