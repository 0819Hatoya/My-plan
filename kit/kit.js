/* MY Design System kit v1. Usage: <link rel="stylesheet" href="kit.css"><script src="kit.js"></script>, root element gets class "my-root". */
(function(){
var MY=window.MY={};
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function ease(p){return 1-Math.pow(1-p,3);}
function esc(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML;}
MY.esc=esc;
var EZ='cubic-bezier(.55,0,.3,1)';

/* Mark: navy line only, 24px viewBox, stroke 2, round caps, currentColor */
MY.marks={up:'<path d="M6 14l6-6 6 6"/>',down:'<path d="M6 10l6 6 6-6"/>',dumbbell:'<path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',undo:'<path d="M9 6L4 11l5 5"/><path d="M4 11h9a5 5 0 0 1 0 10h-3"/>',play:'<path d="M8 5l11 7-11 7z"/>',book:'<path d="M3 5.5C5 4.5 8 4.5 12 6.5 16 4.5 19 4.5 21 5.5V18.5C19 17.5 16 17.5 12 19.5 8 17.5 5 17.5 3 18.5Z"/><path d="M12 6.5V19.5"/>',ball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',abc:'<path d="M5 19L12 5l7 14"/><path d="M8 14h8"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',loop:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',chart:'<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',tune:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',week:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18M3 15h18"/>',flag:'<path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/>',pin:'<path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/><path d="M12 14v7"/>'};
/* Marks adopted 2026-12-06 */
MY.marks.plus='<path d="M12 5v14M5 12h14"/>';
MY.marks.minus='<path d="M5 12h14"/>';
MY.marks.close='<path d="M6 6l12 12M18 6L6 18"/>';
MY.marks.trash='<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5.5M14 11v5.5"/>';
MY.marks.edit='<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M13.5 7l3 3"/>';
MY.marks.search='<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/>';
MY.marks.save='<path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M4 15v5h16v-5"/>';
MY.marks.redo='<path d="M15 6l5 5-5 5"/><path d="M20 11h-9a5 5 0 0 0 0 10h3"/>';
MY.marks.hist='<path d="M3.5 12A8.5 8.5 0 1 0 12 3.5a9 9 0 0 0-6.2 2.7L3.5 8.5"/><path d="M3.5 4v4.5H8"/><path d="M12 7.5V12l3.5 2"/>';
MY.marks.clock='<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>';
MY.marks.timer='<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2 1.5"/><path d="M10 2.5h4"/><path d="M18.5 6L20 4.5"/>';
MY.marks.hourglass='<path d="M6 3h12M6 21h12"/><path d="M7.5 3c0 5 9 5 9 9s-9 4-9 9"/><path d="M16.5 3c0 5-9 5-9 9s9 4 9 9"/>';
MY.marks.bell='<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 21h4"/>';
MY.marks.wallet='<path d="M18 6.5V5a1.5 1.5 0 0 0-1.5-1.5H6A3 3 0 0 0 3 6.5"/><rect x="3" y="6.5" width="18" height="13.5" rx="2.5"/><path d="M16 13.25h1.5"/>';
MY.marks.note='<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18"/><path d="M12.5 8h3M12.5 12h3"/>';
MY.marks.drop='<path d="M12 3.5c3 4.2 6 7.4 6 10.9a6 6 0 0 1-12 0c0-3.5 3-6.7 6-10.9z"/>';
MY.marks.heart='<path d="M12 20s-8-4.8-8-10.8A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 8 2.7C20 15.2 12 20 12 20z"/>';
MY.marks.bed='<path d="M3 19V6"/><path d="M3 15h18v4"/><path d="M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="2"/>';
MY.marks.scale='<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 10a4 4 0 0 1 8 0"/><path d="M12 10l1.5-2"/>';
MY.marks.shoe='<path d="M3 17V9l4 .6 3.2 3.4c3 1.2 7 .9 9.3 2A2.3 2.3 0 0 1 21 17z"/><path d="M3 20.5h18"/><path d="M11 12.6l1.6-1.6M13.8 13.5l1.6-1.6"/>';
MY.marks.cup='<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5V6M12 3.5V6"/>';
MY.marks.pause='<path d="M9 6v12M15 6v12"/>';
MY.marks.star='<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>';
MY.marks.tag='<path d="M3.5 12.5v-8a1 1 0 0 1 1-1h8l8.5 8.5-8.5 8.5z"/><circle cx="8" cy="8" r="1.5"/>';
MY.marks.list='<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".8"/><circle cx="4.5" cy="12" r=".8"/><circle cx="4.5" cy="18" r=".8"/>';
MY.marks.tiles='<rect x="3" y="3" width="10" height="11" rx="2"/><rect x="15" y="3" width="6" height="7" rx="2"/><rect x="15" y="12" width="6" height="9" rx="2"/><rect x="3" y="16" width="10" height="5" rx="2"/>';
MY.marks.filter='<path d="M4 5h16l-6 7.5V18l-4 2v-7.5z"/>';
MY.marks.sort='<path d="M7 4v16"/><path d="M4 17l3 3 3-3"/><path d="M17 20V4"/><path d="M14 7l3-3 3 3"/>';
MY.marks.lock='<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
MY.marks.user='<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c0-4 3.4-6 7.5-6s7.5 2 7.5 6"/>';
MY.marks.eye='<path d="M2 12c3-5 6.5-7 10-7s7 2 10 7c-3 5-6.5 7-10 7S5 17 2 12z"/><circle cx="12" cy="12" r="3"/>';
MY.marks.folder='<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H9l2 3h7.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>';
MY.marks.target='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>';
MY.marks.crown='<path d="M4 18L3 7.5l5 4 4-6.5 4 6.5 5-4-1 10.5z"/><path d="M4 21h16"/>';
MY.marks.bulb='<path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/><path d="M9.5 19h5M10.5 21.5h3"/>';
MY.marks.music='<path d="M9 18V5.5l11-2V16"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>';
MY.marks.place='<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>';
MY.marks.train='<rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 10.5h14"/><circle cx="9" cy="13.8" r=".8"/><circle cx="15" cy="13.8" r=".8"/><path d="M8 21l2-4M16 21l-2-4"/>';
MY.marks.torii='<path d="M3 5c6 1.2 12 1.2 18 0"/><path d="M5 9.5h14"/><path d="M7 6v15M17 6v15"/><path d="M12 6.2v3.3"/>';
MY.marks.scroll='<path d="M7 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7"/><path d="M5 4a2 2 0 0 1 2 2v12a2 2 0 0 1-4 0V6a2 2 0 0 1 2-2z"/><path d="M16 8v8M12.5 8v5"/>';
MY.marks.tate='<path d="M18 4v16M12 4v12M6 4v8"/>';
MY.marks.sheet='<rect x="4" y="4" width="6" height="3.2" rx="1.6"/><rect x="14" y="4" width="6" height="3.2" rx="1.6"/><rect x="4" y="10.4" width="6" height="3.2" rx="1.6"/><rect x="14" y="10.4" width="6" height="3.2" rx="1.6"/><rect x="4" y="16.8" width="6" height="3.2" rx="1.6"/><rect x="14" y="16.8" width="6" height="3.2" rx="1.6"/><path d="M5.6 5.6h2.8M15.6 12h2.8M5.6 18.4h2.8"/>';
MY.marks.test='<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 12l2 2 4-4.5"/>';
MY.marks.link='<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>';
MY.marks.more='<circle cx="5.5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="18.5" cy="12" r=".9"/>';
MY.marks.left='<path d="M14 6l-6 6 6 6"/>';
MY.marks.right='<path d="M10 6l6 6-6 6"/>';
MY.marks.coins='<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/><path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>';
MY.marks.ear='<path d="M7 9a5 5 0 0 1 10 0c0 3-2.5 4-3 6.5-.4 2-1.6 3.5-3.5 3.5A2.5 2.5 0 0 1 8 16.5"/><path d="M10 9.5a2 2 0 0 1 4 0c0 1.2-1 1.6-1.4 2.4"/>';
MY.mark=function(k,z){z=z||24;return '<svg viewBox="0 0 24 24" width="'+z+'" height="'+z+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(MY.marks[k]||'')+'</svg>';};

/* Press: the tap motion for anything tappable. Uses the independent `scale` property + WAAPI, so it never fights the element's own transform/transition. */
MY.press=function(el,when){
 if(el._myPress||!el.animate)return;el._myPress=1;var held=null;
 function sq(){if(el.classList.contains('off')||held||(when&&!when()))return;held=el.animate([{scale:'1 1'},{scale:'1.03 .92'}],{duration:70,easing:'cubic-bezier(.3,0,.5,1)',fill:'forwards'});}
 function rl(){if(!held)return;held.cancel();held=null;el.animate([{scale:'1.03 .92'},{scale:'.985 1.03',offset:.4},{scale:'1.004 .998',offset:.7},{scale:'1 1'}],{duration:340,easing:'ease-out'});}
 el.addEventListener('pointerdown',sq);['pointerup','pointercancel'].forEach(function(n){window.addEventListener(n,rl,true);});
 el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){sq();setTimeout(rl,80);}});
};

/* Button: a div, never a native button (dark-mode safe). fn runs on tap or Enter/Space. */
MY.button=function(el,fn){el.classList.add('my-btn');el.setAttribute('role','button');if(!el.hasAttribute('tabindex'))el.tabIndex=0;
 MY.press(el);
 el.addEventListener('click',function(e){if(el.classList.contains('off'))return;fn&&fn(e);MY.draw(el);});
 el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!el.classList.contains('off')){fn&&fn(e);MY.draw(el);}}});
 return {disable:function(b){el.classList.toggle('off',b!==false);el.setAttribute('aria-disabled',b!==false);}};};

/* vanish: unified disappearing motion. Shrinks to the top-left keeping the ratio, fades only at the tail. */
MY.vanish=function(el,done){el.style.pointerEvents='none';el.style.transformOrigin='0 0';el.style.zIndex=1;el.style.transition='transform .5s '+EZ+',opacity .16s linear .34s';el.style.transform='scale(.02)';el.style.opacity='0';setTimeout(function(){el.style.display='none';done&&done();},540);};

/* Switch: tap or swipe anywhere in `target` (default: the switch). opts: {on, target, onChange} */
MY.switch=function(el,o){o=o||{};var on=!!o.on,tg=o.target||el;el.classList.add('my-sw');el.setAttribute('role','switch');el.tabIndex=0;MY.press(el);el.innerHTML='<div class="my-sw-d"></div>';
 var d=el.firstChild,down=false,x0=0,dx=0,mv=false;
 function paint(){el.classList.toggle('on',on);el.setAttribute('aria-checked',on);}paint();
 function set(b,silent){on=!!b;paint();if(!silent&&o.onChange)o.onChange(on);}
 tg.addEventListener('pointerdown',function(e){down=true;x0=e.clientX;dx=0;mv=false;d.classList.add('pr');if(tg.setPointerCapture)tg.setPointerCapture(e.pointerId);});
 tg.addEventListener('pointermove',function(e){if(!down)return;dx=e.clientX-x0;if(Math.abs(dx)>6)mv=true;if(!mv)return;d.classList.add('dg');d.style.width=(on?clamp(68+dx,28,68):clamp(28+dx,28,68))+'px';});
 function up(){if(!down)return;down=false;d.classList.remove('pr','dg');var w=parseFloat(d.style.width)||0,n=mv?w>48:!on;d.style.width='';set(n);}
 tg.addEventListener('pointerup',up);tg.addEventListener('pointercancel',up);
 el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();set(!on);}});
 return {get:function(){return on;},set:set};};

/* TabBar: capsule + knob. opts: {items:[{label|mark}], index, onMove(pos), onChange(i)}. Add the class my-tb-v for the upright rail (iPad sideways) and call size() after. */
MY.tabbar=function(el,o){var items=o.items,n=items.length,pos=o.index||0,seg=0,anim=0,labs=[],kh=null,tgt=null,down=false,x0=0,moved=0,knob;
 el.classList.add('my-tb');el.style.setProperty('--tb-n',n);el.setAttribute('role','tablist');el.innerHTML='<div class="my-tb-knob"></div>';knob=el.firstChild;
 items.forEach(function(it,i){var l=document.createElement('div');l.className='my-tb-l';l.setAttribute('aria-label',it.label||it.mark);l.innerHTML=it.mark?MY.mark(it.mark,24):MY.esc(it.label);MY.press(l);el.appendChild(l);labs.push(l);});
 function V(){return el.classList.contains('my-tb-v');}
 function size(){var v=V();seg=(v?el.clientHeight:el.clientWidth)/n;if(v){knob.style.width='';knob.style.height=(seg-8)+'px';}else{knob.style.height='';knob.style.width=(seg-8)+'px';}labs.forEach(function(l,i){if(v){l.style.left='';l.style.width='';l.style.top=(i*seg)+'px';l.style.height=seg+'px';}else{l.style.top='';l.style.height='';l.style.left=(i*seg)+'px';l.style.width=seg+'px';}});render();}
 function render(){if(V()){knob.style.left='';knob.style.top=(4+pos*seg)+'px';}else{knob.style.top='';knob.style.left=(4+pos*seg)+'px';}labs.forEach(function(l,j){var d=Math.abs(pos-j),s=1+.35*Math.max(0,1-d),on=d<.5,c=on?'var(--on-navy)':'var(--ink-muted)';l.style.transform='scale('+s+')';l.style.color=c;l.style.webkitTextFillColor=c;});if(o.onMove)o.onMove(pos,tgt);}
 function go(to,silent){cancelAnimationFrame(anim);var from=pos,t0=performance.now();tgt=to;(function f(now){var p=Math.min(1,(now-t0)/320);pos=from+(to-from)*ease(p);render();if(p<1)anim=requestAnimationFrame(f);else{tgt=null;if(!silent&&o.onChange)o.onChange(to);}})(t0);}
 function cx(e){return V()?e.clientY:e.clientX;}function r0(){var r=el.getBoundingClientRect();return V()?r.top:r.left;}
 el.addEventListener('pointerdown',function(e){down=true;x0=cx(e);moved=0;cancelAnimationFrame(anim);kh=knob.animate&&knob.animate([{scale:'1 1'},{scale:'1.05 .9'}],{duration:70,fill:'forwards'});el.setPointerCapture(e.pointerId);});
 el.addEventListener('pointermove',function(e){if(!down)return;moved=Math.max(moved,Math.abs(cx(e)-x0));if(moved>6){tgt=null;pos=clamp((cx(e)-r0())/seg-.5,0,n-1);render();}});
 function up(e){if(!down)return;down=false;if(kh){kh.cancel();kh=null;knob.animate([{scale:'1.05 .9'},{scale:'.98 1.04',offset:.4},{scale:'1.004 .998',offset:.7},{scale:'1 1'}],{duration:380,easing:'ease-out'});}go(moved>6?Math.round(pos):clamp(Math.floor((cx(e)-r0())/seg),0,n-1));}
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 window.addEventListener('resize',size);size();
 return {go:go,pos:function(){return pos;},size:size};};

