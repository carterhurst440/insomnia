const game=`<div class="copy">${intro('Game · Rules in development','The Aura tournament','Finish with the most Aura when the communal pool runs out. Every stake changes both the risk of losing and how quickly the game can end.')}
<div class="balances"><div><small>Player A</small><b>100</b></div><div><small>Pool</small><b>1,000</b></div><div><small>Player B</small><b>100</b></div></div>
<h2>How a battle works</h2>
<ol class="steps"><li><b>Choose a Somni.</b> Each fighter has a positive minimum stake. More powerful fighters may demand more Aura.</li>
<li><b>Stake Aura.</b> Each player commits at least their fighter’s minimum. The stakes can differ. A stake of zero is never allowed.</li>
<li><b>Resolve the fight.</b> The opposing Somni battle. How abilities decide the winner is still in development.</li>
<li><b>Pay the winner.</b> The winner keeps their own stake, takes the loser’s stake and receives a match for their own stake from the communal pool.</li>
<li><b>Check the pool.</b> When it is empty, compare balances. The player with the most Aura wins.</li></ol>
<section class="panel"><small>Opening battle · Calculator</small><h2>Try the stakes</h2><p>Compare either outcome with the starting balances above. The example uses whole Aura and a minimum of one until individual fighter minimums are set.</p>
<div class="calc enhanced"><label>Player A stake<input type="number" inputmode="numeric" value="80" min="1" max="100"></label><label>Player B stake<input type="number" inputmode="numeric" value="20" min="1" max="100"></label></div>
<output aria-live="polite"><b>A wins · Stakes of 80 vs 20</b><br>A 200 · B 80 · Pool 920<br><br><b>B wins · Stakes of 80 vs 20</b><br>A 20 · B 200 · Pool 980</output>
<p>At 80 against 20, either winner gains 100. A risks four times as much and can draw four times as much from the pool. B risks less and can still win the full 100.</p></section>
<h2>Somni cards</h2><p>Every Somni card has exactly one type, and different artwork never changes it. You may start with any Somni identity that exists in the current era of play.</p>
<ul><li><b>Genesis</b> shows the original identity at the moment it was born.</li><li><b>Basic</b> shows the ordinary form.</li><li><b>Zeitgeist</b> shows the elevated form.</li></ul>
<p>A Zeitgeist card names a condition for a temporary transformation. Banner’s crowd crowns him by acclaim. Hitch draws power when spectators brace for a single blow. How those conditions translate to tabletop play remains open.</p>
<p>The printed statistics on early Grudge prototypes are retired.</p>
<h2>Distortion cards</h2><p>A Distortion card replaces an active Somni with the successor its history records.</p>
<ul><li>The pair must be a recognized Distortion. You cannot pick a new type freely.</li><li>The change lasts for the rest of the match, and the earlier identity cannot come back.</li><li>The successor can reach its own Zeitgeist.</li></ul>
<h2>Era cards</h2><p>An Era card sets when the battle happens: Ancient, Primitive or Modern. Only Somni born by then can enter, so an older Somni can still fight in a later era. The era also decides:</p>
<ul><li>Which identity exists at that time.</li><li>Whether a Zeitgeist is active.</li><li>Whether a Distortion has happened.</li><li>Whether a Somni has become Mythic.</li></ul>
<h2>Region cards</h2><p>A Region card sets where the battle happens: Somnia or Earth. Only Somni who can exist there can enter. Match its symbol to the badge on the Somni card.</p>
<h2>Catalyst cards <small>· Draft</small></h2><p>A Catalyst is the event that turns a Somni into its Zeitgeist. All Eyes Up turns Aster into Aster Z. When it can be played and how long it lasts are still open.</p>
<h2>Human cards</h2><p>A Human is a person in your corner, such as a coach, trainer, manager or strategist. Each has an ability of their own.</p>
<h2>Next playtest decisions</h2><ul><li>What happens when the Era changes after a Distortion card has been played.</li><li>When a Catalyst can be played, and how long the Zeitgeist lasts.</li><li>How many Humans a player can have.</li><li>How an Era card handles events that fall partway through it.</li><li>How abilities, timing and player choices resolve battles.</li><li>When players reveal their stakes and how each fighter’s minimum is set.</li><li>What happens in a drawn battle or when a player cannot cover a minimum.</li><li>How to pay the final match if the pool is smaller than the winning stake.</li><li>How to resolve equal balances at the end.</li></ul></div>`
