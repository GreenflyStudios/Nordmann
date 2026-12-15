// Each flake takes a different path, and gets a new one on every pass.
(()=>{
  const back=document.querySelector('.track-stars');
  const track=document.querySelector('#delivery-track');
  const marker=document.querySelector('#delivery-marker');
  if(!back||!track||!marker)return;
  const front=document.createElement('div');
  front.className='track-snow-front';
  front.setAttribute('aria-hidden','true');
  track.appendChild(front);
  const setDistance=()=>{
    const distance=`${track.clientWidth+20}px`;
    back.style.setProperty('--snow-distance',distance);
    front.style.setProperty('--snow-distance',distance);
  };
  setDistance();
  if(window.ResizeObserver)new ResizeObserver(setDistance).observe(track);
  else window.addEventListener('resize',setDistance);
  const random=(min,max)=>min+Math.random()*(max-min);
  function flakes(layer,count,foreground){
    for(let i=0;i<count;i++){
      const flake=document.createElement('i');
      const seed=()=>{
        flake.style.setProperty('--flake-y',`${random(3,96).toFixed(1)}%`);
        flake.style.setProperty('--flake-size',`${random(foreground?2.5:1.5,foreground?5:4.5).toFixed(1)}px`);
        flake.style.setProperty('--flake-duration',`${random(foreground?.4:.55,foreground?1.2:1.9).toFixed(2)}s`);
        flake.style.setProperty('--flake-drift',`${random(-13,13).toFixed(1)}px`);
        flake.style.setProperty('--flake-opacity',random(.38,foreground?.9:1).toFixed(2));
      };
      seed();
      flake.style.animationDelay=`${random(-2,0).toFixed(2)}s`;
      flake.addEventListener('animationiteration',()=>{flake.style.animationDelay='0s';seed()});
      layer.appendChild(flake);
    }
  }
  flakes(back,36,false);
  flakes(front,14,true);
  const sparkles=document.createElement('span');
  sparkles.className='sleigh-sparkles';
  sparkles.setAttribute('aria-hidden','true');
  for(let i=0;i<8;i++){
    const sparkle=document.createElement('i');
    sparkle.style.setProperty('--spark-x',`${random(4,92).toFixed(0)}%`);
    sparkle.style.setProperty('--spark-y',`${random(10,85).toFixed(0)}%`);
    sparkle.style.setProperty('--spark-delay',`${random(-1.6,0).toFixed(2)}s`);
    sparkle.style.setProperty('--spark-size',`${random(3,6).toFixed(1)}px`);
    sparkles.appendChild(sparkle);
  }
  marker.appendChild(sparkles);
})();