/* Tile: uneven frames. o:{items:[{name,short,value,unit|mark,sub,p}],height,gap,emptyText,keep,done:[i],pinned:i,onDone(item,i),onHero(item,i),onPin(i),onRestore(item,i)}.
 A small frame shows its short name (short, a title that still makes sense), number and unit. The hero (big, navy) shows the full name and the details: sub, and for p (0..1) a huge % that fills with liquid.
 With p, a small frame shows no number: its line fills navy as far as p (the ItemRow way).
 Tap a small frame = it rises to the hero. Tap the hero = done (shrinks to the top-left), or onHero when keep:true.
 Double-tap = pin that frame as the hero (double-tap again = unpin). While pinned, a tapped frame rises to 2nd. Pull the frames down = the last done frame comes back.
 First placement has no motion: frames appear where they belong. */
/* Columns: 2 on a phone, 3 from 600px wide, 4 from 1000px (o.cols to fix it). height(h) changes the height; hero() gives the hero's index. o.onHeroChange(i) fires when the hero changes. */
MY.tiles=function(el,o){var NC=2,lastHero=-2,items=(o.items||[]).slice(),H=o.height||440,G=o.gap==null?8:o.gap,WT=[6,4,3,2],order=[],gone={},els=[],last=[],emp,pin=o.pinned==null?-1:o.pinned,stack=[],tmr=0,tI=-1,moved=false,liq={};
 el.classList.add('my-tiles');el.style.height=H+'px';if(!o.keep)el.classList.add('pull');
 var cs=getComputedStyle(document.documentElement),NAVY=cs.getPropertyValue('--navy').trim()||'#1c2e5a',LINE=cs.getPropertyValue('--line').trim()||'#d2d2d7';
 emp=document.createElement('div');emp.className='my-tiles-empty';emp.innerHTML='<span class="m">0</span>'+MY.esc(o.emptyText||'すべて完了');el.appendChild(emp);
 function wt(k){return WT[Math.min(k,WT.length-1)]||2;}
 function mk(i){var t=document.createElement('div');t.className='my-tile';t.setAttribute('role','button');t.tabIndex=0;t.onclick=function(){if(moved)return;click(i);};t.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(i);}};MY.press(t);el.appendChild(t);els[i]=t;last[i]='';order.push(i);}
 function unit(it,z){return it.mark?MY.mark(it.mark,z):MY.esc(it.unit||'');}
 function live(i){return i>=0&&i<items.length&&!gone[i];}
 function pc(it){return Math.round(Math.max(0,Math.min(1,it.p))*100);}
 function render(){var W=el.clientWidth,n=items.length,w=[],rem=[],cols=[[],[]],i,pos=[];
  if(live(pin)&&order[0]!==pin){order.splice(order.indexOf(pin),1);order.unshift(pin);}
  for(i=0;i<n;i++){var k=order.indexOf(i);w[i]=k>=0?wt(k):1;if(!gone[i])rem.push(i);}
  emp.style.opacity=rem.length?0:1;
  NC=o.cols||(W>=1000?4:W>=600?3:2);cols=[];for(i=0;i<NC;i++)cols.push([]);
  rem.forEach(function(j){cols[j%NC].push(j);});
  var sm=cols.map(function(c){return c.reduce(function(a,j){return a+w[j];},0);}),ne=cols.filter(function(c){return c.length;}),tot=ne.reduce(function(a,c){return a+sm[cols.indexOf(c)];},0),avW=W-G*Math.max(0,ne.length-1),gx=0,groups=[];
  ne.forEach(function(c,k){var cw=k===ne.length-1?W-gx:avW*sm[cols.indexOf(c)]/tot;groups.push([c,gx,cw,sm[cols.indexOf(c)]]);gx+=cw+G;});
  groups.forEach(function(g){var c=g[0],avH=H-G*(c.length-1),y=0;c.forEach(function(j){var h=avH*w[j]/g[3],L=Math.round(g[1]),Tp=Math.round(y);pos[j]={l:L,t:Tp,w:Math.round(g[1]+g[2])-L,h:Math.round(y+h)-Tp};y+=h+G;});});
  var hero=order.length?order[0]:-1;if(hero!==lastHero){lastHero=hero;if(o.onHeroChange)setTimeout(function(){o.onHeroChange(hero,hero>=0?items[hero]:null);},0);}
  items.forEach(function(it,j){if(gone[j])return;var t=els[j],p=pos[j],first=!t._placed;
   if(first)t.style.transition='none';
   t.style.left=p.l+'px';t.style.top=p.t+'px';t.style.width=p.w+'px';t.style.height=p.h+'px';
   if(first){void t.offsetWidth;t.style.transition='';t._placed=1;}
   var role=j===hero?'hero':'mid',row=role!=='hero'&&p.h<70,pn=j===pin,hp=it.p!=null,fs=Math.min(96,Math.round(Math.min(p.w,p.h)*.5/6)*6),mf=p.h>150?36:(p.h>100?28:22),key=role+'|'+row+'|'+pn+'|'+(role==='hero'?fs:mf)+'|'+Math.round(p.w)+'x'+Math.round(p.h);t.setAttribute('aria-label',it.name+(hp?' '+pc(it)+'%':'')+(pn?' 固定':''));
   if(last[j]!==key){last[j]=key;t.className='my-tile '+role+(row?' row':'')+(pn?' pin':'')+(hp&&role!=='hero'?' prog':'');
    var h='',pm=pn?'<div class="t-p">'+MY.mark('pin',14)+'</div>':'';
    if(role==='hero'){h='<div class="t-n">'+MY.esc(it.name)+(it.sub?'<span class="t-s">'+MY.esc(it.sub)+'</span>':'')+'</div>';
     if(hp){var q=pc(it);h+='<div class="t-v"><div class="t-q" style="font-size:'+fs+'px"><span class="b">'+q+'</span><span class="f">'+q+'</span></div><div class="t-u">%</div>'+(it.value!=null&&it.value!==''?'<div class="t-fr">'+MY.esc(it.value)+'</div>':'')+'</div>';liq[j]={c:0};}
     else h+='<div class="t-v"><div class="m" style="font-size:'+fs+'px">'+MY.esc(it.value)+'</div><div class="t-u">'+unit(it,18)+'</div></div>';}
    else{h='<div class="t-n">'+MY.esc(it.short||it.name)+'</div>';
     if(!hp&&it.value!=null&&it.value!=='')h+='<div class="t-v"><div class="m" style="font-size:'+(row?16:mf)+'px'+(row?';line-height:1':'')+'">'+MY.esc(it.value)+'</div><div class="t-u">'+unit(it,14)+'</div></div>';
     if(hp){h+='<svg class="t-l"><rect class="g" fill="none" stroke="'+LINE+'" stroke-width="3"/><rect class="n" fill="none" stroke="'+NAVY+'" stroke-width="3" pathLength="100" stroke-dasharray="0 100"/></svg>';
      (function(tt,v){setTimeout(function(){var r=tt.querySelector('rect.n');if(r)r.setAttribute('stroke-dasharray',v+' 100');},60);})(t,pc(it));}
     delete liq[j];}
    t.innerHTML=h+pm;}});}
 var ph=0;(function frame(ts){if(!el.isConnected)return;ph=ts/380;
  els.forEach(function(t){var sv=t&&t.firstElementChild&&t.querySelector('.t-l');if(!sv)return;var W=t.clientWidth,H=t.clientHeight;if(sv._w===W&&sv._h===H)return;sv._w=W;sv._h=H;sv.setAttribute('width',W);sv.setAttribute('height',H);
   Array.prototype.forEach.call(sv.querySelectorAll('rect'),function(q){q.setAttribute('x',1.5);q.setAttribute('y',1.5);q.setAttribute('width',Math.max(0,W-3));q.setAttribute('height',Math.max(0,H-3));q.setAttribute('rx',10.5);});});
  for(var j in liq){var t=els[j],s=liq[j],f=t&&t.querySelector('.t-q .f'),bx=t&&t.querySelector('.t-q');if(!f||!bx)continue;var P=Math.max(0,Math.min(1,items[j].p));s.c+=(P-s.c)*.05;
   var bh=bx.clientHeight,bw=bx.clientWidth;if(s.c<.004){f.style.clipPath='polygon(0 100%,100% 100%,100% 100%,0 100%)';continue;}
   var pts=['0px '+bh+'px'],x,A=2.6*Math.min(1,s.c*6),lv=MY._lv(MY._ink(bx,f),s.c,A);for(x=0;x<=bw+3;x+=3)pts.push(x+'px '+(lv+A*Math.sin(x/10+ph)).toFixed(1)+'px');pts.push((bw+3)+'px '+bh+'px');f.style.clipPath='polygon('+pts.join(',')+')';}
  requestAnimationFrame(frame);})(0);
 function lift(i){order.splice(order.indexOf(i),1);order.splice(live(pin)&&pin!==i?1:0,0,i);}
 function done(i){gone[i]=1;stack.push(i);delete liq[i];if(pin===i){pin=-1;if(o.onPin)o.onPin(-1);}order.splice(order.indexOf(i),1);
  var nx=-1,q;for(q=0;q<items.length;q++){if(!gone[q]&&q%NC===0){nx=q;break;}}if(nx<0)for(q=0;q<items.length;q++){if(!gone[q]){nx=q;break;}}if(nx>=0){order.splice(order.indexOf(nx),1);order.unshift(nx);}
  MY.vanish(els[i]);setTimeout(render,180);if(o.onDone)o.onDone(items[i],i);}
 function tap(i){if(gone[i])return;if(order[0]===i){if(o.keep){MY.ring(els[i]);if(o.onHero)o.onHero(items[i],i);}else done(i);return;}lift(i);render();}
 function setPin(i){if(gone[i])return;pin=pin===i?-1:i;if(pin>=0){order.splice(order.indexOf(i),1);order.unshift(i);}render();setTimeout(function(){MY.ring(els[i]);},pin>=0?520:0);if(o.onPin)o.onPin(pin);}
 function click(i){if(tmr&&tI===i){clearTimeout(tmr);tmr=0;tI=-1;setPin(i);return;}if(tmr){clearTimeout(tmr);tap(tI);}tI=i;tmr=setTimeout(function(){tmr=0;tI=-1;tap(i);},260);}
 function restore(){if(!stack.length)return;var i=stack.pop(),t=els[i];gone[i]=0;order.splice(live(pin)?1:0,0,i);
  t.style.transition='none';t.style.display='';t.style.transformOrigin='0 0';t.style.transform='scale(.92)';t.style.opacity='0';t.style.pointerEvents='';t.style.zIndex='';last[i]='';t._placed=0;render();
  setTimeout(function(){t.style.transition='opacity .3s ease,transform .45s var(--ease-out)';t.style.transform='';t.style.opacity='';setTimeout(function(){t.style.transition='';MY.ring(t);},460);},200);
  if(o.onRestore)o.onRestore(items[i],i);}
 items.forEach(function(_,i){mk(i);});
 (o.done||[]).forEach(function(i){if(i>=0&&i<items.length&&!gone[i]){gone[i]=1;stack.push(i);order.splice(order.indexOf(i),1);els[i].style.display='none';}});
 var down=false,sy=0,sx=0,dy=0,vert=false;
 el.addEventListener('pointerdown',function(e){down=true;moved=false;vert=false;sy=e.clientY;sx=e.clientX;dy=0;if(!o.keep)el.style.transition='none';});
 var mv=function(e){if(!down)return;var y=e.clientY-sy,x=e.clientX-sx;if(Math.abs(y)>8||Math.abs(x)>8)moved=true;if(!o.keep&&Math.abs(y)>8&&Math.abs(y)>Math.abs(x))vert=true;if(!vert)return;dy=Math.max(0,y);var r=dy<90?dy*.5:45+(dy-90)*.15;el.style.transform='translate3d(0,'+r+'px,0)';};
 var end=function(){if(!down)return;down=false;if(vert){el.style.transition='transform .45s var(--ease-out)';el.style.transform='';if(dy>60)restore();}setTimeout(function(){moved=false;},60);};
 window.addEventListener('pointermove',mv);window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
 var onRs=function(){if(!el.isConnected){window.removeEventListener('resize',onRs);window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',end);window.removeEventListener('pointercancel',end);return;}last=last.map(function(){return '';});render();};window.addEventListener('resize',onRs);
 render();
 return {add:function(it){items.push(it);mk(items.length-1);render();},render:render,restore:restore,pin:function(){return pin;},height:function(h){if(h==null)return H;H=h;el.style.height=h+'px';last=last.map(function(){return '';});render();},hero:function(){return order.length?order[0]:-1;}};};

/* Swipe nav: drag a page sideways to move to the previous or next day or week. No arrow buttons.
 o:{can(dir) -> bool, go(dir)}  dir: -1 = previous (finger moves right), 1 = next. go() rebuilds the page; the old page slides out, the new one slides in. */
MY.swipeNav=function(el,o){var down=false,x0=0,y0=0,dx=0,hz=false,busy=false;el.style.touchAction='none';
 el.addEventListener('pointerdown',function(e){if(busy)return;down=true;hz=false;x0=e.clientX;y0=e.clientY;dx=0;el.style.transition='none';});
 window.addEventListener('pointermove',function(e){if(!down)return;var x=e.clientX-x0,y=e.clientY-y0;if(!hz&&Math.abs(x)>12&&Math.abs(x)>Math.abs(y)*1.2)hz=true;if(!hz)return;dx=x;var dir=dx<0?1:-1,ok=!o.can||o.can(dir),r=ok?dx*.45:dx*.12;el.style.transform='translate3d('+r+'px,0,0)';});
 function end(){if(!down)return;down=false;if(!hz)return;var dir=dx<0?1:-1;
  if(Math.abs(dx)>56&&(!o.can||o.can(dir))){busy=true;el.style.transition='transform .16s cubic-bezier(.55,0,.8,.5),opacity .16s linear';el.style.transform='translate3d('+(-dir*48)+'px,0,0)';el.style.opacity='0';
   setTimeout(function(){el.style.transition='none';el.style.transform='translate3d('+(dir*48)+'px,0,0)';o.go(dir);void el.offsetWidth;el.style.transition='transform .42s var(--ease-out),opacity .2s linear';el.style.transform='';el.style.opacity='';setTimeout(function(){busy=false;},420);},170);}
  else{el.style.transition='transform .4s var(--ease-out)';el.style.transform='';}}
 window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);};

