/* Small synthesized sound palette: no network requests or audio assets required. */
function createGameAudio(){
  let context=null,lastPlayed={};
  const patterns={
    click:{notes:[[660,0,.045],[880,.035,.045]],wave:'triangle',volume:.055},
    tap:{notes:[[620,0,.07],[930,.025,.06]],wave:'sine',volume:.065},
    success:{notes:[[523,0,.13],[659,.07,.13],[784,.14,.2]],wave:'triangle',volume:.07},
    miss:{notes:[[330,0,.14],[220,.1,.23]],wave:'triangle',volume:.065},
    event:{notes:[[440,0,.12],[660,.1,.13],[880,.2,.24]],wave:'square',volume:.035},
    ready:{notes:[[659,0,.1],[988,.08,.2]],wave:'triangle',volume:.065},
    phase:{notes:[[392,0,.18],[523,.12,.18],[659,.24,.18],[784,.36,.33]],wave:'triangle',volume:.07},
    warning:{notes:[[220,0,.22],[175,.28,.3]],wave:'sine',volume:.075}
  };
  return {
    get ready(){return !!context&&context.state==='running'},
    async unlock(){try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;context=context||new Audio();if(context.state!=='running')await context.resume();return context.state==='running'}catch{return false}},
    play(kind){try{if(!context||context.state!=='running')return;let now=Date.now(),gap=kind==='tap'?65:kind==='click'?40:180;if(now-(lastPlayed[kind]||0)<gap)return;lastPlayed[kind]=now;let sound=patterns[kind]||patterns.click;for(let [frequency,offset,duration] of sound.notes){let oscillator=context.createOscillator(),gain=context.createGain(),start=context.currentTime+offset;oscillator.type=sound.wave;oscillator.frequency.setValueAtTime(frequency,start);gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(sound.volume,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);oscillator.connect(gain);gain.connect(context.destination);oscillator.start(start);oscillator.stop(start+duration+.01)}}catch{}}
  };
}
