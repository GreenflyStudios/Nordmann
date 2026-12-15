/* Kenney Interface Sounds, CC0; see public/audio/CREDITS.md. */
function createGameAudio(){
  let context=null,loading=null,lastPlayed={};const buffers={};
  const sounds={click:'click_001',tap:'pluck_001',success:'confirmation_001',miss:'error_001',event:'question_001',ready:'glass_001',phase:'maximize_001',warning:'error_001'};
  const volume={click:.4,tap:.5,success:.6,miss:.5,event:.65,ready:.55,phase:.7,warning:.55};
  function loadSounds(){
    if(!loading)loading=Promise.all([...new Set(Object.values(sounds))].map(async name=>{
      try{const response=await fetch('/audio/'+name+'.mp3');if(!response.ok)throw Error('Sound unavailable');buffers[name]=await context.decodeAudioData(await response.arrayBuffer())}catch(error){console.warn('Could not load sound:',name,error)}
    }));
    return loading;
  }
  return {
    get ready(){return !!context&&context.state==='running'},
    async unlock(){try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;context=context||new Audio();if(context.state!=='running')await context.resume();if(context.state==='running')await loadSounds();return context.state==='running'}catch{return false}},
    play(kind){try{if(!context||context.state!=='running')return;let name=sounds[kind]||sounds.click,buffer=buffers[name];if(!buffer)return;let now=Date.now(),gap=kind==='tap'?65:kind==='click'?40:180;if(now-(lastPlayed[kind]||0)<gap)return;lastPlayed[kind]=now;let source=context.createBufferSource(),gain=context.createGain();source.buffer=buffer;gain.gain.value=volume[kind]??.5;source.connect(gain);gain.connect(context.destination);source.start()}catch{}}
  };
}