/* Bar: a dot that stretches into a line. opts: {value, size:'m'|'l'} */
MY.bar=function(el,o){o=o||{};el.classList.add('my-bar');if(o.size==='l')el.classList.add('l');el.setAttribute('role','progressbar');el.setAttribute('aria-valuemin',0);el.setAttribute('aria-valuemax',100);
 el.innerHTML='<div class="my-bar-end"></div><div class="my-bar-clip"><div class="my-bar-fill"></div></div>';
 var end=el.firstChild,clip=end.nextSibling,fill=clip.firstChild,v=0,s=o.size==='l'?32:16;
 function set(x){v=clamp(+x||0,0,100);el.setAttribute('aria-valuenow',Math.round(v));fill.style.backgroundSize=(clip.clientWidth||300)+'px 100%';fill.style.width='calc('+s+'px + (100% - '+s+'px) * '+(v/100)+')';end.style.background=v>=100?'var(--navy)':'var(--surface)';}
 window.addEventListener('resize',function(){set(v);});set(o.value||0);
 return {set:set,get:function(){return v;}};};

/* Notice (Popup C): pops from the top-left, shrinks back after 2.5s */
var nt,ntT=0;
MY.notice=function(t){if(!nt){nt=document.createElement('div');nt.className='my-notice my-root';document.body.appendChild(nt);}clearTimeout(ntT);nt.textContent=t;nt.className='my-notice my-root';void nt.offsetWidth;nt.className='my-notice my-root in';ntT=setTimeout(function(){nt.className='my-notice my-root out';},2500);};

/* Draw: the lines of a mark inside el are drawn in (0.32s). Used on button taps. */
MY.draw=function(el){var ps=el.querySelectorAll('svg path,svg circle,svg rect,svg line,svg polyline');for(var i=0;i<ps.length;i++){var p=ps[i];if(!p.getTotalLength||!p.animate)continue;var L=p.getTotalLength();p.style.strokeDasharray=L;p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:320,easing:'ease-out'}).onfinish=(function(q){return function(){q.style.strokeDasharray='';};})(p);}};

/* NumSlide: slide up/down on a big number to change it. The farther you slide, the faster it moves.
   A big change (10 or more) ends with a springy bounce. el's text is the value. opts: {min,max,onChange} */
