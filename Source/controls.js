const $=q=>document.querySelector(q),cv=$('canvas'),drafts=defaults.map(v=>({v:[...v]})),arts=[],get=i=>drafts[i];let ix=0
function refresh(){
const d=get(ix),art=arts[ix],ok=draw(cv,ix,d,art);if(!art)guide(cv,ix)
$('#warn').textContent=!ok?'Shorten the effect text to fit.':!art?'Add art or download a transparent overlay.':''
$('#export').disabled=!art||!ok;$('#overlay').disabled=!ok;$('#adjust').hidden=!art
}
function select(i){
ix=i;let d=get(i);document.querySelectorAll('nav button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
$('#mode').value=d.mode||'contain';$('#tip').textContent=i===0?'Full art · 1000 × 1400 px. Keep the lower quarter clear for the gold edition label and rules.':i===2?'Art fills the 952 × 932 px upper section. Keep the top fifth quiet for the name and Aura. Choose Fit illustration to keep the whole image visible.':'Drop art on the preview or choose a file. A square transparent PNG works best. Paper color '+(i===1?'#0B0A0D':'#FFF0D7')+'.'
$('#editor').replaceChildren();$('#adjust').replaceChildren()
for(let k of ['zoom','x','y']){let a=document.createElement('input'),l=document.createElement('label');l.textContent=({zoom:'Zoom',x:'Horizontal',y:'Vertical'})[k];a.type='range';a.min=k==='zoom'?.4:0;a.max=k==='zoom'?3:1;a.step=.01;a.value=d[k]??(k==='zoom'?1:.5);a.oninput=()=>{d[k]=+a.value;refresh()};l.append(a);$('#adjust').append(l)}
for(let j of [0,1,...(i<3?[7]:[]),2,3,4,6,5,8]){
let label=document.createElement('label'),field=document.createElement(i===5&&j===1?'select':[4,5].includes(j)?'textarea':'input')
if(field.tagName==='SELECT')for(let n of ['Somnia','Earth'])field.add(new Option(n,n))
if(j===1&&i<3)field.setAttribute('list','types');label.textContent=fields[i][j];field.value=d.v[j]||'';field.maxLength=[34,36,43,44,165,165,44,5,18][j]
field.oninput=()=>{d.v[j]=field.value;refresh()};label.append(field);$('#editor').append(label)}
refresh()}
kinds.forEach((n,i)=>{let b=document.createElement('button');b.textContent=n;b.onclick=()=>select(i);$('nav').append(b)})
function download(blob,ext){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Insomnia-'+kinds[ix].replace(' ','-')+'-'+(get(ix).v[0]||'Blank').replace(/[^a-z0-9]+/gi,'-')+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
for(let id of ['export','overlay','frame'])$('#'+id).onclick=()=>{const out=document.createElement('canvas');draw(out,ix,get(ix),id==='export'?arts[ix]:null,id==='frame');out.toBlob(b=>download(b,'-'+id+'.png'))}
async function picture(src){if(!/^data:image\/(png|jpeg|webp);base64,/i.test(src))throw Error();let a=new Image();a.src=src;await a.decode();return a}
function upload(f){if(!f)return;let i=ix,r=new FileReader();r.onload=async()=>{try{arts[i]=await picture(r.result);Object.assign(get(i),{img:r.result,demo:false,mode:get(i).mode||'contain',x:.5,y:.5,zoom:1});select(i)}catch{alert('Choose a PNG, JPEG or WebP image.')}};r.readAsDataURL(f)}
$('#upload').onchange=e=>{upload(e.target.files[0]);e.target.value=''}
cv.ondragover=e=>e.preventDefault();cv.ondrop=e=>{e.preventDefault();upload(e.dataTransfer.files[0])}
$('#remove').onclick=()=>{delete get(ix).img;arts[ix]=null;select(ix)}
$('#save').onclick=()=>download(new Blob([JSON.stringify({template:ix,card:get(ix)})],{type:'application/json'}),'.json')
$('#load').onchange=async e=>{try{let {template:i,card:d}=JSON.parse(await e.target.files[0].text());if(!Number.isInteger(i)||!kinds[i]||!Array.isArray(d.v)||![7,9].includes(d.v.length)||d.v.some(s=>typeof s!=='string')||['zoom','x','y'].some(k=>d[k]!=null&&!Number.isFinite(d[k])))throw Error();let art=d.img?await picture(d.img):null;arts[i]=art;while(d.v.length<9)d.v.push("");drafts[i]=d;select(i)}catch{alert('Open a card JSON saved by this editor.')}e.target.value=''}
$('#clear').onclick=()=>{if(confirm('Clear the artwork and text in this tab?')){drafts[ix]={mode:ix===0||ix===2?'cover':'contain',v:[...defaults[ix]]};arts[ix]=null;select(ix)}}

$('#mode').onchange=e=>{get(ix).mode=e.target.value;refresh()}
async function sample(i){let img=await picture(images[i]);arts[i]=img;drafts[i]={v:[...examples[i]],img:images[i],demo:i===2,y:i===0?0.444:.5,mode:i===0||i===2?'cover':'contain'};if(i===ix)select(i)}
$('#sample').onclick=()=>{if(confirm('Replace the current card with the example?'))sample(ix)}
select(0)
Promise.all(kinds.map((_,i)=>sample(i))).then(()=>document.fonts.ready).then(refresh)
