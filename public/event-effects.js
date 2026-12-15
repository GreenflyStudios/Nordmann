/* Decorative instruments reflect the event state; game rules stay on the server. */
function pulseEventFlair(el){if(!el||el.classList.contains('hide'))return;el.classList.remove('flair-pulse');void el.offsetWidth;el.classList.add('flair-pulse')}
function updateEventFlair(el,event,playerId){
  if(!el||!event)return;
  const kind=event.individualMarathon?'delivery':event.shared&&event.action==='tap'?'flash':event.action==='hold'?'lock':event.label==='FIX BROKEN TOY'?'toy':'';
  el.classList.toggle('hide',!kind);if(!kind)return;
  let progress=kind==='delivery'&&!playerId?((event.participants||[]).reduce((sum,id)=>sum+(event.progress[id]||0),0)/Math.max(1,event.required*event.target)):kind==='flash'?(event.teamTarget?event.teamProgress/event.teamTarget:0):playerId?(event.progress[playerId]||0)/(event.target||1):(event.required?event.votes.length/event.required:0);
  progress=Math.max(0,Math.min(1,progress));
  const key=kind+':'+event.id;
  if(el.dataset.key!==key){el.dataset.key=key;el.dataset.progress='0';el.className='event-flair '+kind;
    if(kind==='toy')el.innerHTML='<span class="toy-figure"><i class="toy-head"></i><i class="toy-body"></i><i class="toy-crack"></i></span><span class="flair-copy"><b>TOY REPAIR</b><span class="flair-segments"><i></i><i></i><i></i><i></i><i></i></span></span>';
    else if(kind==='delivery')el.innerHTML='<span class="flair-icon">✦</span><span class="flair-copy"><b>SLEIGH POWER</b><span class="flair-segments"><i></i><i></i><i></i><i></i><i></i></span></span>';
    else if(kind==='flash')el.innerHTML='<span class="flair-icon">✦</span><span class="flair-copy"><b>TAG ENERGY</b><span class="flair-segments"><i></i><i></i><i></i><i></i><i></i></span></span>';
    else el.innerHTML='<span class="flair-icon">◆</span><span class="flair-copy"><b>LOCK SEQUENCE</b><span class="flair-segments"><i></i><i></i><i></i><i></i><i></i></span></span>';
  }
  const steps=Math.ceil(progress*5);el.querySelectorAll('.flair-segments i').forEach((part,i)=>part.classList.toggle('lit',i<steps));el.classList.toggle('flair-complete',progress>=1);
  if(progress>Number(el.dataset.progress))pulseEventFlair(el);el.dataset.progress=String(progress);
}