MY.numslide=function(el,o){o=o||{};var mn=o.min==null?0:o.min,mx=o.max==null?999:o.max,down=false,moved=false,y0=0,v0=0,tot=0;
 el.style.touchAction='none';
 function val(){return parseInt(el.textContent,10)||0;}
 function put(v,dir){v=clamp(v,mn,mx);if(v===val())return;el.textContent=v;if(o.onChange)o.onChange(v);if(el.animate)el.animate([{transform:'translateY(0)'},{transform:'translateY('+(-dir*7)+'px)'},{transform:'translateY(0)'}],{duration:180,easing:'cubic-bezier(.3,1.5,.5,1)'});}
 el.addEventListener('pointerdown',function(e){down=true;moved=false;y0=e.clientY;v0=val();tot=0;try{el.setPointerCapture(e.pointerId);}catch(x){}});
 el.addEventListener('pointermove',function(e){if(!down)return;var dy=y0-e.clientY;if(!moved){if(Math.abs(dy)<8)return;moved=true;el.style.userSelect='none';el.style.webkitUserSelect='none';if(el.blur)el.blur();if(window.getSelection)getSelection().removeAllRanges();}
  var n=Math.floor(Math.pow(Math.abs(dy)/14,1.25))*(dy<0?-1:1);put(v0+n,dy>0?1:-1);tot=val()-v0;});
 function up(){if(!down)return;down=false;if(!moved)return;el._drag=true;el.style.userSelect='';el.style.webkitUserSelect='';
  if(el.animate){if(Math.abs(tot)>=10)el.animate([{transform:'scale(1)'},{transform:'scale(1.22)'},{transform:'scale(.92)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:560,easing:'ease-out'});else el.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:260,easing:'cubic-bezier(.3,1.5,.5,1)'});}}
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el.addEventListener('click',function(e){if(el._drag){e.preventDefault();e.stopPropagation();el._drag=false;if(el.blur)el.blur();}},true);
};

/* Intro: navy screen, the app's mark is drawn in -> the mark's lines are erased -> the screen pulls back into a center line
   -> the line opens into the frames (biggest first), like drawers -> the app shows. Tap to skip.
   opts: {mark, color, targets (selector of framed elements), onDone}.
   Add <script>document.documentElement.classList.add('my-intro')</script> in <head> so the app is hidden until the intro runs. */
MY.intro=function(o){o=o||{};var de=document.documentElement,root=o.root||document.querySelector('.my-root');
 function fin0(){de.classList.remove('my-intro');}
 if(!root||!root.animate||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)){fin0();if(o.onDone)o.onDone();return;}
 var col=o.color||getComputedStyle(document.documentElement).getPropertyValue('--navy').trim()||'#1c2e5a',T=[],done=false,gh=[];
 function later(f,ms){T.push(setTimeout(f,ms));}
 var ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:100;overflow:hidden;touch-action:none';
 var cv=document.createElement('div');cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;background:'+col+';display:flex;align-items:center;justify-content:center;color:var(--on-navy);transform-origin:50% 50%';
 var m=document.createElement('div');m.style.display='flex';m.innerHTML=MY.mark(o.mark||'sun',72);cv.appendChild(m);ov.appendChild(cv);document.body.appendChild(ov);
 var ps=m.querySelectorAll('path,circle,rect,line,polyline,ellipse'),nP=ps.length,tE=Math.max(1000,420+(nP-1)*70+450),sh=Math.max(0,tE+440+(nP-1)*80+200-1700);
 Array.prototype.forEach.call(ps,function(p,i){var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:420,delay:i*70,easing:'ease-out',fill:'forwards'});});
 function finish(){if(done)return;done=true;T.forEach(clearTimeout);if(ov.parentNode)ov.parentNode.removeChild(ov);root.style.transition='';root.style.opacity='';fin0();if(o.onDone)o.onDone();}
 ov.addEventListener('pointerdown',finish);
 /* wait on the mark screen until fonts and the app's data are ready (o.ready: a Promise; at most o.wait ms, default 4000),
 so the frames are drawn where they will stay and nothing jumps after the intro */
 var t0=Date.now(),rdy=o.ready&&typeof o.ready.then==='function'?o.ready:null,fr=document.fonts&&document.fonts.ready?document.fonts.ready:null;
 Promise.race([Promise.all([fr,rdy].filter(Boolean)).catch(function(){}),new Promise(function(r){setTimeout(r,o.wait||4000);})]).then(function(){if(done)return;
  var e=Date.now()-t0,off=Math.max(0,e-tE)-e;
 later(function(){Array.prototype.forEach.call(ps,function(p,i){var L=p.getTotalLength();p.animate([{strokeDashoffset:0,opacity:1},{strokeDashoffset:-L*.97,opacity:1,offset:.9},{strokeDashoffset:-L,opacity:0}],{duration:440,delay:i*80,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'});});},tE+off);
 later(function(){cv.animate([{transform:'scaleY(1)'},{transform:'scaleY(.002)'}],{duration:560,easing:'cubic-bezier(.65,0,.3,1)',fill:'forwards'});},1700+sh+off);
 later(function(){var go=function(){if(done)return;draw();};if(document.fonts&&document.fonts.status!=='loaded'){var gone2=false;document.fonts.ready.then(function(){if(!gone2){gone2=true;go();}});setTimeout(function(){if(!gone2){gone2=true;go();}},1200);}else go();},2300+sh+off);
 });
 function draw(){
  var W=window.innerWidth,H=window.innerHeight,mid=H/2,items=[];
  Array.prototype.forEach.call(document.querySelectorAll(o.targets||'.my-btn,.my-tb'),function(e){var r=e.getBoundingClientRect();if(r.width<2||r.height<2)return;var cs=getComputedStyle(e);items.push({e:e,r:r,rad:Math.min(parseFloat(cs.borderTopLeftRadius)||0,r.height/2,r.width/2),fill:cs.backgroundColor});});
  items.sort(function(a,b){return b.r.width*b.r.height-a.r.width*a.r.height;});
  if(!items.length){finish();return;}
  var NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('width','100%');sv.setAttribute('height','100%');sv.style.cssText='position:absolute;left:0;top:0;overflow:visible';ov.appendChild(sv);gh.push(sv);
  var DUR=1.7,ST=.06,sn=[];
  function pd(rr,r,i){var x=rr.left,y=rr.top,w=rr.width,h=rr.height,R=x+w,B=y+h;r=Math.min(r,h/2,w/2);
   return (i===0?'M'+(x+r)+' '+B+'A'+r+' '+r+' 0 0 1 '+x+' '+(B-r)+'V'+(y+r)+'A'+r+' '+r+' 0 0 1 '+(x+r)+' '+y+'H'+(R-r)+'A'+r+' '+r+' 0 0 1 '+R+' '+(y+r)+'V'+(B-r)+'A'+r+' '+r+' 0 0 1 '+(R-r)+' '+B+'H'+(x+r):'M'+(R-r)+' '+B+'H'+(x+r)+'A'+r+' '+r+' 0 0 1 '+x+' '+(B-r)+'V'+(y+r)+'A'+r+' '+r+' 0 0 1 '+(x+r)+' '+y+'H'+(R-r)+'A'+r+' '+r+' 0 0 1 '+R+' '+(y+r)+'V'+(B-r)+'A'+r+' '+r+' 0 0 1 '+(R-r)+' '+B);}
  items.forEach(function(it,i){var x=it.r.left,y=it.r.top,w=it.r.width,h=it.r.height,r=it.rad,B=y+h;
   var d0=pd(it.r,r,i);
   function mk(d){var p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke',col);p.setAttribute('stroke-width',1.5);p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');sv.appendChild(p);return p;}
   var T=mk(d0),P=null,tp=T.getTotalLength(),tt=tp;
   T.setAttribute('stroke-dasharray',tt);T.setAttribute('stroke-dashoffset',tt);
   var filled=it.fill&&it.fill!=='rgba(0, 0, 0, 0)'&&it.fill!=='transparent'&&it.fill!=='rgb(255, 255, 255)',F=null;
   if(filled){F=document.createElementNS(NS,'rect');F.setAttribute('x',x);F.setAttribute('y',y);F.setAttribute('width',w);F.setAttribute('height',h);F.setAttribute('rx',r);F.setAttribute('fill',it.fill);F.style.opacity=0;sv.insertBefore(F,sv.firstChild);}
   sn.push({P:P,T:T,tp:tp,tt:tt,w:w,F:F,B:B,d:Math.min(i,8)*ST,it:it,i:i,g:[x,y,w,h]});});
  var nT=Math.min(items.length-1,8)*ST,start=0;
  function track(){sn.forEach(function(o){var rr=o.it.e.getBoundingClientRect(),g=o.g;if(Math.abs(rr.left-g[0])<.5&&Math.abs(rr.top-g[1])<.5&&Math.abs(rr.width-g[2])<.5&&Math.abs(rr.height-g[3])<.5)return;
    o.g=[rr.left,rr.top,rr.width,rr.height];o.T.setAttribute('d',pd(rr,o.it.rad,o.i));o.tt=o.T.getTotalLength();o.T.setAttribute('stroke-dasharray',o.tt);
    if(o.F){o.F.setAttribute('x',rr.left);o.F.setAttribute('y',rr.top);o.F.setAttribute('width',rr.width);o.F.setAttribute('height',rr.height);}});}
  function frame(now){if(done)return;var t=(now-start)/1000;track();
   sn.forEach(function(o){var p=Math.max(0,Math.min(1,(t-o.d)/DUR));p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;o.T.setAttribute('stroke-dashoffset',o.tt*(1-p));});
   if(t<DUR+nT)requestAnimationFrame(frame);else done2();}
  function done2(){sn.forEach(function(o){if(o.F)o.F.animate([{opacity:0},{opacity:1}],{duration:300,fill:'forwards'});});
   later(function(){root.style.opacity='0';void root.offsetWidth;root.style.transition='opacity .45s ease';de.classList.remove('my-intro');root.style.opacity='1';gh.forEach(function(g){g.animate([{opacity:1},{opacity:0}],{duration:450,fill:'forwards'});});},260);
   later(finish,760);}
  var M=items[0],bw=Math.max(2,M.r.width-2*M.rad);gh.push(cv);
  cv.animate([{transform:'scaleY(.002)'},{transform:'translate('+(M.r.left+M.r.width/2-W/2)+'px,'+(M.r.top+M.r.height-mid)+'px) scale('+(bw/W)+',.002)'}],{duration:450,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  later(function(){start=performance.now();requestAnimationFrame(frame);},450);
 }
};

/* Chips: single-choice row. o:{items:[{v,t,basis}], value, onChange(v)}. If onChange rebuilds the screen, wait 150ms first so the press motion stays visible. */
MY.chips=function(el,o){var items=o.items||[],val=o.value,cs=[];el.classList.add('my-chips');el.innerHTML='';
 function set(v){val=v;cs.forEach(function(p){p[1].classList.toggle('on',p[0]===v);});}
 items.forEach(function(it){var c=document.createElement('div');c.className='my-chip'+(it.v===val?' on':'');c.setAttribute('role','button');c.tabIndex=0;c.innerHTML='<span>'+esc(it.t)+'</span>';if(it.basis)c.style.flexBasis=it.basis+'px';
  function pick(){set(it.v);if(o.onChange)o.onChange(it.v);}
  MY.press(c);c.addEventListener('click',pick);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();}});el.appendChild(c);cs.push([it.v,c]);});
 return {set:set,get:function(){return val;}};};

/* Field: expanding input. Closed it shows only the placeholder; one tap opens it and focuses (no second tap). o:{placeholder, onInput(text), onEnter(text)}. CSS vars: --fi-closed (120px), --fi-open (100%). */
MY.field=function(el,o){o=o||{};el.classList.add('my-fi');el.innerHTML='<div class="ph"></div><div class="ed" contenteditable="true" role="textbox"></div>';
 var ph=el.firstChild,ed=el.lastChild;ph.textContent=o.placeholder||'';
 function txt(){return ed.textContent.replace(/\s+/g,' ').trim();}
 function shake(){el.classList.remove('err');void el.offsetWidth;el.classList.add('err');}
 el.addEventListener('click',function(){el.classList.add('open');ed.focus();});
 ed.addEventListener('input',function(){el.classList.toggle('has',!!ed.textContent.length);el.classList.remove('err');if(o.onInput)o.onInput(txt());});
 ed.addEventListener('blur',function(){if(!txt()){el.classList.remove('open','has');}});
 ed.addEventListener('paste',function(e){e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text').replace(/\s+/g,' ');document.execCommand('insertText',false,t);});
 ed.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();if(!txt()){shake();return;}if(o.onEnter)o.onEnter(txt());});
 return {get:txt,shake:shake,focus:function(){el.classList.add('open');ed.focus();},clear:function(){ed.textContent='';el.classList.remove('open','has','err');ed.blur();if(o.onInput)o.onInput('');}};};

/* Line graph: the line is drawn in (0.6s), a dot follows a finger/mouse along it. o:{points:[{v,label}], height, onPick(i,point)}. Returns set(points). */
MY.line=function(el,o){o=o||{};var H=o.height||112,P=12,pts=[],xy=[],W=0,dot,down=false;
 el.classList.add('my-line');el.style.height=H+'px';
 function show(i){if(!pts.length)return;i=clamp(i,0,pts.length-1);dot.setAttribute('cx',xy[i].x);dot.setAttribute('cy',xy[i].y);if(o.onPick)o.onPick(i,pts[i]);}
 function at(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)*(W/r.width),bi=0,bd=1e9;xy.forEach(function(q,i){var d=Math.abs(q.x-x);if(d<bd){bd=d;bi=i;}});show(bi);}
 function set(p,noAnim){pts=p||[];var n=pts.length;W=el.clientWidth||300;if(!n){el.innerHTML='';xy=[];return;}
  var vs=pts.map(function(q){return q.v;}),mn=Math.min.apply(null,vs),mx=Math.max.apply(null,vs);
  xy=pts.map(function(q,i){return {x:n===1?W/2:P+i*(W-2*P)/(n-1),y:mx===mn?H/2:H-P-(q.v-mn)/(mx-mn)*(H-2*P)};});
  el.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true"><polyline pathLength="1" points="'+xy.map(function(q){return q.x.toFixed(1)+','+q.y.toFixed(1);}).join(' ')+'"/><circle r="6" cx="0" cy="0"/></svg>';
  dot=el.querySelector('circle');var pl=el.querySelector('polyline');
  if(!noAnim&&pl.animate&&n>1){pl.style.strokeDasharray='1';pl.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:600,easing:'cubic-bezier(.3,0,.2,1)'});}
  show(n-1);}
 el.addEventListener('pointerdown',function(e){down=true;try{el.setPointerCapture(e.pointerId);}catch(x){}at(e);});
 el.addEventListener('pointermove',function(e){if(down)at(e);});
 el.addEventListener('pointerup',function(){down=false;});el.addEventListener('pointercancel',function(){down=false;});
 if(o.points)set(o.points);
 return {set:set};};

/* Popup B: a "+" that grows into a panel. el is placed absolutely (right:0; top:0) inside a position:relative parent. o:{body:element, height (px, default 174), top (px the panel sits at when open, default 0), label, onToggle(open)}.
   Tap "+" opens (no keyboard). Tap outside or Esc closes. Direct children of body come in one by one (0.06s apart). The open motion is 0.42s, growing down from the "+". Returns {open, close, isOpen}. */
MY.popup=function(el,o){o=o||{};var op=false,body=o.body,shut=0;
 el.classList.add('my-pop');el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label',o.label||'開く');
 el.style.setProperty('--pop-h',(o.height||174)+'px');el.style.setProperty('--pop-t',(o.top||0)+'px');
 var pl=document.createElement('div');pl.className='my-pop-pl';pl.textContent='+';el.appendChild(pl);
 var wrap=document.createElement('div');wrap.className='my-pop-in';if(body)wrap.appendChild(body);el.appendChild(wrap);
 Array.prototype.forEach.call((body||wrap).children,function(c,i){c.classList.add('my-pop-r');c.style.setProperty('--d',(.14+i*.06)+'s');});
 function set(b){if(op===b)return;op=b;el.classList.toggle('open',b);if(!b&&document.activeElement&&el.contains(document.activeElement))document.activeElement.blur();if(o.onToggle)o.onToggle(b);}
 MY.press(el,function(){return !op&&Date.now()-shut>500;});
 el.addEventListener('click',function(){if(!op&&Date.now()-shut>500)set(true);});
 el.addEventListener('keydown',function(e){if(!op&&(e.key==='Enter'||e.key===' ')){e.preventDefault();set(true);}if(op&&e.key==='Escape')set(false);});
 document.addEventListener('pointerdown',function(e){if(op&&!el.contains(e.target)){shut=Date.now();set(false);}},true);
 return {open:function(){set(true);},close:function(){set(false);},isOpen:function(){return op;}};};

/* Popup A: vertical dial, choose 1 of 3-6. el = one row. o:{label, items:[text], index, onChange(i)}. Swipe up/down (rubber band at ends, flick has inertia), tap a neighbour to move there. After 1.5s untouched, the unchosen words fade away. Returns {get, set(i)}. */
MY.dial=function(el,o){o=o||{};var list=o.items||[],n=list.length,H=24,C=24,mx=C,mn=C-(n-1)*H,off=C-(o.index||0)*H,els=[],idle=false,timer=0,raf=0,down=false,sy=0,so=0,moved=0,lastY=0,lastT=0,vel=0,last=o.index||0;
 el.classList.add('my-dial');el.innerHTML='<div class="lb"><span class="l"></span><span class="nn"></span></div><div class="dr" role="listbox"></div>';
 el.querySelector('.l').textContent=o.label||'';var nEl=el.querySelector('.nn'),dr=el.querySelector('.dr');
 var col=null,LH=40;if(o.big){el.classList.add('big');var cs='';for(var k=1;k<=n;k++)cs+='<span>'+k+'</span>';nEl.innerHTML='<span class="nb"><span class="col">'+cs+'</span></span><span class="nt">/'+n+'</span>';col=nEl.querySelector('.col');}
 list.forEach(function(s){var d=document.createElement('div');d.className='o';d.textContent=s;dr.appendChild(d);els.push(d);});
 function cur(){return clamp(Math.round(-(off-C)/H),0,n-1);}
 function render(){var t=-(off-C)/H,c=cur();els.forEach(function(e,i){var d=Math.min(Math.abs(i-t),1.5);e.style.transform='translateY('+(off+i*H)+'px) scale('+(1-.2*d)+')';e.style.opacity=(idle&&i!==c)?0:(1-.65*d);e.classList.toggle('cur',i===c);});if(col)col.style.transform='translateY('+(-clamp(t,-.4,n-.6)*LH)+'px)';else nEl.textContent=(c+1)+'/'+n;}
 function setIdle(v){if(idle===v)return;dr.classList.add('tr');setTimeout(function(){dr.classList.remove('tr');},600);idle=v;render();}
 function arm(){clearTimeout(timer);timer=setTimeout(function(){setIdle(true);},1500);}
 function snap(i){i=clamp(i,0,n-1);if(i!==last){last=i;if(o.onChange)o.onChange(i);}var from=off,to=C-i*H,t0=performance.now();cancelAnimationFrame(raf);(function f(now){var p=Math.min(1,(now-t0)/320),e=1-Math.pow(1-p,3);off=from+(to-from)*e;render();if(p<1)raf=requestAnimationFrame(f);})(t0);arm();}
 dr.addEventListener('pointerdown',function(e){down=true;moved=0;sy=lastY=e.clientY;so=off;vel=0;lastT=performance.now();cancelAnimationFrame(raf);clearTimeout(timer);setIdle(false);try{dr.setPointerCapture(e.pointerId);}catch(x){}});
 dr.addEventListener('pointermove',function(e){if(!down)return;var dy=e.clientY-sy;moved=Math.max(moved,Math.abs(dy));var q=so+dy;if(q>mx)q=mx+(q-mx)*.3;if(q<mn)q=mn+(q-mn)*.3;var now=performance.now();vel=(e.clientY-lastY)/Math.max(1,now-lastT);lastY=e.clientY;lastT=now;off=q;render();});
 function up(e){if(!down)return;down=false;if(moved<4){var r=dr.getBoundingClientRect();snap(Math.floor((e.clientY-r.top-off)/H));}else{snap(Math.round(-(off+vel*140-C)/H));}}
 dr.addEventListener('pointerup',up);dr.addEventListener('pointercancel',up);
 function fit(){var W=dr.clientWidth-18;if(W<=0)return;els.forEach(function(e){e.style.fontSize='';var w=e.scrollWidth;if(w>W)e.style.fontSize=Math.max(11,Math.floor(16*W/w))+'px';});}
 requestAnimationFrame(fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);window.addEventListener('resize',fit);
 render();arm();
 return {get:cur,set:snap};};

/* ItemRow: things with no end (books, habits, history). o:{items:[{name, done, total, rows:[[label,value]]}]}. The frame line fills navy as far as done/total. Tap = opens in place, a huge % fills with navy liquid. One open at a time. */
MY.itemrow=function(el,o){o=o||{};var its=[],S=[],ph=0;el.classList.add('my-ir');
 var cs=getComputedStyle(document.documentElement),NAVY=cs.getPropertyValue('--navy').trim()||'#1c2e5a',LINE=cs.getPropertyValue('--line').trim()||'#d2d2d7';
 (o.items||[]).forEach(function(x,i){var p=x.total?clamp(x.done/x.total,0,1):0,pc=Math.round(p*100);
  var it=document.createElement('div');it.className='my-ir-it';
  var rows=(x.rows||[]).map(function(r){return '<div class="ln"><span>'+esc(r[0])+'</span><span>'+esc(r[1])+'</span></div>';}).join('');
  it.innerHTML='<svg><rect class="g" fill="none" stroke="'+LINE+'" stroke-width="3" rx="12"/><rect class="n" fill="none" stroke="'+NAVY+'" stroke-width="3" rx="12" pathLength="100" stroke-dasharray="0 100"/></svg>'
   +'<div class="hd" role="button" tabindex="0"><span class="nm">'+esc(x.name)+'</span><span class="v">'+esc(x.done)+'<i>/'+esc(x.total)+'</i></span></div>'
   +'<div class="bd"><div class="rt"><div class="num"><span class="b">'+pc+'</span><span class="f">'+pc+'</span></div><span class="pc">%</span><span class="fr">'+esc(x.done)+'<i>/'+esc(x.total)+'</i></span></div>'+rows+'</div>';
  var hd=it.querySelector('.hd'),bd=it.querySelector('.bd');
  var s={it:it,svg:it.querySelector('svg'),f:it.querySelector('.f'),box:it.querySelector('.num'),p:p,cur:0,open:false,init:false,i:i};
  function tog(){var open=it.classList.contains('open');its.forEach(function(q,k){q.classList.remove('open');q.style.height='56px';S[k].open=false;});
   if(!open){it.classList.add('open');it.style.height=(hd.offsetHeight+bd.scrollHeight+2)+'px';s.open=true;s.cur=0;}}
  MY.press(hd);hd.onclick=tog;hd.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tog();}};
  el.appendChild(it);its.push(it);S.push(s);});
 function frame(ts){if(!el.isConnected)return;ph=ts/380;
  S.forEach(function(s){var W=s.it.clientWidth,H=s.it.clientHeight;
   if(W>0){s.svg.setAttribute('width',W);s.svg.setAttribute('height',H);Array.prototype.forEach.call(s.svg.querySelectorAll('rect'),function(q){q.setAttribute('x',1.5);q.setAttribute('y',1.5);q.setAttribute('width',W-3);q.setAttribute('height',H-3);});
    if(!s.init){s.init=true;var nr=s.svg.querySelector('rect.n');setTimeout(function(){nr.setAttribute('stroke-dasharray',(s.p*100)+' 100');},80+s.i*140);}}
   if(s.open){s.cur+=(s.p-s.cur)*.05;var bh=s.box.clientHeight,bw=s.box.clientWidth;
    if(s.cur<.004){s.f.style.clipPath='polygon(0 100%,100% 100%,100% 100%,0 100%)';return;}
    var pts=['0px '+bh+'px'],x,A=2.6*Math.min(1,s.cur*6),lv=MY._lv(MY._ink(s.box,s.f),s.cur,A);for(x=0;x<=bw+3;x+=3)pts.push(x+'px '+(lv+A*Math.sin(x/10+ph)).toFixed(1)+'px');
    pts.push((bw+3)+'px '+bh+'px');s.f.style.clipPath='polygon('+pts.join(',')+')';}});
  requestAnimationFrame(frame);}
 requestAnimationFrame(frame);};

/* Confirm (1 item): swipe a row left, the frame shrinks while a 3px navy line fills it. Let go when full:
   undo:true  -> a small "取り消し" box for 3s (line drains), then onDelete(i). Tap it or swipe again = back (onUndo(i)).
   undo:false -> big frame "1 件を削除 / 戻せない。" with one "消す" button. Swipe again = back. "消す" = onDelete(i).
   o:{items:[{name, sub, value, undo}], onDelete(i), onUndo(i)} */
MY.confirm=function(el,o){o=o||{};var items=o.items||[],R=[],tm=[],ST=[];el.classList.add('my-cf');
 items.forEach(function(x,i){var r=document.createElement('div');r.className='rw';
  r.innerHTML='<div class="fr"></div><svg><rect class="g" fill="none" stroke-width="3" rx="12"/><rect class="n" fill="none" stroke-width="3" rx="12" pathLength="100" stroke-dasharray="0 100"/></svg>'
   +'<div class="nrm"><div class="l"><span class="nm">'+esc(x.name)+'</span>'+(x.sub?'<span class="sub">'+esc(x.sub)+'</span>':'')+'</div><span class="mono">'+esc(x.value==null?'':x.value)+'</span></div>'
   +'<div class="ak"><div class="top"><div class="nu">1</div><div class="tt"><div class="nm">件を削除</div><div class="sub">元に戻せません</div></div></div><div class="ac"><div class="bt" role="button" tabindex="0">削除</div></div></div>'
   +'<div class="ud"><div class="bb" role="button" tabindex="0">取り消し</div></div>';
  el.appendChild(r);R.push(r);tm.push(null);ST.push({p:0,moved:false});
  var bt=r.querySelector('.bt');MY.press(bt);bt.onclick=function(){r.classList.remove('ask');r.classList.add('gone');dash(i,0);if(o.onDelete)setTimeout(function(){o.onDelete(i,x);},550);};
  r.querySelector('.bb').onclick=function(){toRow(i);if(o.onUndo)o.onUndo(i,x);};});
 function dash(i,v,tr){var n=R[i].querySelector('rect.n');n.style.transition=tr||'none';n.setAttribute('stroke-dasharray',v+' 100');}
 function toBlock(i){var r=R[i],un=!!items[i].undo;ST[i].p=0;r.classList.remove('dg','dgl');r.style.width='';r.classList.add(un?'undo':'ask');dash(i,100);
  if(un){requestAnimationFrame(function(){requestAnimationFrame(function(){dash(i,0,'stroke-dasharray 3s linear');});});
   clearTimeout(tm[i]);tm[i]=setTimeout(function(){r.classList.remove('undo');r.classList.add('gone');if(o.onDelete)setTimeout(function(){o.onDelete(i,items[i]);},550);},3000);}}
 function toRow(i){var r=R[i];clearTimeout(tm[i]);ST[i].p=0;r.classList.remove('dg','dgl','ask','undo');r.style.width='';dash(i,0,'stroke-dasharray .4s');}
 R.forEach(function(r,i){var s=ST[i];
  r.onpointerdown=function(e){if(r.classList.contains('gone'))return;s.x0=e.clientX;s.w0=r.parentNode.clientWidth;s.moved=false;s.p=0;s.on=true;s.blk=r.classList.contains('ask')||r.classList.contains('undo');if(s.blk)s.bw=r.clientWidth;};
  r.onpointermove=function(e){if(!s.on)return;var dx=Math.min(0,e.clientX-s.x0);if(!s.moved){if(-dx<=6)return;s.moved=true;r.classList.add('dg','dgl');try{r.setPointerCapture(e.pointerId);}catch(x){}}
   s.p=clamp(-dx/(s.w0*.6),0,1);
   if(s.blk){r.style.width=(s.bw*(1-s.p*.5))+'px';dash(i,((1-s.p)*100).toFixed(1));}else{r.style.width=(s.w0*(1-s.p*.55))+'px';dash(i,(s.p*100).toFixed(1));}};
  r.onpointerup=r.onpointercancel=function(){if(!s.on)return;s.on=false;if(!s.moved)return;
   if(s.p>=.85){if(s.blk){toRow(i);if(items[i].undo&&o.onUndo)o.onUndo(i,items[i]);}else toBlock(i);}
   else{r.classList.remove('dg');r.style.width='';s.p=0;dash(i,s.blk?100:0,'stroke-dasharray .3s');if(!s.blk)setTimeout(function(){r.classList.remove('dgl');},300);}};});
 function fr(){if(!el.isConnected)return;R.forEach(function(r){var W=r.clientWidth,H=r.clientHeight,sv=r.querySelector('svg');if(W>1){sv.setAttribute('width',W);sv.setAttribute('height',H);Array.prototype.forEach.call(sv.querySelectorAll('rect'),function(q){q.setAttribute('x',1.5);q.setAttribute('y',1.5);q.setAttribute('width',Math.max(0,W-3));q.setAttribute('height',Math.max(0,H-3));});}});requestAnimationFrame(fr);}
 requestAnimationFrame(fr);};

/* Confirm (2+ items): tap rows to pick; picked neighbours pull together like magnets and snap into one thick-framed lump. Tap a row in a lump again to split it off.
   Swipe a lump left = big frame "n 件を削除" with "消す". o:{items:[{name,value}], onDelete([indices])} */
MY.confirmBatch=function(el,o){o=o||{};var D=(o.items||[]).map(function(x){return [x.name,x.value==null?'':String(x.value)];});
 var PT=53,BD=3,ls=document.createElement('div'),S=D.map(function(){return {sel:false,gone:false};}),E=[],P=[],lump=D.map(function(){return -1;}),pos={},fin=null;
 el.classList.add('my-cb');ls.className='ls';el.appendChild(ls);
 function ez(m){ls.style.setProperty('--ez',m?'cubic-bezier(.6,.02,.85,.45)':'cubic-bezier(.2,.9,.25,1)');ls.style.setProperty('--t',m?'.5s':'.45s');}
 function fit(){var w=ls.clientWidth-3;E.forEach(function(e){e.querySelector('rect').setAttribute('width',w);});}
 function clipRows(j,cx,hh){var q=P[j];q._rows.forEach(function(r){var bt=Math.max(0,Math.min(56,pos[r]+56-(q._top+hh)));E[r].style.clipPath=(cx||bt)?'inset(0 '+cx+'px '+bt+'px 0)':'';});}
 function full(q){return q._rows.length&&q._set.join()===q._rows.join();}
 function pulse(q){q.classList.remove('snap');void q.offsetWidth;q.classList.add('snap');}
 D.forEach(function(d,i){var e=document.createElement('div');e.className='it';e._hold=false;e.innerHTML='<div class="fr"></div><svg class="sv" width="100%" height="56"><rect x="1.5" y="1.5" height="53" rx="11" fill="none" stroke-width="3" pathLength="100" style="stroke-dasharray:0 100"/></svg><div class="tx"><span class="nm">'+esc(d[0])+'</span><span class="mono">'+esc(d[1])+'</span></div>';ls.appendChild(e);E.push(e);
  var x0=0,mv=false,on=false,drag=false,p=0,w0=0;
  e.onpointerdown=function(ev){if(S[i].gone)return;x0=ev.clientX;mv=false;on=true;drag=false;p=0;w0=ls.clientWidth;};
  e.onpointermove=function(ev){if(!on)return;var dx=ev.clientX-x0;if(Math.abs(dx)<=6&&!mv)return;mv=true;
   var j=lump[i];if(S[i].sel&&dx<0&&j>=0&&full(P[j])&&!P[j]._ask){var q=P[j];if(!drag){drag=true;q.classList.add('dg');try{e.setPointerCapture(ev.pointerId);}catch(x){}}
    p=clamp(-dx/(w0*.6),0,1);var h0=q._rows.length*PT+BD,hh=h0*(1-p*.35);q.style.width=(w0*(1-p*.55))+'px';q.style.height=hh+'px';clipRows(j,w0*p*.55,hh);}};
  e.onpointerup=e.onpointercancel=function(){if(!on)return;on=false;
   if(!mv){var jj=lump[i],wasMerged=S[i].sel&&jj>=0&&full(P[jj])&&!P[jj]._ask&&P[jj]._rows.length>1;
    S[i].sel=!S[i].sel;if(wasMerged&&!S[i].sel)e._hold=true;ez(true);layout();
    if(e._hold)setTimeout(function(){e._hold=false;if(!S[i].sel)e.querySelector('rect').style.strokeDasharray='0 100';},720);return;}
   if(drag){var j=lump[i],q=P[j];q.classList.remove('dg');q.style.width='';q.style.height=(q._rows.length*PT+BD)+'px';q._rows.forEach(function(r){E[r].style.clipPath='';});if(p>=.85){q._ask=true;ez(false);layout();}}};});
 D.forEach(function(d,j){var q=document.createElement('div');q.className='lp';q.innerHTML='<div class="ac"><div class="top"><div class="nu">0</div><div class="tt"><span class="nm">件を削除</span><div class="sub">元に戻せません</div></div></div><div class="bt" role="button" tabindex="0">削除</div></div>';ls.appendChild(q);P.push(q);q._rows=[];q._set=[];q._ask=false;q._dying=false;q._top=0;q._ltop=0;q._g={top:0,h:0};
  q.querySelector('.bt').onclick=function(){if(q._dying)return;ez(false);q._dying=true;var gone=q._rows.slice();
   q.style.transition='transform .42s cubic-bezier(.45,0,.2,1),opacity .18s ease-in .26s';q.style.transformOrigin='0 0';q.style.transform='translateY('+q._ltop+'px) scale(.03)';q.style.opacity='0';
   q._rows.forEach(function(r){S[r].gone=true;S[r].sel=false;});q._ask=false;layout();
   setTimeout(function(){q._dying=false;q.classList.remove('on','ask');q.style.transition='none';q.style.opacity='';q.style.transformOrigin='';q.style.transform='translateY(0px)';q.style.height='0px';q.style.width='';q._set=[];q._rows=[];q._ltop=0;void q.offsetWidth;q.style.transition='';if(o.onDelete)o.onDelete(gone);},520);};
  var x0=0,mv=false,on=false,p=0,w0=0;
  q.onpointerdown=function(ev){if(!q._ask)return;x0=ev.clientX;mv=false;on=true;p=0;w0=ls.clientWidth;};
  q.onpointermove=function(ev){if(!on)return;var dx=Math.min(0,ev.clientX-x0);if(!mv){if(-dx<=6)return;mv=true;q.classList.add('dg');try{q.setPointerCapture(ev.pointerId);}catch(x){}}
   p=clamp(-dx/(w0*.6),0,1);q.style.width=(w0*(1-p*.5))+'px';q.style.height=(166*(1-p*.3))+'px';};
  q.onpointerup=q.onpointercancel=function(){if(!on)return;on=false;if(!mv)return;q.classList.remove('dg');q.style.width='';if(p>=.85){q._ask=false;ez(false);layout();}else{q.style.height='166px';}};});
 function inst(q,top,h){q.style.transition='none';q.style.transform='translateY('+top+'px)';q.style.height=h+'px';q.style.width='';q._ltop=top;void q.offsetWidth;q.style.transition='';}
 function layout(){
  var oldLump=lump.slice(),oldSet=P.map(function(q){return q._set.slice();}),oldLtop=P.map(function(q){return q._ltop;});
  var v=S.map(function(s,i){return i;}).filter(function(i){return !S[i].gone;}),seq=[],cur=null;
  v.forEach(function(i){if(S[i].sel){if(!cur){cur={rows:[]};seq.push({g:cur});}cur.rows.push(i);}else{cur=null;seq.push({r:i});}});
  var used={},G=seq.filter(function(s){return s.g;}).map(function(s){return s.g;}),need=false;
  G.forEach(function(g){var c=-1;g.rows.forEach(function(r){if(c<0&&oldLump[r]>=0&&!used[oldLump[r]]&&!P[oldLump[r]]._dying)c=oldLump[r];});if(c>=0)used[c]=1;g.j=c;});
  G.forEach(function(g){if(g.j<0){var f=0;while(used[f]||P[f]._dying)f++;used[f]=1;g.j=f;P[f]._set=[];P[f]._ask=false;}
   var q=P[g.j];g.m=g.rows.filter(function(r){return q._set.indexOf(r)>=0;});
   var k=oldLump[g.rows[0]];g.carved=false;
   if(k>=0&&g.rows.every(function(r){return oldLump[r]===k&&oldSet[k].indexOf(r)>=0;})&&g.rows.length<oldSet[k].length&&!P[k]._ask){g.carved=true;g.m=g.rows.slice();g.top0=oldLtop[k]+oldSet[k].indexOf(g.rows[0])*PT;}
   if(q._ask&&!(g.m.length===g.rows.length&&q._set.length===g.rows.length))q._ask=false;
   g.ask=q._ask;g.h=g.ask?166:g.rows.length*PT+BD;if(g.m.length!==g.rows.length)need=true;});
  var y=0;pos={};
  seq.forEach(function(s){if(s.g){s.g.top=y;s.g.rows.forEach(function(r,k){pos[r]=y+k*PT;});y+=s.g.h+8;}else{pos[s.r]=y;y+=64;}});
  ls.style.height=Math.max(0,y-8)+'px';
  lump=lump.map(function(){return -1;});
  P.forEach(function(q,j){if(!used[j]&&!q._dying){q._set=[];q._rows=[];q._ask=false;q.classList.remove('on','ask');inst(q,q._g.top,0);}});
  G.forEach(function(g){var q=P[g.j];q._rows=g.rows;q._top=g.top;q._g={top:g.top,h:g.h};g.rows.forEach(function(r){lump[r]=g.j;});q.querySelector('.nu').textContent=g.rows.length;q._set=g.m;
   if(g.carved){inst(q,g.top0,g.h);q.classList.add('on');q.classList.remove('ask');q.style.transform='translateY('+g.top+'px)';q._ltop=g.top;}
   else if(g.m.length){var t=pos[g.m[0]],h=g.ask?166:g.m.length*PT+BD;if(g.m.length===g.rows.length)t=g.top;q.classList.add('on');q.classList.toggle('ask',g.ask);q.style.transform='translateY('+t+'px)';q.style.height=h+'px';q._ltop=t;}
   else{q.classList.remove('on','ask');inst(q,g.top,g.h);}});
  D.forEach(function(d,i){var e=E[i];if(S[i].gone){e.classList.add('gone');return;}e.classList.remove('gone');e.style.transform='translateY('+pos[i]+'px)';e.style.clipPath='';
   var g=G.filter(function(g){return g.rows.indexOf(i)>=0;})[0];e.classList.toggle('sel',S[i].sel);e.classList.toggle('s1',!!(g&&g.m.indexOf(i)>=0));e.classList.toggle('s2',!!(g&&g.ask));
   if(S[i].sel){e._hold=false;e.querySelector('rect').style.strokeDasharray='100 100';}else if(!e._hold){e.querySelector('rect').style.strokeDasharray='0 100';}});
  clearTimeout(fin);if(need)fin=setTimeout(finalize,520);}
 function finalize(){P.forEach(function(q){if(q._rows.length&&!q._dying&&q._set.join()!==q._rows.join()){q._set=q._rows.slice();inst(q,q._g.top,q._g.h);q.classList.add('on');q._rows.forEach(function(r){E[r].classList.add('s1');});pulse(q);}});}
 ez(false);fit();window.addEventListener('resize',fit);layout();};

/* Ring: tell "done" without words. el's frame flashes at once and fades (0.65s). Light line on a navy fill, navy line on white. el must be positioned (relative/absolute). */
MY.ring=function(el,o){o=o||{};if(!el||!el.animate)return;var cs=getComputedStyle(el),bw=parseFloat(cs.borderLeftWidth)||0,W=el.clientWidth,H=el.clientHeight,r=Math.max(0,Math.min(parseFloat(cs.borderTopLeftRadius)||0,el.offsetHeight/2)-bw),bg=cs.backgroundColor;
 var rs=getComputedStyle(document.documentElement),filled=bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent'&&bg!==getComputedStyle(document.body).backgroundColor,col=o.color||(filled?(rs.getPropertyValue('--on-navy').trim()||'#fff'):(rs.getPropertyValue('--navy').trim()||'#1c2e5a'));
 var sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',W);sv.setAttribute('height',H);sv.style.cssText='position:absolute;left:0;top:0;pointer-events:none;z-index:2';
 sv.innerHTML='<rect x="1.5" y="1.5" width="'+(W-3)+'" height="'+(H-3)+'" rx="'+Math.max(0,r-1.5)+'" fill="none" stroke="'+col+'" stroke-width="2.5" pathLength="100" stroke-dasharray="0 100"/>';el.appendChild(sv);
 var rc=sv.firstChild;rc.setAttribute('stroke-dasharray','none');rc.animate([{opacity:1,strokeWidth:3.5},{opacity:1,strokeWidth:2.5,offset:.15},{opacity:0,strokeWidth:2}],{duration:650,easing:'ease-out',fill:'forwards'}).onfinish=function(){sv.remove();};};

/* Roll: a number changes like a meter, rolling up when it grows and down when it shrinks (0.5s). el keeps the final text. */
MY.roll=function(el,from,to){if(!el||from===to||!el.animate){if(el)el.textContent=to;return;}var up=String(to)>String(from)||(parseFloat(to)>parseFloat(from));
 var a=esc(from),b=esc(to);el.innerHTML='<span class="my-roll"><span class="c">'+(up?'<span>'+a+'</span><span>'+b+'</span>':'<span>'+b+'</span><span>'+a+'</span>')+'</span></span>';
 var c=el.querySelector('.c');c.animate(up?[{transform:'translateY(0)'},{transform:'translateY(-50%)'}]:[{transform:'translateY(-50%)'},{transform:'translateY(0)'}],{duration:500,easing:'cubic-bezier(.3,1.3,.5,1)',fill:'forwards'}).onfinish=function(){el.textContent=to;};};

/* Theme: one accent colour per app. MY.theme('akane') or <html data-theme="akane">. Names: navy (紺), koge (焦げ茶), slate (スレート), matcha (深い抹茶), akane (茜). */
MY.THEMES_DARK={navy:'#93a5d6',koge:'#d3a57d',slate:'#a9b8cd',matcha:'#a6c784',akane:'#e8968c'};
MY.THEMES={navy:'#1c2e5a',koge:'#5b3a21',slate:'#3e4a5c',matcha:'#2f4a1a',akane:'#a23b32'};
MY.theme=function(name){var de=document.documentElement;if(MY.THEMES[name]){de.setAttribute('data-theme',name);de.style.removeProperty('--navy');return MY.THEMES[name];}/* a known theme leaves --navy to kit.css, so dark mode can swap in the lighter accent */de.setAttribute('data-theme','custom');de.style.setProperty('--navy',name);return name;};

/* Mode: light / dark. MY.mode() returns the saved choice ('auto' by default); MY.mode('auto'|'light'|'dark') saves and applies it. 'auto' follows the phone's setting and keeps following it. Put the head snippet from kit/README.md in <head> so the page opens in the right mode. */
MY.mode=function(p){var mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
 if(p===undefined){try{return localStorage.getItem('my-mode')||'auto';}catch(e){return 'auto';}}
 try{localStorage.setItem('my-mode',p);}catch(e){}
 function apply(){var cur;try{cur=localStorage.getItem('my-mode')||'auto';}catch(e){cur=p;}var d=cur==='dark'||(cur==='auto'&&mq&&mq.matches);document.documentElement.setAttribute('data-mode',d?'dark':'light');}
 apply();if(mq&&!MY._mq){MY._mq=1;var f=function(){var cur;try{cur=localStorage.getItem('my-mode')||'auto';}catch(e){cur='auto';}if(cur==='auto')apply();};if(mq.addEventListener)mq.addEventListener('change',f);else if(mq.addListener)mq.addListener(f);}
 return p;};

/* Settings row for light/dark: MY.modeRow(el) puts "表示" and a moon into el. The moon's fill is the state (empty = ライト, half = 自動, full = ダーク).
   Swipe right to wax, left to wane; the screen darkens or brightens as you drag. Let go past 3/4 = ダーク, under 1/4 = ライト, between = 自動 (half moon).
   Tap = ライト ⇄ ダーク. Long press = 自動. Arrow keys work too. Fill uses the accent (--navy); the empty ring uses --line. */
MY.modeRow=function(el){el.classList.add('my-set');el.innerHTML='<span class="nm">表示<span class="st"></span></span><div class="my-moon" role="slider" tabindex="0" aria-label="表示" aria-valuemin="0" aria-valuemax="2"></div>';
 var mn=el.querySelector('.my-moon'),st=el.querySelector('.st'),NAMES={light:'ライト',auto:'自動',dark:'ダーク'},F={light:0,auto:.5,dark:1};
 function svg(f){var x=12.5*(1-2*f),p=f<=.001?'':f>=.999?'<circle cx="16" cy="16" r="12.5" style="fill:var(--navy)"/>':'<path d="M16 3.5A12.5 12.5 0 0 1 16 28.5A'+Math.abs(x).toFixed(2)+' 12.5 0 0 '+(f>.5?1:0)+' 16 3.5z" style="fill:var(--navy)"/>';
  return '<svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12.5" fill="none" style="stroke:'+(f>.001?'var(--navy)':'var(--line)')+'" stroke-width="1.5"/>'+p+'</svg>';}
 function show(f){mn.innerHTML=svg(f);}
 function cur(){return MY.mode();}
 function sync(){var m=cur();show(F[m]);st.textContent=NAMES[m];mn.setAttribute('aria-valuenow',{light:0,auto:1,dark:2}[m]);mn.setAttribute('aria-valuetext',NAMES[m]);}
 var veil=null;function veilAt(f,base){if(!veil){veil=document.createElement('div');veil.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:90';document.body.appendChild(veil);}var d=f-base;veil.style.background=d>0?'#111214':'#ffffff';veil.style.opacity=Math.min(.55,Math.abs(d)*.6);}
 function dropVeil(){if(!veil)return;var v=veil;veil=null;if(v.animate)v.animate([{opacity:v.style.opacity},{opacity:0}],{duration:420,easing:'ease-out'}).onfinish=function(){v.remove();};else v.remove();}
 function settle(m){var from=F[cur()];MY.mode(m);var to=F[m],t0=performance.now();(function k(now){var p=Math.min(1,(now-t0)/480),e=1-Math.pow(1-p,3),o=1+0.08*Math.sin(p*Math.PI);show(from+(to-from)*e);mn.style.transform='scale('+o+')';if(p<1)requestAnimationFrame(k);else{mn.style.transform='';sync();}})(t0);dropVeil();}
 var dn=false,x0=0,dx=0,hold=0,held=false,base=0,f=0;
 el.addEventListener('pointerdown',function(e){dn=true;held=false;x0=e.clientX;dx=0;base=F[cur()];f=base;try{el.setPointerCapture(e.pointerId);}catch(x){}hold=setTimeout(function(){held=true;dn=false;settle('auto');},600);});
 el.addEventListener('pointermove',function(e){if(!dn)return;dx=e.clientX-x0;if(Math.abs(dx)>6)clearTimeout(hold);else return;f=Math.max(0,Math.min(1,base+dx/90));show(f);veilAt(f,base);});
 function up(){clearTimeout(hold);if(!dn||held)return;dn=false;if(Math.abs(dx)>6){settle(f>.75?'dark':f<.25?'light':'auto');return;}var eff=document.documentElement.getAttribute('data-mode');settle(eff==='dark'?'light':'dark');}
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 mn.addEventListener('keydown',function(e){var o=['light','auto','dark'],i=o.indexOf(cur());if(e.key==='ArrowRight'||e.key==='ArrowUp'){e.preventDefault();settle(o[Math.min(2,i+1)]);}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){e.preventDefault();settle(o[Math.max(0,i-1)]);}});
 sync();return {sync:sync};};
})();

