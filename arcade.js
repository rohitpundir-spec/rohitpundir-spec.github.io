function mountArcade(){
const edu=document.getElementById('Education');
if(!edu||document.getElementById('Arcade'))return;
const section=document.createElement('section');section.id='Arcade';
section.innerHTML=`<style>
#Arcade{scroll-margin-top:76px;padding:70px 0;background:var(--surface)}
.duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:24px}
.duo a{display:block;border-radius:18px;overflow:hidden;background:var(--bg);border:1px solid var(--line);color:var(--fg);transition:transform .2s}
.duo a:hover{transform:translateY(-4px);border-color:var(--accent)}
#Arcade .duo svg{display:block;width:100%;height:auto;aspect-ratio:420/170}.duo strong{font-size:clamp(21px,2vw,29px);display:block}.duo div{padding:25px}.duo span{display:block;line-height:1.6;margin:9px 0 20px;color:var(--sub)}.duo b{color:var(--accent)}
</style><div class="wrap"><div class="label">After Hours Arcade</div><h2>Browse games created by me</h2><div class="duo">
<a href="/arcade/nebula-raid.html"><svg viewBox="40 0 420 170" aria-hidden="true"><defs><radialGradient id="gal"><stop stop-color="#6335b3"/><stop offset="1" stop-color="#0d0d30"/></radialGradient></defs><rect width="500" height="170" fill="url(#gal)"/><g fill="#abeaff">${Array.from({length:110},(_,i)=>'<circle cx="'+i*137%500+'" cy="'+i*i*13%169+'" r="'+(i%4+1)*.38+'"/>').join('')}</g><path fill="#ff6be1" d="M235 110L250 163 265 110"/><path fill="#80faff" d="M250 15L269 72 307 110 307 125 250 103 193 125 193 110 231 72Z"/><path fill="#4141aa" d="M250 43L265 99 250 88 235 99Z"/><path stroke="#fd69cb" stroke-width="5" d="M203 78V46M297 78V46M113 8V36M387 8V36"/></svg><div><strong>Nebula Raid</strong><span>Dodge the fleet, collect upgrades and take on a flagship every two minutes.</span><b>Play Nebula Raid →</b></div></a>
<a href="/arcade/last-light.html"><svg viewBox="40 0 420 170" aria-hidden="true"><rect width="500" height="170" fill="#553334"/><circle cx="258" cy="92" r="80" fill="#ffac54"/><path fill="#292129" d="M0 61L87 88V39H99V92L150 111 360 112 395 86V52H410V79L500 38V170H0Z"/><g stroke="#14191b" stroke-linecap="round"><path d="M186 126H316" stroke-width="38"/><path d="M250 84L354 42" stroke-width="13"/></g><path fill="#596154" d="M157 114L183 93H213L225 68H268L289 93H320L343 114Z"/><path stroke="#aaa17b" stroke-width="6" d="M186 126H317" stroke-dasharray="9 8"/></svg><div><strong>Last Light: Scrapyard Run</strong><span>Steer your tank through the scrapyard and survive each growing wave of enemies.</span><b>Play Last Light →</b></div></a></div></div>`;
edu.before(section);
document.querySelector('nav a[href="#Projects"]')?.insertAdjacentHTML('afterend','<a href="#Arcade">Arcade</a>');
if(location.hash==='#Arcade')section.scrollIntoView()
}
window.addEventListener('load',mountArcade)
