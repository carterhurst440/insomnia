const game=`<div class="copy">${intro('Game · Rules in development','The Aura tournament','Finish with the most Aura when the communal pool runs out. Every stake changes both the risk of losing and how quickly the game can end. This is a first draft to play, break and refine.')}
<div class="balances"><div><small>Player A</small><b>200</b></div><div><small>Pool</small><b>1,000</b></div><div><small>Player B</small><b>200</b></div></div>
<h2>Setup</h2><ul><li><b>Two players, head to head.</b> Each brings a deck of about 50 cards that mixes Somni with Era, Region, Catalyst and Human cards.</li>
<li><b>200 Aura each, 1,000 in the pool.</b> The small starting balance limits how quickly a player can stake their way to a win.</li>
<li><b>Opening Somni.</b> Your active Somni starts as a Basic or a Genesis. A Novelty is the exception and can start as its Zeitgeist.</li>
<li><b>Battle cards.</b> Battle cards come from their own shared deck, outside deck building. Each player draws one at the start of the game.</li></ul>
<h2>The age of play</h2><p>The table is always in an age: Ancient, Primitive or Modern. The age decides what form a Somni can take, or whether it can exist at all.</p>
<ul><li>Age cards are timed. <b>Primitive 2</b> changes the age to Primitive in two turns.</li><li>Age cards line up in a queue.</li></ul>
<h2>On-deck spots and blind stakes</h2><p>Before a battle, each player places Somni face down in their on-deck spots and stakes Aura on each one blind.</p>
<ul><li>Each stake is at least that Somni’s minimum Aura.</li><li><b>Stakes are locked</b> once placed. Only a card that says so can change one.</li><li>Number of spots: 3 or 5, still to be decided.</li></ul>
<p><b>The heart of the game is staking psychology.</b> Bluff by staking big on a weak Somni. Bait by staking low on a strong one.</p>
<h2>Starting a battle</h2><p>A battle can only start when a player plays a battle card. Battle cards vary in power:</p>
<ul><li>Some let you choose your fighter knowing the stakes.</li><li>Some make your opponent choose after yours is revealed.</li><li>Some have both players choose blind and reveal together.</li></ul>
<p>Deck cards can let you draw more battle cards. <b>After every battle, the loser draws the next battle card</b>, whoever started the fight. That gives the loser the default right to start the next battle.</p>
<h2>How a battle works <small>· Draft</small></h2><p>Battles are fought with lots of six-sided dice, a mix of Risk and Pokémon. Every Somni prints its own attack and block lines. There is no standard rule, so how a Somni fights is part of its character.</p>
<ul><li><b>The sword number is how many dice you roll.</b> A 6 means six dice, whichever attack you use.</li><li><b>The attack says what those dice do.</b> One might read “every 5 and 6 strikes.” Another might read “roll a run of 4 for 10 strikes.”</li><li><b>Block</b>, for example: roll as many dice as the attacker, every 1 to 3 negates a strike. Being tested: every 6 strikes back, so blocking is worth a turn.</li>
<li><b>One action per turn.</b> A player either attacks or defends, never both.</li>
<li><b>Strikes count down Resolve.</b> Each strike that gets through takes one Resolve. A Somni at 0 Resolve is defeated, so a weaker attacker can wear down a tougher Somni over several turns.</li>
<li>Abilities and other cards can reduce Resolve damage.</li></ul>
<h2>Type powers <small>· Draft</small></h2><p>Mix any types you like in a deck. There is no energy and nothing to match. Instead, every type has one power that all of its Somni share, so some types naturally beat others and some work best together. The short version is right under the art on every Somni card, beside a pointed label with the type’s symbol.</p>
<ul><li><b>Nightmare · Paralysis.</b> While a Nightmare is fighting, its rival cannot block.</li>
<li><b>Hallucination · Trade Places.</b> At any point on your turn, swap it with another Hallucination from your hand. Still to decide: whether the new one arrives with full Resolve or takes on the lost moons, and whether you can swap more than once a turn.</li>
<li><b>Dread · It’s Getting Closer.</b> Roll one extra die for each turn the battle has lasted, up to three.</li>
<li><b>Slumber · Deep Sleep.</b> Each time it blocks, it gets two moons back.</li>
<li><b>Lucid · Take Control.</b> After you roll, turn one die up or down by one.</li>
<li><b>Wonder · And Then Some.</b> Every 6 you roll adds another die.</li>
<li><b>Daydream · Head in the Clouds.</b> The first two strikes against it each battle miss.</li>
<li><b>Fantasy · Make Believe.</b> Use an attack from any Somni you have on deck, with your own dice.</li></ul>
<h2>Paying out</h2><ol class="steps"><li><b>Pay the winner.</b> The winner keeps their own stake, takes the loser’s stake and receives a match for their own stake from the communal pool.</li>
<li><b>Out of Aura, out of the game.</b> A player who reaches 0 Aura loses immediately.</li>
<li><b>Check the pool.</b> When it is empty, compare balances. The player with the most Aura wins.</li></ol>
<section class="panel"><small>Opening battle · Calculator</small><h2>Try the stakes</h2><p>Compare either outcome with the starting balances above. The example uses whole Aura and a minimum of one until individual fighter minimums are set.</p>
<div class="calc enhanced"><label>Player A stake<input type="number" inputmode="numeric" value="80" min="1" max="200"></label><label>Player B stake<input type="number" inputmode="numeric" value="20" min="1" max="200"></label></div>
<output aria-live="polite"><b>A wins · Stakes of 80 vs 20</b><br>A 300 · B 180 · Pool 920<br><br><b>B wins · Stakes of 80 vs 20</b><br>A 120 · B 300 · Pool 980</output>
<p>At 80 against 20, either winner gains 100. A risks four times as much and can draw four times as much from the pool. B risks less and can still win the full 100.</p></section>
<h2>Resolve on the card</h2><p>Resolve hangs down the right side of every Somni card as a banner in its type color, the twin of the suit banner on the left. Each numbered moon is one Resolve, and the color sinks into night as it hangs. <b>Lose a moon from the bottom for every strike that gets through. The number on your last moon is the Resolve you have left. No moons left, and the Somni is defeated.</b> The moons sit in the same places on every card, so a tough, defensive Somni’s banner hangs lower and you can see it from across the table. Moons 1 to 5 are white, 6 to 10 are gold, and 11 and 12 are ice blue. How players mark lost moons is still open.</p>
<h2>Somni cards</h2><p>Every Somni card has exactly one type, and different artwork never changes it. You may start with any Somni identity that exists in the current era of play.</p>
<ul><li><b>Genesis</b> shows the original identity at the moment it was born.</li><li><b>Basic</b> shows the ordinary form.</li><li><b>Zeitgeist</b> shows the elevated form.</li></ul>
<p>A Zeitgeist card names a condition for a temporary transformation. Banner’s crowd crowns him by acclaim. Hitch draws power when spectators brace for a single blow. How those conditions translate to tabletop play remains open.</p>
<p>The printed statistics on early Grudge prototypes are retired.</p>
<h2>Distortion cards</h2><p>A Distortion card replaces an active Somni with the successor its history records.</p>
<ul><li>The pair must be a recognized Distortion. You cannot pick a new type freely.</li><li>The change lasts for the rest of the match, and the earlier identity cannot come back.</li><li>The successor can reach its own Zeitgeist.</li></ul>
<h2>Era cards</h2><p>An Era card sets the age of play: Ancient, Primitive or Modern. Only Somni born by then can enter, so an older Somni can still fight in a later era. The era also decides:</p>
<ul><li>Which identity exists at that time.</li><li>Whether a Zeitgeist is active.</li><li>Whether a Distortion has happened.</li><li>Whether a Somni has become Mythic.</li></ul>
<h2>Region cards</h2><p>A Region card sets where the battle happens: Somnia or Earth. Only Somni who can exist there can enter. Match it to the symbol on the Somni’s banner.</p>
<h2>Catalyst cards <small>· Draft</small></h2><p>A Catalyst is the event that turns a Somni into its Zeitgeist. All Eyes Up turns Aster into Aster Z. When it can be played and how long it lasts are still open.</p>
<h2>Human cards</h2><p>A Human is a person in your corner, such as a coach, trainer, manager or strategist. Each has an ability of their own.</p>
<h2>Next playtest decisions</h2><ul><li>Whether each type power feels fair and fun, and whether a 6 on a block strikes back.</li><li>3 or 5 on-deck spots, and whether stake amounts are public.</li><li>Each Somni’s real Resolve. The moons on the cards now are the old defense numbers. Also whether damage carries over between battles.</li><li>Whether a Somni can retreat mid-battle, and whether a stake stays on a Somni across battles.</li><li>How on-deck spots refill after a battle.</li><li>How each fighter’s minimum Aura is set. One idea is to scale it with the Somni’s average strikes, blocks and Resolve.</li><li>What happens when the age changes after a Distortion card has been played.</li><li>When a Catalyst can be played, and how long the Zeitgeist lasts.</li><li>How many Humans a player can have.</li><li>What happens in a drawn battle or when a player cannot cover any minimum.</li><li>How to pay the final match if the pool is smaller than the winning stake.</li><li>How to resolve equal balances at the end.</li></ul></div>`