/* Layout for the screen size: 'phone', 'tall' (iPad upright: wider frames, 3 columns) or 'wide' (iPad sideways: two panes, the tab rail on the left).
   MY.layout() gives it now and puts it on <html data-layout>. MY.onLayout(fn) calls fn(mode) at once and whenever it changes (turning the iPad). */
MY.wideMode=function(v){if(v==null){try{return localStorage.getItem('my-wide')||'split';}catch(e){return 'split';}}var was=MY.wideMode();try{localStorage.setItem('my-wide',v);}catch(e){}var run=function(){(MY._lay||[]).forEach(function(f){f();});};
 var w=window.innerWidth,h=window.innerHeight;if(v!==was&&w>=900&&w>h)MY.swap(run);else run();return v;};
/* One action for a change of layout: the screen closes into the middle line, then opens again from it in the new layout (like the opening). */
MY.swap=function(fn){var R=document.body,red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(red||!R.animate){fn();return;}
 var ln=document.createElement('div');ln.className='my-swap-line';document.documentElement.appendChild(ln);
 ln.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:260,easing:'cubic-bezier(.55,0,.3,1)',fill:'forwards'});
 var a=R.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(50% 0 50% 0)'}],{duration:260,easing:'cubic-bezier(.55,0,.3,1)',fill:'forwards'});
 a.onfinish=function(){fn();requestAnimationFrame(function(){requestAnimationFrame(function(){a.cancel();R.animate([{clipPath:'inset(50% 0 50% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:420,easing:'cubic-bezier(.2,.9,.3,1)'});ln.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-out',fill:'forwards'}).onfinish=function(){ln.remove();};});});};};
