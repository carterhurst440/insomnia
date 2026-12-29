// Draft story calendar. Negative years are BCE. There is no year zero.
const referenceYear=2050
const cardAges={plumb:1460,banner:612,dimple:3208,orrery:29,hitch:377}
const proposedYears={
 andor:-18000,pursuit:-26000,mire:-26000,lurch:-300000,aster:-1500,atom:-450,'atom-d':1945,margin:953,spore:-7000,lapse:-100000,tuck:-80000,murrow:1887,kite:1903,noon:1370,vesper:-22000,ovation:2006,
 marrow:1543,lull:-40000,ravel:1490,pall:1861,regent:1661,
 tumble:1885,knell:1286,pip:1877,grudge:-6500,hush:1781,
 mirage:1895,gullet:-16000,caldera:-74000,fable:1500,wake:2050
}
function dateOf(id){
 if(id==='pursuit-kindred')return {year:null,label:'Not set yet',source:'The idea needs moving vehicles'}
 if(id==='skip')return {year:null,label:'Prehistory',source:'Genesis · exact date unknown'}
 const age=cardAges[id]
 const offset=referenceYear-age
 const year=age==null?proposedYears[id]:(offset<=0?offset-1:offset)
 if(!Number.isInteger(year)||year===0)throw Error('Genesis year required for '+id)
 const label=(['tuck','lurch','atom','margin','spore','lapse'].includes(id)?'Circa ':'')+(year<0?(-year).toLocaleString('en-US')+' BCE':year+' CE')
 const source=age!=null?'Card age · '+age.toLocaleString('en-US')+' years in '+referenceYear:id==='mirage'?'Disputed · proposed date':'Proposed date'
 return {year,label,source}
}

// Eras come from the Genesis year. Rename an era or move its start here and every page follows.
// from: first year of the era. pace: new Somni per century. alive: how many remain today.
const eras=[
 {name:'Ancient',from:-Infinity,span:'Before 1 CE',pace:'1 or 2',alive:'Fewer than 30',why:'The oldest and rarest Somni. Few people meant few shared dreams, and before about 3000 BCE a thousand years could pass without a new Somni. Most Ancients have since died, often because the people who dreamed them were gone. Each survivor embodies something humans have never stopped feeling.'},
 {name:'Primitive',from:1,span:'1 to 1599 CE',pace:'3 to 5',alive:'50 to 80',why:'From the first century through the Dark Ages and beyond. Kingdoms, trade and faith carry the same dream to more minds, and more Somni begin to appear.'},
 {name:'Modern',from:1600,span:'1600 CE to now',pace:'100 or more',alive:'400 or more',why:'More dreamers than ever before, and constant invention. New Somni arrive every year.'}]
function eraOf(id){
 const {year}=dateOf(id)
 if(id==='pursuit-kindred')return {name:'Era not set'}
 return year==null?eras[0]:eras.findLast(e=>year>=e.from)
}

// Where a Somni can exist: 'Somnia', 'Earth' or 'Both'. Drafts. Anyone not listed has no realm badge yet.
const realms={pursuit:'Both',mire:'Both',grudge:'Both',murrow:'Both'}
for(const [id,realm] of Object.entries(realms))if(!['Somnia','Earth','Both'].includes(realm))throw Error('Unknown realm for '+id)
