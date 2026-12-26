// The only fields crossing the app boundary are spelling and clue.
const Words = (() => {
 const sample = [['sky','天空'],['sun','太阳'],['cat','猫'],['bird','小鸟'],['wind','风'],['blue','蓝色'],['cloud','云'],['rain','雨'],['star','星星'],['moon','月亮']]
 function check(rows,minimum=3) {
  if(!Array.isArray(rows))throw Error('词单格式有误')
  const out=new Map()
  for(const row of rows){
   if(!Array.isArray(row)||row.length!==2||row.some(x=>typeof x!=='string'))throw Error('只支持英文和释义两列')
   const [word,zh]=row.map(x=>x.trim())
   if(!/^[a-z]{3,9}$/i.test(word)||!zh||[...zh].length>16||/[<>\x00-\x1f]/.test(zh))throw Error('每行需有 3–9 个英文字母和 1–16 字的释义')
   const key=word.toLowerCase()
   if(out.has(key)&&out.get(key)!==zh)throw Error('同一个单词有不同释义，请保留一种')
   out.set(key,zh)
  }
  if(out.size<minimum||out.size>20)throw Error('请选 3–20 个不同的单词')
  return [...out]
 }
 function readRows(text){
  if(text.length>5000000)throw Error('请先选出一小组词')
  const rows=text.trim().split(/\r?\n/).filter(x=>x.trim()).map(line=>{
   const parts=line.includes('\t')?line.split('\t'):[...(','+line).matchAll(/,("(?:[^"]|"")*"|[^,"]*)(?=,|$)/g)].map(m=>m[1])
   if(!parts||(!line.includes('\t')&&parts.join(',')!==line))throw Error('请用英文逗号或制表符分隔')
   return parts.map(s=>s.trim().replace(/^"(.*)"$/,'$1').replace(/""/g,'"'))
  })
  const h=rows[0]||[],i=h.findIndex(x=>/^(英文|英语|单词|英文单词|word|english)$/i.test(x)),j=h.findIndex(x=>/^(中文|中文意思|中文释义|释义|意思|meaning|chinese|zh)$/i.test(x))
  if(i>=0&&j>=0)return rows.slice(1).map(r=>[r[i],r[j]])
  return rows
 }
 const parse=text=>check(readRows(text))
 function shortClue(z){
  if([...z].length<=16)return z
  return z.split(/[,，;；、]/).map(x=>x.trim()).find(x=>[...x].length<=16&&/[一-龥]/.test(x)&&!/[（(]/.test(x))||z
 }
 function groups(text){
  const source=readRows(text), unique=new Map()
  for(const row of source){
   try{
    if(row.length!==2)continue
    const [[key,meaning]]=check([[row[0],shortClue(row[1])]],1)
    if(!unique.has(key))unique.set(key,meaning)
   }catch{continue}
  }
  const all=[...unique]
  if(all.length<3)throw Error('可用词不足 3 个，请检查英文和中文意思两列')
  const pages=[]
  const size=Math.ceil(all.length/Math.ceil(all.length/20))
  for(let i=0;i<all.length;i+=size)pages.push(all.slice(i,i+size))
  if(pages.at(-1).length<3)pages.at(-1).unshift(...pages.at(-2).splice(-3))
  return {pages,skipped:source.length-all.length}
 }
 const csv=rows=>'\uFEFF英文,中文意思\n'+check(rows).map(([w,z])=>{
  if(/^[=+@-]/.test(z))throw Error('请移除释义开头的公式符号')
  return w+',"'+z.replaceAll('"','""')+'"'
 }).join('\n')
 function encode(rows){return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(check(rows))))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')}
 function decode(s){
  if(!/^[a-zA-Z0-9_-]{1,2400}$/.test(s))throw Error('无效的挑战链接')
  return check(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0)))))
 }
 return {suike:rows=>"suike://coco/import#v1="+encode(rows),sample,parse,groups,check,encode,decode,csv}
})()
if(typeof module!=='undefined')module.exports=Words