MY.layout=function(){var w=window.innerWidth,h=window.innerHeight,m;if(w>=900&&w>h){var pf=MY.wideMode();m=pf==='grid'?'tall':pf==='center'?'phone':'wide';}else m=w>=600?'tall':'phone';document.documentElement.setAttribute('data-layout',m);return m;};
MY.onLayout=function(fn){var cur=MY.layout(),t=0;fn(cur);function chk(){var m=MY.layout();if(m!==cur){cur=m;fn(m);}}(MY._lay=MY._lay||[]).push(chk);window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(chk,80);});};
/* Settings row 「横向き」: how an iPad held sideways shows the app. The little screen on the right changes shape: two panes (2画面), uneven frames (広げる), one column (1列).
   Tap = next, slide sideways = next / back. Hidden on a phone. Saved per app. */
MY.wideRow=function(el){if(Math.min(screen.width,screen.height)<600){el.style.display='none';return null;}
 var M=['split','grid','center'],T={split:'2画面',grid:'広げる',center:'1列'},
 L={split:[[0,6,3,10],[5,0,12,22],[19,0,15,22],[19,0,15,22]],grid:[[0,0,16,13],[18,0,16,8],[18,10,16,12],[0,15,16,7]],center:[[11,0,12,22],[11,0,12,22],[11,0,12,22],[11,0,12,22]]};
 el.classList.add('my-set','my-wide');el.setAttribute('role','button');el.tabIndex=0;el.innerHTML='<span class="nm">横向き<span class="st"></span></span><span class="my-scr"><i></i><i></i><i></i><i></i></span>';
 var bs=el.querySelectorAll('.my-scr i'),cur=MY.wideMode();
 function draw(m){var g=L[m]||L.split;bs.forEach(function(b,k){var r=g[k];b.style.left=r[0]+'px';b.style.top=r[1]+'px';b.style.width=r[2]+'px';b.style.height=r[3]+'px';b.style.opacity=(m==='split'&&k===3)?0:1;});el.querySelector('.st').textContent=T[m];el.setAttribute('aria-label','横向き: '+T[m]);}
 function go(d){var i=(M.indexOf(cur)+d+M.length)%M.length;cur=M[i];draw(cur);setTimeout(function(){MY.wideMode(cur);},380);}
 draw(cur);MY.press(el);var x0=null,mv=false;
 el.addEventListener('pointerdown',function(e){x0=e.clientX;mv=false;});
 el.addEventListener('pointermove',function(e){if(x0!=null&&Math.abs(e.clientX-x0)>8)mv=true;});
 el.addEventListener('pointerup',function(e){if(x0==null)return;var dx=e.clientX-x0;x0=null;if(!mv)go(1);else if(Math.abs(dx)>30)go(dx<0?1:-1);});
 el.addEventListener('pointercancel',function(){x0=null;});
 el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();go(1);}if(e.key==='ArrowLeft'){e.preventDefault();go(-1);}});
 return {get:function(){return cur;}};};
