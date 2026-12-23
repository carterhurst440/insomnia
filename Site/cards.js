/* Every card in the set. This is data only. The frame, border, fonts and icons come from card-engine.js.
   To add a card: put its art in cards/ and add a record here. Art never includes text or borders.
   template  basic | first-thought | zeitgeist
   fullArt   true for a full-art First Thought or Zeitgeist. Leave it out for the standard version
   special   novelty | mythic, for zeitgeist cards only
   type      exactly one, and it must match the character
   status    locked | draft
   title     footer center: epithet, First Thought year or Zeitgeist name
   crop      fit: cover | contain, plus optional zoom, x and y (0 to 1, center is .5) */
const cardSet=[
 {id:'skip-first-thought',template:'first-thought',fullArt:true,status:'locked',name:'Skip',type:'Daydream',aura:10,serial:'FT  ·  016',title:'Prehistory',
  ability:'Make Believe',text:'As long as Skip believes it, the air carries him like water.',
  ability2:'Origin',text2:'A ripple scattered the clouds on the lake. One fish stayed in the sky.',
  art:'cards/skip-first-thought.webp',crop:{fit:'cover'}},
 {id:'skip-basic',template:'basic',status:'locked',name:'Skip',type:'Daydream',aura:10,serial:'BA  ·  016',title:'The Sky Swimmer',
  ability:'Make Believe',text:'As long as Skip believes it, the air carries him like water.',
  ability2:'Sky Dive',text2:'Skip dives beneath a wave and rises out of a cloud.',
  art:'cards/skip-basic.webp',crop:{fit:'cover'}},
 {id:'skip-zeitgeist',template:'zeitgeist',status:'draft',name:'Skip',type:'Daydream',aura:'',serial:'ZG  ·  016',title:'Sky Tide',
  ability:'Sky Tide',text:'Skip raises the sea above the roofs, and boats sail into the clouds.',
  ability2:'Trigger',text2:'A whole town wishes it could fly.',
  art:'cards/skip-zeitgeist.webp',crop:{fit:'contain'}},
 {id:'andor-first-thought',template:'first-thought',fullArt:true,status:'draft',name:'Andor',type:'Hallucination',aura:'',serial:'FT  ·  026',title:'18,000 BCE',
  ability:'Double Sight',text:'The moth tracks light while the owl follows movement in shadow.',
  ability2:'Origin',text2:'Two people saw the same wings. One saw a moth. The other saw an owl.',
  art:'cards/andor-first-thought.webp',crop:{fit:'cover',zoom:1.1,y:.4125}},
 {id:'andor-basic',template:'basic',status:'draft',name:'Andor',type:'Hallucination',aura:'',serial:'BA  ·  026',title:'The Moth and the Owl',
  ability:'Double Sight',text:'The moth tracks light while the owl follows movement in shadow.',
  ability2:'Silent Strike',text2:'Andor flutters toward a flash and strikes silently at the hand that cast it.',
  art:'cards/andor-basic.webp',crop:{fit:'cover'}},
 {id:'andor-zeitgeist',template:'zeitgeist',status:'draft',name:'Andor',type:'Hallucination',aura:30,serial:'ZG  ·  026',title:'The Indivisible',
  ability:'One Wingbeat',text:'Andor shields an ally and strikes across the arena in a single pass.',
  ability2:'Trigger',text2:'Both sides of the crowd chant different names in the same rhythm.',
  art:'cards/andor-zeitgeist.webp',crop:{fit:'cover'}},
 {id:'mire-basic-moonlight',template:'basic',status:'draft',name:'Mire',type:'Nightmare',aura:'',serial:'BA  ·  024',title:'The Hold',
  ability:'Stay Awhile',text:'Mire takes hold of a rival at the moment they most need to move.',
  ability2:'Instigate',text2:'Mire starts a chase simply because he finds it entertaining.',
  art:'cards/mire-basic-moonlight.webp',crop:{fit:'cover',zoom:1.035}},
 {id:'mire-basic-terraces',template:'basic',status:'draft',name:'Mire',type:'Nightmare',aura:'',serial:'BA  ·  024',title:'The Hold',
  ability:'Stay Awhile',text:'Mire takes hold of a rival at the moment they most need to move.',
  ability2:'Instigate',text2:'Mire starts a chase simply because he finds it entertaining.',
  art:'cards/mire-basic-terraces.webp',crop:{fit:'cover'}},
 {id:'mire-zeitgeist-rocking-chair',template:'zeitgeist',fullArt:true,status:'draft',name:'Mire',type:'Nightmare',aura:'',serial:'ZG  ·  024',title:'Standstill',
  ability:'Standstill',text:'Mire rises to his full height. Nobody goes anywhere until he sits back down.',
  ability2:'Trigger',text2:'A whole city freezes at the moment it needs to run.',
  art:'cards/mire-zeitgeist-rocking-chair.webp',crop:{fit:'cover'}},
 {id:'mire-zeitgeist-bedside',template:'zeitgeist',status:'draft',name:'Mire',type:'Nightmare',aura:'',serial:'ZG  ·  024',title:'Standstill',
  ability:'Standstill',text:'Mire rises to his full height. Nobody goes anywhere until he sits back down.',
  ability2:'Trigger',text2:'A whole city freezes at the moment it needs to run.',
  art:'cards/mire-zeitgeist-bedside.webp',crop:{fit:'cover',y:.204}},
 {id:'pursuit-zeitgeist-maze',template:'zeitgeist',fullArt:true,status:'draft',name:'Pursuit',type:'Nightmare',aura:'',serial:'ZG  ·  025',title:'Nowhere to Run',
  ability:'Nowhere to Run',text:'Pursuit’s front legs open into wings, and distance stops meaning anything.',
  ability2:'Trigger',text2:'A city looks over its shoulder at once.',
  art:'cards/pursuit-zeitgeist-maze.webp',crop:{fit:'cover'}}
]
if(typeof module!=='undefined')module.exports=cardSet
