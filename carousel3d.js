const stage=document.querySelector('.curved-stage');
const track=document.querySelector('#curved-track');
if(stage&&track){
  const originals=[...track.children];
  originals.forEach(slide=>{const copy=slide.cloneNode(true);copy.setAttribute('aria-hidden','true');copy.querySelector('img')?.setAttribute('alt','');track.append(copy)});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let distance=0,offset=0,last=0,paused=false,drag=null;
  function measure(){const first=originals[0],copy=track.children[originals.length];if(first&&copy)distance=copy.offsetLeft-first.offsetLeft;offset=((offset%distance)+distance)%distance;paint()}
  function paint(){track.style.transform=`translate3d(${-offset}px,0,0)`}
  function frame(now){if(last&&!paused&&!reduced.matches&&distance){offset=(offset+Math.min(now-last,50)*.055)%distance;paint()}last=now;requestAnimationFrame(frame)}
  stage.addEventListener('mouseenter',()=>paused=true);stage.addEventListener('mouseleave',()=>paused=false);
  stage.addEventListener('focusin',()=>paused=true);stage.addEventListener('focusout',e=>{if(!stage.contains(e.relatedTarget))paused=false});
  stage.addEventListener('pointerdown',e=>{drag={x:e.clientX,offset};stage.setPointerCapture(e.pointerId)});
  stage.addEventListener('pointermove',e=>{if(drag&&distance){offset=((drag.offset+drag.x-e.clientX)%distance+distance)%distance;paint()}});
  stage.addEventListener('pointerup',()=>drag=null);stage.addEventListener('pointercancel',()=>drag=null);
  stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();offset=((offset+(e.key==='ArrowRight'?220:-220))%distance+distance)%distance;paint()}});
  new ResizeObserver(measure).observe(stage);measure();requestAnimationFrame(frame);
}