/* Pick several, and neighbours that are both picked join into one capsule (原則: 仲間は1つの形). Off = a faint dot under the word.
   MY.filter(el,{items:['未完了','今週'], on:[true,false], onChange(on)}) for filters; MY.week(el,{on:[月..日], onChange(on)}) for days of the week. */
MY.joinpick=function(el,o){var items=o.items||[],on=items.map(function(_,i){return !!(o.on&&o.on[i]);}),cs=[];el.classList.add('my-jp');if(o.equal)el.classList.add('eq');el.innerHTML='';
 items.forEach(function(t,i){var c=document.createElement('div');c.className='my-jp-c';c.setAttribute('role','checkbox');c.tabIndex=0;c.innerHTML='<b></b><span>'+MY.esc(t)+'</span>';el.appendChild(c);cs.push(c);MY.press(c);
  function tg(){on[i]=!on[i];lay();if(o.onChange)o.onChange(on.slice());}
  c.addEventListener('click',tg);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg();}});});
 function same(a,b){return a&&b&&a.offsetTop===b.offsetTop;}
 function lay(){cs.forEach(function(c,i){c.classList.toggle('on',on[i]);c.setAttribute('aria-checked',on[i]?'true':'false');c.classList.toggle('jl',!!(on[i]&&on[i-1]&&same(c,cs[i-1])));c.classList.toggle('jr',!!(on[i]&&on[i+1]&&same(c,cs[i+1])));});}
 lay();window.addEventListener('resize',lay);
 return {get:function(){return on.slice();},set:function(a){on=items.map(function(_,i){return !!a[i];});lay();}};};
MY.filter=function(el,o){return MY.joinpick(el,o);};
MY.week=function(el,o){o=o||{};return MY.joinpick(el,{items:['月','火','水','木','金','土','日'],on:o.on,equal:true,onChange:o.onChange});};

/* Fold: a row whose dot stretches into a line beside the details when opened. MY.fold(el,{title, value, rows:[['最後に開いた日','12.04']], open, onToggle(open)}) */
MY.fold=function(el,o){el.classList.add('my-fold');el.innerHTML='<i></i><div class="fh" role="button" tabindex="0"><span class="t"></span><span class="v"></span></div><div class="fd"><div></div></div>';
 el.querySelector('.t').textContent=o.title||'';el.querySelector('.v').textContent=o.value==null?'':o.value;var fd=el.querySelector('.fd'),fh=el.querySelector('.fh'),op=false;
 (o.rows||[]).forEach(function(r){var d=document.createElement('div');d.className='fr';d.innerHTML='<span>'+MY.esc(r[0])+': </span><span class="m">'+MY.esc(r[1])+'</span>';fd.firstChild.appendChild(d);});
 function set(v){op=!!v;el.classList.toggle('open',op);fh.setAttribute('aria-expanded',op?'true':'false');fd.style.height=op?fd.firstChild.offsetHeight+'px':'0px';}
 MY.press(fh);fh.addEventListener('click',function(){set(!op);if(o.onToggle)o.onToggle(op);});fh.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fh.click();}});
 if(o.open)requestAnimationFrame(function(){set(true);});return {open:set,isOpen:function(){return op;}};};

/* Level: 3 (or more) steps shown by the size of a filled circle. Tap = next step, slide sideways = up/down. MY.level(el,{label:'きつさ', levels:['弱','中','強'], index:1, onChange(i)}) */
MY.level=function(el,o){var L=o.levels||['弱','中','強'],n=L.length,i=o.index==null?1:o.index;el.classList.add('my-level');el.setAttribute('role','slider');el.tabIndex=0;el.innerHTML='<span class="nm"><span class="l"></span><span class="st"></span></span><div class="lv"><i></i></div>';
 el.querySelector('.l').textContent=o.label||'';var dot=el.querySelector('.lv i');
 function set(k,fire){k=Math.max(0,Math.min(n-1,k));var ch=k!==i;i=k;var z=n>1?Math.round(10+22*k/(n-1)):20;dot.style.width=dot.style.height=z+'px';el.querySelector('.st').textContent=L[k];el.setAttribute('aria-valuetext',L[k]);if(fire&&ch&&o.onChange)o.onChange(k);}
 set(i,false);MY.press(el);var x0=null,l0=0,mv=false;
 el.addEventListener('pointerdown',function(e){x0=e.clientX;l0=i;mv=false;});
 el.addEventListener('pointermove',function(e){if(x0==null)return;var dx=e.clientX-x0;if(Math.abs(dx)>6)mv=true;if(mv)set(l0+Math.round(dx/40),true);});
 function up(){if(x0==null)return;x0=null;if(!mv)set((i+1)%n,true);}
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',function(){x0=null;});
 el.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowUp'){e.preventDefault();set(i+1,true);}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){e.preventDefault();set(i-1,true);}});
 return {get:function(){return i;},set:function(k){set(k,false);}};};

/* Where the digits are actually drawn inside a liquid number box: [top, bottom] in box pixels.
   Measured from the font itself (baseline + the digits' ink height), so 0% is just below the digits and 100% just above them, for any size. */
MY._inkGen=0;try{document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',function(){MY._inkGen++;});}catch(e){}
MY._ink=function(box,txt){var cs=getComputedStyle(txt),fs=parseFloat(cs.fontSize)||16,key=fs+'|'+box.offsetHeight+'|'+MY._inkGen;if(box._ink&&box._ink.k===key)return box._ink;
 var m=document.createElement('span');m.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline';txt.appendChild(m);
 var bb=box.getBoundingClientRect(),sc=bb.height&&box.offsetHeight?bb.height/box.offsetHeight:1,by=(m.getBoundingClientRect().top-bb.top)/(sc||1);txt.removeChild(m);
 var c=MY._cv||(MY._cv=document.createElement('canvas').getContext('2d'));c.font=cs.fontWeight+' '+fs+'px '+cs.fontFamily;var mt=c.measureText('0123456789');
 var asc=mt.actualBoundingBoxAscent||fs*.73,dsc=mt.actualBoundingBoxDescent||0;var r={k:key,top:by-asc,bot:by+dsc};box._ink=r;return r;};
/* liquid level y for a share k (0..1) with wave height A: below the digits at 0, above them at 1 */
MY._lv=function(ink,k,A){return ink.bot+A+1-(ink.bot-ink.top+2*A+2)*k;};
/* Percent that fills with liquid (the number itself is the gauge). MY.pct(el,{value:62, edit:true, size:96, onChange(v)})
   edit:false = display only: the empty part of the digits is a faint fill.
   edit:true = the empty part is only the outline of the digits (an empty vessel you can still pour into); slide up/down on it to change. */
MY.pct=function(el,o){o=o||{};var y0=null,v=Math.max(0,Math.min(100,o.value||0)),ed=!!o.edit,amp=(o.size||96)*.008,ph=0,raf=0;el.classList.add('my-pct');if(ed)el.classList.add('edit');
 el.innerHTML='<div class="pq"><span class="sz" aria-hidden="true"></span><span class="b"></span><span class="f"></span></div><span class="pu">%</span>';
 var pq=el.querySelector('.pq'),b=el.querySelector('.b'),f=el.querySelector('.f'),sz=el.querySelector('.sz');pq.style.fontSize=(o.size||96)+'px';pq.style.setProperty('--pct-sw',Math.max(1,(o.size||96)*.016).toFixed(2)+'px');
 function txt(){sz.textContent=b.textContent=f.textContent=v;el.setAttribute('aria-valuenow',v);}
 var FS=o.size||96,A0=FS*.008,A1=FS*.034,WL=FS*.55;
 var SW=Math.max(1,FS*.016);
 var cv=0;/* shown level: pours toward v (fills in when it first appears) */
 function clip(){var H=pq.offsetHeight,W=pq.offsetWidth,lv=MY._lv(MY._ink(pq,f),cv/100,amp),p=[],q=[];for(var x=0;x<=W+3;x+=3){var y=lv+amp*Math.sin(x/WL*2*Math.PI+ph);p.push(x+'px '+y.toFixed(1)+'px');q.unshift(x+'px '+(y+SW).toFixed(1)+'px');}f.style.clipPath='polygon('+p.concat(['100% 100%','0 100%']).join(',')+')';if(ed)b.style.clipPath='polygon(0 0,100% 0,'+q.join(',')+')';}
 (function loop(){if(!el.isConnected&&raf){return;}ph+=.07;amp=Math.max(A0,amp*.965);var gap=v-cv;cv+=Math.abs(gap)<.05?gap:gap*(y0!=null?.35:.05);clip();raf=requestAnimationFrame(loop);})();
 function set(x,fire){x=Math.max(0,Math.min(100,Math.round(x)));var ch=x!==v;v=x;txt();if(fire&&ch&&o.onChange)o.onChange(v);}
 txt();el.setAttribute('role',ed?'slider':'img');el.setAttribute('aria-valuemin',0);el.setAttribute('aria-valuemax',100);
 if(ed){el.tabIndex=0;var v0=0;MY.press(el);
  el.addEventListener('pointerdown',function(e){y0=e.clientY;v0=v;try{el.setPointerCapture(e.pointerId);}catch(_){}});
  el.addEventListener('pointermove',function(e){if(y0!=null)set(v0-(e.clientY-y0)/1.4,true);});
  function up(){if(y0==null)return;y0=null;amp=A1;}el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('keydown',function(e){if(e.key==='ArrowUp'){e.preventDefault();set(v+1,true);amp=A1*.7;}if(e.key==='ArrowDown'){e.preventDefault();set(v-1,true);amp=A1*.7;}});}
 return {get:function(){return v;},set:function(x){set(x,false);amp=A1*.8;}};};

/* Dog-ear: the row's top-right corner folds over as a mark (look again later). No star, no sticker.
   The cut follows the row's own outline, and the folded flap carries the same rounded corner the row had (like a real page corner turned down).
   MY.dogear(row,{on, target, onChange(on)}) */
MY.dogear=function(row,o){o=o||{};var on=!!o.on,S=22,cur=0,raf=0,NS='http://www.w3.org/2000/svg';row.classList.add('my-dog');
 var sv=document.createElementNS(NS,'svg');sv.setAttribute('class','dg-s');sv.setAttribute('aria-hidden','true');var fl=document.createElementNS(NS,'path');sv.appendChild(fl);row.appendChild(sv);
 function rad(){var cs=getComputedStyle(row);return parseFloat(cs.borderTopRightRadius)||0;}
 function shape(s){var W=row.offsetWidth,H=row.offsetHeight,r=Math.min(rad(),H/2);
  if(s<.5){row.style.clipPath='';sv.style.display='none';return;}
  var rr=Math.min(r,s*.6);
  row.style.clipPath="path('M"+r+" 0H"+(W-s)+"L"+W+" "+s+"V"+(H-r)+"A"+r+" "+r+" 0 0 1 "+(W-r)+" "+H+"H"+r+"A"+r+" "+r+" 0 0 1 0 "+(H-r)+"V"+r+"A"+r+" "+r+" 0 0 1 "+r+" 0Z')";
  var cs2=getComputedStyle(row);sv.style.right=(-parseFloat(cs2.borderRightWidth)||0)+'px';sv.style.top=(-parseFloat(cs2.borderTopWidth)||0)+'px';
  sv.style.display='block';sv.setAttribute('width',s);sv.setAttribute('height',s);sv.setAttribute('viewBox','0 0 '+s+' '+s);
  fl.setAttribute('d','M0 0V'+(s-rr)+'A'+rr+' '+rr+' 0 0 0 '+rr+' '+s+'H'+s+'Z');}
 function go(to,anim){cancelAnimationFrame(raf);if(!anim){cur=to;shape(cur);return;}var from=cur,t0=performance.now();
  (function f(n){var k=Math.min(1,(n-t0)/340),e=to>from?1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2):1-Math.pow(1-k,3);cur=from+(to-from)*e;shape(Math.max(0,cur));if(k<1)raf=requestAnimationFrame(f);else{cur=to;shape(cur);}})(t0);}
 function set(x,fire,anim){on=!!x;row.classList.toggle('dog-on',on);row.setAttribute('aria-pressed',on?'true':'false');go(on?S:0,anim);if(fire&&o.onChange)o.onChange(on);}
 var tg=o.target||row;MY.press(tg);tg.addEventListener('click',function(){set(!on,true,true);});
 requestAnimationFrame(function(){set(on,false,false);});window.addEventListener('resize',function(){if(on)shape(cur);});
 return {get:function(){return on;},set:function(x){set(x,false,true);}};};

