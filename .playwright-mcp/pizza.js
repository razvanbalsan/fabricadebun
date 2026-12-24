async (outer) => { const out=[]; const ctx=await outer.context().browser().newContext({serviceWorkers:'block',viewport:{width:390,height:900}}); const errs=[];
 const open=async u=>{const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.goto('http://localhost:8123/'+u); return p;};
 const N=await open('calculator-drojdie.html'), O=await open('.playwright-mcp/old/calculator-drojdie.html');
 const read=p=>p.evaluate(()=>['sf-yeast-pct','sf-yeast-g','sf-ferm-note','res-main','res-yeast-pct','answer-value','answer-detail'].map(i=>document.getElementById(i).textContent).join(' / '));
 let same=0,diff=[];
 for(const type of ['idy','ady','cy','sourdough']) for(const cold of [0,1]) for(const lvl of ['simple','advanced']) { for(const p of [N,O]) await p.evaluate(([type,cold,lvl])=>{const y=document.getElementById('yeast-type');y.value=type;onYeastTypeChange();setComplexity(lvl); if(simpleColdOn!=!!cold)toggleSimpleCold(); if(coldOn!=!!cold)toggleCold(); document.getElementById('salt').value=2.5; calculate();},[type,cold,lvl]); const a=await read(N),b=await read(O); a===b?same++:diff.push(type+cold+lvl+'\n new '+a+'\n old '+b); }
 out.push('bread same '+same+' diff '+diff.length, ...diff);
 await N.reload(); const set=(id,v)=>N.fill('#'+id,String(v));
 await N.selectOption('#yeast-type','idy'); await N.selectOption('#dough-style','pizza');
 const note=()=>N.textContent('#pizza-note');
 for(const [t,h] of [[20,3],[20,8],[20,24],[25,24],[40,8]]){ await set('sf-room-temp',t); await set('sf-room-hours',h); out.push(t+'C '+h+'h: '+await read(N)+' | '+(await note()).slice(0,40)); }
 await set('sf-room-temp',20); await set('sf-room-hours',4); await N.click('#sf-cold-switch'); out.push('24h4+4h20: '+await read(N));
 await set('sf-room-hours',0); await set('sf-cold-hours',0); out.push('no time: '+await read(N)+' | '+(await note()).slice(0,40));
 await set('sf-room-hours',24); await N.screenshot({path:'.playwright-mcp/pizza-390.png',fullPage:true});
 await N.click('#lvl-advanced'); out.push('adv yeast: '+await read(N)); await N.click('#mode-time'); await N.fill('#yeast','0.05'); out.push('adv time: '+await read(N));
 await N.click('.lang-toggle [data-lang=en]'); out.push(await note());
 await N.selectOption('#yeast-type','sourdough'); out.push('sd: row '+await N.isVisible('#dough-style')+' note '+await N.isVisible('#pizza-note'));
 await N.selectOption('#yeast-type','idy'); await N.click('#lvl-simple'); await N.setViewportSize({width:1440,height:1000}); await N.screenshot({path:'.playwright-mcp/pizza-1440.png',fullPage:true});
 for(const w of [320,960,1440]){ await N.setViewportSize({width:w,height:900}); out.push(w+' over '+await N.evaluate(()=>document.documentElement.scrollWidth-innerWidth)); }
 const pdf=await N.pdf({format:'A4',printBackground:true}); out.push('pages '+(pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length);
 await ctx.close(); return out.join('\n')+'\nerrors: '+errs.join(';'); }
