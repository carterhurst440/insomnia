// Select the active cast here. Everyone else stays in Ideas.
const mainIds=['andor','aster','banner','dimple','grudge','gullet','hitch','mirage','mire','murrow','ovation','plumb','lurch','pursuit','skip','tuck','vesper']
const byName=(a,b)=>a.name.localeCompare(b.name,'en')
const leads=mainIds.map(id=>cast.find(o=>o.id===id)).sort(byName)
const reserve=cast.filter(o=>!mainIds.includes(o.id)).sort(byName)