/* Hourglass timer. The sand is the time: 90 minutes fills the whole hourglass, shorter times fill it from the bottom up.
   Sliding up adds lines of sand, sliding down takes them away; while it runs, the sand goes out one line at a time from the top (nothing moves to the bottom).
   MY.hourglass(el,{minutes:25, secPerMin:60, onStart(), onDone()}) — slide up/down to set 5-90 minutes, tap to start, tap again to cancel. */
MY.hourglass=function(el,o){o=o||{};var R=12,N=R*2,MAX=90,m=o.minutes||25,spm=o.secPerMin||60,run=0,y0=null,m0=m,mv=false,shown=-1,NS='http://www.w3.org/2000/svg';
 el.classList.add('my-hg');el.setAttribute('role','timer');el.tabIndex=0;el.innerHTML='<svg width="132" height="176" aria-hidden="true"></svg><div class="hv"><span class="n"></span><span class="u">分</span></div>';
 var sv=el.querySelector('svg'),nEl=el.querySelector('.n'),ls=[];
 function wd(j){return 34+j*(86/(R-1));}
 for(var k=0;k<N;k++){var bot=k<R,j=bot?R-1-k:k-R,y=bot?91.25+j*6.5:84.75-j*6.5,w=wd(j),l=document.createElementNS(NS,'line');l.setAttribute('x1',(66-w/2).toFixed(1));l.setAttribute('x2',(66+w/2).toFixed(1));l.setAttribute('y1',y);l.setAttribute('y2',y);l.setAttribute('stroke-linecap','round');l.style.transformBox='fill-box';l.style.transformOrigin='50% 50%';sv.appendChild(l);ls.push(l);}
 function rows(x){return Math.max(1,Math.round(x/MAX*N));}
 function draw(n,anim){ls.forEach(function(l,k){var on=k<n;l.setAttribute('stroke-width',on?3.5:1);l.style.stroke=on?'var(--navy)':'var(--line)';});
  if(anim&&shown>=0&&n!==shown){if(n>shown){for(var a=shown;a<n;a++)ls[a].animate([{transform:'scaleX(0)'},{transform:'scaleX(1.15)',offset:.6},{transform:'scaleX(1)'}],{duration:300,easing:'ease-out'});}
   else{for(var b=n;b<shown;b++)ls[b].animate([{stroke:'var(--navy)',strokeWidth:3.5,transform:'scaleX(1)'},{stroke:'var(--line)',strokeWidth:1,transform:'scaleX(.6)'}],{duration:260,easing:'ease-in'});}}
  shown=n;}
 function num(x){nEl.textContent=x;}
 function stop(){cancelAnimationFrame(run);run=0;el.classList.remove('run');draw(rows(m),true);num(m);}
 function start(){el.classList.add('run');var t0=performance.now(),tot=m*spm*1000,k0=rows(m);if(o.onStart)o.onStart();
  (function f(n){var e=Math.min(1,(n-t0)/tot),left=m*(1-e);draw(Math.ceil(k0*(1-e)),true);num(Math.ceil(left));if(e<1)run=requestAnimationFrame(f);else{run=0;el.classList.remove('run');num(0);MY.ring(el);if(o.onDone)o.onDone();setTimeout(function(){draw(rows(m),true);num(m);},900);}})(t0);}
 draw(rows(m),false);num(m);MY.press(el);
 el.addEventListener('pointerdown',function(e){if(run)return;y0=e.clientY;m0=m;mv=false;try{el.setPointerCapture(e.pointerId);}catch(_){}});
 el.addEventListener('pointermove',function(e){if(y0==null)return;var dy=e.clientY-y0;if(Math.abs(dy)>6)mv=true;if(mv){var x=Math.max(5,Math.min(MAX,Math.round((m0-dy/4)/5)*5));if(x!==m){m=x;num(m);draw(rows(m),true);}}});
 el.addEventListener('pointerup',function(){if(run){stop();return;}if(y0==null)return;y0=null;if(!mv)start();});
 el.addEventListener('pointercancel',function(){y0=null;});
 el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();if(run)stop();else start();}if(!run&&e.key==='ArrowUp'){e.preventDefault();m=Math.min(MAX,m+5);num(m);draw(rows(m),true);}if(!run&&e.key==='ArrowDown'){e.preventDefault();m=Math.max(5,m-5);num(m);draw(rows(m),true);}});
 return {get:function(){return m;},set:function(x){if(!run){m=x;num(m);draw(rows(m),true);}},stop:stop,running:function(){return !!run;}};};

/* Stars: 10-step score with spring stars (adopted 2026-12-06 from MY Design Lab "ばねの星10個").
   No empty stars are drawn: raising the score springs that many stars in; lowering shrinks them away from the end.
   The whole row takes taps and sideways drags (vertical moves keep scrolling). Drag past the first star: unrated (0).
   o:{label, value, n (default 10), onChange(v)}  returns {get(), set(v, quiet)} */
MY._spr=function(t,z,w){var wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t));};
MY._sprK=function(from,z,w,T){var out=[];for(var i=0;i<=36;i++){var t=T*i/36,v=from+(1-from)*MY._spr(t,z,w);out.push({transform:i===36?'none':'scale('+v.toFixed(3)+')',offset:i/36});}return out;};
MY.stars=function(el,o){o=o||{};var n=o.n||10,v=0,S=[],d=MY.marks.star.match(/d="([^"]+)"/)[1];
 el.classList.add('my-stars');el.setAttribute('role','slider');el.setAttribute('aria-valuemin',0);el.setAttribute('aria-valuemax',n);el.tabIndex=0;
 el.innerHTML='<span class="l"></span><span class="s"></span><span class="v z">-</span>';el.firstChild.textContent=o.label||'';el.setAttribute('aria-label',o.label||'');
 var ss=el.querySelector('.s'),sv=el.querySelector('.v');
 for(var i=0;i<n;i++){ss.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><g><path d="'+d+'"/></g></svg>');S.push({sv:ss.lastChild,g:ss.lastChild.firstChild,on:false});}
 function paint(nv,quiet){var j=0,rem=[];S.forEach(function(s,k){var on=k<nv;if(on===s.on)return;s.on=on;
   if(on){if(s.g.getAnimations)s.g.getAnimations().forEach(function(a){a.cancel();});s.g.style.visibility='visible';if(!quiet&&s.g.animate)s.g.animate(MY._sprK(0,.32,26,.7),{duration:700,delay:(j++)*45,fill:'backwards',easing:'linear'});}
   else rem.push(s);});
  rem.reverse().forEach(function(s,q){if(quiet||!s.g.animate){s.g.style.visibility='hidden';return;}setTimeout(function(){s.g.getAnimations().forEach(function(a){a.cancel();});var a=s.g.animate([{transform:'none'},{transform:'scale(1.06)',offset:.2},{transform:'scale(0)'}],{duration:190,easing:'ease-in',fill:'forwards'});a.onfinish=function(){a.cancel();if(!s.on)s.g.style.visibility='hidden';};},q*40);});}
 function at(x){var bs=S.map(function(s){return s.sv.getBoundingClientRect();});if(x<bs[0].left-4)return 0;var best=0,bd=1e9;bs.forEach(function(b,k){var dd=Math.abs(x-(b.left+b.width/2));if(dd<bd){bd=dd;best=k;}});return best+1;}
 function setv(nv,quiet){nv=Math.max(0,Math.min(n,nv|0));if(nv===v)return;var old=v;v=nv;paint(nv,quiet);el.setAttribute('aria-valuenow',v);
  if(quiet)sv.textContent=v?String(v):'-';else MY.roll(sv,old?String(old):'-',v?String(v):'-');sv.classList.toggle('z',!v);if(!quiet&&o.onChange)o.onChange(v);}
 var down=false,sx=0,sy=0,lock=null;
 el.addEventListener('pointerdown',function(e){down=true;sx=e.clientX;sy=e.clientY;lock=null;});
 el.addEventListener('pointermove',function(e){if(!down)return;if(lock===null&&Math.hypot(e.clientX-sx,e.clientY-sy)>6){lock=Math.abs(e.clientX-sx)>Math.abs(e.clientY-sy);if(lock){try{el.setPointerCapture(e.pointerId);}catch(_){}}}if(lock)setv(at(e.clientX));});
 el.addEventListener('pointerup',function(e){if(!down)return;down=false;if(lock===false)return;setv(at(e.clientX));});
 el.addEventListener('pointercancel',function(){down=false;});
 el.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowUp'){e.preventDefault();setv(v+1);}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){e.preventDefault();setv(v-1);}});
 if(o.value)setv(o.value,true);
 return {get:function(){return v;},set:function(x,quiet){setv(x,quiet!==false);}};};

/* Strip: the slide-able list of page or view names (adopted 2026-12-06 from MY Design Lab).
   Names are small and gray. Sliding the strip shows the page whose name is at the left edge (that name turns black).
   Tap a name: it springs bigger in the accent color and locks that page (the other names hide and the strip stops). Tap it again: unlock.
   MY.strip(el,{items:['Tile','ItemRow'], index:0, lock:-1, onChange(i), onLock(i or -1)})  returns {get(), locked(), go(i)} */
MY.strip=function(el,o){o=o||{};var items=o.items||[],n=items.length,cur=Math.max(0,Math.min(n-1,o.index|0)),lk=o.lock==null?-1:o.lock,prog=false,tm=null;
 if(!(lk>=0&&lk<n))lk=-1;if(lk>=0)cur=lk;
 el.classList.add('my-strip');el.setAttribute('role','tablist');el.innerHTML='';
 var it=items.map(function(t,i){var d=document.createElement('div');d.className='si';d.textContent=t;d.setAttribute('role','tab');d.tabIndex=0;el.appendChild(d);
  d.addEventListener('click',function(){tap(i);});d.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(i);}});return d;});
 function mark(){it.forEach(function(d,j){d.classList.toggle('cur',j===cur);d.classList.toggle('lk',j===lk);d.setAttribute('aria-selected',j===cur?'true':'false');});el.classList.toggle('lock',lk>=0);}
 function toLeft(i,smooth){if(!it[i])return;prog=true;var x=it[i].offsetLeft-it[0].offsetLeft;if(el.scrollTo)el.scrollTo({left:x,behavior:smooth?'smooth':'auto'});else el.scrollLeft=x;clearTimeout(toLeft.t);toLeft.t=setTimeout(function(){prog=false;},smooth?450:60);}
 function tap(i){lk=lk===i?-1:i;var was=cur;cur=i;mark();if(it[i].animate&&MY._sprK)it[i].animate(MY._sprK(.82,.34,28,.55),{duration:550,easing:'linear'});
  if(lk>=0)setTimeout(function(){toLeft(i,true);},60);if(o.onLock)o.onLock(lk);if(was!==i){clearTimeout(tm);if(o.onChange)o.onChange(i);}}
 el.addEventListener('scroll',function(){if(lk>=0||prog||!n)return;var L=el.scrollLeft,b=0,bd=1e9;it.forEach(function(d,j){var dd=Math.abs(d.offsetLeft-it[0].offsetLeft-L);if(dd<bd){bd=dd;b=j;}});
  if(b===cur)return;cur=b;mark();clearTimeout(tm);tm=setTimeout(function(){if(o.onChange)o.onChange(cur);},160);},{passive:true});
 mark();requestAnimationFrame(function(){toLeft(cur,false);});
 return {get:function(){return cur;},locked:function(){return lk;},go:function(i){if(i===cur||!it[i])return;cur=i;mark();toLeft(i,true);}};};

/* No zoom: pinching and double-tap zooming are turned off on every page that loads the kit (the layout already fits the screen). */
(function(){try{var c='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover',m=document.querySelectorAll('meta[name=viewport]');
 if(m.length){for(var i=0;i<m.length;i++)m[i].setAttribute('content',c);}else{var mm=document.createElement('meta');mm.name='viewport';mm.content=c;document.head.appendChild(mm);}
 var stop=function(e){e.preventDefault();};['gesturestart','gesturechange','gestureend'].forEach(function(t){document.addEventListener(t,stop,{passive:false});});
 document.addEventListener('touchmove',function(e){if(e.touches&&e.touches.length>1)e.preventDefault();},{passive:false});
 document.addEventListener('wheel',function(e){if(e.ctrlKey)e.preventDefault();},{passive:false});
 /* iPhone zooms in when a box you type in has text under 16px: raise it to 16px the moment it is touched */
 var big=function(e){var t=e.target&&e.target.closest&&e.target.closest('[contenteditable="true"],input,textarea,select');if(!t)return;if(parseFloat(getComputedStyle(t).fontSize)<16)t.style.fontSize='16px';};
 document.addEventListener('touchstart',big,{capture:true,passive:true});document.addEventListener('pointerdown',big,{capture:true,passive:true});document.addEventListener('focusin',big,true);
 document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&(e.key==='+'||e.key==='-'||e.key==='='||e.key==='0'))e.preventDefault();});}catch(e){}})();
