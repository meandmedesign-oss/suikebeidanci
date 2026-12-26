'use strict';
window.CocoRank=(()=>{
 const endpoint='https://coco-play-events.metriccliff8.chatgpt.site/api/board'
 const random=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('')
 const valid=b=>/^[a-f0-9]{32}$/.test(b||'')
 const active=()=>{try{return localStorage.getItem('coco.race.active')}catch{return null}}
 const select=b=>{if(!valid(b))throw Error();localStorage.setItem('coco.race.active',b)}
 function score(){
  let best=0
  for(const [i,w] of ['sky','reef','candy','silk','magic'].entries()){
   const mask=Number(localStorage.getItem(w+'-spelling.cleared.v1'))&127
   if(mask)best=i*7+32-Math.clz32(mask)
  }
  return best
 }
 function link(board=active()){
  return new URL('./board.html'+(valid(board)?'?b='+board:''),location.href).href
 }
 async function request(board,action){
  if(!valid(board))throw Error()
  const key='coco.race.token'
  let token=localStorage.getItem(key)
  if(!token){token=random(32);localStorage.setItem(key,token)}
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10500)
  try{
   const res=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
    body:JSON.stringify({board,action,token,level:action==='join'?score():0}),signal:ctrl.signal,keepalive:true})
   if(!res.ok)throw Error(String(res.status))
   return (await res.json()).rows
  }finally{clearTimeout(timer)}
 }
 function sync(){
  const b=active()
  if(valid(b))request(b,'join').catch(()=>{})
 }
 return {request,active,select,score,valid,link,sync,create:()=>random(16)}
})()
