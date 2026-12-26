(()=>{
 const bar=document.querySelector('#choices'),key='fc_optional_v2'
 let choice
 try{choice=localStorage.getItem(key)}catch{}
 function load(){
   if(window.fcAds)return
   window.fcAds=true
   window.dataLayer=window.dataLayer||[]
   function gtag(){dataLayer.push(arguments)}
   gtag('js',new Date());gtag('config','G-3110RR6K1R')
   for(const url of ['https://www.googletagmanager.com/gtag/js?id=G-3110RR6K1R','https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1309654214103822']){
    const tag=document.createElement('script');tag.async=true;tag.src=url;tag.crossOrigin='anonymous';document.head.append(tag)
   }
 }
 function choose(value){
   try{localStorage.setItem(key,value)}catch{}
   bar.hidden=true
   if(value==='yes')load()
   else if(window.fcAds)location.reload()
 }
 bar.hidden=!!choice
 if(choice==='yes')load()
 document.querySelector('#allow').onclick=()=>choose('yes')
 document.querySelector('#decline').onclick=()=>choose('no')
 document.addEventListener('DOMContentLoaded',()=>document.querySelector('#preferences').onclick=()=>{
   bar.hidden=false;bar.scrollIntoView({block:'center'});bar.querySelector('button').focus()
 })
})()
