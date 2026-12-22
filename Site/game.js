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
<h2>Cards and transformations</h2><p>A Zeitgeist card names a condition for a temporary transformation. Banner’s crowd crowns him by acclaim. Hitch draws power when spectators brace for a single blow. How those conditions translate to tabletop play remains open.</p>
<p>Card editions can depict the same Somni in different scenes. The two-form rule still applies. The printed statistics on early Grudge prototypes are retired.</p>
<h2>Next playtest decisions</h2><ul><li>How abilities, timing and player choices resolve battles.</li><li>When players reveal their stakes and how each fighter’s minimum is set.</li><li>What happens in a drawn battle or when a player cannot cover a minimum.</li><li>How to pay the final match if the pool is smaller than the winning stake.</li><li>How to resolve equal balances at the end.</li></ul></div>`
