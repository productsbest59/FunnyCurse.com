const game=(()=>{
 const by=id=>document.getElementById(id)
 const topic=JSON.parse(by('topic')?.textContent||'null')
 const choose=a=>a[Math.floor(Math.random()*a.length)]
 const clean=s=>String(s).replace(/[\u2013\u2014]/g,',').trim()
 const levels=['Innocent','Cheeky','Spicy','Savage','Absolutely Evil']
 const endings=[
 ['Luckily, it lasts just a second.','You get a cookie for the trouble.'],
 ['',''],
 ['And may your phone autocorrect “help” to “more.”','May the group chat get a replay.'],
 ['May your ex narrate the highlights.','May the whole thing become a mandatory training video.'],
 ['May every attempt to undo it start a free trial that renews forever.','May every timeline repeat it, and may the skip button be decorative.']]
 const tones={funny:'',dark:'At the stroke of midnight',fantasy:'By the council of enchanted frogs',savage:'With all the mercy of a parking meter'}
 const dailyBank=['May your pillow stay warm on both sides','May your fridge play a drum solo when you sneak a snack','May your alarm clock learn to negotiate','May your keyboard swap two letters','May your reflection blink first','May every elevator stop to pick up a single sock','May your delivery driver ask for directions to your kitchen','May your coffee taste faintly of birthday candles','May your dog take over your video calls','May every zipper catch the same thread','May your suitcase refuse to travel without a seat','May your headphones switch to speaker mode']
 const now=new Date(),day=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000
 const daily=dailyBank[day%dailyBank.length]+[' every Tuesday.',' during important meetings.',' whenever you feel lucky.',' until the moon apologizes.',' before breakfast.',' for a suspiciously specific 17 minutes.',' every time you say “finally.”'][Math.floor(day/dailyBank.length)%7]
 let saved=[],recent=[],last='',posts=[],votes={},current=[],pending='',practice=false,audio,ready=false
 const read=key=>{try{return JSON.parse(localStorage.getItem(key)||'[]').filter(s=>typeof s==='string')}catch{return []}}
 const store=()=>{try{localStorage.setItem('fcSaved',JSON.stringify(saved));localStorage.setItem('fcRecent',JSON.stringify(recent))}catch{status('Storage is unavailable. Changes last for this visit.')}}
 const inside=by('inside'),popup=by('popup')
 function make(tag,text,parent=inside){let el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
 function button(text,fn,parent){let b=make('button',text,parent);b.onclick=fn;return b}
 function open(title){inside.replaceChildren();make('h2',title);if(!popup.open)popup.showModal();popup.scrollTop=0}
 by('dismiss').onclick=()=>popup.close()
 const mascot=document.querySelector('.imp')
 const echo=document.createElement('span')
 echo.className='imp result-imp'
 echo.setAttribute('aria-hidden','true')
 by('resultName').after(echo)
 const frames=new WeakMap()
 const reduced=()=>document.documentElement.classList.contains('access-reduce-motion')
 function flare(el=mascot){
   cancelAnimationFrame(frames.get(el))
   el.style.removeProperty('transform')
   el.classList.remove('lit','laugh')
   el.classList.add(reduced()?'lit':'laugh')
   let start
   function step(now){
     start??=now
     const t=(now-start)/1200
     if(t>=1||!el.isConnected){
       el.classList.remove('lit','laugh')
       el.style.removeProperty('transform')
       frames.delete(el)
       return
     }
     if(!reduced()){
       const fade=Math.min(1,(1-t)*4)
       const swing=Math.sin(t*Math.PI*6)*fade
       const jump=Math.abs(swing)
       el.style.transform='translate3d('+(swing*8)+'%,'+(-jump*12)+'%,0) rotate('+(swing*16)+'deg) scale('+(1+jump*.12)+')'
     }else el.style.removeProperty('transform')
     frames.set(el,requestAnimationFrame(step))
   }
   frames.set(el,requestAnimationFrame(step))
 }
 document.addEventListener('DOMContentLoaded',()=>{
   const toggle=document.querySelector('[data-access-toggle="access-reduce-motion"]')
   const sync=()=>{
     toggle.setAttribute('aria-pressed',String(reduced()))
     toggle.textContent='Reduce Motion '+(reduced()?'(On)':'(Off)')
   }
   sync()
   toggle.addEventListener('click',sync)
   by('siteAccessReset').addEventListener('click',sync)
 })
 let pendingFrame
 function react(){
   cancelAnimationFrame(pendingFrame)
   pendingFrame=requestAnimationFrame(()=>{
     const rect=mascot.getBoundingClientRect()
     if(rect.top>=0 && rect.bottom<=innerHeight){
       echo.classList.remove('laugh','lit')
       flare()
     }else{
       flare(echo)
       if(rect.bottom>0)flare()
     }
   })
 }
 function playLaugh(){
   try{
    audio??=new AudioContext();audio.resume()
    for(const [i,f] of [315,280,245,195].entries()){
      const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+i*.155
      osc.type='triangle';osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(f*.48,t+.14)
      gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.13,t+.025);gain.gain.exponentialRampToValueAtTime(.001,t+.145)
      osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.15)
    }
   }catch{}
 }
 mascot.onclick=()=>{flare();if(sound)playLaugh()}
 let sound=true
 try{sound=localStorage.getItem('fcSound')!=='off'}catch{}
 
 function labelSound(){by('audioControl').textContent=sound?'Sound on':'Sound off';by('audioControl').setAttribute('aria-pressed',sound)}
 by('audioControl').onclick=()=>{sound=!sound;labelSound();try{localStorage.setItem('fcSound',sound?'on':'off')}catch{}}
 labelSound()
 function star(){
   const on=saved.includes(last)
   by('save').setAttribute('aria-pressed',on);by('save').textContent=on?'♥ Saved':'♡ Save'
 }
 function show(text,name='Your curse',remember=true){
   last=clean(text);by('curseOutput').textContent=last;by('resultName').textContent=name;by('status').hidden=true
   if(remember){recent=[last,...recent.filter(x=>x!==last)].slice(0,40);store();react()}
   star()
 }
 function take(text,name){popup.close();show(text,name);by('studio').scrollIntoView({block:'start'})}
 by('save').onclick=()=>{saved=saved.includes(last)?saved.filter(x=>x!==last):[last,...saved];star();store()}
 function library(history=false){
   open(history?'History':'Favorites')
   button(history?'Show favorites':'Show history',()=>library(!history))
   const items=history?recent:saved
   if(!items.length)make('p',history?'Your next curse will appear here.':'Tap the heart to save a curse on this device.')
   items.forEach(text=>{
     const row=make('div','',inside);row.className='listItem'
     make('p',text,row)
     button('Use',()=>take(text,'From your library'),row)
     button('Remove',()=>{items.splice(items.indexOf(text),1);store();star();library(history)},row)
   })
 }
 by('library').onclick=()=>library()
 by('daily').textContent=daily;by('useDaily').onclick=()=>take(daily,'Curse of the day')
 const level=by('level')
 level.oninput=()=>{by('heatName').textContent=levels[level.value-1];level.setAttribute('aria-valuetext',by('heatName').textContent)}
 level.oninput()
 if(by('sign'))by('sign').onchange=()=>generateCurse()
 function generate(text,word,style){
   const n=level.value-1,friend=clean(by('friend').value),reason=clean(by('reason').value).replace(/[.!?]+$/,'')
   if(topic){
     const sign=by('sign')?.value
     const fixed=sign!==undefined&&sign!==''
     let choices=word&&topic.templates?topic.templates:topic.examples
     text=(fixed?topic.examples[Number(sign)]:choose(choices)).replaceAll('{word}',()=>word)
     if(word&&!topic.templates)text='For the record, this is about '+word+'. '+text
     if(tones[style])text=tones[style]+', '+text.replace(/^May /,'may ')
   }
   if(n===0)text='Just for a moment, '+text.replace(/^May /,'may ')
   if(reason)text='For the crime of “'+reason+'”, '+text.replace(/^May /,'may ')
   if(friend)text=friend+', '+text.replace(/^May /,'may ')
   show(text+' '+choose(endings[n]),levels[n],ready)
   if(ready && sound)playLaugh();
   if(ready&&matchMedia('(max-width:880px)').matches&&by('curseOutput').getBoundingClientRect().bottom>innerHeight)by('curseOutput').scrollIntoView({block:'center',behavior:'instant'})
 }
 function voice(u){
   const [pitch,rate]=({devil:[.48,.8],witch:[1.65,1.08],robot:[.78,.93],granny:[1.3,1.28]})[by('effect').value]||[1,1]
   u.pitch=pitch;u.rate=rate*Number(by('rateSelect').value)
   if(by('effect').value==='robot')u.text=u.text.split(/\s+/).join('. ')
 }
 function send(){
   open('Send a curse')
   const encoded=btoa(Array.from(new TextEncoder().encode(last),x=>String.fromCharCode(x)).join(''))
   const url=new URL('index.html',location.href);url.hash='reveal='+encoded
   make('p','A surprise link for your friend. Anyone with the link can read it. Avoid private details.')
   const field=make('input','');field.value=url.href;field.readOnly=true;field.setAttribute('aria-label','Surprise link')
   button('Copy link',async e=>{try{await navigator.clipboard.writeText(field.value);e.target.textContent='Copied!'}catch{field.select();e.target.textContent='Select and copy'}})
   if(navigator.share)button('Share link',async()=>{try{await navigator.share({title:'Someone has cursed you!',url:field.value})}catch{}})
 }
 by('send').onclick=send
 function reveal(){
   if(!location.hash.startsWith('#reveal='))return
   let text
   try{
    if(location.hash.length>5000)throw Error()
    text=clean(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(location.hash.slice(8)),c=>c.charCodeAt(0))))
    if(!text||text.length>800)throw Error()
   }catch{open('This link is incomplete');make('p','Ask your friend for the full link.');return}
   open('Someone has cursed you!')
   const art=make('div','');art.className='imp'
   const line=make('p','Dare to reveal your curse?')
   button('Reveal my curse',e=>{
     flare(art);if(sound)playLaugh();line.textContent=text;e.target.remove()
     button('Curse someone back',()=>{popup.close();by('personal').open=true;by('friend').focus()})
   })
 }
 window.addEventListener('hashchange',reveal)
 popup.onclose=()=>{if(location.hash.startsWith('#reveal='))history.replaceState(null,'',location.pathname+location.search)}
 by('card').onclick=async()=>{
   open('Story card')
   const text=last,canvas=make('canvas',''),c=canvas.getContext('2d')
   canvas.width=1080;canvas.height=1920
   c.fillStyle='#100d18';c.fillRect(0,0,1080,1920)
   const img=new Image();img.src='hero.jpg'
   try{await img.decode()}catch{make('p','The banner could not load. Please try again.');return}
   c.save();c.beginPath();c.ellipse(540,405,265,330,0,0,Math.PI*2);c.clip();c.globalCompositeOperation='screen';c.drawImage(img,0,50,540,660,270,75,540,660);c.restore()
   c.textAlign='center';c.fillStyle='#cdff49';c.font='italic 900 65px Arial';c.fillText('YOU’VE BEEN CURSED',540,820)
   let lines,size
   for(size=77;size>=26;size-=2){
     lines=[''];c.font='bold '+size+'px Arial'
     for(const word of text.split(/\s+/)){
       let i=lines.length-1
       if(c.measureText(lines[i]+' '+word).width>900&&lines[i])lines.push('')
       for(const char of word){i=lines.length-1;if(c.measureText(lines[i]+char).width>900)lines.push('');lines[lines.length-1]+=char}
       lines[lines.length-1]+=' '
     }
     if(lines.length*size*1.2<810)break
   }
   c.fillStyle='#fff';lines.forEach((l,i)=>c.fillText(l.trim(),540,1260+(i-(lines.length-1)/2)*size*1.2))
   c.fillStyle='#c6a8ff';c.font='italic 900 52px Arial';c.fillText('FUNNYCURSE.COM',540,1790)
   canvas.toBlob(blob=>{
     if(!canvas.isConnected||!blob)return
     const link=make('a','Download PNG');link.download='funnycurse.png';link.href=URL.createObjectURL(blob)
     popup.addEventListener('close',()=>URL.revokeObjectURL(link.href),{once:true})
     const file=new File([blob],link.download,{type:blob.type})
     if(navigator.canShare?.({files:[file]}))button('Share image',async()=>{try{await navigator.share({files:[file]})}catch{}})
   })
 }
 function duel(){
   if(pending)return
   const available=posts.filter(p=>!votes[p.id])
   practice=available.length<2
   const pool=practice?dailyBank.map(x=>({text:x+'.'})):available.slice()
   const a=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
   current=[a,choose(pool)]
   by('rules').textContent=practice?'Practice round. Your pick stays on this device.':'Pick the funniest. The winner gets your laugh in the Hall of Shame.'
   by('duel').replaceChildren();by('score').textContent=''
   current.forEach((item,i)=>{
     const b=button('',()=>{
       if(pending)return
       if(!practice){pending=item.id;by('score').textContent='Saving your vote…';if(!window.voteForCurse(item.id)){pending='';by('score').textContent='Already voted. Try the next pair.';return}}
       for(const el of by('duel').children)el.disabled=true
       b.classList.add('winner')
       if(practice)by('score').textContent='Your pick: '+(i?'B':'A')
     },by('duel'))
     make('b',i?'B':'A',b);make('span',String(item.text).replace(/[\u2013\u2014]/g,'-'),b)
   })
 }
 by('next').onclick=duel
 window.addEventListener('reactionSaved',e=>{
   votes[e.detail]=true
   if(e.detail===pending){pending='';by('score').textContent='Laugh counted!'}
 })
 window.addEventListener('reactionFailed',e=>{
   if(e.detail===pending){pending='';by('score').textContent='Vote failed. Try again.';for(const b of by('duel').children){b.disabled=false;b.classList.remove('winner')}}
 })
 return {voice,generate,feed(data,stored){posts=data;votes=stored;if(practice&&posts.length>=2)duel()},
 start(){saved=read('fcSaved');recent=read('fcRecent');generateCurse(true);ready=true;duel();reveal()}}
})()

