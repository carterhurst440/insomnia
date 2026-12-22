const all=(q,root=document)=>Array.from(root.querySelectorAll(q))
const $=s=>document.querySelector(s),main=$('#game'),viewer=$('dialog')
function calculate(){
 const [a,b]=[...main.querySelectorAll('input')].map(x=>Number(x.value))
 function result(t,x,y){return `<b>${t} wins</b> · Gains ${x+y} Aura (${y} from rival + ${x} from pool)<br>A ${t==='A'?100+x+y:100-y} &nbsp; · &nbsp; B ${t==='B'?100+x+y:100-y} &nbsp; · &nbsp; Pool ${1000-x}`}
 main.querySelector('output').innerHTML=[a,b].every(x=>Number.isInteger(x)&&x>=1&&x<=100)?result('A',a,b)+'<br><br>'+result('B',b,a):'Enter whole stakes from 1 to 100.'
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-file],[data-preview]')
 if(!btn)return
 const pic=btn.querySelector('img'),large=viewer.querySelector('img'),link=viewer.querySelector('a')
 large.src=pic.src;large.alt=pic.alt;large.className=''
 viewer.querySelector('strong').textContent=pic.alt
 const solo=btn.dataset.preview||pic.src.startsWith('data:')||btn.classList.contains('study')&&btn.dataset.file!=='andor'&&!btn.dataset.file.startsWith('form-')
 link.download=btn.dataset.preview||btn.dataset.file+(solo?'.webp':'.png')
 link.href=solo?pic.src:'originals/'+link.download
 if(btn.dataset.preview?.endsWith('.webp')){
  const original=btn.closest('figure').querySelector('a[download]')
  link.href=original.href;link.download=original.download;large.src=original.href
 }
 large.style.background=btn.classList.contains('night')?'#0a1531':''
 viewer.showModal();viewer.scrollTo(0,0)
})
viewer.querySelector('img').onclick=e=>e.target.classList.toggle('zoom')
viewer.querySelector('button').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
if(main){all('input',main).forEach(el=>el.oninput=calculate);calculate()}
document.body.classList.add('ready')

function pageChanged(){
 if(document.body.classList.contains("individual"))return
 if(location.hash==='#world')location.replace('#lore')
 if(viewer.open)viewer.close()
 const target=document.getElementById(location.hash.slice(1))
 const active=target?.classList.contains('page')?target:$('#somni')
 const key=active.classList.contains('profile')?'somni':active.id
 all('nav a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 document.title=active.querySelector('h1').textContent+' · INSOMNIA'
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',pageChanged)
pageChanged()
function filterIdeas(){
 const search=$('#ideas input').value.toLowerCase().trim(),topic=$('#ideas select').value
 let count=0
 for(const row of all('.idea')){
  row.hidden=!!((topic&&row.dataset.group!==topic)||!(row.dataset.group+' '+row.textContent).toLowerCase().includes(search))
  if(!row.hidden)count++
 }
 for(const g of all('.group'))g.hidden=!g.querySelector('.idea:not([hidden])')
 $('#empty').hidden=count!==0
}
if($('#ideas input'))$('#ideas input').oninput=$('#ideas select').onchange=filterIdeas
for(const rail of all('.rail')){
 const thumbs=all('.card',rail)
 if(thumbs.length<2)continue
 let current=0
 function move(step){
  if(rail.scrollWidth<=rail.clientWidth+1){
   if(step>0)rail.append(rail.firstElementChild);else rail.prepend(rail.lastElementChild)
   rail.firstElementChild.focus({preventScroll:true});return
  }
  current=(current+step+thumbs.length)%thumbs.length
  thumbs[current].focus({preventScroll:true})
  rail.scrollTo({left:thumbs[current].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 thumbs.forEach((el,i)=>el.onfocus=()=>current=i)
 all('[data-step]',rail.parentNode).forEach(b=>b.onclick=()=>move(+b.dataset.step))
 rail.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}
}
