// Select the active cast here. Everyone else stays in Ideas.
const mainIds=['andor','aster','atom','atom-d','gullet','lapse','lurch','margin','mire','pursuit','skip','spore','tuck']
const byName=(a,b)=>a.name.localeCompare(b.name,'en')
const leads=mainIds.map(id=>cast.find(o=>o.id===id)).sort(byName)
const reserve=cast.filter(o=>!mainIds.includes(o.id)).sort(byName)
