;(()=>{
// Single source for the offline cup, the web client and authoritative replays.
// The passport is fictional. These are game race routes, not navigation data.
function winterLeague(summit=false){
 const resorts=[
  {name:'采尔马特',country:'瑞士',iso:'CH',local:'ZERMATT',baseCamp:'戈尔内格拉特',cup:'马特洪峰公开赛',need:0,prize:1200,
   lines:['旗门线','山脊线'],times:[285,302,326,358],summary:'雪峰 · 齿轨列车 · 高山湖',
   intro:['从观景台出发，迎着马特洪峰滑下雪坡。','看准分岔，沿红色齿轨列车的方向出弯。'],
   labels:['戈尔内格拉特','高山分岔','里费尔山坡','冰川横切','里费尔湖','登山铁路','白风隘口','高山双脊','山脚木屋']},
  {name:'野泽温泉',country:'日本',iso:'JP',local:'NOZAWA ONSEN',baseCamp:'毛无山',cup:'天际线山脊杯',need:100,prize:3200,
   lines:['雪林线','山脊线'],times:[299,316,338,367],summary:'粉雪 · 山脊短弯 · 温泉街',
   intro:['从毛无山顶的雪林滑向天际线山脊。','窄口前收速，沿长坂缆车滑回温泉街。'],
   labels:['毛无山顶','天际线入口','雪林回旋','山脊横切','林间白雾','陡坡粉雪','雪岭分岔','长坂缆车','野泽温泉街']},
  {name:'纳尔维克',country:'挪威',iso:'NO',local:'NARVIKFJELLET',baseCamp:'法格内斯山',cup:'北极圈大师赛',need:250,prize:8000,
   lines:['背风线','迎风脊'],times:[332,346,366,393],summary:'峡湾 · 夜滑 · 两轮横风',
   intro:['从极光下的山顶俯瞰奥福特峡湾。','穿过两场横风暴雪，追着港口的灯火冲线。'],
   labels:['法格内斯山','山顶分线','峡湾观景台','风暴横切','北坡雪槽','极光山脊','竞速长坡','极夜风暴','迎风双岬','纳尔维克港']},
  {name:'惠斯勒',country:'加拿大',iso:'CA',local:'WHISTLER BLACKCOMB',baseCamp:'惠斯勒山',cup:'双峰穿林赛',need:450,prize:14000,
   lines:['雪松线','双峰脊'],times:[340,356,377,404],summary:'双峰缆车 · 雪松林 · 反弯',
   intro:['红色缆车越过深谷，松林在脚下展开。','在林间提早换刃，冲过山脚的木屋街。'],
   labels:['惠斯勒山','双峰索道','雪松林径','山腰反弯','云杉雪沟','溪谷薄雾','黑梳山远眺','长松双脊','木屋街']},
  {name:'科尔蒂纳',country:'意大利',iso:'IT',local:'CORTINA D’AMPEZZO',baseCamp:'托法纳山',cup:'托法纳速降杯',need:690,prize:23000,
   lines:['外弧线','岩门线'],times:[361,376,398,422],summary:'玫红岩壁 · 速降旗门 · 连跳',
   intro:['从多洛米蒂群峰的霞光里出发。','进岩门前先控速，落地即接下一弯。'],
   labels:['托法纳山','白云岩口','岩门速降','玫瑰长弯','高台双线','霞光雪谷','下坡旗阵','连跳山肩','科尔蒂纳看台']},
  {name:'杰克逊霍尔',country:'美国',iso:'US',local:'JACKSON HOLE',baseCamp:'伦德武山',cup:'科贝特陡槽赛',need:980,prize:38000,
   lines:['绕行坡','陡槽线'],times:[369,384,409,436],summary:'红色吊厢 · 陡槽落差 · 连续窄弯',
   intro:['跟随大红吊厢越过提顿山脊。','左侧绕行保速度，右侧飞入陡槽。'],
   labels:['伦德武山','科贝特槽口','岩槽回切','风剪隘口','松岭碗谷','提顿双脊','陡槽连跳','下山急弯','提顿山村']},
  {name:'霞慕尼',country:'法国',iso:'FR',local:'CHAMONIX MONT-BLANC',baseCamp:'南针峰',cup:'白谷冰川决赛',need:1330,prize:60000,
   lines:['冰川台地','蓝冰刃脊'],times:[388,403,428,455],summary:'南针峰 · 冰隙群 · 三轮风雪',
   intro:['沿着南针峰下的冰塔群寻找雪痕。','五次分线，三场风雪，穿过冰海冲线。'],
   labels:['南针峰','雪刃横切','白谷入口','冰隙长廊','冰塔迷阵','风雪冰原','蓝冰断脊','冰海弯道','霞慕尼终点']}

 ]
 const skills=[
   {bit:1,name:'飞燕展臂',need:100,detail:'腾空后按住刹车，稳稳落地加 260 分。'},
   {bit:2,name:'扭身抓板',need:240,detail:'腾空后同时按住刹车和跳，落地加 460 分。'},
   {bit:4,name:'压刃制动',cost:300,detail:'贴雪刹车时增加 20% 制动力。'},
   {bit:8,name:'耐寒训练',cost:800,detail:'风雪中体温流失减少 20%。'},
   {bit:16,name:'重心控制',cost:2000,detail:'横风推动减弱 25%。'}
 ]
 const fresh=()=>({points:0,money:0,earned:0,training:0,visits:resorts.map(()=>0),wins:resorts.map(()=>0),best:resorts.map(()=>null)})
 function resume(p){
    const next={...fresh(),...p}
    for(const k of ['visits','wins','best'])next[k]=resorts.map((_,i)=>p?.[k]?.[i]??(k==='best'?null:0))
    return next
 }
 const kit=p=>skills.reduce((bits,skill)=>skill.need&&p.points>=skill.need?bits|skill.bit:bits,p.training|0)
 const unlocked=(p,i)=>!!resorts[i]&&p.points>=resorts[i].need&&(!i||p.visits[i-1]>0)
 function train(p,bit){
   const skill=skills.find(x=>x.bit===bit&&x.cost)
   if(!skill||p.money<skill.cost||p.training&bit)throw Error('无法购买该训练')
   return {...p,money:p.money-skill.cost,training:p.training|bit}
 }
 // Populate vacant places with explicitly labelled pace standards.
 function field(i,foes=[]){
    const grid=foes.slice(0,4).map(q=>({ms:q.ms,name:q.name,pace:false}))
    for(const t of resorts[i].times.slice(grid.length))grid.push({ms:t*1000,name:'标准线 '+(grid.length+1),pace:true})
    return grid.sort((a,b)=>a.ms-b.ms)
 }
 function result(q){
    const raw=Math.round(1000*q.t)
    const credit=Math.min(12000,Math.floor(q.score/500)*1000)
    return {raw,credit,ms:raw-credit,score:q.score}
 }
 const look=(v,skis)=>Number.isInteger(v)&&v>=0&&v<(summit?36:24)?v:skis?7:0
 function settle(profile,i,q,grid,live=false){
   if(!unlocked(profile,i)||q.status!=='win'||(live?grid.length<1||grid.length>4:grid.length!==4))throw Error('本趟不能结算')
   const p=structuredClone(profile),first=!p.visits[i],stat=result(q)
   const rank=1+grid.filter(f=>f.ms<(live?stat.raw:stat.ms)).length
   const points=[[90,70,55,40,30],[125,100,80,65,50],[180,150,120,95,70],
      [220,185,150,120,95],[285,240,190,155,120],[350,300,250,205,160],[440,380,320,270,210],[600,515,440,360,290]][i][rank-1]+(first?70+10*i:0)
   const cash=Math.round(resorts[i].prize*[1,.7,.5,.35,.25][rank-1])
   p.points+=points;p.money+=cash;p.earned+=cash;p.visits[i]++
   if(rank===1)p.wins[i]++
   p.best[i]=Math.min(p.best[i]??Infinity,stat.ms)
   const opened=[...resorts.filter((r,j)=>!unlocked(profile,j)&&unlocked(p,j)).map(r=>r.name),
     ...skills.filter(x=>x.need&&profile.points<x.need&&p.points>=x.need).map(x=>x.name)]
   return {profile:p,rank,points,cash,first,opened,...stat}
 }
 return {look,resorts,skills,fresh,resume,kit,unlocked,train,field,result,settle}
}
if(typeof module!=='undefined'&&module.exports)module.exports=winterLeague

const tour=true,trailId=tour?Number(new URLSearchParams(location.search).get("trail")??0):0
const labPass=false,summitSeason=true

// Metres, seconds. Progress s points down the hill, world z = -s.
// Surface derivatives are shared by the mesh, takeoff, edge forces and pose.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), sat=x=>clamp(x,0,1)
const mix=(a,b,t)=>a+(b-a)*t, damp=(a,b,k,h)=>mix(a,b,1-Math.exp(-k*h))
const {sin,cos,abs,hypot,PI,sqrt,atan2}=Math, rad=PI/180
function smooth(a,b,x){let t=sat((x-a)/(b-a));return t*t*(3-2*t)}
class Contacts {
 constructor(R){
    this.R=R
    this.capsule=new R.Capsule(.50,.285)
    this.shapes=objects.map(o=>new R.Cuboid(o.w*.5,o.h*.5,o.d*.5))
    this.q={x:0,y:0,z:0,w:1}
 }
 hit(p){
    for(let i=0;i<objects.length;i++){
      const o=objects[i]
      if(abs(p.s-o.s)>o.d*.5+1)continue
      const x=o.x
      if(this.capsule.intersectsShape({x:p.x,y:p.y+.79,z:-p.s},this.q,this.shapes[i],
         {x,y:snow(o.s,o.x)+o.h/2,z:-o.s},this.q))return o
    }
 }
}
class Run{
 constructor(contacts,event=()=>{}){
    this.contacts=contacts;this.event=event
    this.s=0;this.y=snow(0,0);this.x=0;this.v=12;this.vx=0;this.vy=0
    this.t=this.bankTime=this.roll=this.pitch=this.heading=this.flex=this.lean=this.load=this.bend=0
    this.air=this.rotation=this.omega=this.flip=this.flipV=this.grab=this.tuck=this.stance=0
    this.score=this.combo=this.falls=this.longest=this.tricks=this.chainTTL=this.impact=0
    this.rail=null;this.balance=this.slide=this.slideSign=this.onRail=this.lastRail=0
    this.slam=this.stun=this.shake=this.knee=this.kneeV=this.crouch=this.hand=this.brake=0
    this.cleared=0;this.lastJump=-10;this.lastWall=-10;this.lastHit=-10;this.carveTime=0
 }
 award(name,value){
    this.tricks++;this.combo=Math.min(12,this.combo+1);this.longest=Math.max(this.combo,this.longest)
    this.chainTTL=5.6
    const pts=Math.round(value*this.combo/10)*10
    this.score+=pts;this.event(name,pts)
 }
 crash(reason){
    if(this.stun)return
    this.stun=1.18;this.slam=this.vx>0?1:-1;this.shake=1;this.combo=0;this.falls++
    this.rail=null;this.slide=0;this.balance=0;this.air=this.rotation=this.flip=this.grab=this.stance=0
    this.v*=.49;this.vx*=-.35;this.vy=0;this.event(reason+' · 失衡',-1)
 }
 launch(lift,slope,exit=0){
    this.air=.001;this.lastJump=this.t;this.y+=.016
    this.vy=this.v*clamp(slope,season8?-1.48:-.37,.03)+lift
    this.rotation=exit;this.omega=exit?-Math.sign(exit)*4.3:0
    this.flip=0;this.flipV=0;this.grabbed=0;this.cleared=0
    this.flightT=clamp(2*lift/12,.46,1.9)
    this.flipTuck=0;this.pastApex=false
    this.lastFloor=snow(this.s,this.x)
    if(this.flipTap)this.beginFlip(this.flipTap,this.flightT)
    this.event('起跳',0)
 }
 beginFlip(direction,remaining){
    // Limit peak angular speed. A short hop can end in an incomplete landing.
    // Estimate the intersection with the actual landing slope. The takeoff
    // tangent alone underestimates airtime beyond a convex lip.
    for(let i=0;i<3;i++){
       const ground=snow(this.s+this.v*remaining,this.x+this.vx*remaining)
       const disc=this.vy*this.vy+24*(this.y-ground)
       if(disc<=0)break
       remaining=clamp((this.vy+Math.sqrt(disc))/12,.1,2.8)
    }
    this.flipDuration=Math.max(.43,remaining)
    this.flipElapsed=0
    this.flipV=direction*2*PI/this.flipDuration
 }
 leave(popup,dir){
    let r=this.rail
    this.rail=null;this.lastRail=r.b
    this.vx=dir*3.7+this.balance*1.6
    if(popup&&abs(this.vx)<2.35)this.vx=(dir||Math.sign(this.balance)||1)*2.35
    if(this.onRail>1.2)this.award('横板滑杆  '+Math.round(this.onRail)+' m',this.onRail*19)
    this.launch(popup?4.8:2.2,(base(r.b)-base(r.a))/(r.b-r.a),this.slide)
    this.slide=this.balance=0
 }
 land(input,slope){
    const impact=Math.max(0,slope*this.v+gx(this.s,this.x)*this.vx-this.vy)
    const turns=Math.round(this.rotation/PI), miss=abs(this.rotation-turns*PI)
    const flip=abs(abs(this.flip)-2*PI)<PI*.3
    this.flipTuck=0;this.air=0;this.grab=0;this.shake=clamp(impact/13,.13,.84);this.impact=1
    this.kneeV+=Math.min(27,impact*2.9);this.vy=0
    if(miss>1.02+.26*input.down||(this.flipV&&!flip)||impact>13.7+2*input.down){
      this.crash('落板偏斜');return
    }
    this.stance=(this.stance+turns*PI+PI*8)%(2*PI)
    this.rotation-=turns*PI
    let labels=[],score=0
    if(this.cleared){labels.push('飞越'+this.cleared);score+=480}
    if(flip){labels.push(this.flip>0?'后空翻':'前空翻');score+=530}
    if(turns){labels.push(abs(turns)*180+'°');score+=abs(turns)*135}
    if(this.grabbed>.13){labels.push('抓板');score+=170}
    if(this.power)score+=this.poweredTrick(labels,turns,flip)
    this.flip=0;this.flipV=0
    if(score)this.award(labels.join(' · '),score)
    else this.event('落地',0)
    this.v*=1-.083*miss
 }
 step(u){
    const h=dt,s=this.s,x=this.x,v=this.v
    this.t+=h
    this.flipTap=u.flip||0
    this.shake*=Math.exp(-10*h);this.impact*=Math.exp(-6*h)
    this.kneeV+=h*(-235*this.knee-22*this.kneeV);this.knee+=h*this.kneeV
    this.stun=Math.max(0,this.stun-h)
    if((this.chainTTL-=h)<0&&!this.rail&&!this.air)this.combo=0
    const dir=this.stun?0:u.dir
    const side=gx(s,x),slope=gs(s,x)
    const ground=!this.rail&&!this.air
    this.brake=damp(this.brake,u.brake&&ground?1:0,9,h)
    const ready=jumps.some(j=>s>j.s-9&&s<j.s&&abs(x-road(s)-j.offset)<j.w)
    this.crouch=damp(this.crouch,u.down||ready?.94:0,8,h)
    this.lean=damp(this.lean,dir,this.air?3:7.3,h)
    this.v=clamp(v+h*((this.air?.56:1.5-6.2*(season8?Math.max(-1.62,slope):slope))-.00655*v*v-.29-.56*abs(this.lean)-this.brake*(9+8*this.steep)+this.crouch*.42),season8?0:7.5,24)
    if(season8&&!this.air&&u.brake&&this.v<.18)this.v=0;this.s+=this.v*h
    if(this.rail){
       let r=this.rail
       this.balance+=h*(dir*1.63+this.balance*.62+sin(this.t*6)*.29)
       this.x=r.x+.14*this.balance;this.y=railY(r,this.s);this.onRail+=this.v*h
       this.slide=damp(this.slide,this.slideSign*PI*.49,10,h)
       if(abs(this.balance)>1.05){this.event('侧滑出杆',-1);this.combo=0;this.onRail=0;this.leave(false,Math.sign(this.balance))}
       else if(u.jump||this.s>=r.b)this.leave(u.jump,dir)
    }else{
       if(!this.air){
          const edge=dir*(1-(.36-.2*this.steep)*this.brake)*(season8?smooth(.05,2.7,v):1)
          const a=(this.skis?21:19.5)*edge-11.7*side-lateralDrag(s,x,this.vx,v,dir,this.steep)
          this.vx+=clamp(a,-24,24)*h
          this.v=Math.max(0,this.v-h*Math.max(0,side*this.vx)*.59)
          this.load=damp(this.load,abs(a)/17,9,h)
       }else this.vx+=h*(dir*1.9-this.vx*.16)
       if(season8&&!this.air&&u.brake&&this.v<1)this.vx=this.v<.08?0:this.vx*Math.exp(-h*31);this.x+=this.vx*h
       // Side contact cannot tunnel through a rail or attach from below.
       for(let r of rails)if(!this.air&&this.s>r.a+1.5&&this.s<r.b&&abs(this.x-r.x)<.44){
          let sign=Math.sign(x-r.x)||1
          this.x=r.x+sign*.44
          if(this.vx*sign<0){this.vx=-.25*this.vx;this.v*=.97;this.shake=.25}
       }
       let floor=snow(this.s,this.x)
       if(this.air){
          this.air+=h
          const progress=this.air/this.flightT
          this.grab=damp(this.grab,(u.grab&&progress>.11&&progress<.84)?1:0,14,h)
          if(this.grab>.5)this.grabbed+=h
          const inertia=1+.36*this.grab+.16*this.crouch
          this.omega=damp(this.omega,u.spin*6.25,u.spin?8:6,h)
          if(!u.spin&&progress>.55){
             let target=Math.round((this.rotation+this.omega*.1)/PI)*PI
             this.omega+=clamp((target-this.rotation)*22,-16,16)*h
          }
          this.rotation+=this.omega*inertia*h
          // Velocity relative to the snow, so descending terrain still has an apex.
          const rise=this.vy-(floor-this.lastFloor)/h
          this.lastFloor=floor
          if(rise < -6*h)this.pastApex=true
          if(u.flip&&!this.flipV&&!this.pastApex){
             const clearance=Math.max(0,this.y-floor)
             this.beginFlip(u.flip,(rise+Math.sqrt(rise*rise+24*clearance))/12)
          }
          if(this.flipV){
             // A tucked body has lower inertia. Integrate the normalized
             // angular speed 1 - .24*cos(2*pi*t) exactly across each tick.
             this.flipElapsed+=h
             const phase=2*PI*this.flipElapsed/this.flipDuration
             this.flipTuck=.5-.5*cos(phase)
             this.flip=Math.sign(this.flipV)*(phase-.24*sin(phase))
          }
          this.y+=this.vy*h-6*h*h;this.vy-=12*h
          for(let o of objects)if(abs(this.s-o.s)<.25&&abs(this.x-(o.x))<o.w/2&&this.y>snow(o.s,o.x)+o.h)this.cleared=o.name
          if(this.y<=floor){this.y=floor;this.land(u,slope)}
       }else{
          this.y=floor
          this.rotation=damp(this.rotation,0,11,h)
          const jump=jumps.find(j=>s<j.s&&this.s>=j.s&&abs(this.x-j.x)<j.w*.82)
          if(!this.stun&&(u.jump||jump)&&this.t-this.lastJump>.33){
             const lift=jump?(jump.h>2?8.55:6.18)+.042*(v-15):4.22+.86*this.crouch
             this.launch(lift,(base(s+.5)-base(s-.5)),0)
          }
       }
       for(let r of rails)if(!this.stun&&this.s>=r.a&&this.s<r.b-.2&&this.s>this.lastRail&&abs(this.x-r.x)<(this.air?.67:.6)){
          const dy=this.y-railY(r,this.s)
          if((!this.air&&s<r.a)||(this.air&&this.vy<-.17*v&&dy>=-.105&&dy<.07&&abs(this.flip)<.5)){
             this.rail=r;this.onRail=0;this.balance=(this.x-r.x)*.98+this.vx*.045
             this.slideSign=this.rotation<0?-1:1;this.slide=this.rotation%PI
             this.air=this.grab=this.rotation=this.flip=this.vx=0;this.kneeV=9;this.shake=.25
             this.y=railY(r,this.s);this.event('上杆',0)
          }
       }
       if(!this.stun&&this.contacts&&this.s-this.lastHit>7){
          let hit=this.contacts.hit(this)
          if(hit){this.lastHit=this.s;this.crash(hit.name);this.vx=(this.x<hit.x?-1:1)*2.2}
       }
    }
    const ang=Math.atan(gx(this.s,this.x))
    const wall=abs(ang)>.53&&bank(this.s,Math.sign(this.x-road(this.s)))>.2&&!this.air&&!this.stun
    if(wall){this.bankTime+=h;this.high=Math.max(this.high||0,this.y-base(this.s))}
    else if(this.bankTime){
       if(this.bankTime>.24&&this.t-this.lastWall>1.6){this.award('弧墙回切  '+this.high.toFixed(1)+' m',this.high*180+95);this.lastWall=this.t}
       this.bankTime=this.high=0
    }
    this.hand=damp(this.hand,ground&&!this.stun&&!wall&&margin(this.s,this.x)>0&&abs(this.lean)>.77&&v>11?this.lean:0,9,h)
    if(abs(this.hand)>.57)this.carveTime+=h
    else {if(this.carveTime>.31)this.award(season8?'连续刻滑':'手擦雪',135+this.carveTime*105);this.carveTime=0}
    this.heading=damp(this.heading,this.rail?0:-atan2(this.vx,this.v)-this.lean*.17-this.brake*.9,9,h)
    this.pitch=damp(this.pitch,this.rail?Math.atan((base(this.rail.b)-base(this.rail.a))/(this.rail.b-this.rail.a)):this.air?clamp(atan2(this.vy,this.v),-.45,.46):Math.atan(gs(this.s,this.x)),this.air?5:22,h)
    this.roll=damp(this.roll,this.rail||this.air?0:ang,19,h)
 }
}

// In the profile a switchback starts on an apex. Vary the distance and
// heading of each following apex, including the runout before a ski jump.
function nextMountains(){
 const defs=[
  {grade:'高阶',length:5640,half:9.55,glide:.477,gradeBase:.239,wind:5.3,
   start:[0,430,1070,1720,2360,2990,3560,4370,5080],
   widths:[120,139,113,109,104,151,114,137,124,111],angles:[.47,.42,.49,.45,.48,.39,.51,.43,.46,.48],
   mouths:[451,2224,4395],blows:[[1460,1550,1740,1820],[2990,3090,3370,3470]],
   drops:[[320,620,24],[1790,1930,16],[3710,4130,33]],crests:[202,887,1247,2042,2729,2898,3655,3990,4230,4940,5180,5515],
   landmarks:[86,572,1148,1890,2368,3212,3801,4550,5450]},
  {grade:'专家',length:6000,half:8.98,glide:.461,gradeBase:.247,wind:5.4,
   start:[0,320,937,1530,2320,3130,3920,4630,5440],
   widths:[118,110,141,106,132,108,99,121,117,119],angles:[.51,.46,.49,.49,.43,.52,.48,.46,.52,.48],
   mouths:[320,2160,3630,4770],blows:[[1620,1720,1920,2000],[3150,3250,3390,3490]],
   drops:[[947,1125,49],[2340,2510,28],[3960,4130,25],[5070,5190,16]],crests:[166,888,1048,1355,1525,2650,2820,3020,4040,4200,4340,4550,5260,5410,5820],
   landmarks:[82,494,1040,1850,2317,3281,4010,4930,5780]},
  {grade:'极限',length:6360,half:8.42,glide:.447,gradeBase:.253,wind:5.7,
   start:[0,240,880,1390,2080,2880,3710,4430,5840],
   widths:[97,117,112,104,126,108,107,101,129,119],angles:[.49,.54,.46,.52,.45,.49,.5,.51,.47,.55],
   mouths:[248,1925,2780,3740,5150],blows:[[1330,1420,1640,1740],[3220,3310,3480,3590],[5610,5690,5840,5930]],
   drops:[[260,484,27],[800,1110,34],[2670,3010,29],[3790,4040,32],[4680,4880,48]],crests:[124,735,936,1121,1228,2387,2560,4210,4360,4620,4835,5010,6080,6230],
   landmarks:[95,394,930,1521,2113,2923,3871,5292,6077]},
  {grade:'巅峰',length:6720,half:7.89,glide:.433,gradeBase:.249,wind:6.25,
   start:[0,400,1090,1710,2490,3490,4290,5220,6140],
   widths:[106,100,107,119,102,103,106,124,107,101],angles:[.52,.5,.53,.45,.56,.48,.49,.52,.53,.51],
   mouths:[414,1740,2640,4240,5610],blows:[[1060,1150,1450,1550],[3340,3450,3930,4030],[4880,4970,5290,5390]],
   drops:[[78,245,20],[455,690,36],[2080,2250,25],[4140,4620,42],[5820,6120,40]],crests:[198,873,950,2210,2400,3100,3230,4695,4770,6060,6170,6430,6600],
   landmarks:[90,547,1322,1896,2762,3710,4410,5735,6560]}
 ]
 return defs.map((d,i)=>{
    const bends=[[66,0]]
    let side=i%2?1:-1,x=0
    for(let j=0;;j++){
       const prev=bends.at(-1)[0],step=d.widths[j%10]+Math.round(4*sin(j*2.27))
       if(prev+step>d.length-140)break
       const next=x+side*Math.round(step*d.angles[(j+3*Math.floor(j/10))%10])
       x=Math.round(next*.85+side*4)
       bends.push([prev+step,x]);side=-side
    }
    bends.push([d.length-43,0])
    // Ease the entry into cliff jumps. Reserve a landing corridor when
    // gravity accelerates riders through a turn with no edge contact.
    if(i>=2)for(const point of bends){
      if(d.mouths.some(a=>Math.abs(a+169-point[0])<95))point[1]=Math.round(point[1]*.57)
      if(i===2&&Math.abs(point[0]-930)<60)point[1]=Math.round(point[1]*.68)
    }
    const passes=d.mouths.map((a,j)=>[a,a+78,a+129,a+237+j%2*13,a+286+j%2*13,a+366+j%2*13])
    const fires=d.blows.flatMap(([a,b,c])=>{
       const n=Math.ceil((c-b+40)/(74+5*i))
       return Array.from({length:n+1},(_,k)=>Math.round(b-24+(c-b+40)*k/n))
    })
    // Keep the landings outside the transitions into a fork.
    const ramps=d.crests.map((s,j)=>[s,j%3===1?0:(j%2?-3:3),j%3===1?2.07:1.19+j%4*.11])
    for(const [a] of passes)ramps.push([a+158,14.7,i===2?1.85:1.69],[a+211,-14.2,1.09])
    return {...d,bends,passes,squalls:d.blows,fires,ramps:ramps.sort((a,b)=>a[0]-b[0]),marks:d.landmarks,regions:d.start.map(s=>[s,''])}
 })
}
function longGrade(s){
 let h=-trail.gradeBase*s+.85*cos(s/21)+.37*sin(s/11)+1.08*sin(s/57)
 for(let [a,b,d] of trail.drops)h-=d*smooth(a,b,s)
 return h+.09*shoulder(s-end+520,75)
}
function ridgeExposure(s){
 if(canada)return [.68+.26*sin(s*.012),.42+.37*cos(s*.016)]
 if(italy)return [.61+.3*sin(s*.016),.57+.38*cos(s*.013)]
 if(wyoming)return [.43+.42*cos(s/105),.37+.35*sin(s/125)]
 return [.28+.27*sin(s/116),.24+.22*cos(s/120)]
}

// Each course has its own plan view. A pass is [approach, split, full gap,
// end of gap, merge, exit]. Far enough from its mouth the two grooves meet.
const trails=[
 {name:'风铃雪脊',grade:'初阶',length:4560,lines:['雾松林','断云脊'],
  intro:['从山顶牧场一路滑过冰川和湖岸。','穿过风雪，在山脚的灯村冲线。'],
  tip:'跟着雪痕练习回切，在第一个分岔提前选边。',baseCamp:'山顶营地',height:'3,120'},
 {name:'千灯雪寺',grade:'进阶',length:4920,lines:['杉林道','朱门岭'],
  intro:['沿着参道的红灯笼滑进暮色。','在雪杉间连换短弯，穿过五重塔下的山门。'],
  tip:'入弯前轻刹，出弯就换刃。看到红门时对准门心，蓝边跳台可以飞越山石。',baseCamp:'初雪山门',height:'2,380',
  regions:[[0,'初雪山门'],[410,'雾杉双径'],[930,'赤枫回廊'],[1590,'悬桥深涧'],[2180,'白雾古道'],[2640,'万灯参道'],[3060,'双塔山门'],[3600,'绯云竹海'],[4320,'暮钟寺']],
  bends:[[75,0],[218,34],[339,-17],[475,38],[649,-11],[768,39],[891,-15],[1028,49],[1139,-1],[1250,48],[1368,-11],[1480,42],[1603,-12],[1756,60],[1881,0],[2036,-71],[2175,-4],[2330,-29],[2460,-9],[2610,-56],[2742,6],[2851,-45],[2958,5],[3071,-46],[3222,10],[3380,-35],[3508,26],[3624,-30],[3734,21],[3843,-33],[3954,17],[4062,-31],[4170,22],[4282,-32],[4414,26],[4530,-31],[4658,28],[4784,-24],[4870,0]],
  passes:[[360,447,505,619,666,737],[3020,3102,3158,3310,3366,3441]],
  squalls:[[2200,2290,2480,2580]],fires:[2270,2344,2414,2484],
  ramps:[[141,4,1.08],[564,15,1.7],[623,-14,1.02],[808,3,1.16],[1174,-3,1.22],[1437,3,1.46],[1678,0,2.05],[1923,3,1.22],[2064,-3,1.34],[2695,3,1.25],[2885,-2,1.21],[3211,15,1.95],[3280,-14,1.32],[3490,1,1.23],[3823,4,1.43],[4213,-2,1.23],[4502,3,1.14],[4720,0,2.15]],
  marks:[82,557,1304,1690,2414,2784,3230,3938,4732]},
 {name:'极光海岬',grade:'挑战',length:5280,lines:['背风湾','裂冰脊'],
  intro:['从极光下的灯塔出发，滑过浮冰内湾。','顶住两轮横风，沿着渔火回到海港。'],
  tip:'冰面横滑得更远，提早刹车。两段风暴中顺着暖灯找火，三处分岔别停在中间。',baseCamp:'北岬灯塔',height:'1,180',
  regions:[[0,'北岬灯塔'],[350,'黑岩海崖'],[820,'浮冰内湾'],[1330,'雾海风口'],[1840,'冰川裂谷'],[2360,'极光长脊'],[2970,'玄武岩海岸'],[3550,'极夜风暴'],[4150,'碎冰双岬'],[4670,'归航渔港']],
  bends:[[62,0],[190,-58],[319,4],[471,-50],[603,-2],[736,-63],[864,-7],[1030,68],[1182,-10],[1310,47],[1433,-3],[1580,27],[1717,-9],[1837,42],[1940,-11],[2047,42],[2153,-10],[2260,42],[2369,-12],[2544,59],[2717,-11],[2823,40],[2934,-16],[3040,37],[3145,-18],[3252,34],[3356,-18],[3461,34],[3572,-22],[3716,8],[3856,-24],[4000,6],[4108,-44],[4239,12],[4408,-55],[4549,5],[4665,-53],[4775,2],[4908,-61],[5050,6],[5180,-42],[5250,0]],
  passes:[[289,370,419,548,595,673],[2320,2400,2460,2584,2630,2700],[4130,4203,4255,4418,4475,4555]],
  squalls:[[1330,1440,1650,1770],[3550,3660,3970,4080]],fires:[1412,1492,1574,1656,3638,3723,3811,3900,3987],
  ramps:[[116,-3,1.4],[489,15,1.8],[540,-14,1.2],[774,-2,1.35],[1010,-3,1.35],[1241,-4,1.17],[1875,2,1.31],[2112,0,2.15],[2310,3,1.27],[2506,15,1.79],[2577,-14,1.15],[2826,1,1.42],[3144,-3,1.3],[3341,2,1.6],[3483,-2,1.15],[4116,3,1.35],[4321,15,2.1],[4390,-14,1.14],[4590,3,1.35],[4868,-2,1.3],[5179,0,2.1]],
  marks:[110,478,1030,1442,2122,2513,3360,4336,5187]}
]
const league=typeof winterLeague==='function'?winterLeague(typeof summitSeason!=='undefined'&&summitSeason):null
if(league)trails.push(...nextMountains())
if(league&&typeof summitSeason!=='undefined'&&summitSeason){
 addTourSkills()
 addVerbier()
 league.resorts[1].summary='杉林窄道 · 粉雪短弯 · 暮色缆车'
 league.resorts[2].summary='极光夜滑 · 峡湾浮冰 · 港口灯火'
 league.resorts[5].summary='大雪碗 · 陡槽落差 · 山谷长弯'
 league.resorts[6].summary='开阔雪原 · 冰川断面 · 风雪山口'
 league.resorts[0].summary='岩羊 · 月镜湖 · 云海双脊'
 league.resorts[6].cup='白谷冰川杯'
 league.resorts[3].summary='双侧弧墙 · 连跳公园 · 雪松林'
 league.resorts[3].intro=['沿两侧弧墙借力回切。','中线连续跳台，也可以从两侧绕行。']
 league.resorts[3].labels[0]='双壁地形公园'
 league.resorts[0].intro=['岩羊出没在坡旁，前方可选树林或雪脊。','左侧粉雪较深，横切时注意其他滑手。']
}
if(league)trails.forEach((t,i)=>Object.assign(t,league.resorts[i]))
const trailNo=typeof trailId==='number'&&trails[trailId]?trailId:0
const trail=trails[trailNo],temple=trailNo===1,polar=trailNo===2
const extended=trailNo>=3,canada=trailNo===3,italy=trailNo===4,wyoming=trailNo===5,france=trailNo===6
const routePass=s=>trail.passes?.find(p=>s>p[0]&&s<p[5])
function splitWeight(s,gap){
 const p=routePass(s)
 return !p?0:gap?span(s,p[1],p[2],p[3],p[4]):span(s,p[0],p[1],p[4],p[5])
}
const gust=(s,haze=0)=>Math.max(0,...trail.squalls.map(([a,b,c,d])=>span(s,a-haze,b,c,d+haze)))
function tourHeight(s){
 if(extended)return longGrade(s)
 if(temple)return -.221*s+.85*cos(s/23)+.52*sin(s/13)-28*smooth(980,1410,s)
    -41*smooth(1590,1900,s)+.10*shoulder(s-4430,95)-31*smooth(3670,3990,s)
 // Two nearly flat basins. The actual water planes stay level as the
 // shoreline drops. The final lighthouse sits just above sea level.
 return -.248*s+.79*cos(s/21)+.39*sin(s/12)+.217*(shoulder(s-845,64)-shoulder(s-1214,64))
   -27*smooth(1940,2240,s)-31*smooth(3060,3430,s)+.222*shoulder(s-4760,68)
}
function tourBanks(s){
 const landing=wyoming?span(s,402,427,451,470):0
 const f=fork(s)*(1-.32*landing),open=splitWeight(s,false),wide=plain(s)
 const c=road(s),w=mix(mix((extended?trail.half:temple?11.8:10.25)+1.26*sin(s*.026),24.3,open),39,wide)
    +(wyoming?2.9*span(s,4202,4227,4253,4275)+2*landing:0)
    -(league&&temple?1.65*span(s,330,420,708,824):0)
 const irregular=1.45*sin(s/24)+1.68*noise2(s/18,4)
 const mid=c+1.2*sin(s*.044)+.61*noise2(s/11,7)
 return [c-w+irregular,mid-f*(8.3+1.63*noise2(s/24,5)),mid+f*(9+1.1*noise2(s/21,3)),c+w+irregular*.75-2*f]
}
function trailRocks(){
 const rocks=[]
 for(let [s,x] of bends){
   if(routePass(s)||plain(s)>.18||s>end-90||trail.ramps.some(j=>abs(j[0]-s)<34))continue
   rocks.push([x>0?-6.6:6.6,s,3.1,1.52])
 }
 for(let [,split,a,b] of trail.passes)rocks.push([-19,a+16,3.4,1.17],[20,b-12,2.7,1.35])
 for(let [s,x,h] of trail.ramps)if(h>=2)rocks.push([x,s+15,4.4,1.41])
 return rocks
}

const lanternPosts=[16,42,72,202,315,767,908,980,1010,1040,1280,1315,1350,1532,2040,2170,
  2640,2680,2720,2760,2800,2840,2880,2920,2960,3000,3460,3520,3830,4202,4340,4460,4590,4680,4770,4830,4882]

// Shared by this season's runner, the 120 Hz replay and the terrain renderer.
const season8=!!league&&typeof summitSeason!=='undefined'&&summitSeason
const northFace=season8&&trailNo===7,snowPark=season8&&canada
// New passport combinations build on the existing charged jump and aerial
// brake. Each remains usable on every course, including repeat visits.
function addTourSkills(){
 const moves=[
   [450,'雪鹰滑翔',520,4,0,'点空格起跳，腾空后按住 ↓ 展臂。','点「跳」后按住「刹」展臂。'],
   [690,'燕尾抓板',610,12,0,'按住空格起跳，腾空后同时按住 ↓ 抓板尾。','按住「跳」起跳，腾空后同时按住「刹」。'],
   [980,'风车转体',690,36,0,'点空格起跳，腾空后同时按住 ↓ 和 A 或 D。','点「跳」后同时按住「刹」和左或右。'],
   [1330,'展翼前翻',770,4,64,'点空格起跳，立即按 W，空中按住 ↓。','上划「跳」键前翻，腾空后按住「刹」。'],
   [1780,'星弧后翻',850,4,128,'点空格起跳，立即按 S，空中按住 ↓。','下划「跳」键后翻，腾空后按住「刹」。']
 ]
 const combos=moves.map(([need,name,value,hold,flip,keys,touch],i)=>({
    bit:32<<i,pose:10+i,name,need,value,hold,flip,keys,touch,
    detail:'加速蓄满后'+keys+'落地加 '+value+' 分。'
 }))
 league.skills.splice(2,0,...combos)
 league.combos=combos
}
function flightPose(q,move){
 const grab=move.grab&&(q.kit&2)
 if(season8&&q.power){
    const flip=move.flip||q.flipV
    const spin=move.spin||abs(q.rotation)>.7||abs(q.omega)>3
    const i=flip?(flip<0?3:4):spin?2:grab?1:0
    for(const pick of [i,grab?1:0,0]){
       const sk=league.combos[pick]
       if(q.kit&sk.bit)return sk.pose
    }
 }
 return grab?2:1
}
function addVerbier(){
 league.resorts.push({name:'韦尔比耶',country:'瑞士',iso:'CH',local:'BEC DES ROSSES',baseCamp:'北壁峰顶',cup:'贝克德罗斯北壁杯',need:1780,prize:96000,
   lines:['西侧岩沟','东侧雪刃'],times:[361,389,422,466],summary:'北壁岩坎 · 高山雪盆 · 森林峡谷',
   intro:['从北壁雪脊出发，沿岩坎间的积雪横切。','穿过开阔雪盆，顺着冷杉林滑向谷底。'],
   labels:['北壁雪檐','断层岩沟','冰隙横切','高山雪盆','碎岩双径','风积缓坡','林线上缘','冷杉峡谷','谷底雪扇']})
 const start=[0,83,318,600,1440,2160,3100,3960,4850]
 const lower=[]
 for(let s=730,j=0;s<5080;j++){
   const w=[117,129,103,146,110,128,97,120][j%8]
   s+=w
   lower.push([s,(j%2?-1:1)*(19+9*cos(j*1.48))+13*sin(j*.83)])
 }
 lower.push([5180,0])
 trails.push({length:5200,grade:'极限',half:3.5,glide:.50,wind:0,lessonStart:728,
   regions:start.map(s=>[s,'']),marks:[40,115,342,870,1720,2610,3340,4245,5100],
   bends:[[12,0],[47,8],[78,-5],[106,8],[131,-4],[159,-14],[191,0],[214,4],[269,-3],[312,4],[341,-11],[370,4],[396,-9],[421,4],[451,-5],[506,5],[555,-3],[588,13],[634,-13],[682,10],[730,0],...lower],
   passes:[[180,212,235,276,301,328],[421,451,472,523,544,569],[1430,1510,1555,1705,1768,1840],[2700,2780,2820,3040,3090,3160],[3970,4045,4100,4220,4265,4325]],
   fires:[],squalls:[],ramps:[],tip:'提前减速，绕过断崖。'})
}
// Drop in below the summit rather than on its nearly level cap.
function surveyS(s){return s+24*(1-smooth(280,720,s))}
function becHeight(s,x){
 s=surveyS(s)
 const valley=s>=1000,field=valley?valleyField:becField,cols=valley?73:257
 const u=clamp(valley?(x+216)/6:(x+256)*.5,0,cols-1.001),v=clamp(valley?(s-900)/6:(s+92)*.5,0,valley?766.999:573.999)
 const i=Math.floor(u),j=Math.floor(v),idx=(j*cols+i)*2
 const val=k=>field.charCodeAt(k)+256*field.charCodeAt(k+1)
 return mix(mix(val(idx),val(idx+2),u-i),mix(val(idx+2*cols),val(idx+2*cols+2),u-i),v-j)/20-2218.18
}
function northBase(s){
 const u=clamp((surveyS(s)+36)*.5,0,becProfile.length-1.001),i=Math.floor(u)
 // A rounded launch shelf gives way to a convex roll over the first lip.
 const y=mix(becProfile[i],becProfile[i+1],u-i)-3218.18
 return y+.99*clamp(s,0,3)*(1-smooth(3,9,s))
}
function ledgeWidth(s){
 if(s>696)return 11.9+3.4*sin((s-696)/87)+1.4*sin((s-696)/29)+
  17*span(s,715,910,1220,1440)+13*span(s,1830,2030,2510,2690)+
  8*span(s,3150,3310,3650,3920)+10*smooth(4790,5100,s)-5.8*span(s,4320,4410,4540,4610)
 // Leave room to merge from all five grid positions before the first turn.
 if(s<170)return 1.72+.21*sin(s*.147)+.16*noise2(s*.17,5)+3.46*(1-smooth(4,19,s))+2.73*smooth(154,170,s)
 return 4.45-2.78*span(s,307,337,407,441)
  +(.24*sin(.131*s)+.14*noise2(s*.095,12))*smooth(170,203,s)+7.45*smooth(565,696,s)
}
// Both sides drop away on a wind-carved arete. Elsewhere one hillside
// climbs above the snow line and the other plunges away from it.
function knife(s){
 return 1-smooth(39,65,s)+span(s,112,129,153,177)+span(s,361,382,408,424)
}
function wallSide(s){
 return (1-knife(s))*Math.tanh(3.6*(sin(s*.042+2.4)+.19*cos(s*.087)))
}
function northEdges(s,c){
 const w=ledgeWidth(s),split=splitWeight(s,false),gap=fork(s)
 const mid=c+.27*sin(s/9)+.18*noise2(s/8,3)
 const opening=mix(w,s<700?12.3:23,split),notch=gap*((s<700?5.4:8)+sin(.06*s))
 return [mid-opening,mid-notch,mid+notch,mid+opening]
}
function northRelief(s,x,row){
 const {l,a,b,r,c,f}=row
 const k=x<c?-1:1,d=k<0?l-x:x-r
 const shelf=smooth(.15,.83,k*row.rock)
 const rim=shoulder(d,.64)
 const rough=noise2(.105*s+.051*x,x*.13)
 const bluff=smooth(0,5,d)*(.43*ribs(s,x)+rough*1.57)+outcrop(s,x,d)*.53
 const danger=1-smooth(538,710,s)+span(s,4330,4390,4540,4680)
 const slope=mix(-.86-2.17*danger-.32*rough,.93+1.87*danger+.69*rough,shelf)
 let sculpt=rim*slope+bluff
 if(f){
   const cleft=shoulder(Math.min(x-a,b-x),1.15)
   sculpt-=f*cleft*(1.5+.28*rough)
 }
 // Blend the 2 m source hillside into a rounded cornice and playable snowpack.
 if(d<=.1)return sculpt
 const field=becHeight(s,x)-row.y
 const exposed=knife(s)
 const ridgeFall=exposed*Math.min(112,Math.max(0,d)*2.6)*smooth(5,38,d)*(1-smooth(62,143,d))
 return mix(sculpt,field+bluff*.8-ridgeFall,smooth(.8,38+exposed*49,d))
}
const parkAt=s=>snowPark?span(s,18,44,340,390)+span(s,1840,1870,1970,2010):0
const bowlAt=s=>!season8||northFace?0:!trailNo?
    span(s,-15,50,310,440)+span(s,468,583,1035,1170)+span(s,1780,1860,2180,2320)+span(s,2330,2510,2730,2880):
    temple?span(s,25,87,285,338)+span(s,720,840,1270,1410)+span(s,2510,2680,3080,3220):
    polar?span(s,24,90,385,480)+span(s,750,899,1190,1300)+span(s,1700,1840,2180,2380):
    canada?span(s,790,871,1350,1430)+span(s,2340,2470,2780,2850):
    span(s,20,75,274,317)+span(s,924,970,1220,1340)

// Keep historic race traces on their original profile. Fixed obstacles are
// shared by the two editions, so the collision index can be built just once.
let scenicBanks=false
function snowBasin(s){
 if(wyoming)return 1-smooth(108,213,s)+span(s,1730,1880,3120,3250)+span(s,4770,4930,5410,5580)
 if(france)return 1-smooth(276,411,s)+span(s,1490,1680,3150,3330)+span(s,4020,4130,4760,4870)+span(s,5360,5480,6090,6250)
 return 0
}
function cedarRun(s){
 return temple?span(s,15,82,257,352)+span(s,714,822,1430,1560)+span(s,2590,2690,3000,3100)+span(s,3590,3660,4030,4150):0
}
function seasonEdges(s,old){
 const u=parkAt(s),w=bowlAt(s)
 if(u){const c=road(s);old[0]=mix(old[0],c-12.4,u);old[3]=mix(old[3],c+12.4,u)}
 if(w){old[0]-=w*(21+3.5*sin(s/38));old[3]+=w*(22+4.2*cos(s/31))}
 if(scenicBanks&&(france||wyoming)){
   const t=snowBasin(s),c=road(s)
   const width=(france?54:43)+3.2*sin(s*.032)+1.7*sin(s*.087)
   old[0]=mix(old[0],Math.min(old[0],c-width-1.3*cos(s*.05)),t)
   old[3]=mix(old[3],Math.max(old[3],c+width+1.7*sin(s*.09)),t)
 }else if(scenicBanks&&temple){
   const t=cedarRun(s)*(1-splitWeight(s,false)),c=road(s)
   const w=(s<340?10.6:8.4)+1.16*sin(.056*s)+1.21*cos(.029*s)
   old[0]=mix(old[0],c-w,t);old[3]=mix(old[3],c+w+.64*sin(.038*s),t)
 }
 return old
}
function extraSnow(s,u,row){
 let y=0
 if(row.park){
   const a=abs(u)
   y+=row.park*.207*Math.min(5.2,Math.max(0,a-3.1))**2*(1-smooth(8.4,12,a))
 }
 if(row.bowl){
   const powder=1-smooth(0,11,abs(u+18-4*sin(s*.048)))
   y+=row.bowl*(.55*sin(.236*u+s*.049)+.37*cos(.13*u-.068*s)+
        .9*noise2(s*.047,u*.052)-.65*powder+.82*sin(s*.105)*smooth(10,19,abs(u)))
 }
 return y
}
function freeridePush(q,other,id,localId){
 if(q.stun||other.stun||other.status!=='go')return null
 const ds=q.s-other.s,dx=q.x-other.x
 if(abs(ds)>1.55||abs(dx)>1.35||abs(q.y-other.y)>1.32)return null
 const len=hypot(dx,ds),r=1.19+.18*abs(ds)
 if(len>=r)return null
 const nx=len>.01?dx/len:localId<id?-1:1,ns=len>.01?ds/len:0
 const closing=(other.vx-q.vx)*nx+(other.v-q.v)*ns
 if(closing<-.38)return null
 const impulse=clamp(.63*closing+2.1*(r-len),.85,10)
 const shove=(abs(nx)<.29?(localId<id?-1:1):nx)*1.28
 return [clamp(nx*impulse+shove,-10,10),clamp(ns*impulse-.14*impulse,-9,7)]
}
function bumpSkier(p,vx,v){
 p.vx=clamp(p.vx+vx,-21,21);p.v=clamp(p.v+v,0,26)
 p.impact=.83;p.shake=.52;p.kneeV+=4;p.lastBump=p.frames
 p.event('雪板碰撞',0)
}
// Fracture lips are oblique to the line. Each face has a wind-scoured cap
// and snow blowing back over one flank, so the best landing moves sideways.
const shelves=[[4.8,1.98,1],[13.8,1.49,-1],[21.7,.94,1],[37.6,1.14,-1],
 [92,1.15,-1],[99,1.88,1],[108,.86,1],[115,1.37,-1],[149,1.53,-1],[158,1.28,1],
 [332,.78,1],[338,1.54,-1],[346,1.08,1],[358,1.36,-1],[385,1.68,1],[394,.94,-1],[402,1.2,-1],
 [4434,1.03,-1],[4444,1.51,1],[4453,1.29,-1],[4464,.91,1]]
function nearShelf(s){
 if(s>407&&s<4428||s>4469)return null
 return shelves.find(a=>s>a[0]-2.96&&s<=a[0]+2.88)||null
}
function lipEdge([s,h,k],u){
 return s+k*.18*clamp(u,-3,3)+.19*sin(2*u+s)+.08*sin(u*4)
}
function shelfShape(a,s,u){
 const t=s-lipEdge(a,u),r=s-a[0],h=a[1]*(.88+.17*sin(1.4*u+s*.12))
 return (1-smooth(7,13,abs(u)))*h*(.24*rockSkin(s,u,a)+.56*smooth(-2.94,-.85,r)-smooth(0,.62,t)+.44*smooth(1.29,2.85,r))
}
function rockSkin(s,u,slab=nearShelf(s)){
 const weight=.42*(span(s,65,95,110,138)+span(s,299,327,385,413))
 const path=.61*sin(.32*s)+.29*sin(s*.71)
 const seam=abs(u-path)+.29*noise2(u*2.1,s*.83)+.15*sin(.59*s+u*1.5)
 const exposed=weight*smooth(.54,1.17,seam)
 if(!slab)return exposed
 const t=s-lipEdge(slab,u),k=slab[2]
 const wind=smooth(-.1,1.34,-.12+k*u+.43*sin(s*1.86+u*.6)+.22*sin(5*u))
 return Math.max(exposed,span(t,-.03,.13,.45,.68),wind*span(t,-1.73,-.88,.62,1.15))
}

// Presentation-only state, sampled at the same fixed tick as the trajectory.
// Positive turn is skier's left, opposite the world's positive X axis.
function trackPressure(q,oldX,oldV){
 const speed=hypot(q.v,q.vx),run=smooth(.5,6,speed)
 const onSnow=!q.air&&!q.rail&&!q.stun
 const sinYaw=q.vx/Math.max(speed,.5),cosYaw=q.v/Math.max(speed,.5)
 const lateral=((q.vx-oldX)*cosYaw-(q.v-oldV)*sinYaw)/dt
 const bank=q.roll*cosYaw-q.pitch*sinYaw
 const normal=9.81*Math.max(.43,cos(q.pitch)*cos(q.roll))
 // The snow reaction opposes both gravity across the slope and lateral inertia.
 const force=onSnow?clamp(lateral+9.81*sin(bank),-21,21)*run:0
 q.edgeForce=damp(q.edgeForce||0,force,10,dt)
 const turn=clamp(-atan2(q.edgeForce,normal),-.91,.91)*run
 const last=q.hipAngle||0
 q.edgeAngle=damp(q.edgeAngle||0,turn,17,dt)
 if(q.skis){
   // Keep the mass moving across the skis as the edge switches. Integrate
   // the pelvis at the physics clock, independently of the display rate.
   const velocity=q.pelvisRate||0
   q.pelvisRate=velocity+dt*(224*(q.edgeAngle-last)-24*velocity)
   q.hipAngle=last+dt*q.pelvisRate
   const pitchRate=(q.pitch-(q.priorPitch??q.pitch))/dt
   q.priorPitch=q.pitch
   // Normal load rises in a compression and drops on a convex crest.
   const support=onSnow?Math.max(0,normal+speed*pitchRate):0
   const load=onSnow?Math.hypot(support,q.edgeForce)/9.81:0
   q.skiFlex=damp(q.skiFlex||0,onSnow?clamp(load-1,-.55,1.45):0,10,dt)
   const slowing=(Math.hypot(oldX,oldV)-speed)/dt
   q.foreLoad=damp(q.foreLoad||0,onSnow?clamp(slowing/9.81,-.5,.9):0,7,dt)
   q.skiChest=damp(q.skiChest||0,q.hipAngle,7,dt)
   q.landingFlex=damp(q.landingFlex||0,q.impact||0,14,dt)
 }else q.hipAngle=damp(last,q.edgeAngle,11,dt)
 q.edgeRate=damp(q.edgeRate||0,clamp((q.hipAngle-last)/dt,-5,5),13,dt)
 q.armAngle=damp(q.armAngle||0,q.hipAngle,7,dt)
 q.tailAngle=damp(q.tailAngle||0,q.armAngle,5,dt)
 // Release the old edge before the new outside leg takes weight.
 q.releaseLoad=damp(q.releaseLoad||0,sat(abs(q.edgeRate)/3.6)*(1-smooth(.14,.64,abs(q.hipAngle))),14,dt)
 q.raceTuck=damp(q.raceTuck||0,onSnow?Math.max(q.drive||0,q.crouch):0,10,dt)
 q.stopLoad=damp(q.stopLoad||0,onSnow?q.brake*run:0,9,dt)
 q.reachEdge=damp(q.reachEdge||0,onSnow?q.hand:0,8,dt)
 if(!q.skis)integrateBoardEdge(q)
}

// Spring follows the chosen edge, absorbs the release and carries momentum
// across the board. It does not feed forces back into the race or scoring.
function integrateBoardEdge(q){
 // Carry pressure through a sustained carve as lateral acceleration eases.
 // The envelope decays and releases immediately on a steering reversal.
 // Measure the interval between committed edge changes. Ignore steering
 // noise at neutral and unwind the upper body separately from the legs.
 const turn=abs(q.lean)>.32?Math.sign(q.lean):0
 q.boardDuration=(q.boardDuration||0)+dt
 if(q.air||q.rail||q.stun){
   q.boardDirection=0;q.boardLinked=false;q.boardDuration=0;q.boardQuick=0
 }else if(turn&&turn!==q.boardDirection){
   if(q.boardLinked)q.boardQuick=1-smooth(.64,1.07,q.boardDuration)
   q.boardLinked=!!q.boardDirection;q.boardDuration=0;q.boardDirection=turn
 }
 const quick=(q.boardQuick||0)*(1-smooth(.48,.9,q.boardDuration))
 q.boardTempo=damp(q.boardTempo||0,quick,9,dt)
 const load=clamp(.76*q.hipAngle/.86-.24*q.lean,-1,1)
 const carry=(q.boardPressure||0)*Math.exp(-dt*.24)
 const held=carry*load>0&&carry*q.lean<0&&!q.air&&!q.stun&&!q.rail
 q.boardPressure=held&&abs(carry)>abs(load)?carry:load
 const target=q.air||q.stun||q.rail?0:q.boardPressure*smooth(3,12,hypot(q.v,q.vx))
 const x=q.boardLean||0,v=q.boardVelocity||0
 const rate=2.45-.63*smooth(0,.38,x*v)+.46*q.boardTempo
 q.boardVelocity=clamp(v+dt*(110*(target-x)-18*v),-rate,rate)
 q.boardLean=x+q.boardVelocity*dt
 q.boardSweep=damp(q.boardSweep||0,q.boardVelocity/2.9,7,dt)
 q.boardReach=damp(q.boardReach||0,q.boardChest||0,6,dt)
 q.boardChest=damp(q.boardChest||0,q.boardLean,15,dt)
 q.boardRelease=damp(q.boardRelease||0,smooth(.35,2.4,abs(q.boardVelocity)),17,dt)
 q.boardBrake=damp(q.boardBrake||0,q.brake||0,14,dt)
}

// s is downhill progress in metres. The relief, board contact and runout
// all sample this same continuous mountain, including the bottom of the gully.
const dt=1/120,end=trail.length,maxFrames=season8?216000:Math.ceil((end/7+10)/dt)
const span=(s,a,b,c,d)=>smooth(a,b,s)*(1-smooth(c,d,s))
const regions=trail.regions||[[0,'高山牧场'],[170,'断云双脊'],[570,'金松林海'],[1200,'蓝冰峡谷'],
 [1810,'月镜湖畔'],[2370,'飞虹铁道'],[2920,'白风隘口'],[3410,'云端天脊'],[4010,'暮雪灯村']]
if(league)regions.forEach((r,i)=>r[1]=trail.labels[i])
function regionAt(s){
 let i=regions.length-1
 while(i>0&&s<regions[i][0])i--
 return i
}
// World-space landmarks at each apex. Both the fall line and cut banks
// move across the mountain. A bend has zero lateral grade at its two ends.
const ridgeBends=[[282,0],[422,43],[572,-23],[738,51],[858,-10],[978,43],[1118,-24],
 [1280,36],[1430,-35],[1540,12],[1660,-49],[1815,28],[2030,-64],[2240,42],
 [2375,-19],[2530,45],[2660,-14],[2805,48],[2960,-25],[3115,4],[3310,-11],
 [3460,27],[3610,-30],[3780,11],[3900,-46],[4035,21],[4180,-37],[4320,26],[4450,-6],[4520,0]]
const bends=trail.bends||ridgeBends
function bendAt(s){
 let i=0,j=bends.length
 while(i<j){const mid=(i+j)>>1;if(bends[mid][0]<=s)i=mid+1;else j=mid}
 return i
}
function road(s){
 const c=roadSpine(s)
 return snowPark?mix(c,2.2*sin((s-24)/43),parkAt(s)):c
}
function roadSpine(s){
 const i=bendAt(s)
 if(!i||i===bends.length)return 0
 const [a,u]=bends[i-1],[b,v]=bends[i]
 return mix(u,v,.5-.5*cos(PI*(s-a)/(b-a)))
}
const tangent=s=>(road(s+1)-road(s-1))*.5
const lake=s=>extended?(france?span(s,2070,2160,3190,3290)+span(s,5340,5510,6070,6180):0):temple?0:polar?span(s,810,900,1220,1280)+smooth(4670,4750,s):span(s,1800,1940,2240,2360)
const ice=s=>extended?(france?.76+.24*cos(s/145):0):temple?0:polar?span(s,1720,1880,2220,2380)+span(s,4050,4170,4520,4660):span(s,1140,1250,1730,1860)
const cloud=s=>extended?(canada?span(s,1690,1820,2210,2350):span(s,4400,4530,4880,5010)):temple?span(s,1430,1590,1980,2170):polar?span(s,2200,2390,2720,2950):span(s,3370,3520,3910,4060)
const town=s=>northFace?0:trailNo?smooth(end-664,end-492,s):smooth(3940,4120,s)
const forestValley=s=>extended?(italy?span(s,2800,2930,3550,3770):0):temple?span(s,790,980,1480,1640)+span(s,2660,2800,3280,3450):polar?0:span(s,470,650,1090,1270)
const highPass=s=>trailNo?0:span(s,3540,3610,3730,3810)
const fork=s=>trailNo?splitWeight(s,true):span(s,174,214,294,337)+highPass(s)
const plain=s=>trailNo?gust(s,36):span(s,2920,3000,3320,3420)
const storm=s=>trailNo?gust(s)*(extended||polar?1:.81):span(s,2940,3030,3260,3355)
function base(s){
 if(northFace)return northBase(s)
 if(trailNo)return tourHeight(s)
 // A steep glacier feeds a nearly level lakeshore before the second descent.
 return -.241*s+1.12*cos(s/22)+.42*sin(s/11)-4.6*smooth(170,294,s)-4.1*smooth(570,630,s)
       -31*smooth(1260,1700,s)+.211*(shoulder(s-1830,58)-shoulder(s-2250,58))
       -26*smooth(2450,2670,s)-27*smooth(3510,3970,s)+.109*shoulder(s-4080,70)
}
const guide=s=>road(s)-1.5+5.3*sin((s-301)/27)
function grain(i,j){
 let a=Math.imul(i,1597334677)^Math.imul(j,3812015801)
 a=Math.imul(a^(a>>>16),2246822519)
 return ((a^(a>>>13))>>>0)/2147483648-1
}
function noise2(u,v){
 const i=Math.floor(u),j=Math.floor(v),a=smooth(0,1,u-i),b=smooth(0,1,v-j)
 return mix(mix(grain(i,j),grain(i+1,j),a),mix(grain(i,j+1),grain(i+1,j+1),a),b)
}
function banks(s){
 if(northFace)return northEdges(s,road(s))
 const old=oldBanks(s)
 return season8?seasonEdges(s,old):old
}
function oldBanks(s){
 if(trailNo)return tourBanks(s)
 const f=fork(s),wide=span(s,79,174,306,352)+span(s,3450,3535,3815,3880)
 const c=road(s),w=14+9*wide+30*plain(s)-2*forestValley(s)-1.5*lake(s)+1.5*ice(s)-2*cloud(s)+6*span(s,3500,3580,3760,3870)-2*town(s)
 const bend=2.45*sin(s/26)+1.4*sin(s/13)
 const l=c-w+bend+2.6*noise2(s/19,2)
 const r=c+w-wide-plain(s)+(bend*.79+1.8*noise2(s/13,7))*(1-.82*lake(s))-2*f-5*lake(s)
 const mid=c+1+f*(1.8*sin(s/17)-.6+1.34*noise2(s/13,5))
 return [l,mid-f*(8.3+2.3*noise2(s/21,4)),mid+f*(9+1.42*noise2(s/18,3)),r]
}
function margin(s,x){
 const [l,a,b,r]=banks(s)
 return Math.min(x-l,r-x,a===b?100:Math.max(a-x,x-b))
}
// Give a skier moving outwards more warning than one tracking the crest.
function recovery(s,x,v,vx){
 const t=.38,u=x+t*vx,next=s+t*v
 if(margin(next,u)>=2.2||relief(next,u)>-.17)return 0
 const [l,a,b,r]=banks(next)
 if(a===b)return u<(l+r)/2?1:-1
 if(u<(a+b)/2)return u<(l+a)/2?1:-1
 return u<(b+r)/2?1:-1
}
const rails=[],bank=s=>parkAt(s)
const jumps=(snowPark?[{s:82,x:0,h:1.26,w:2.8},{s:154,x:-.8,h:1.83,w:3.2},{s:233,x:.9,h:1.4,w:3},{s:313,x:0,h:2.25,w:3.8},
 ...trail.ramps.filter(([s])=>s>391&&!parkAt(s)).map(([s,x,h])=>({s,x,h,w:h>=2?5:4}))]:trailNo?trail.ramps.map(([s,x,h])=>({s,x,h,w:h>=2?5:4})):[
 {s:95,x:4.6,w:3.6,h:1.05},{s:223,x:13.8,w:4.4,h:1.9},{s:289,x:13.7,w:3.6,h:1.35},
 {s:275,x:-14.8,w:3.9,h:.89},
 ...[[479,-4,1.45],[713,5,1.1],[934,-3,1.33],[1230,4,1.46],[1497,-2,1.35],
 [1758,0,2.19],[1978,-5,1.23],[2188,3,1.6],[2498,-5,1.16],[2635,1,1.48],
 [2830,-3,1.2],[3490,4,1.24],[3660,16,1.85],[3720,-15,1.19],[3880,-5,1.24],
 [4130,-3,1.35],[4388,0,2.2]].map(([s,x,h])=>({s,x,w:h>2?5.1:4.3,h}))
]).map(j=>({...j,offset:j.x,x:j.x+road(j.s)}))
const houses=(trail.fires||[3020,3084,3143,3206,3268]).map((s,i)=>[guide(s)+(i%2?2:-2),s,i%2?1:-1])
const stones=(trailNo?trailRocks():[
 [7.8,51,2.5,.84],[-6.8,113,3.7,.91],[-18,197,3.2,1.35],[-9.24,242,3.1,1.42],[-19,305,3.6,1],
 [8,380,3,1.4],[-8,510,3.8,1.4],[-6,832,3,1.32],[7,1180,4.7,1.54],[-7,1304,4,1.77],
 [6,1394,4,1.2],[8,1586,3.6,1.3],[-6,1712,4.2,1.14],[0,1773,4.6,1.66],[-7,1897,4,1.5],
 [5.85,1950,2.9,1.35],[-8,2106,5,1.5],[6.8,2280,3,1.21],[6,2440,3.4,1],[-7,2575,3.5,1.52],
 [6,2740,3,1.2],[7,2910,4.8,1.45],[-20,3124,3.7,1.02],[6,3420,3.3,1.6],[-20,3640,2.6,1.21],
 [21,3711,3.2,.93],[-6,3833,3.1,1.31],[7,3976,2.8,1.24],[0,4403,4.5,1.5]
]).filter(([,s])=>!parkAt(s)&&(!northFace||s>575)).map(([x,s,w,h])=>({x:x+road(s),s,w,h,d:2.1,name:'山石'}))
const objects=[
 ...stones,...houses.map(([x,s,k])=>({x:x+k*10,s,w:6.7,h:5.8,d:6.3,name:'木屋'}))
]
// Linear away from the crest, quadratic through a rounded shoulder.
function shoulder(d,w){
 return d<=-w?0:d>=w?d:(d+w)*(d+w)/(4*w)
}
function section(s){
 const [l,a,b,r]=banks(s)
 const c=road(s),turn=tangent(s),village=town(s),j=jumps.find(j=>s>j.s-12&&s<j.s+3.6)
 const walls=extended?ridgeExposure(s):null
 return {l,a,b,r,c,turn,j,bench:northFace?nearShelf(s):null,bowl:bowlAt(s),park:parkAt(s),rock:northFace?wallSide(s):0,f:fork(s),y:base(s),drift:plain(s),village,
    bow:smooth(302,400,s)*(1-fork(s))*(1-plain(s))*(1-.8*lake(s)),
    mount:extended?walls[0]:temple?.59+.34*cos(s/107):polar?.7+.28*sin(s/131):span(s,45,118,288,387)+span(s,510,689,884,1000)+span(s,1130,1270,2240,2400)+span(s,2610,2690,2820,2910)+village,
    right:extended?walls[1]:temple?.47+.41*sin(s/104):polar?.08+.68*ice(s):span(s,265,363,389,463)+span(s,722,900,1660,1800)+span(s,2310,2440,2580,2670)+span(s,2760,2830,2900,2990)+village}
}
// Diagonal ribs split the talus into spurs and chutes. The folds keep
// running through the snowline instead of restarting at a track boundary.
function ribs(s,x){
 const u=s+.52*x,v=x-.29*s
 const fold=noise2(u*.128,v*.093)
 const seam=noise2(u*.73,v*.29)
 return .8*fold+.62*(.35-abs(noise2(u*.37+fold*.58,v*.18)))+.16*seam
}
// Fold the hillside on three scales. The long spurs lean diagonally
// across the slope, with a steeper face on the lee side of each rib.
function outcrop(s,x,d){
 const u=s+.68*x,v=x-.38*s
 const warp=noise2(u*.06,v*.051)
 const fold=noise2(u*.109+warp*.25,v*.047)
 const face=.34-abs(fold+.13)
 const band=noise2(u*.19+fold*.37,v*.078)
 const short=.26-abs(band+warp*.14)
 const fin=noise2(u*.5,v*.14+warp*.54)
 return smooth(0,15,d)*(face*4.85+short*1.85+fin*.64)+
   smooth(4,29,d)*(6.7*noise2(u*.058,v*.035)+face*2.3)
}
function relief(s,x,row=section(s)){
 if(northFace)return northRelief(s,x,row)
 const {l,a,b,r,f,mount,right}=row
 const d=Math.max(l-x,x-r)
 if(d>-4.3){
   const west=x<l+4.3,side=west?mount:right
   const crest=shoulder(d,4.3),apron=smooth(-2,8,d)
   const runout=crest-.71*shoulder(d-28,13)-.22*shoulder(d-62,22)
   const wind=noise2(s/23,x/16)
   const rib=ribs(s,x)
   const fall=runout*(.98+.28*wind)+apron*.98*wind
   // A broad massif abuts the west run. Its counter-slope rises sooner
   // in some basins and turns into distant peaks across the east valley.
   const rise=shoulder(d-7-4*wind,5)
   const skyline=16+10*noise2(s/39,x/35)+5*wind
   const spur=Math.min(rise*.91,skyline)
   const massif=side*(1-smooth(64,115,d))
   const relief=mix(-fall,spur-.1*runout,massif)
   const ledge=relief+.37*apron*sin(relief*1.86+s*.24+x*.28+wind)*smooth(3,12,d)
   return mix(ledge+apron*1.27*rib+outcrop(s,x,d),.085*d*smooth(0,12,d),(polar&&!west?0:row.village)*(1-smooth(18,48,d)))
       +smooth(18,58,d)*(6*noise2(s/24,x/17)+9*noise2(s/52,x/49))
 }
 if(!f||x<a-3.6||x>b+3.6)return 0
 const dl=x-a,dr=b-x
 const bed=(dl+dr-sqrt((dl-dr)**2+2.4))*.5
 const gut=shoulder(bed,3.6)
 const spur=noise2(s/12,x/5)
 const step=sin(gut*2.08+s*.32+spur)
 return f*(-gut*(1.15+.3*noise2(s/21,18)+.15*spur)
     +smooth(-1.5,3.7,bed)*(1.3*ribs(s,x)+.82*spur+.31*step))
}
function snow(s,x,row=section(s)){
 let y=row.y+.058*sin(.34*x+.35*s)+.061*cos(.76*x-.19*s)+.24*sin(x*.31+s*.054)
 const u=x-row.c
 y+=row.f*mix(-.74,1.36+.32*sin(s*.14),smooth(row.a-1,row.b+1,x))+.22*row.drift*sin(.3*x+s*.12)
 y+=row.bow*(.009*sqEdge(u)-.122*row.turn*clamp(u,-14,14))
 y+=relief(s,x,row)
 if(row.bowl||row.park)y+=extraSnow(s,u,row)
 if(temple&&!league&&s>1630&&s<1960&&abs(u)>18){
    // Rise into the natural abutments on either side of each hanging bridge.
    const t=s<1790?1688:1902,d=abs(s-t)
    const v=abs(u)+noise2(x*.16,s*.08)*2.7
    const mass=smooth(21,39,v)*(1-smooth(53,91,v))*(1-smooth(4,54,d))
    const top=base(t)+11.54+1.8*noise2(x*.087,s*.09)+.45*ribs(s,x)
    y+=mass*Math.max(0,top-y)
 }
 if(northFace){
   if(row.bench)y+=shelfShape(row.bench,s,u)
   if(abs(u)<4)y+=(1-smooth(2,4,abs(u)))*rockSkin(s,u,row.bench)*(.17+.12*noise2(u*1.73,s*1.24))
 }
 const j=row.j
 if(j){
    const d=s-j.s
    y+=j.h*(d<0?(1+d/12)**2:1-smooth(0,3.6,d))*(1-smooth(j.w*.62,j.w,abs(u-j.offset)))
 }
 return y
}
const gx=(s,x)=>(snow(s,x+.08)-snow(s,x-.08))/.16
const gs=(s,x)=>(snow(s+.08,x)-snow(s-.08,x))/.16
const sqEdge=u=>196*u*u/(196+u*u)
const drift=(s,x)=>plain(s)*smooth(20,36,abs(x-road(s)))
const forest=[]
if(extended){
 if(canada||wyoming)for(let s=canada?155:2020;s<end-580;s+=canada?19:35){
    if(parkAt(s)||routePass(s)||plain(s)||jumps.some(j=>abs(j.s-s)<25))continue
    const side=sin(s*.09)>0?1:-1
    forest.push({s,x:road(s)+side*(trail.half-1.74+1.21*sin(s*.072))})
 }
}else if(temple){
 for(let s=108;s<end-120;s+=21){
  if(plain(s)||routePass(s)||cloud(s)>.4||abs(s-2784)<12)continue
  const k=sin(s*.122)>0?1:-1
  forest.push({x:road(s)+k*(8.6+1.68*cos(s*.069)),s})
 }
}else if(!polar){
for(let s=155;s<319;s+=9){
 const [l,a]=banks(s)
 forest.push({s,x:l+.91+1.22*cos(s*.18)})
 if(s>195&&s<300&&s%3!==0)forest.push({s:s+3,x:a-1.34-.59*cos(s*.32)})
}
forest.push({x:-11,s:193},{x:-18,s:228},{x:-10.3,s:280},{x:road(319)-18,s:319})
for(let s=578;s<1160;s+=23){
  const dir=sin(s*.089)>0?1:-1
  forest.push({x:road(s)+dir*(7.5+2.5*sin(s*.065)),s})
  forest.push({x:road(s)-dir*(11.5+1.6*cos(s)),s:s+2})
}
for(let s=3582;s<3770;s+=16)forest.push({x:road(s)-22+sin(s)*2,s})
}
if(temple&&!league)for(const s of lanternPosts)for(const k of [-1,1]){
 const yaw=Math.atan(tangent(s))
 objects.push({s:s-k*9.3*sin(yaw),x:road(s)+k*9.3*cos(yaw),w:1.03,d:1.03,h:8.9,name:'门柱'})
}
if(northFace){
 for(let t=2950;t<4990;t+=22){
   if(routePass(t)||abs(t-4420)<187)continue
   const k=sin(.14*t)>0?1:-1
   const edges=banks(t)
   for(let i=0;i<3;i++)forest.push({s:t+i*2.2,x:edges[k>0?3:0]-k*(1.4+sin(.11*t)*.93)+k*i*.93})
 }
}
if(season8&&!northFace)for(let t=55;t<end;t+=33){
 if(bowlAt(t)<.69)continue
 for(const k of [-1,1]){
    const dx=18+7*sin(.103*t+k),x=road(t)+k*dx
    if(margin(t,x)<3||jumps.some(j=>abs(j.s-t)<16)||abs(x-road(t))<12)continue
    for(let i=0;i<3;i++)forest.push({s:t+i*2.6,x:x+k*1.33*sin(i+t)})
 }
}
for(const tree of forest)objects.push({...tree,w:.58,h:6,d:.58,name:'松树'})
scenicBanks=!!season8
function shepherds(){
 if(trailNo)return []
 // Loose groups on opposite shoulders, with a clear path down the fall line.
 return [[4.15,42],[6.3,46.5],[5.26,55.2],[-4.3,66.8],[-6.83,69],[-5.66,75.7]].map(([x,s],i)=>
   ({x,s,origin:x,home:s,side:0,speed:0,phase:i*3.21}))
}
function flockStep(herd,p,h){
 for(const a of herd){
   const k=Math.sign(a.origin)
   if(!a.side&&p.s>a.home-11-2.31*sin(a.phase)&&p.v>1.1){
     a.side=k
     a.target=a.origin+k*(3.2+1.3*cos(a.phase))
   }
   const dx=(a.side?a.target:a.origin+.038*sin(p.t*.84+a.phase))-a.x
   a.speed=damp(a.speed,clamp(dx*2.8,-4.47,4.47),8,h)
   a.x+=a.speed*h
   a.s=a.home+.61*smooth(.1,2.8,abs(a.x-a.origin))
 }
}
function closestHut(s,x){
 let best=Infinity,side=0
 for(let [u,t] of houses){
   const d=hypot(u-x,t-s)
   if(d<best){best=d;side=u-x}
 }
 return {distance:best,side}
}
const actions=['ArrowLeft','ArrowRight','ArrowDown','Space','KeyA','KeyD','KeyW','KeyS','ShiftLeft',null,'ArrowUp'] // bit 9 selects touch steering
// Packed snow carries part of the downhill momentum around the bend.
// No input follows only part of the tangent, so long traverses require
// real steering. The frozen shoreline takes longer to change edges.
// A 15 m average ignores individual bumps and ramp lips. All venues use the
// same transition, including the brake bite, launch speed and follow camera.
function steepness(s){
 return smooth(.44,.79,(base(s-5)-base(s+10))/15)
}
function lateralDrag(s,x,vx,v,dir,steep){
 const curve=trailNo?smooth(32,84,s):smooth(275,364,s)
 const glide=curve*tangent(s)*v*(extended?trail.glide:polar?.49:temple?.55:.59)
 const resistance=(dir?2.22:3.65)-curve*(dir?.55:1.03)-lake(s)*.42
 const curb=town(s)*Math.sign(x-road(s))*smooth(6.5,10.8,abs(x-road(s)))*34
 const force=(vx-glide)*resistance+curb
 return steep?mix(force,(vx-.19*tangent(s)*v)*(dir?2.22:3.75),steep):force
}
const cameraMarks=trail.marks||[70,226,811,1505,2110,2590,3140,3666,4260]
function decode(mask,before,air,touch){
 const edge=mask&~before
 const dir=+(!!(mask&2))-+(!!(mask&1))
 return {dir,brake:!!(mask&4),jump:!!(edge&8),grab:!!(mask&8),spin:(!!(mask&32))-(!!(mask&16))||(touch&&air?dir:0),
   boost:!!(mask&1024),flip:edge&64?-1:edge&128?1:0,down:!!(mask&384)}
}
// Pose IDs 1–2 are passport moves. IDs 3–9 share the existing live pose fields.
const chargeFrames=Math.round(.6/dt),releaseFrames=Math.round(.4/dt)
const powerMoves=[null,null,null,['飞箭腾跃',90],['弓身抓板',170],['旋风转体',200],['侧倾抓板',260],['流星前翻',260],['新月后翻',260],['螺旋空翻',390]]
// Landing supplies a signed half-turn count, while the animation supplies a boolean.
const powerPose=(flip,spin,grab)=>flip?(spin?9:flip<0?7:8):3+Number(grab)+2*Number(!!spin)
class Journey extends Run{
 constructor(contacts,skis,notify=()=>{},kit=0){
    super(contacts,notify)
    this.bigAir=!!season8
    this.kit=league?kit:0;this.poseId=this.poseHeld=this.poseLevel=0
    this.drive=this.charge=this.grace=0;this.power=false
    this.skis=skis;this.slipping=this.frames=this.prev=0
    this.cross=this.push=0
    this.warmth=100;this.status='go';this.branch='';this.toasty=false;this.near=0;this.edgeBonus=false
    this.herd=shepherds();this.huts=0;this.peaks=[];this.inputs=[];this.moments=[];this.seeks=[];this.shots=[]
    this.steep=season8?steepness(0):0
    this.lastBump=-100;this.hitTape=[];this.hitIndex=0;this.v=mix(11.6,4.5,this.steep);this.pitch=Math.atan(gs(0,0));this.roll=Math.atan(gx(0,0))
 }
 award(name,value){
    super.award(name,value)
    this.peaks.push([this.t,name,value*this.combo])
 }
 launch(lift,slope,exit=0){
    // Allow one thumb to leave the accelerator and press jump.
    this.power=this.grace>0
    this.charge=this.grace=this.drive=0
    if(!this.bigAir||lift<4){
       // Passive rock ledges and old replays retain the original trajectory.
       super.launch(lift+(this.power?.98:0),slope,exit)
       return
    }
    const speed=smooth(7,24,this.v)
    const pop=this.power?1.1+1.45*speed:0
    const lip=jumps.find(j=>this.s>=j.s-3&&this.s<j.s+.25&&abs(this.x-road(this.s)-j.offset)<j.w*.82)
    if(lip){
       // The last three metres let a jump press use the ramp instead of
       // cancelling it. Redirect approach speed up the actual quadratic lip.
       const w=1-smooth(lip.w*.62,lip.w,abs(this.x-road(this.s)-lip.offset))
       const rise=w*lip.h*clamp(1+(this.s-lip.s)/12,0,1)/6
       const angle=Math.atan(slope+rise)
       const entry=this.v*Math.hypot(1,slope)
       this.v=Math.min(24,entry*cos(angle))
       const redirected=entry*sin(angle)-slope*this.v
       lift=Math.min(11.9,4.42+.73*speed+pop+redirected)
    }else{
       lift=lift*1.24+.65*speed+pop
    }
    super.launch(lift,slope,exit)
    this.flightT=Math.max(this.flightT,lift/6)
 }
 crash(reason){
    this.power=false
    this.drive=this.charge=this.grace=this.poseId=this.poseLevel=this.poseHeld=0
    super.crash(reason)
 }
 poweredTrick(labels,turns,flip){
    if(this.poseHeld>.18&&this.poseId>=10){
       const skill=league.combos[this.poseId-10]
       if(skill.pose===11&&this.grabbed<=.13||skill.pose===12&&!turns||
          skill.flip&&(!flip||(this.flip<0?64:128)!==skill.flip))return 0
       labels.length=0
       if(this.cleared)labels.push('飞越'+this.cleared)
       labels.push(skill.name)
       if(turns)labels.push(abs(turns)*180+'°')
       return skill.value
    }
    if(this.poseHeld>.18)return 0
    const grabbed=this.grabbed>.13
    const [name,bonus]=powerMoves[powerPose(flip?this.flip:0,turns,grabbed)]
    labels.length=0
    if(this.cleared)labels.push('飞越'+this.cleared)
    labels.push(name)
    if(turns)labels.push(abs(turns)*180+'°')
    if(flip&&grabbed)labels.push('抓板')
    return bonus
 }
 land(input,slope){
    const pose=this.poseHeld>.18?this.poseId:0
    if(this.bigAir&&!this.stepped){
       // Measure the closing speed normal to the actual contact plane.
       // Run.land subtracts vy from surface rise and then zeroes vy.
       // Project that difference here, without changing the airborne path.
       const dx=gx(this.s,this.x)
       slope=gs(this.s,this.x)
       const rise=slope*this.v+dx*this.vx
       this.vy=rise+(this.vy-rise)/Math.hypot(1,dx,slope)
    }
    super.land(input,slope)
    this.power=false
    if(northFace&&!this.stun){
       const rock=rockSkin(this.s,this.x-road(this.s))
       if(rock>.67){
          this.v*=.61;this.vx*=.51;this.kneeV+=7;this.shake=.82
          if(this.v>8.7)this.crash('裸岩落板')
          else this.event('擦岩落板',0)
       }else if(this.stepped)this.award('岩坎落雪',135)
    }
    this.stepped=false
    if(pose&&pose<3&&!this.stun)this.award(pose===2?'扭身抓板':'飞燕展臂',pose===2?460:260)
    this.poseId=this.poseHeld=this.poseLevel=0
 }
 advance(mask){
    if(this.bigAir||!scenicBanks||!(wyoming||france||temple))return this.advanceSlope(mask)
    scenicBanks=false
    try{return this.advanceSlope(mask)}finally{scenicBanks=true}
 }
 advanceSlope(mask){
    if(this.status!=='go')return
    if(this.frames%240===0&&!this.replaying){
      const state={}
      for(const k in this)if(['number','boolean','string'].includes(typeof this[k]))state[k]=this[k]
      this.seeks.push({state,index:this.inputs.length,herd:this.s<125?this.herd.map(a=>({...a})):null})
    }
    if(season8){
       this.steep=steepness(this.s)
       if(this.touchRiders)this.touchRiders(this)
       const impact=this.hitTape[this.hitIndex]
       if(impact&&impact[0]===this.frames){bumpSkier(this,impact[1],impact[2]);this.hitIndex++}
    }
    if(mask!==this.prev)this.inputs.push([this.frames,mask])
    const oldXSpeed=this.vx,oldSpeed=this.v
    const move=decode(mask,this.prev,this.air,mask&512)
    this.prev=mask;this.frames++
    const push=move.boost&&!move.brake&&!this.air&&!this.rail&&!this.stun
    this.drive=push?damp(this.drive,1,11,dt):0
    if(push){
       move.down=true
       this.charge=Math.min(chargeFrames,this.charge+1)
       this.grace=this.charge===chargeFrames?releaseFrames:Math.max(0,this.grace-1)
    }else{
       this.charge=0
       if(move.brake||this.stun||this.rail)this.grace=0
       else if(!move.jump)this.grace=Math.max(0,this.grace-1)
    }
    if(this.air&&move.brake&&(this.kit&1)){
      const pose=flightPose(this,move)
      if(this.poseId!==pose)this.poseHeld=0
      this.poseId=pose;this.poseHeld+=dt
    }
    if(this.air&&this.power&&!this.poseHeld){
       const spin=abs(this.rotation)>.93||abs(this.omega)>4.5
       this.poseId=powerPose(this.flipV,spin,this.grab>.35||this.grabbed>.13)
       this.poseLevel=span(this.air/this.flightT,.025,.27,.64,.94)
    }else this.poseLevel=damp(this.poseLevel,this.air&&move.brake&&this.poseId?1:0,14,dt)
    if(!this.air&&move.brake&&this.kit&4)this.v=Math.max(season8?0:7.5,this.v-dt*1.8*this.brake)
    const wind=storm(this.s),deep=drift(this.s,this.x)
    if(push)this.v=Math.min(24,this.v+dt*this.drive*(3.55+.0016*this.v*this.v)*(1-.8*abs(this.lean))*(1-.8*sat(deep)))
    this.vx+=(this.kit&16?.75:1)*wind*(extended?trail.wind*sin(this.s*.049)+3.45:polar?5.3*sin(this.s*.052)+3.2:3.1*sin(this.s*.041)+2.3)*dt
    // Setting the uphill edge scrubs lateral speed first, then bites
    // into the shoulder. The board cannot carve once it has left the snow.
    if(move.dir&&!this.stun&&!this.air&&margin(this.s,this.x)<2.5){
      const grip=smooth(.08,.43,move.dir*gx(this.s,this.x))
      const skid=Math.max(0,-move.dir*this.vx)
      this.vx+=move.dir*grip*dt*(9.2+skid*(4.5+this.brake*2.5))
    }
    if(season8&&!this.air&&this.v<2.2&&!move.brake)this.v+=dt*clamp(1.5+6.2*gs(this.s,this.x),0,20)
    if(season8&&!this.air&&bowlAt(this.s)){
      const powder=bowlAt(this.s)*(1-smooth(0,11,abs(this.x-road(this.s)+18-4*sin(this.s*.048))))
      this.v=Math.max(0,this.v-dt*powder*.0108*this.v*this.v)
    }
    this.v=Math.max(season8?0:6,this.v-dt*(deep*6.9+(this.x<road(this.s)?fork(this.s)*.87:0)+.005*this.vx*this.vx))
    if(northFace&&!this.air&&!this.stun){
       const u=this.x-road(this.s),r=rockSkin(this.s,u)
       this.v=Math.max(0,this.v-r*dt*(4.8+this.v*.44))
       this.vx*=1-r*dt*1.6
       this.shake=Math.max(this.shake,r*.12)
       const slab=nearShelf(this.s)
       if(slab&&!move.jump&&this.v>1.05){
          const lip=lipEdge(slab,u),ahead=lip-this.s
          if(ahead>=-.11&&ahead<this.v*dt+.01&&this.t-this.lastJump>.23){
             const pitch=(base(this.s+1.4)-base(this.s-1.4))/2.8
             this.power=false;this.grace=0;this.stepped=true
             this.launch(.24,pitch)
             this.flightT=Math.sqrt(slab[1]/6)
          }
       }
    }
    if(snowPark&&parkAt(this.s)>.62&&!this.air&&!this.stun){
       const u=this.x-road(this.s),k=Math.sign(u)
       if(abs(u)>7.48&&this.vx*k>0){
         // The upturned lip redirects a small share of the transverse momentum.
         this.vx=-k*clamp(2.35+.41*abs(this.vx),2,6.25)
         this.v*=.966;this.kneeV+=3.8
       }
    }
    const from=this.s
    super.step(move)
    if(season8)trackPressure(this,oldXSpeed,oldSpeed)
    if(!this.replaying&&this.frames%15===0)this.shots.push([this.t,this.hipAngle??-this.lean,this.v,this.air?1:0,this.x-road(this.s)])
    if(season8&&fork(this.s)>.8)this.branch=trail.lines[Number(this.x>=road(this.s))]
    if(!this.air&&this.power){this.power=false;this.poseId=this.poseLevel=this.poseHeld=0}
    for(let m of cameraMarks)if(from<m&&this.s>=m)this.moments.push(this.t)
    if(this.s<125)flockStep(this.herd,this,dt)
    const d=margin(this.s,this.x)
    const drop=d<0&&!this.air?-relief(this.s,this.x):0
    this.slipping=drop>2.55?this.slipping+dt:0
    if(this.slipping>.16||drop>4.1){
      this.status='cliff'
      const side=gx(this.s,this.x),grade=gs(this.s,this.x)
      this.vy=clamp(this.vx*side+this.v*grade,-15,0)
      this.slam=Math.sign(side)||-Math.sign(this.vx)||1
      this.stun=0
      return
    }
    if(trailNo?this.s>trail.passes[0][2]&&this.s<trail.passes[0][3]:this.s>185&&this.s<285)this.branch=trail.lines[Number(this.x>=road(this.s))]
    if(!this.edgeBonus&&!this.air&&!this.stun&&this.v>12&&d<1.54&&relief(this.s,this.x)<-.25)this.near+=dt
    else if(this.near){
       if(!this.stun&&d>=1.54&&this.near>.22){this.award('贴崖回切',480);this.edgeBonus=true}
       this.near=0
    }
    const refuge=closestHut(this.s,this.x)
    const warm=refuge.distance<9.1
    if(warm&&!this.toasty){this.huts++;this.event('暖灯 · 回温',0)}
    this.toasty=warm
    this.warmth=clamp(this.warmth+dt*(warm?64:wind>.03?-wind*(this.kit&8?.8:1)*(8.9+deep*6.4+this.brake*3.2):12),0,100)
    if(!this.warmth){this.status='frozen';return}
    if(this.s>=end&&!this.air){
       if(!this.stun&&this.branch===trail.lines[1])this.award('穿越'+trail.lines[1],260)
       this.status='win'
    }
 }
 // Resolve downhill slide against the local tangent plane. Convex rolls
 // can produce a short free flight before the next snow or rock contact.
 slideOut(h){
   this.t+=h
   this.vy-=12*h
   this.s+=this.v*h;this.x+=this.vx*h;this.y+=this.vy*h
   const floor=snow(this.s,this.x)
   if(this.y<floor+.08){
     const dx=gx(this.s,this.x),ds=gs(this.s,this.x)
     const impact=Math.max(0,(this.vx*dx+this.v*ds-this.vy)/(1+dx*dx+ds*ds))
     this.y=floor+.08
     this.vx=(this.vx-impact*dx)*(1-h*.64)
     this.v=(this.v-impact*ds)*(1-h*.64)
     this.vy+=impact
     this.roll=damp(this.roll,Math.atan(dx),16,h)
     this.pitch=damp(this.pitch,Math.atan(ds*cos(this.roll)),16,h)
   }
   this.stun=Math.min(.59,this.stun+h*1.1)
   this.heading=damp(this.heading,-atan2(this.vx,this.v),6,h)
   this.lean=damp(this.lean,0,5,h)
 }
}
function startingLane(p,lane=0){
 if(!Number.isFinite(lane)||Math.abs(lane)>4.5)throw Error('起点无效')
 p.lane=lane
 if(lane){p.x=lane;p.y=snow(0,lane);p.pitch=Math.atan(gs(0,lane));p.roll=Math.atan(gx(0,lane))}
 return p
}
function simulate(data,contacts){
 if((data?.trail??0)!==trailNo)throw Error('请切换到对应的雪道再导入')
 if(data?.v!==2||!Array.isArray(data.keys)||data.keys.length>maxFrames||typeof data.skis!=='boolean')throw Error('录像格式不符')
 let prev=-1
 for(let key of data.keys){
    if(!Array.isArray(key)||key.length!==2||!key.every(Number.isInteger)||key[0]<=prev||key[0]>=maxFrames||key[1]<0||key[1]>2047)throw Error('录像输入无效')
    prev=key[0]
 }
 if(league&&(!Number.isInteger(data.kit)||data.kit<0||data.kit>(season8?1023:31)))throw Error('雪票版本不符')
 const p=startingLane(new Journey(contacts,data.skis,undefined,data.kit),data.lane)
 // V2 recordings predate the faster takeoff. Unmarked packets must not
 // inherit the current live default or their inputs drift after the first lip.
 p.bigAir=data.bigAir===true&&!!season8
 if(league)p.style=league.look(data.style,p.skis)
 if(season8&&data.impacts){
   let last=-1
   if(!Array.isArray(data.impacts)||data.impacts.length>maxFrames/12||!data.impacts.every(r=>{
     if(!Array.isArray(r)||r.length!==3||!Number.isInteger(r[0])||r[0]<=last||r[0]>=maxFrames||!r.every(Number.isFinite)||abs(r[1])>10||abs(r[2])>9)return false
     last=r[0];return true
   }))throw Error('碰撞记录无效')
   p.hitTape=data.impacts
 }
 let i=0,m=0
 const limit=season8&&Number.isInteger(data.frames)?clamp(data.frames,0,maxFrames):maxFrames
 for(let frame=0;frame<limit&&p.status==='go';frame++){
    if(data.keys[i]?.[0]===frame)m=data.keys[i++][1]
    p.advance(m)
 }
 return p
}

const demos=Object.fromEntries(trail.lines.map((name,i)=>[name, {kit:0,...[[{"v":2,"trail":0,"skis":true,"kit":0,"keys":[[108,2],[120,0],[480,1],[492,0],[564,1],[576,0],[768,1],[780,0],[792,1],[804,0],[816,1],[828,0],[840,1],[852,0],[864,1],[876,0],[900,1],[912,0],[924,1],[936,0],[948,1],[960,0],[972,1],[984,0],[996,1],[1008,0],[1020,1],[1032,0],[1044,1],[1056,0],[1068,1],[1080,0],[1092,1],[1104,0],[1116,1],[1128,0],[1140,1],[1152,0],[1164,1],[1176,0],[1200,1],[1212,2],[1224,0],[1404,1],[1428,0],[1620,2],[1632,0],[1704,2],[1716,0],[1776,2],[1788,0],[1908,2],[1920,0],[2052,1],[2064,0],[2208,1],[2220,0],[2532,2],[2544,0],[2580,2],[2592,0],[2604,2],[2628,0],[2640,2],[2652,0],[2664,2],[2688,0],[2700,2],[2712,0],[2724,2],[2748,0],[2760,2],[2772,0],[2784,2],[2808,0],[2820,2],[2832,0],[2844,2],[2868,0],[2880,2],[2904,0],[2916,2],[2928,0],[2940,2],[2964,0],[2976,2],[2988,0],[3000,2],[3024,0],[3036,2],[3048,0],[3060,2],[3072,0],[3084,2],[3096,0],[3108,2],[3120,0],[3132,2],[3144,0],[3156,2],[3168,0],[3180,2],[3192,0],[3204,2],[3216,0],[3228,2],[3240,0],[3252,2],[3264,0],[3288,2],[3300,0],[3348,2],[3360,0],[3408,2],[3420,0],[3456,2],[3468,0],[3504,2],[3516,0],[3552,2],[3564,0],[3612,2],[3624,0],[3804,1],[3816,0],[3864,1],[3876,0],[3900,1],[3912,0],[3936,1],[3948,0],[3972,1],[3984,0],[3996,1],[4008,0],[4020,1],[4032,0],[4044,1],[4056,0],[4080,1],[4104,0],[4116,1],[4128,0],[4140,1],[4152,0],[4164,1],[4188,0],[4200,1],[4212,0],[4224,1],[4272,0],[4296,1],[4308,0],[4320,1],[4332,0],[4356,1],[4368,0],[4380,1],[4392,0],[4416,1],[4428,0],[4440,1],[4452,0],[4476,1],[4488,0],[4500,1],[4512,0],[4548,1],[4560,0],[4608,1],[4620,0],[4704,1],[4716,0],[4908,2],[4920,0],[4956,2],[4968,0],[4992,2],[5004,0],[5028,2],[5040,0],[5052,2],[5064,0],[5076,2],[5088,0],[5100,2],[5112,0],[5124,2],[5136,0],[5148,2],[5160,0],[5172,2],[5184,0],[5196,2],[5208,0],[5220,2],[5244,0],[5256,2],[5268,0],[5280,2],[5292,0],[5304,2],[5316,0],[5328,2],[5340,0],[5352,2],[5376,0],[5388,2],[5400,0],[5412,2],[5424,0],[5436,2],[5448,0],[5460,2],[5472,0],[5484,2],[5496,0],[5520,2],[5532,0],[5544,2],[5556,0],[5568,2],[5580,0],[5592,2],[5604,0],[5628,2],[5640,0],[5688,2],[5700,0],[5736,2],[5748,0],[5832,2],[5844,1],[5856,0],[5952,1],[5964,0],[6012,1],[6024,0],[6060,1],[6072,0],[6084,1],[6096,0],[6120,1],[6132,0],[6144,1],[6156,0],[6168,1],[6180,0],[6192,1],[6204,0],[6216,1],[6228,0],[6252,1],[6264,0],[6276,1],[6288,0],[6300,1],[6312,0],[6324,1],[6336,0],[6348,1],[6360,0],[6372,1],[6384,0],[6396,1],[6408,0],[6420,1],[6432,0],[6456,1],[6468,0],[6480,1],[6492,0],[6504,1],[6516,0],[6540,1],[6552,0],[6564,1],[6576,0],[6588,1],[6600,0],[6624,1],[6636,0],[6660,1],[6672,0],[6696,1],[6708,0],[6900,2],[6912,0],[6936,2],[6948,0],[6960,2],[6972,0],[6984,2],[6996,0],[7008,2],[7020,0],[7032,2],[7044,0],[7056,2],[7080,0],[7092,2],[7104,0],[7116,2],[7128,0],[7140,2],[7164,0],[7176,2],[7188,0],[7200,2],[7212,0],[7224,2],[7236,0],[7248,2],[7260,0],[7272,2],[7284,0],[7296,2],[7308,0],[7320,2],[7332,0],[7356,2],[7368,0],[7380,2],[7392,0],[7476,1],[7620,2],[7632,0],[7740,1],[7752,0],[7800,1],[7812,0],[7836,1],[7848,0],[7872,1],[7884,0],[7896,1],[7908,0],[7920,1],[7932,0],[7944,1],[7956,0],[7968,1],[7980,0],[7992,1],[8004,0],[8016,1],[8028,0],[8040,1],[8052,0],[8064,1],[8076,0],[8088,1],[8100,0],[8112,1],[8124,0],[8148,1],[8160,0],[8172,1],[8184,0],[8208,1],[8220,0],[8232,1],[8244,0],[8268,1],[8280,0],[8292,1],[8304,0],[8328,1],[8340,0],[8364,1],[8376,0],[8388,1],[8400,0],[8424,1],[8436,0],[8472,1],[8484,0],[8508,1],[8520,0],[8544,1],[8556,0],[8580,1],[8592,0],[8616,1],[8628,0],[8664,1],[8676,0],[8736,1],[8748,0],[8856,2],[8868,0],[8940,2],[8952,0],[9000,2],[9012,0],[9036,2],[9048,0],[9060,2],[9072,0],[9096,2],[9108,0],[9120,2],[9132,0],[9144,2],[9156,0],[9180,2],[9192,0],[9204,2],[9216,0],[9240,2],[9252,0],[9264,2],[9276,0],[9288,2],[9300,0],[9312,2],[9324,0],[9348,2],[9360,0],[9372,2],[9384,0],[9408,2],[9420,0],[9432,2],[9444,0],[9468,2],[9480,0],[9504,2],[9516,0],[9528,2],[9540,0],[9564,2],[9576,0],[9612,2],[9624,0],[9636,2],[9648,0],[9660,2],[9684,0],[9720,2],[9732,0],[9768,2],[9780,0],[9960,1],[9972,0],[10020,1],[10032,0],[10056,1],[10068,0],[10080,1],[10092,0],[10116,1],[10128,0],[10140,1],[10152,0],[10164,1],[10176,0],[10188,1],[10200,0],[10212,1],[10236,0],[10248,1],[10260,0],[10272,1],[10284,0],[10296,1],[10320,0],[10332,1],[10344,0],[10356,1],[10368,0],[10380,1],[10392,0],[10404,1],[10416,0],[10428,1],[10440,0],[10452,1],[10464,0],[10476,1],[10488,0],[10500,1],[10512,0],[10524,1],[10536,0],[10548,1],[10560,0],[10572,1],[10584,0],[10608,1],[10620,0],[10632,1],[10644,0],[10680,1],[10692,0],[10728,1],[10740,0],[10776,1],[10788,0],[10860,1],[10872,0],[10932,2],[10944,0],[10992,2],[11004,0],[11028,2],[11040,0],[11052,2],[11064,0],[11076,2],[11088,0],[11100,2],[11124,0],[11136,2],[11148,0],[11160,2],[11184,0],[11196,2],[11208,0],[11220,2],[11244,0],[11256,2],[11268,0],[11280,2],[11292,0],[11304,2],[11316,0],[11328,2],[11340,0],[11352,2],[11364,0],[11388,2],[11400,0],[11496,1],[11580,0],[11676,1],[11688,0],[11724,1],[11736,0],[11748,1],[11760,0],[11784,1],[11796,0],[11808,1],[11832,0],[11844,1],[11856,0],[11868,1],[11892,0],[11904,1],[11928,0],[11940,1],[11964,0],[11976,1],[12000,0],[12012,1],[12024,0],[12036,1],[12060,0],[12072,1],[12084,0],[12108,1],[12120,0],[12132,1],[12144,0],[12156,1],[12168,0],[12180,1],[12192,0],[12216,1],[12228,0],[12252,1],[12264,0],[12288,1],[12300,0],[12456,2],[12468,0],[12516,2],[12528,0],[12552,2],[12564,0],[12576,2],[12588,0],[12600,2],[12612,0],[12624,2],[12636,0],[12648,2],[12660,0],[12672,2],[12684,0],[12696,2],[12708,0],[12720,2],[12732,0],[12744,2],[12756,0],[12768,2],[12792,0],[12804,2],[12816,0],[12828,2],[12840,0],[12852,2],[12876,0],[12888,2],[12900,0],[12912,2],[12924,0],[12936,2],[12948,0],[12960,2],[12972,0],[12984,2],[12996,0],[13008,2],[13020,0],[13032,2],[13044,0],[13056,2],[13068,0],[13092,2],[13104,0],[13116,2],[13128,0],[13140,2],[13152,0],[13176,2],[13188,0],[13212,1],[13404,0],[13416,2],[13428,0],[13536,2],[13548,1],[13560,0],[13740,1],[13752,0],[13812,1],[13824,0],[13860,1],[13872,0],[13896,1],[13908,0],[13944,1],[13956,0],[13980,1],[13992,0],[14004,1],[14016,0],[14040,1],[14052,0],[14076,1],[14088,0],[14100,1],[14112,0],[14136,1],[14148,0],[14160,1],[14172,0],[14196,1],[14208,0],[14220,1],[14232,0],[14256,1],[14268,0],[14280,1],[14292,0],[14316,1],[14328,0],[14352,1],[14364,0],[14388,1],[14400,0],[14436,1],[14448,0],[14484,1],[14496,0],[14532,1],[14544,0],[14580,1],[14592,0],[14640,1],[14652,0],[14700,1],[14712,0],[14760,1],[14772,0],[14832,1],[14844,0],[14904,1],[14916,0],[14964,1],[14976,0],[15024,1],[15036,0],[15072,1],[15084,0],[15120,1],[15132,0],[15168,1],[15180,0],[15216,1],[15228,0],[15264,1],[15276,0],[15348,1],[15360,0],[15456,1],[15468,0],[15528,2],[15540,0],[15660,2],[15672,0],[15720,2],[15732,0],[15768,2],[15780,0],[15816,2],[15828,0],[15852,2],[15864,0],[15888,2],[15900,0],[15912,2],[15924,0],[15948,2],[15960,0],[15984,2],[15996,0],[16008,2],[16020,0],[16044,2],[16056,0],[16092,2],[16104,0],[16140,2],[16152,0],[16188,2],[16200,0],[16224,2],[16236,0],[16272,2],[16284,0],[16320,2],[16332,0],[16380,2],[16392,0],[16428,2],[16440,0],[16476,2],[16488,0],[16524,2],[16536,0],[16584,2],[16596,0],[16620,2],[16632,0],[16668,2],[16680,0],[16704,2],[16716,0],[16740,2],[16752,0],[16776,2],[16788,0],[16812,2],[16824,0],[16848,2],[16860,0],[16896,2],[16908,0],[16920,2],[16932,0],[16956,2],[16968,0],[16992,2],[17004,0],[17028,2],[17040,0],[17076,2],[17088,0],[17124,2],[17136,0],[17172,2],[17184,0],[17208,2],[17220,0],[17232,2],[17256,0],[17376,1],[17388,0],[17496,2],[17508,0],[17616,2],[17628,0],[17844,1],[17856,0],[17904,1],[17916,0],[17940,1],[17952,0],[17976,1],[17988,0],[18012,1],[18024,0],[18048,1],[18060,0],[18072,1],[18084,0],[18108,1],[18120,0],[18144,1],[18156,0],[18168,1],[18180,0],[18204,1],[18216,0],[18228,1],[18240,0],[18264,1],[18276,0],[18288,1],[18300,0],[18324,1],[18336,0],[18348,1],[18360,0],[18384,1],[18396,0],[18408,1],[18420,0],[18432,1],[18444,0],[18468,1],[18480,0],[18504,1],[18516,0],[18540,1],[18552,0],[18588,1],[18600,0],[18624,1],[18636,0],[18684,1],[18696,0],[18756,1],[18768,0],[18936,2],[18948,0],[18996,2],[19008,0],[19032,2],[19044,0],[19068,2],[19080,0],[19092,2],[19104,0],[19116,2],[19128,0],[19140,2],[19152,0],[19164,2],[19176,0],[19188,2],[19200,0],[19212,2],[19224,0],[19236,2],[19248,0],[19272,2],[19284,0],[19296,2],[19320,0],[19332,2],[19344,0],[19356,2],[19368,0],[19380,2],[19392,0],[19404,2],[19416,0],[19440,2],[19452,0],[19464,2],[19476,0],[19488,2],[19500,0],[19524,2],[19536,0],[19548,2],[19560,0],[19584,2],[19596,0],[19632,2],[19644,0],[19680,2],[19692,0],[19728,2],[19740,0],[19932,1],[19944,0],[19992,1],[20004,0],[20028,1],[20040,0],[20064,1],[20076,0],[20088,1],[20100,0],[20112,1],[20124,0],[20136,1],[20148,0],[20160,1],[20184,0],[20196,1],[20208,0],[20220,1],[20232,0],[20244,1],[20256,0],[20268,1],[20280,0],[20292,1],[20316,0],[20328,1],[20340,0],[20352,1],[20364,0],[20388,1],[20400,0],[20412,1],[20424,0],[20436,1],[20448,0],[20472,1],[20484,0],[20496,1],[20508,0],[20532,1],[20544,0],[20568,1],[20580,0],[20616,1],[20628,0],[20688,2],[20892,0],[20904,2],[20916,0],[20940,2],[20952,0],[20976,2],[20988,0],[21012,2],[21024,0],[21036,2],[21048,0],[21060,2],[21084,0],[21096,2],[21108,0],[21120,2],[21132,0],[21144,2],[21156,0],[21168,2],[21180,0],[21192,2],[21204,0],[21216,2],[21228,0],[21240,2],[21252,0],[21264,2],[21276,0],[21288,2],[21300,0],[21312,2],[21324,0],[21336,2],[21348,0],[21372,2],[21384,0],[21408,2],[21420,0],[21444,2],[21456,0],[21492,2],[21504,0],[21552,2],[21564,0],[21624,2],[21636,0],[21720,2],[21732,0],[21840,1],[21852,0],[21900,1],[21912,0],[21948,1],[21960,0],[21984,1],[21996,0],[22008,1],[22020,0],[22032,1],[22044,0],[22068,1],[22080,0],[22092,1],[22248,0],[22260,1],[22272,0],[22296,1],[22308,0],[22320,1],[22332,0],[22344,1],[22356,0],[22380,1],[22392,0],[22404,1],[22416,0],[22428,1],[22440,0],[22452,1],[22464,0],[22476,1],[22488,0],[22512,1],[22524,0],[22536,1],[22548,0],[22572,1],[22584,0],[22608,1],[22620,0],[22644,1],[22656,0],[22680,1],[22692,0],[22716,1],[22728,0],[22752,1],[22764,0],[22800,1],[22812,0],[22848,1],[22860,0],[22896,1],[22908,0],[22956,1],[22968,0],[23016,1],[23028,0],[23076,1],[23088,0],[23232,2],[23244,0],[23268,2],[23280,0],[23304,2],[23316,0],[23328,2],[23340,0],[23352,2],[23364,0],[23376,2],[23400,0],[23412,2],[23424,0],[23436,2],[23448,0],[23460,2],[23484,0],[23496,2],[23508,0],[23520,2],[23532,0],[23544,2],[23556,0],[23568,2],[23580,0],[23592,2],[23604,0],[23628,2],[23640,0],[23676,2],[23688,0],[23820,1],[23832,0],[23844,1],[23856,0],[23880,1],[23892,0],[23904,1],[23928,0],[23940,1],[23952,0],[23964,1],[23976,0],[23988,1],[24012,0],[24024,1],[24048,0],[24060,1],[24084,0],[24096,1],[24108,0],[24120,1],[24132,0],[24144,1],[24156,0],[24168,1],[24180,0],[24204,1],[24216,0],[24240,1],[24252,0],[24348,2],[24360,0],[24408,2],[24420,0],[24444,2],[24456,0],[24480,2],[24492,0],[24504,2],[24516,0],[24540,2],[24552,0],[24588,2],[24600,0],[24636,2],[24648,0],[24780,1],[24792,0],[24816,1],[24828,0],[24840,1],[24852,0],[24864,1],[24876,0],[24888,1],[24912,0],[24924,1],[24936,0],[24948,1],[24984,0],[24996,1],[25008,0],[25020,1],[25044,0],[25056,1],[25080,0],[25092,1],[25104,0],[25116,1],[25140,0],[25152,1],[25164,0],[25188,1],[25200,0],[25224,1],[25236,0],[25272,1],[25284,0],[25344,2],[25356,0],[25392,2],[25404,0],[25416,2],[25428,0],[25440,2],[25464,0],[25476,2],[25500,0],[25512,2],[25536,0],[25548,2],[25572,0],[25584,2],[25596,0],[25608,2],[25620,0],[25632,2],[25644,0],[25656,2],[25668,0],[25680,2],[25692,0],[25704,2],[25716,0],[25740,2],[25752,0],[25776,2],[25788,0],[25824,2],[25836,0],[25884,2],[25896,0],[25932,2],[25944,0],[25980,2],[25992,0],[26076,2],[26088,0],[26208,1],[26220,0],[26244,1],[26256,0],[26268,1],[26280,0],[26304,1],[26316,0],[26328,1],[26340,0],[26352,1],[26376,0],[26388,1],[26400,0],[26412,1],[26436,0],[26448,1],[26460,0],[26472,1],[26508,0],[26520,1],[26544,0],[26556,1],[26592,0],[26604,1],[26640,0],[26652,1],[26676,0],[26688,1],[26712,0],[26724,1],[26748,0],[26760,1],[26772,0],[26784,1],[26808,0],[26820,1],[26832,0],[26844,1],[26856,0],[26880,1],[26892,0],[26904,1],[26916,0],[26940,1],[26952,0],[26964,1],[26976,0],[27012,1],[27024,0],[27060,1],[27072,0],[27144,1],[27156,0],[27276,2],[27288,0],[27432,2],[27444,0],[27480,2],[27492,0],[27528,2],[27540,0],[27576,2],[27588,0],[27612,2],[27624,0],[27660,2],[27672,0],[27696,2],[27708,0],[27732,2],[27744,0],[27780,2],[27792,0],[27816,2],[27828,0],[27852,2],[27864,0],[27900,2],[27912,0],[27948,2],[27960,0],[27996,2],[28008,0],[28032,2],[28044,0],[28080,2],[28092,0],[28140,1],[28248,0],[28260,2],[28272,0],[28344,2],[28356,0],[28452,2],[28464,0],[28500,2],[28512,0],[28608,1],[28620,0],[28644,1],[28656,0],[28680,1],[28692,0],[28716,1],[28728,0],[28740,1],[28752,0],[28776,1],[28788,0],[28800,1],[28812,0],[28824,1],[28836,0],[28860,1],[28872,0],[28896,1],[28908,0],[28920,1],[29100,0],[29112,1],[29124,0],[29184,1],[29196,0],[29268,1],[29280,2],[29292,0],[29304,1],[29316,0],[29508,2],[29520,0],[29556,2],[29568,0],[29592,2],[29604,0],[29616,2],[29628,0],[29652,2],[29664,0],[29676,2],[29688,0],[29700,2],[29712,0],[29724,2],[29748,0],[29760,2],[29772,0],[29784,2],[29808,0],[29820,2],[29832,0],[29844,2],[29856,0],[29868,2],[29880,0],[29892,2],[29904,0],[29916,2],[29928,0],[29940,2],[29952,0],[29964,2],[29976,0],[29988,2],[30000,0],[30012,2],[30024,0],[30048,2],[30060,0],[30072,2],[30084,0],[30096,2],[30108,0],[30132,2],[30144,0],[30168,2],[30180,0],[30216,2],[30228,0],[30276,2],[30288,0],[30468,1],[30480,0],[30528,1],[30540,0],[30564,1],[30576,0],[30600,1],[30612,0],[30624,1],[30636,0],[30660,1],[30672,0],[30684,1],[30696,0],[30708,1],[30720,0],[30732,1],[30744,0],[30756,1],[30768,0],[30780,1],[30792,0],[30804,1],[30816,0],[30828,1],[30840,0],[30864,1],[30876,0],[30888,1],[30900,0],[30912,1],[30924,0],[30948,1],[30960,0],[30984,1],[30996,0],[31020,1],[31032,0],[31044,1],[31056,0],[31080,1],[31092,0],[31116,1],[31128,0],[31152,1],[31164,0],[31224,2],[31320,0],[31560,2],[31572,0],[31620,2],[31632,0],[31656,2],[31668,0],[31692,2],[31704,0],[31728,2],[31740,0],[31764,2],[31776,0],[31800,2],[31812,0],[31824,2],[31836,0],[31860,2],[31872,0],[31884,2],[31896,0],[31908,2],[31920,0],[31932,2],[31944,0],[31956,2],[31968,0],[31992,2],[32004,0],[32016,2],[32028,0],[32052,2],[32064,0],[32076,2],[32088,0],[32112,2],[32124,0],[32136,2],[32148,0],[32172,2],[32184,0],[32208,2],[32220,0],[32244,2],[32256,0],[32280,2],[32292,0],[32316,2],[32328,0],[32364,2],[32376,0],[32436,2],[32448,0],[32520,2],[32532,0],[32640,2],[32652,1],[32664,0],[32748,1],[32760,0],[32808,1],[32820,0],[32856,1],[32868,0],[32904,1],[32916,0],[32940,1],[32952,0],[32988,1],[33000,0],[33024,1],[33036,0],[33060,1],[33072,0],[33108,1],[33120,0],[33144,1],[33156,0],[33192,1],[33204,0],[33240,1],[33252,0],[33348,2],[33360,0],[33372,2],[33384,0],[33396,2],[33408,0],[33420,2],[33432,0],[33444,2],[33456,0],[33804,2],[33816,0],[33876,2],[33888,0],[33972,2],[33984,0],[34488,2],[34500,0]]},{"v":2,"trail":0,"skis":false,"kit":0,"keys":[[108,2],[120,0],[480,1],[492,0],[564,1],[576,0],[780,2],[804,0],[816,2],[840,0],[852,2],[876,0],[888,2],[924,0],[936,2],[948,0],[960,2],[984,0],[996,2],[1008,0],[1020,2],[1032,0],[1044,2],[1056,0],[1068,2],[1080,0],[1092,2],[1116,0],[1128,2],[1140,0],[1152,2],[1176,0],[1200,2],[1212,0],[1344,2],[1356,0],[1572,1],[1596,0],[1632,1],[1644,0],[1968,2],[1980,0],[2016,2],[2028,0],[2088,1],[2112,0],[2208,2],[2220,0],[2256,2],[2268,0],[2328,2],[2340,0],[2448,2],[2460,0],[2484,2],[2496,0],[2520,2],[2532,0],[2568,2],[2580,0],[2604,2],[2616,0],[2652,2],[2664,0],[2700,2],[2712,0],[2868,1],[2880,0],[2916,1],[2928,0],[2952,1],[2964,0],[2976,1],[2988,0],[3012,1],[3024,0],[3036,1],[3048,0],[3060,1],[3072,0],[3084,1],[3096,0],[3108,1],[3120,0],[3132,1],[3156,0],[3168,1],[3192,0],[3204,1],[3216,0],[3228,1],[3252,0],[3264,1],[3312,0],[3324,1],[3336,0],[3348,1],[3360,0],[3372,1],[3384,0],[3408,1],[3420,0],[3432,1],[3444,0],[3456,1],[3468,0],[3492,1],[3504,0],[3516,1],[3528,0],[3552,1],[3564,0],[3588,1],[3600,0],[3648,1],[3660,0],[3744,1],[3756,0],[3936,2],[3948,0],[3984,2],[3996,0],[4020,2],[4032,0],[4044,2],[4056,0],[4080,2],[4092,0],[4104,2],[4128,0],[4140,2],[4152,0],[4164,2],[4176,0],[4188,2],[4200,0],[4212,2],[4224,0],[4236,2],[4260,0],[4272,2],[4284,0],[4296,2],[4320,0],[4332,2],[4344,0],[4356,2],[4368,0],[4380,2],[4404,0],[4416,2],[4428,0],[4440,2],[4452,0],[4464,2],[4476,0],[4488,2],[4512,0],[4536,2],[4548,0],[4560,2],[4572,0],[4584,2],[4596,0],[4608,2],[4620,0],[4632,2],[4644,0],[4668,2],[4680,0],[4716,2],[4728,0],[4776,2],[4788,0],[4848,2],[4860,0],[4908,1],[4920,0],[4992,1],[5004,0],[5052,1],[5064,0],[5088,1],[5100,0],[5124,1],[5136,0],[5148,1],[5160,0],[5172,1],[5184,0],[5196,1],[5208,0],[5220,1],[5232,0],[5244,1],[5256,0],[5268,1],[5280,0],[5292,1],[5304,0],[5316,1],[5328,0],[5340,1],[5352,0],[5364,1],[5376,0],[5388,1],[5400,0],[5412,1],[5424,0],[5436,1],[5448,0],[5460,1],[5472,0],[5496,1],[5508,0],[5520,1],[5532,0],[5544,1],[5556,0],[5568,1],[5580,0],[5592,1],[5604,0],[5616,1],[5628,0],[5652,1],[5664,0],[5676,1],[5688,0],[5712,1],[5724,0],[5772,1],[5784,0],[5904,2],[5916,0],[5952,2],[5964,0],[5976,2],[5988,0],[6000,2],[6012,0],[6024,2],[6036,0],[6048,2],[6060,0],[6072,2],[6096,0],[6108,2],[6120,0],[6132,2],[6156,0],[6168,2],[6180,0],[6192,2],[6216,0],[6228,2],[6240,0],[6252,2],[6264,0],[6276,2],[6300,0],[6312,2],[6324,0],[6348,2],[6360,0],[6372,2],[6384,0],[6396,2],[6408,0],[6420,2],[6432,0],[6504,1],[6516,0],[6552,2],[6564,0],[6612,2],[6624,0],[6768,1],[6780,0],[6816,1],[6828,0],[6840,1],[6852,0],[6876,1],[6888,0],[6900,1],[6924,0],[6936,1],[6948,0],[6960,1],[6972,0],[6984,1],[6996,0],[7008,1],[7032,0],[7044,1],[7056,0],[7068,1],[7080,0],[7092,1],[7104,0],[7116,1],[7128,0],[7140,1],[7152,0],[7164,1],[7176,0],[7200,1],[7212,0],[7224,1],[7236,0],[7248,1],[7260,0],[7284,1],[7296,0],[7308,1],[7320,0],[7344,1],[7356,0],[7368,1],[7380,0],[7404,1],[7416,0],[7440,1],[7452,0],[7476,1],[7488,0],[7512,1],[7524,0],[7548,1],[7560,0],[7584,1],[7596,0],[7620,1],[7632,0],[7668,1],[7680,0],[7884,2],[7896,0],[7944,2],[7956,0],[7992,2],[8004,0],[8016,2],[8028,0],[8052,2],[8064,0],[8076,2],[8088,0],[8100,2],[8112,0],[8124,2],[8136,0],[8148,2],[8160,0],[8172,2],[8184,0],[8208,2],[8220,0],[8232,2],[8244,0],[8256,2],[8268,0],[8280,2],[8292,0],[8304,2],[8316,0],[8328,2],[8340,0],[8364,2],[8376,0],[8388,2],[8400,0],[8424,2],[8436,0],[8460,2],[8472,0],[8484,2],[8496,0],[8508,2],[8520,0],[8544,2],[8556,0],[8592,2],[8604,0],[8616,2],[8628,0],[8640,2],[8664,0],[8700,2],[8712,0],[8748,2],[8760,0],[8928,1],[8940,0],[8988,1],[9000,0],[9024,1],[9036,0],[9048,1],[9060,0],[9072,1],[9084,0],[9096,1],[9108,0],[9120,1],[9132,0],[9144,1],[9156,0],[9168,1],[9192,0],[9204,1],[9216,0],[9228,1],[9252,0],[9264,1],[9276,0],[9288,1],[9312,0],[9324,1],[9336,0],[9348,1],[9360,0],[9372,1],[9384,0],[9396,1],[9408,0],[9420,1],[9432,0],[9444,1],[9468,0],[9480,1],[9492,0],[9504,1],[9516,0],[9528,1],[9540,0],[9552,1],[9564,0],[9588,1],[9600,0],[9624,1],[9636,0],[9660,1],[9672,0],[9708,1],[9720,0],[9756,1],[9768,0],[9828,1],[9840,0],[9912,2],[9924,0],[9960,2],[9972,0],[9996,2],[10008,0],[10020,2],[10032,0],[10044,2],[10056,0],[10068,2],[10092,0],[10104,2],[10128,0],[10140,2],[10164,0],[10176,2],[10188,0],[10200,2],[10224,0],[10236,2],[10248,0],[10260,2],[10272,0],[10284,2],[10296,0],[10308,2],[10332,0],[10356,2],[10368,0],[10392,2],[10416,0],[10464,1],[10548,0],[10608,1],[10620,0],[10668,1],[10680,0],[10704,1],[10716,0],[10728,1],[10740,0],[10764,1],[10788,0],[10800,1],[10812,0],[10824,1],[10848,0],[10860,1],[10896,0],[10908,1],[10932,0],[10944,1],[10968,0],[10980,1],[11004,0],[11016,1],[11028,0],[11040,1],[11052,0],[11064,1],[11076,0],[11088,1],[11100,0],[11112,1],[11124,0],[11136,1],[11148,0],[11160,1],[11172,0],[11184,1],[11196,0],[11220,1],[11232,0],[11256,1],[11268,0],[11340,1],[11352,2],[11364,0],[11436,2],[11448,0],[11484,2],[11496,0],[11520,2],[11532,0],[11544,2],[11556,0],[11568,2],[11580,0],[11592,2],[11604,0],[11616,2],[11628,0],[11640,2],[11652,0],[11664,2],[11676,0],[11688,2],[11712,0],[11724,2],[11736,0],[11748,2],[11760,0],[11772,2],[11796,0],[11808,2],[11832,0],[11844,2],[11856,0],[11868,2],[11892,0],[11904,2],[11916,0],[11928,2],[11940,0],[11952,2],[11964,0],[11976,2],[11988,0],[12000,2],[12012,0],[12024,2],[12036,0],[12048,2],[12060,0],[12072,2],[12084,0],[12096,2],[12108,0],[12132,2],[12144,0],[12168,2],[12192,0],[12276,1],[12372,0],[12432,2],[12444,0],[12696,1],[12708,0],[12768,1],[12780,0],[12816,1],[12828,0],[12864,1],[12876,0],[12888,1],[12900,0],[12924,1],[12936,0],[12960,1],[12972,0],[12996,1],[13008,0],[13020,1],[13032,0],[13044,1],[13056,0],[13080,1],[13092,0],[13104,1],[13116,0],[13140,1],[13152,0],[13164,1],[13176,0],[13188,1],[13200,0],[13224,1],[13236,0],[13248,1],[13260,0],[13284,1],[13296,0],[13308,1],[13320,0],[13344,1],[13356,0],[13392,1],[13404,0],[13428,1],[13440,0],[13476,1],[13488,0],[13524,1],[13536,0],[13572,1],[13584,0],[13620,1],[13632,0],[13680,1],[13692,0],[13740,1],[13752,0],[13812,1],[13824,0],[13872,1],[13884,0],[13932,1],[13944,0],[13992,1],[14004,0],[14040,1],[14052,0],[14076,1],[14088,0],[14124,1],[14136,0],[14172,1],[14184,0],[14220,1],[14232,0],[14268,1],[14280,0],[14352,1],[14364,0],[14628,2],[14640,0],[14676,2],[14688,0],[14724,2],[14736,0],[14772,2],[14784,0],[14808,2],[14820,0],[14844,2],[14856,0],[14868,2],[14880,0],[14904,2],[14916,0],[14928,2],[14940,0],[14964,2],[14976,0],[14988,2],[15000,0],[15024,2],[15036,0],[15060,2],[15072,0],[15108,2],[15120,0],[15156,2],[15168,0],[15192,2],[15204,0],[15228,2],[15240,0],[15276,2],[15288,0],[15336,2],[15348,0],[15396,2],[15408,0],[15432,2],[15444,0],[15480,2],[15492,0],[15528,2],[15540,0],[15576,2],[15588,0],[15612,2],[15624,0],[15648,2],[15660,0],[15696,2],[15708,0],[15720,2],[15732,0],[15756,2],[15768,0],[15792,2],[15804,0],[15828,2],[15840,0],[15864,2],[15876,0],[15900,2],[15912,0],[15924,2],[15936,0],[15960,2],[15972,0],[15996,2],[16008,0],[16032,2],[16044,0],[16080,2],[16092,0],[16116,2],[16128,0],[16164,2],[16176,0],[16200,2],[16212,0],[16224,2],[16260,0],[16452,2],[16464,0],[16560,2],[16572,0],[16680,2],[16692,0],[16764,1],[16776,0],[16860,1],[16872,0],[16896,1],[16908,0],[16932,1],[16944,0],[16968,1],[16980,0],[17004,1],[17016,0],[17028,1],[17040,0],[17064,1],[17076,0],[17088,1],[17100,0],[17124,1],[17136,0],[17148,1],[17160,0],[17184,1],[17196,0],[17208,1],[17220,0],[17232,1],[17244,0],[17268,1],[17280,0],[17292,1],[17304,0],[17316,1],[17328,0],[17352,1],[17364,0],[17376,1],[17388,0],[17400,1],[17412,0],[17436,1],[17448,0],[17460,1],[17472,0],[17496,1],[17508,0],[17532,1],[17544,0],[17568,1],[17580,0],[17616,1],[17628,0],[17664,1],[17676,0],[17724,1],[17736,0],[17940,2],[17952,0],[18000,2],[18012,0],[18024,2],[18036,0],[18060,2],[18072,0],[18084,2],[18096,0],[18108,2],[18120,0],[18132,2],[18144,0],[18156,2],[18168,0],[18180,2],[18192,0],[18204,2],[18228,0],[18240,2],[18252,0],[18264,2],[18276,0],[18288,2],[18300,0],[18312,2],[18324,0],[18336,2],[18348,0],[18360,2],[18384,0],[18396,2],[18408,0],[18432,2],[18444,0],[18456,2],[18468,0],[18480,2],[18492,0],[18504,2],[18516,0],[18540,2],[18552,0],[18564,2],[18576,0],[18612,2],[18624,0],[18660,2],[18672,0],[18696,2],[18708,0],[18768,2],[18780,0],[18864,1],[18876,0],[18960,1],[18972,0],[19008,1],[19020,0],[19032,1],[19044,0],[19056,1],[19068,0],[19080,1],[19092,0],[19104,1],[19116,0],[19128,1],[19140,0],[19152,1],[19176,0],[19188,1],[19200,0],[19212,1],[19224,0],[19236,1],[19260,0],[19272,1],[19284,0],[19296,1],[19320,0],[19332,1],[19344,0],[19356,1],[19368,0],[19392,1],[19404,0],[19416,1],[19428,0],[19440,1],[19452,0],[19464,1],[19476,0],[19500,1],[19512,0],[19524,1],[19536,0],[19560,1],[19572,0],[19596,1],[19608,0],[19692,2],[19896,0],[19932,2],[19944,0],[19956,2],[19968,0],[19992,2],[20004,0],[20016,2],[20028,0],[20040,2],[20052,0],[20064,2],[20088,0],[20100,2],[20112,0],[20124,2],[20136,0],[20148,2],[20172,0],[20184,2],[20196,0],[20208,2],[20220,0],[20232,2],[20244,0],[20256,2],[20268,0],[20280,2],[20304,0],[20328,2],[20340,0],[20352,2],[20364,0],[20388,2],[20400,0],[20424,2],[20436,0],[20460,2],[20472,0],[20508,2],[20520,0],[20568,2],[20580,0],[20640,2],[20652,0],[20760,2],[20772,0],[20808,1],[20820,0],[20880,1],[20892,0],[20928,1],[20940,0],[20964,1],[20976,0],[21000,1],[21012,0],[21024,1],[21036,0],[21048,1],[21060,0],[21072,1],[21252,0],[21264,1],[21276,0],[21288,1],[21300,0],[21312,1],[21324,0],[21348,1],[21360,0],[21372,1],[21384,0],[21396,1],[21408,0],[21420,1],[21432,0],[21444,1],[21456,0],[21468,1],[21480,0],[21492,1],[21504,0],[21528,1],[21540,0],[21552,1],[21564,0],[21588,1],[21600,0],[21624,1],[21636,0],[21648,1],[21660,0],[21684,1],[21696,0],[21720,1],[21732,0],[21756,1],[21768,0],[21804,1],[21816,0],[21852,1],[21864,0],[21900,1],[21912,0],[21948,1],[21960,0],[21996,1],[22008,0],[22068,1],[22080,0],[22128,1],[22140,0],[22188,2],[22200,0],[22248,2],[22260,0],[22284,2],[22296,0],[22308,2],[22320,0],[22332,2],[22344,0],[22356,2],[22368,0],[22380,2],[22404,0],[22416,2],[22428,0],[22440,2],[22464,0],[22476,2],[22500,0],[22512,2],[22524,0],[22536,2],[22548,0],[22560,2],[22572,0],[22584,2],[22596,0],[22620,2],[22632,0],[22644,2],[22656,0],[22692,2],[22704,0],[22812,1],[22824,0],[22848,1],[22860,0],[22872,1],[22884,0],[22896,1],[22908,0],[22920,1],[22944,0],[22956,1],[22968,0],[22980,1],[23004,0],[23016,1],[23040,0],[23052,1],[23088,0],[23100,1],[23112,0],[23124,1],[23148,0],[23172,1],[23184,0],[23196,1],[23208,0],[23220,1],[23232,0],[23388,2],[23400,0],[23424,2],[23436,0],[23460,2],[23472,0],[23496,2],[23508,0],[23520,2],[23532,0],[23556,2],[23568,0],[23592,2],[23604,0],[23640,2],[23652,0],[23784,1],[23796,0],[23820,1],[23832,0],[23844,1],[23868,0],[23880,1],[23892,0],[23904,1],[23916,0],[23928,1],[23964,0],[23976,1],[24000,0],[24012,1],[24036,0],[24048,1],[24072,0],[24084,1],[24108,0],[24120,1],[24144,0],[24156,1],[24168,0],[24180,1],[24192,0],[24216,1],[24228,0],[24252,1],[24264,0],[24384,2],[24396,0],[24408,2],[24420,0],[24432,2],[24444,0],[24456,2],[24492,0],[24504,2],[24528,0],[24540,2],[24564,0],[24576,2],[24600,0],[24612,2],[24624,0],[24636,2],[24660,0],[24672,2],[24684,0],[24708,2],[24720,0],[24732,2],[24744,0],[24768,2],[24780,0],[24804,2],[24816,0],[24852,2],[24864,0],[24900,2],[24912,0],[24948,2],[24960,0],[24996,2],[25008,0],[25092,2],[25104,0],[25236,2],[25248,0],[25272,2],[25284,0],[25320,2],[25332,0],[25512,1],[25524,0],[25536,1],[25668,0],[25776,1],[25788,0],[25872,1],[25884,0],[25908,1],[25920,0],[25944,1],[25956,0],[25992,1],[26004,0],[26016,1],[26028,0],[26064,1],[26076,0],[26100,1],[26112,0],[26184,1],[26196,0],[26280,2],[26292,0],[26376,2],[26388,0],[26436,2],[26448,0],[26484,2],[26496,0],[26532,2],[26544,0],[26580,2],[26592,0],[26604,2],[26616,0],[26640,2],[26652,0],[26676,2],[26832,0],[26844,2],[26856,0],[26880,2],[26892,0],[26916,2],[26928,0],[26940,2],[26952,0],[26976,2],[26988,0],[27024,2],[27036,0],[27084,2],[27096,0],[27144,2],[27156,0],[27204,2],[27216,0],[27372,1],[27384,0],[27396,1],[27408,0],[27432,1],[27456,0],[27468,1],[27504,0],[27516,1],[27576,0],[27588,1],[27648,0],[27660,1],[27696,0],[27708,1],[27732,0],[27744,1],[27768,0],[27780,1],[27804,0],[27816,1],[27840,0],[27852,1],[27864,0],[27876,1],[27888,0],[27900,1],[27924,0],[27948,1],[27960,0],[27972,1],[27984,0],[27996,1],[28008,0],[28020,1],[28032,0],[28044,1],[28056,0],[28080,1],[28092,0],[28212,2],[28224,0],[28248,2],[28260,0],[28284,2],[28296,0],[28308,2],[28320,0],[28344,2],[28356,0],[28368,2],[28380,0],[28392,2],[28404,0],[28416,2],[28440,0],[28452,2],[28476,0],[28488,2],[28512,0],[28524,2],[28536,0],[28548,2],[28560,0],[28572,2],[28596,0],[28608,2],[28620,0],[28632,2],[28644,0],[28656,2],[28680,0],[28704,2],[28716,0],[28728,2],[28740,0],[28752,2],[28764,0],[28776,2],[28788,0],[28800,2],[28812,0],[28836,2],[28848,0],[28872,2],[28884,0],[28908,2],[28920,0],[28956,2],[28968,0],[29028,2],[29040,0],[29136,1],[29148,0],[29196,1],[29208,0],[29232,1],[29244,0],[29268,1],[29280,0],[29304,1],[29316,0],[29328,1],[29340,0],[29364,1],[29376,0],[29388,1],[29400,0],[29412,1],[29424,0],[29436,1],[29448,0],[29460,1],[29472,0],[29484,1],[29508,0],[29532,1],[29556,0],[29580,1],[29592,0],[29604,1],[29616,0],[29628,1],[29640,0],[29664,1],[29676,0],[29688,1],[29700,0],[29724,1],[29736,0],[29760,1],[29772,0],[29784,1],[29796,0],[29820,1],[29832,0],[29856,1],[29868,0],[29976,2],[30024,0],[30264,2],[30276,0],[30312,2],[30324,0],[30360,2],[30372,0],[30396,2],[30408,0],[30420,2],[30432,0],[30456,2],[30468,0],[30480,2],[30492,0],[30516,2],[30528,0],[30540,2],[30552,0],[30564,2],[30576,0],[30588,2],[30600,0],[30612,2],[30624,0],[30648,2],[30660,0],[30672,2],[30684,0],[30696,2],[30708,0],[30720,2],[30732,0],[30756,2],[30768,0],[30780,2],[30792,0],[30804,2],[30816,0],[30828,2],[30840,0],[30864,2],[30876,0],[30900,2],[30912,0],[30936,2],[30948,0],[30972,2],[30984,0],[31008,2],[31020,0],[31044,2],[31056,0],[31092,2],[31104,0],[31164,2],[31176,0],[31236,2],[31248,0],[31452,1],[31464,0],[31500,1],[31512,0],[31548,1],[31560,0],[31596,1],[31608,0],[31632,1],[31644,0],[31668,1],[31680,0],[31704,1],[31716,0],[31740,1],[31752,0],[31788,1],[31800,0],[31824,1],[31836,0],[31860,1],[31872,0],[31896,1],[31908,0],[31956,1],[31968,0],[32004,2],[32040,0],[32052,2],[32076,0],[32100,2],[32112,0],[32136,2],[32148,0],[32508,2],[32520,0],[32580,2],[32592,0],[32664,2],[32676,0],[32808,2],[32820,0]]}],[{"v":2,"trail":1,"skis":true,"kit":0,"keys":[[168,2],[180,0],[432,1],[444,0],[540,1],[552,0],[624,2],[636,0],[708,2],[720,0],[756,2],[768,0],[792,2],[804,0],[816,2],[828,0],[852,2],[864,0],[888,2],[900,0],[912,2],[924,0],[948,2],[960,0],[984,2],[996,0],[1008,2],[1020,0],[1032,2],[1044,0],[1056,2],[1068,0],[1080,2],[1092,0],[1104,2],[1116,0],[1140,2],[1152,0],[1188,2],[1200,0],[1260,2],[1272,0],[1356,2],[1368,0],[1488,1],[1500,0],[1548,1],[1560,0],[1584,1],[1596,0],[1608,1],[1620,0],[1632,1],[1644,0],[1656,1],[1668,0],[1680,1],[1692,0],[1704,1],[1716,0],[1728,1],[1740,0],[1752,1],[1764,0],[1776,1],[1788,0],[1800,1],[1824,0],[1836,1],[1848,0],[1872,1],[1884,0],[1896,1],[1908,0],[1920,1],[1932,0],[1944,1],[1956,0],[1980,1],[1992,0],[2004,1],[2016,0],[2028,1],[2040,0],[2064,1],[2076,0],[2088,1],[2100,0],[2124,1],[2136,0],[2160,1],[2172,0],[2208,1],[2220,0],[2340,2],[2352,0],[2388,2],[2400,0],[2424,2],[2436,0],[2460,2],[2472,0],[2496,2],[2508,0],[2520,2],[2532,0],[2568,2],[2580,0],[2628,2],[2640,0],[2700,2],[2712,0],[3048,2],[3060,0],[3132,2],[3144,0],[3312,1],[3324,0],[3372,1],[3384,0],[3420,1],[3432,0],[3468,1],[3480,0],[3504,1],[3516,0],[3540,1],[3552,0],[3576,1],[3588,0],[3612,1],[3624,0],[3648,1],[3660,0],[3684,1],[3696,0],[3720,1],[3732,0],[3756,1],[3768,0],[3792,1],[3804,0],[3828,1],[3840,0],[3876,1],[3888,0],[3912,1],[3924,0],[3948,1],[3960,0],[3984,1],[3996,0],[4020,1],[4032,0],[4056,1],[4068,0],[4104,1],[4116,0],[4140,1],[4152,0],[4188,1],[4200,0],[4236,1],[4248,0],[4296,1],[4308,0],[4392,1],[4404,0],[4440,2],[4560,0],[4704,2],[4716,0],[4764,2],[4776,0],[4788,2],[4800,0],[4824,2],[4836,0],[4848,2],[4872,0],[4884,2],[4908,0],[4920,2],[4944,0],[4956,2],[4992,0],[5004,2],[5028,0],[5040,2],[5064,0],[5076,2],[5100,0],[5112,2],[5136,0],[5148,2],[5172,0],[5184,2],[5196,0],[5208,2],[5220,0],[5232,2],[5244,0],[5256,2],[5280,0],[5304,2],[5316,0],[5328,2],[5340,0],[5388,2],[5400,0],[5448,2],[5460,0],[5520,2],[5532,0],[5628,1],[5640,0],[5688,1],[5700,0],[5724,1],[5736,0],[5748,1],[5760,0],[5784,1],[5796,0],[5808,1],[5820,0],[5832,1],[5844,0],[5856,1],[5868,0],[5880,1],[5892,0],[5904,1],[5916,0],[5928,1],[5940,0],[5976,1],[5988,0],[6000,1],[6012,0],[6024,1],[6036,0],[6048,1],[6060,0],[6072,1],[6084,0],[6096,1],[6108,0],[6120,1],[6132,0],[6144,1],[6156,0],[6168,1],[6180,0],[6192,1],[6204,0],[6216,1],[6228,0],[6252,1],[6264,0],[6288,1],[6300,0],[6324,1],[6336,0],[6396,1],[6408,2],[6420,0],[6528,2],[6540,0],[6576,2],[6588,0],[6612,2],[6624,0],[6636,2],[6648,0],[6672,2],[6684,0],[6696,2],[6708,0],[6720,2],[6732,0],[6744,2],[6756,0],[6768,2],[6780,0],[6792,2],[6804,0],[6816,2],[6828,0],[6840,2],[6852,0],[6864,2],[6876,0],[6888,2],[6900,0],[6912,2],[6936,0],[6948,2],[6960,0],[6972,2],[6984,0],[7008,2],[7020,0],[7032,2],[7044,0],[7056,2],[7068,0],[7080,2],[7092,0],[7104,2],[7116,0],[7140,2],[7152,0],[7176,2],[7188,0],[7212,2],[7224,0],[7248,2],[7260,0],[7296,2],[7308,0],[7356,2],[7368,0],[7440,2],[7452,0],[7608,1],[7620,0],[7656,1],[7668,0],[7680,1],[7692,0],[7716,1],[7728,0],[7740,1],[7752,0],[7764,1],[7776,0],[7788,1],[7800,0],[7812,1],[7824,0],[7836,1],[7848,0],[7860,1],[7884,0],[7896,1],[7908,0],[7920,1],[7944,0],[7956,1],[7968,0],[7980,1],[7992,0],[8004,1],[8028,0],[8040,1],[8052,0],[8064,1],[8076,0],[8100,1],[8112,0],[8136,1],[8148,0],[8172,1],[8184,0],[8328,2],[8340,0],[8364,2],[8376,0],[8388,2],[8400,0],[8412,2],[8424,0],[8436,2],[8460,0],[8472,2],[8484,0],[8496,2],[8520,0],[8532,2],[8544,0],[8556,2],[8568,0],[8580,2],[8592,0],[8616,2],[8628,0],[8640,2],[8652,0],[8664,2],[8688,0],[8700,2],[8712,0],[8724,2],[8736,0],[8760,2],[8772,0],[8784,2],[8796,0],[8820,2],[8832,0],[8856,2],[8868,0],[8916,2],[8928,0],[9036,1],[9048,0],[9084,1],[9096,0],[9120,1],[9132,0],[9144,1],[9156,0],[9168,1],[9180,0],[9192,1],[9204,0],[9216,1],[9228,0],[9240,1],[9252,0],[9264,1],[9276,0],[9288,1],[9312,0],[9324,1],[9336,0],[9348,1],[9360,0],[9372,1],[9396,0],[9408,1],[9420,0],[9432,1],[9444,0],[9456,1],[9468,0],[9480,1],[9492,0],[9504,1],[9516,0],[9540,1],[9552,0],[9564,1],[9576,0],[9600,1],[9612,0],[9624,1],[9636,0],[9660,1],[9672,0],[9696,1],[9708,0],[9732,1],[9744,0],[9876,2],[9888,0],[9912,2],[9924,0],[9948,2],[9960,0],[9972,2],[9984,0],[9996,2],[10008,0],[10020,2],[10032,0],[10044,2],[10056,0],[10068,2],[10080,0],[10092,2],[10116,0],[10128,2],[10140,0],[10152,2],[10176,0],[10188,2],[10200,0],[10212,2],[10224,0],[10236,2],[10248,0],[10260,2],[10272,0],[10284,2],[10296,0],[10308,2],[10320,0],[10332,2],[10344,0],[10356,2],[10368,0],[10392,2],[10404,0],[10488,1],[10548,0],[10704,1],[10716,0],[10752,1],[10764,0],[10800,1],[10812,0],[10836,1],[10848,0],[10860,1],[10872,0],[10884,1],[10896,0],[10908,1],[10920,0],[10932,1],[10944,0],[10956,1],[10968,0],[10980,1],[10992,0],[11004,1],[11016,0],[11028,1],[11052,0],[11064,1],[11076,0],[11088,1],[11100,0],[11112,1],[11124,0],[11136,1],[11148,0],[11160,1],[11172,0],[11196,1],[11208,0],[11220,1],[11232,0],[11256,1],[11268,0],[11280,1],[11292,0],[11316,1],[11328,0],[11352,1],[11364,0],[11400,1],[11412,0],[11460,1],[11472,0],[11592,2],[11604,0],[11652,2],[11664,0],[11700,2],[11712,0],[11724,2],[11736,0],[11760,2],[11772,0],[11784,2],[11796,0],[11808,2],[11820,0],[11832,2],[11844,0],[11856,2],[11868,0],[11880,2],[11892,0],[11904,2],[11928,0],[11940,2],[11952,0],[11964,2],[11988,0],[12000,2],[12012,0],[12024,2],[12048,0],[12060,2],[12072,0],[12084,2],[12096,0],[12108,2],[12132,0],[12144,2],[12156,0],[12216,1],[12336,0],[12360,2],[12372,0],[12396,2],[12408,0],[12432,2],[12444,0],[12468,2],[12480,0],[12540,2],[12552,0],[12684,1],[12696,0],[12732,1],[12744,0],[12756,1],[12768,0],[12792,1],[12816,0],[12828,1],[12840,0],[12852,1],[12864,0],[12876,1],[12900,0],[12912,1],[12936,0],[12948,1],[12972,0],[12984,1],[13020,0],[13032,1],[13056,0],[13068,1],[13080,0],[13092,1],[13104,0],[13116,1],[13128,0],[13140,1],[13152,0],[13164,1],[13176,0],[13188,1],[13200,0],[13224,1],[13236,0],[13248,1],[13260,0],[13284,1],[13296,0],[13344,1],[13356,0],[13416,2],[13428,0],[13476,2],[13488,1],[13500,0],[13536,1],[13548,0],[13572,1],[13584,0],[13608,1],[13620,0],[13632,1],[13644,0],[13656,1],[13668,0],[13680,1],[13692,0],[13704,1],[13716,0],[13728,1],[13740,0],[13752,1],[13764,0],[13788,1],[13800,0],[13812,1],[13824,0],[13836,1],[13860,0],[13872,1],[13884,0],[13896,1],[13908,0],[13920,1],[13944,0],[13956,1],[13968,0],[13980,1],[13992,0],[14016,1],[14028,0],[14040,1],[14052,0],[14064,1],[14076,0],[14100,1],[14112,0],[14124,1],[14136,0],[14160,1],[14172,0],[14184,1],[14196,0],[14220,1],[14232,0],[14256,1],[14268,0],[14304,1],[14316,0],[14376,1],[14388,0],[14508,2],[14520,0],[14568,2],[14580,0],[14604,2],[14616,0],[14640,2],[14652,0],[14664,2],[14676,0],[14688,2],[14700,0],[14712,2],[14724,0],[14736,2],[14748,0],[14796,2],[14808,0],[14820,2],[14832,0],[14844,2],[14868,0],[14880,2],[14892,0],[14904,2],[14928,0],[14940,2],[14952,0],[14964,2],[14976,0],[14988,2],[15000,0],[15012,2],[15024,0],[15036,2],[15048,0],[15060,2],[15084,0],[15108,2],[15120,0],[15132,2],[15144,0],[15168,2],[15180,0],[15192,2],[15204,0],[15228,2],[15240,0],[15264,2],[15276,0],[15312,2],[15324,0],[15360,2],[15372,0],[15420,2],[15432,0],[15552,1],[15564,0],[15684,1],[15696,0],[15804,1],[15816,0],[15876,1],[15888,0],[15912,1],[15924,0],[15948,1],[15960,0],[15984,1],[15996,0],[16008,1],[16020,0],[16032,1],[16044,0],[16056,1],[16068,0],[16080,1],[16104,0],[16116,1],[16128,0],[16140,1],[16152,0],[16164,1],[16176,0],[16188,1],[16200,0],[16212,1],[16224,0],[16236,1],[16248,0],[16272,1],[16284,0],[16332,1],[16344,0],[16512,2],[16524,0],[16572,2],[16584,0],[16620,2],[16632,0],[16656,2],[16668,0],[16692,2],[16704,0],[16728,2],[16740,0],[16764,2],[16776,0],[16800,2],[16812,0],[16836,2],[16848,0],[16884,2],[16896,0],[17124,1],[17136,0],[17184,1],[17196,0],[17232,1],[17244,0],[17280,1],[17292,0],[17328,1],[17340,0],[17376,1],[17388,0],[17436,1],[17448,0],[17496,1],[17508,0],[17532,1],[17544,0],[17580,1],[17592,0],[17616,1],[17628,0],[17664,1],[17676,0],[17700,1],[17712,0],[17748,1],[17760,0],[17784,1],[17796,0],[17820,1],[17832,0],[17844,1],[17856,0],[17868,1],[17880,0],[17904,1],[17916,0],[17928,1],[17940,0],[17952,1],[17964,0],[17988,1],[18000,0],[18012,1],[18024,0],[18048,1],[18060,0],[18072,1],[18084,0],[18120,1],[18132,0],[18156,1],[18168,0],[18204,1],[18216,0],[18264,1],[18276,0],[18420,2],[18432,0],[18468,2],[18480,0],[18504,2],[18516,0],[18540,2],[18552,0],[18564,2],[18576,0],[18588,2],[18600,0],[18612,2],[18624,0],[18636,2],[18648,0],[18660,2],[18672,0],[18684,2],[18696,0],[18708,2],[18720,0],[18732,2],[18744,0],[18756,2],[18780,0],[18792,2],[18804,0],[18816,2],[18828,0],[18840,2],[18852,0],[18864,2],[18876,0],[18888,2],[18900,0],[18912,2],[18924,0],[18936,2],[18948,0],[18960,2],[18972,0],[18984,2],[18996,0],[19008,2],[19032,0],[19044,2],[19080,0],[19140,1],[19200,0],[19260,2],[19272,1],[19284,0],[19404,1],[19416,0],[19440,1],[19452,0],[19476,1],[19488,0],[19500,1],[19512,0],[19524,1],[19536,0],[19548,1],[19572,0],[19584,1],[19596,0],[19608,1],[19632,0],[19644,1],[19656,0],[19668,1],[19692,0],[19704,1],[19716,0],[19728,1],[19752,0],[19764,1],[19776,0],[19788,1],[19800,0],[19812,1],[19824,0],[19848,1],[19860,0],[19884,1],[19896,0],[19920,1],[19932,0],[19968,1],[19980,0],[20016,1],[20028,0],[20112,1],[20124,2],[20136,0],[20220,2],[20232,0],[20268,2],[20280,0],[20316,2],[20328,0],[20340,2],[20352,0],[20376,2],[20388,0],[20412,2],[20424,0],[20436,2],[20448,0],[20460,2],[20472,0],[20484,2],[20496,0],[20508,2],[20604,0],[20616,2],[20628,0],[20664,2],[20676,0],[20688,2],[20700,0],[20712,2],[20724,0],[20748,2],[20760,0],[20784,2],[20796,0],[20820,2],[20832,0],[20856,2],[20868,0],[20904,2],[20916,0],[21108,1],[21120,0],[21156,1],[21168,0],[21192,1],[21204,0],[21228,1],[21240,0],[21252,1],[21264,0],[21276,1],[21288,0],[21300,1],[21312,0],[21324,1],[21336,0],[21348,1],[21360,0],[21372,1],[21384,0],[21396,1],[21408,0],[21420,1],[21444,0],[21456,1],[21468,0],[21480,1],[21492,0],[21504,1],[21516,0],[21528,1],[21540,0],[21552,1],[21576,0],[21588,1],[21600,0],[21612,1],[21636,0],[21648,1],[21660,0],[21672,1],[21696,0],[21708,1],[21732,0],[21744,1],[21756,0],[21768,1],[21780,0],[21792,1],[21816,0],[21828,1],[21840,0],[21852,1],[21864,0],[21888,1],[21900,0],[21912,1],[21924,0],[21948,1],[21960,0],[21984,1],[21996,0],[22044,1],[22056,0],[22104,2],[22116,0],[22152,2],[22164,0],[22176,2],[22188,0],[22212,2],[22224,0],[22236,2],[22248,0],[22272,2],[22284,0],[22296,2],[22308,0],[22332,2],[22344,0],[22356,2],[22368,0],[22392,2],[22404,0],[22428,2],[22440,0],[22452,2],[22464,0],[22476,2],[22488,0],[22500,2],[22512,0],[22536,2],[22548,0],[22560,2],[22572,0],[22584,2],[22596,0],[22608,2],[22620,0],[22644,2],[22656,0],[22680,2],[22692,0],[22704,2],[22716,0],[22740,2],[22752,0],[22776,2],[22788,0],[22824,2],[22836,0],[22896,2],[22908,0],[22980,2],[22992,0],[23088,2],[23100,0],[23172,1],[23184,0],[23280,1],[23292,0],[23352,1],[23364,0],[23412,1],[23424,0],[23448,1],[23460,0],[23496,1],[23508,0],[23532,1],[23544,0],[23568,1],[23580,0],[23604,1],[23616,0],[23652,1],[23664,0],[23676,1],[23688,0],[23712,1],[23724,0],[23760,1],[23832,0],[23892,1],[23904,0],[23928,1],[23940,0],[23976,1],[23988,0],[24024,1],[24036,0],[24072,1],[24084,0],[24132,1],[24144,0],[24180,1],[24192,0],[24228,1],[24240,0],[24276,1],[24288,0],[24336,1],[24348,0],[24396,1],[24408,0],[24456,1],[24468,0],[24624,2],[24636,0],[24660,2],[24672,0],[24684,2],[24708,0],[24720,2],[24744,0],[24756,2],[24804,0],[24816,2],[24852,0],[24864,2],[24900,0],[24912,2],[24936,0],[24948,2],[24984,0],[24996,2],[25008,0],[25020,2],[25044,0],[25056,2],[25068,0],[25080,2],[25092,0],[25104,2],[25116,0],[25128,2],[25140,0],[25164,2],[25176,0],[25188,2],[25200,0],[25224,2],[25236,0],[25248,2],[25260,0],[25284,2],[25296,0],[25308,2],[25320,0],[25344,2],[25356,0],[25380,2],[25392,0],[25428,2],[25440,0],[25488,2],[25500,0],[25620,1],[25740,0],[25752,1],[25764,0],[25788,1],[25800,0],[25824,1],[25836,0],[25848,1],[25860,0],[25872,1],[25884,0],[25896,1],[25908,0],[25920,1],[25932,0],[25944,1],[25956,0],[25968,1],[25980,0],[25992,1],[26004,0],[26016,1],[26028,0],[26040,1],[26052,0],[26064,1],[26076,0],[26088,1],[26100,0],[26112,1],[26124,0],[26136,1],[26148,0],[26160,1],[26172,0],[26184,1],[26196,0],[26208,1],[26220,0],[26232,1],[26244,0],[26256,1],[26268,0],[26292,1],[26304,0],[26328,1],[26340,0],[26376,1],[26388,0],[26460,1],[26472,0],[26616,2],[26628,0],[26664,2],[26676,0],[26688,2],[26700,0],[26724,2],[26736,0],[26748,2],[26772,0],[26784,2],[26796,0],[26808,2],[26832,0],[26844,2],[26856,0],[26868,2],[26880,0],[26892,2],[26904,0],[26916,2],[26928,0],[26940,2],[26964,0],[26976,2],[26988,0],[27000,2],[27012,0],[27024,2],[27036,0],[27048,2],[27060,0],[27084,2],[27096,0],[27108,2],[27120,0],[27144,2],[27156,0],[27180,2],[27192,0],[27228,2],[27240,0],[27312,2],[27324,1],[27336,0],[27420,1],[27432,0],[27468,1],[27480,0],[27492,1],[27504,0],[27516,1],[27540,0],[27552,1],[27564,0],[27576,1],[27588,0],[27600,1],[27624,0],[27636,1],[27648,0],[27660,1],[27684,0],[27696,1],[27720,0],[27732,1],[27756,0],[27768,1],[27780,0],[27792,1],[27816,0],[27828,1],[27840,0],[27852,1],[27864,0],[27888,1],[27900,0],[27912,1],[27924,0],[27960,1],[27972,0],[28008,1],[28020,0],[28104,2],[28116,0],[28140,2],[28152,0],[28176,2],[28188,0],[28200,2],[28212,0],[28224,2],[28236,0],[28248,2],[28272,0],[28284,2],[28296,0],[28308,2],[28344,0],[28356,2],[28368,0],[28380,2],[28404,0],[28416,2],[28428,0],[28440,2],[28464,0],[28476,2],[28488,0],[28500,2],[28512,0],[28524,2],[28536,0],[28548,2],[28560,0],[28572,2],[28584,0],[28608,2],[28620,0],[28644,2],[28656,0],[28716,2],[28728,1],[28740,0],[28812,1],[28824,0],[28848,1],[28860,0],[28872,1],[28884,0],[28896,1],[28908,0],[28920,1],[28932,0],[28944,1],[28956,0],[28968,1],[28992,0],[29004,1],[29016,0],[29028,1],[29052,0],[29064,1],[29088,0],[29100,1],[29112,0],[29124,1],[29148,0],[29160,1],[29172,0],[29184,1],[29196,0],[29220,1],[29232,0],[29244,1],[29256,0],[29292,1],[29304,0],[29328,1],[29340,0],[29364,1],[29376,0],[29424,1],[29436,0],[29520,2],[29532,0],[29568,2],[29580,0],[29604,2],[29616,0],[29628,2],[29640,0],[29652,2],[29664,0],[29676,2],[29688,0],[29700,2],[29712,0],[29724,2],[29748,0],[29760,2],[29772,0],[29784,2],[29808,0],[29820,2],[29844,0],[29856,2],[29868,0],[29880,2],[29892,0],[29904,2],[29916,0],[29928,2],[29952,0],[29964,2],[29976,0],[30000,2],[30012,0],[30024,2],[30036,0],[30060,2],[30072,0],[30096,2],[30108,0],[30144,2],[30156,0],[30312,1],[30324,0],[30360,1],[30372,0],[30396,1],[30408,0],[30420,1],[30432,0],[30444,1],[30456,0],[30480,1],[30492,0],[30504,1],[30528,0],[30540,1],[30552,0],[30564,1],[30588,0],[30600,1],[30612,0],[30624,1],[30648,0],[30660,1],[30684,0],[30696,1],[30720,0],[30768,1],[30780,0],[30804,1],[30816,0],[30840,1],[30852,0],[30864,1],[30876,0],[30900,1],[30912,0],[30936,1],[30948,0],[30984,1],[30996,0],[31032,1],[31044,0],[31140,2],[31152,0],[31200,2],[31212,0],[31248,2],[31260,0],[31284,2],[31296,0],[31320,2],[31332,0],[31356,2],[31368,0],[31380,2],[31392,0],[31404,2],[31416,0],[31428,2],[31440,0],[31452,2],[31464,0],[31476,2],[31488,0],[31500,2],[31512,0],[31524,2],[31536,0],[31548,2],[31560,0],[31572,2],[31584,0],[31596,2],[31608,0],[31620,2],[31632,0],[31644,2],[31656,0],[31668,2],[31680,0],[31692,2],[31704,0],[31728,2],[31740,0],[31752,2],[31764,0],[31788,2],[31800,0],[31812,2],[31824,0],[31848,2],[31860,0],[31884,2],[31896,0],[31932,2],[31944,0],[31992,2],[32004,0],[32172,1],[32184,0],[32220,1],[32232,0],[32244,1],[32256,0],[32268,1],[32280,0],[32292,1],[32304,0],[32328,1],[32340,0],[32352,1],[32376,0],[32388,1],[32400,0],[32412,1],[32424,0],[32436,1],[32448,0],[32460,1],[32472,0],[32484,1],[32496,0],[32508,1],[32520,0],[32532,1],[32556,0],[32568,1],[32580,0],[32592,1],[32604,0],[32628,1],[32640,0],[32652,1],[32664,0],[32688,1],[32700,0],[32724,1],[32736,0],[32760,1],[32772,0],[32808,1],[32820,0],[32868,2],[32880,0],[32952,1],[32964,0],[33048,2],[33060,0],[33144,2],[33156,0],[33192,2],[33204,0],[33228,2],[33240,0],[33264,2],[33276,0],[33288,2],[33300,0],[33312,2],[33324,0],[33348,2],[33360,0],[33372,2],[33384,0],[33396,2],[33408,0],[33420,2],[33432,0],[33444,2],[33456,0],[33480,2],[33492,0],[33504,2],[33516,0],[33528,2],[33540,0],[33552,2],[33564,0],[33588,2],[33600,0],[33612,2],[33624,0],[33648,2],[33660,0],[33672,2],[33684,0],[33708,2],[33720,0],[33744,2],[33756,0],[33780,2],[33792,0],[33816,2],[33828,0],[33852,2],[33864,0],[33924,2],[33936,0],[33984,2],[33996,0],[34080,2],[34092,1],[34104,0],[34200,1],[34212,0],[34248,1],[34260,0],[34284,1],[34296,0],[34308,1],[34320,0],[34344,1],[34356,0],[34380,1],[34392,0],[34404,1],[34416,0],[34428,1],[34440,0],[34464,1],[34476,0],[34488,1],[34500,0],[34512,1],[34524,0],[34536,1],[34548,0],[34572,1],[34584,0],[34596,1],[34608,0],[34632,1],[34644,0],[34656,1],[34668,0],[34692,1],[34704,0],[34788,2],[34800,0],[34812,2],[34824,0],[34836,2],[34848,0],[34860,2],[34872,0],[34884,2],[34896,0],[34908,1],[34920,0],[34956,1],[34968,0],[35028,1],[35040,0],[35268,2],[35280,0],[35328,2],[35340,0],[35376,2],[35388,0],[35424,2],[35436,0],[35460,2],[35472,0],[35496,2],[35508,0],[35544,2],[35556,0],[35580,2],[35592,0],[35628,2],[35640,0],[35664,2],[35676,0],[35700,2],[35712,0],[35748,2],[35760,0],[35820,2],[35832,0],[35916,1],[35928,0],[36192,2],[36204,0]]},{"v":2,"trail":1,"skis":false,"kit":0,"keys":[[168,2],[180,0],[444,1],[456,0],[540,1],[552,0],[636,2],[648,0],[708,2],[720,0],[744,2],[756,0],[780,2],[792,0],[816,2],[828,0],[840,2],[852,0],[876,2],[888,0],[900,2],[912,0],[936,2],[948,0],[960,2],[972,0],[996,2],[1008,0],[1020,2],[1032,0],[1044,2],[1068,0],[1092,2],[1104,0],[1116,2],[1128,0],[1152,2],[1164,0],[1200,2],[1212,0],[1272,2],[1284,0],[1356,2],[1368,0],[1488,1],[1500,0],[1548,1],[1560,0],[1584,1],[1596,0],[1608,1],[1620,0],[1632,1],[1644,0],[1656,1],[1680,0],[1692,1],[1704,0],[1716,1],[1728,0],[1740,1],[1752,0],[1764,1],[1788,0],[1800,1],[1812,0],[1824,1],[1836,0],[1848,1],[1860,0],[1872,1],[1884,0],[1896,1],[1908,0],[1920,1],[1932,0],[1944,1],[1956,0],[1968,1],[1980,0],[2004,1],[2016,0],[2028,1],[2040,0],[2052,1],[2064,0],[2076,1],[2088,0],[2112,1],[2124,0],[2136,1],[2148,0],[2184,1],[2196,0],[2256,1],[2268,2],[2280,0],[2364,2],[2376,0],[2400,2],[2412,0],[2436,2],[2448,0],[2472,2],[2484,0],[2496,2],[2508,0],[2520,2],[2532,0],[2544,2],[2568,0],[2580,2],[2616,0],[2628,2],[2700,0],[2712,2],[2772,0],[2784,2],[2832,0],[2844,2],[2880,0],[2892,2],[2928,0],[2940,2],[2952,0],[2964,2],[2988,0],[3000,2],[3012,0],[3024,2],[3036,0],[3048,2],[3060,0],[3072,2],[3084,0],[3108,2],[3120,0],[3144,2],[3156,0],[3180,2],[3192,0],[3372,1],[3384,0],[3444,1],[3456,0],[3504,1],[3516,0],[3540,1],[3552,0],[3588,1],[3600,0],[3624,1],[3636,0],[3648,1],[3660,0],[3684,1],[3696,0],[3720,1],[3732,0],[3744,1],[3756,0],[3768,1],[3780,0],[3792,1],[3804,0],[3828,1],[3840,0],[3852,1],[3864,0],[3876,1],[3888,0],[3900,1],[3912,0],[3936,1],[3948,0],[3960,1],[3972,0],[3996,1],[4008,0],[4152,2],[4164,0],[4200,1],[4212,0],[4248,1],[4260,0],[4308,1],[4320,0],[4356,1],[4368,0],[4428,1],[4440,0],[4620,2],[4632,0],[4644,2],[4656,0],[4680,2],[4704,0],[4728,2],[4740,0],[4752,2],[4764,0],[4800,2],[4812,0],[4908,2],[4920,0],[5052,2],[5064,0],[5136,2],[5148,0],[5184,2],[5196,0],[5232,2],[5244,0],[5400,1],[5412,0],[5436,1],[5448,0],[5460,1],[5472,0],[5484,1],[5496,0],[5508,1],[5520,0],[5532,1],[5544,0],[5556,1],[5580,0],[5592,1],[5616,0],[5628,1],[5640,0],[5652,1],[5664,0],[5688,1],[5700,0],[5712,1],[5724,0],[5736,1],[5760,0],[5772,1],[5784,0],[5796,1],[5808,0],[5820,1],[5844,0],[5856,1],[5868,0],[5880,1],[5892,0],[5904,1],[5916,0],[5928,1],[5940,0],[5964,1],[5976,0],[6000,1],[6012,0],[6036,1],[6048,0],[6204,2],[6216,0],[6252,2],[6264,0],[6288,2],[6300,0],[6312,2],[6324,0],[6336,2],[6348,0],[6360,2],[6372,0],[6384,2],[6396,0],[6408,2],[6420,0],[6432,2],[6444,0],[6456,2],[6468,0],[6480,2],[6492,0],[6504,2],[6516,0],[6528,2],[6540,0],[6552,2],[6576,0],[6588,2],[6600,0],[6612,2],[6636,0],[6648,2],[6660,0],[6672,2],[6684,0],[6696,2],[6708,0],[6720,2],[6732,0],[6744,2],[6756,0],[6768,2],[6780,0],[6804,2],[6816,0],[6828,2],[6840,0],[6864,2],[6876,0],[6900,2],[6912,0],[6936,2],[6948,0],[6984,2],[6996,0],[7044,2],[7056,0],[7116,2],[7128,0],[7296,1],[7308,0],[7332,1],[7344,0],[7368,1],[7380,0],[7392,1],[7404,0],[7416,1],[7428,0],[7440,1],[7452,0],[7464,1],[7488,0],[7500,1],[7512,0],[7524,1],[7536,0],[7548,1],[7572,0],[7584,1],[7596,0],[7608,1],[7632,0],[7644,1],[7668,0],[7680,1],[7692,0],[7704,1],[7716,0],[7728,1],[7752,0],[7776,1],[7788,0],[7800,1],[7812,0],[7848,1],[7860,0],[7908,1],[7920,0],[7968,2],[7980,0],[8016,2],[8028,0],[8040,2],[8052,0],[8076,2],[8088,0],[8100,2],[8124,0],[8136,2],[8160,0],[8172,2],[8184,0],[8196,2],[8220,0],[8232,2],[8256,0],[8280,2],[8292,0],[8316,2],[8340,0],[8352,2],[8364,0],[8376,2],[8400,0],[8424,2],[8436,0],[8448,2],[8460,0],[8472,2],[8484,0],[8508,2],[8520,0],[8544,2],[8556,0],[8592,2],[8604,0],[8736,1],[8748,0],[8772,1],[8784,0],[8808,1],[8820,0],[8832,1],[8844,0],[8856,1],[8868,0],[8880,1],[8904,0],[8916,1],[8928,0],[8940,1],[8952,0],[8964,1],[8988,0],[9000,1],[9012,0],[9024,1],[9048,0],[9060,1],[9072,0],[9084,1],[9108,0],[9120,1],[9132,0],[9144,1],[9156,0],[9168,1],[9180,0],[9192,1],[9204,0],[9216,1],[9228,0],[9252,1],[9264,0],[9276,1],[9288,0],[9312,1],[9324,0],[9336,1],[9348,0],[9372,1],[9384,0],[9408,1],[9420,0],[9456,1],[9468,0],[9540,2],[9552,0],[9576,2],[9588,0],[9612,2],[9624,0],[9648,2],[9660,0],[9672,2],[9684,0],[9696,2],[9708,0],[9720,2],[9744,0],[9756,2],[9768,0],[9780,2],[9804,0],[9816,2],[9840,0],[9852,2],[9864,0],[9876,2],[9900,0],[9912,2],[9924,0],[9936,2],[9948,0],[9960,2],[9972,0],[9984,2],[9996,0],[10008,2],[10020,0],[10032,2],[10044,0],[10056,2],[10068,0],[10080,2],[10116,0],[10176,1],[10236,0],[10404,1],[10416,0],[10440,1],[10452,0],[10488,1],[10500,0],[10512,1],[10524,0],[10548,1],[10560,0],[10572,1],[10584,0],[10596,1],[10608,0],[10620,1],[10632,0],[10644,1],[10668,0],[10680,1],[10692,0],[10704,1],[10716,0],[10728,1],[10752,0],[10764,1],[10776,0],[10788,1],[10800,0],[10812,1],[10836,0],[10860,1],[10872,0],[10884,1],[10896,0],[10908,1],[10920,0],[10944,1],[10956,0],[10968,1],[10980,0],[11004,1],[11016,0],[11028,1],[11040,0],[11076,1],[11088,0],[11112,1],[11124,0],[11196,1],[11208,0],[11256,2],[11268,0],[11328,2],[11340,0],[11376,2],[11388,0],[11400,2],[11412,0],[11436,2],[11448,0],[11460,2],[11472,0],[11484,2],[11496,0],[11508,2],[11520,0],[11532,2],[11544,0],[11556,2],[11568,0],[11580,2],[11604,0],[11616,2],[11640,0],[11652,2],[11664,0],[11676,2],[11700,0],[11712,2],[11736,0],[11748,2],[11760,0],[11772,2],[11796,0],[11808,2],[11820,0],[11832,2],[11856,0],[11904,1],[12036,0],[12060,2],[12072,0],[12096,2],[12108,0],[12120,2],[12132,0],[12156,2],[12168,0],[12216,2],[12228,0],[12408,1],[12420,0],[12444,1],[12456,0],[12468,1],[12480,0],[12492,1],[12504,0],[12516,1],[12540,0],[12552,1],[12576,0],[12588,1],[12612,0],[12624,1],[12648,0],[12660,1],[12696,0],[12708,1],[12744,0],[12756,1],[12768,0],[12780,1],[12804,0],[12816,1],[12828,0],[12840,1],[12852,0],[12864,1],[12876,0],[12888,1],[12900,0],[12912,1],[12924,0],[12948,1],[12960,0],[12984,1],[12996,0],[13020,1],[13032,0],[13152,2],[13164,0],[13224,1],[13236,0],[13260,1],[13272,0],[13296,1],[13308,0],[13320,1],[13332,0],[13344,1],[13356,0],[13368,1],[13380,0],[13392,1],[13416,0],[13428,1],[13440,0],[13464,1],[13476,0],[13500,1],[13512,0],[13524,1],[13548,0],[13560,1],[13584,0],[13596,1],[13608,0],[13620,1],[13644,0],[13656,1],[13668,0],[13680,1],[13692,0],[13704,1],[13716,0],[13740,1],[13752,0],[13764,1],[13776,0],[13788,1],[13800,0],[13812,1],[13824,0],[13848,1],[13860,0],[13872,1],[13884,0],[13896,1],[13908,0],[13932,1],[13944,0],[13968,1],[13980,0],[14016,1],[14028,0],[14088,1],[14100,0],[14220,2],[14232,0],[14280,2],[14292,0],[14316,2],[14328,0],[14340,2],[14352,0],[14364,2],[14376,0],[14388,2],[14400,0],[14412,2],[14424,0],[14436,2],[14448,0],[14472,2],[14484,0],[14520,2],[14544,0],[14556,2],[14568,0],[14580,2],[14604,0],[14616,2],[14628,0],[14640,2],[14664,0],[14676,2],[14688,0],[14700,2],[14712,0],[14724,2],[14748,0],[14760,2],[14772,0],[14784,2],[14796,0],[14808,2],[14820,0],[14832,2],[14844,0],[14868,2],[14880,0],[14892,2],[14904,0],[14916,2],[14928,0],[14952,2],[14964,0],[14988,2],[15000,0],[15036,2],[15048,0],[15084,2],[15096,0],[15144,2],[15156,0],[15264,1],[15276,0],[15384,1],[15396,0],[15492,1],[15504,0],[15564,1],[15576,0],[15612,1],[15624,0],[15648,1],[15660,0],[15684,1],[15696,0],[15708,1],[15720,0],[15732,1],[15744,0],[15756,1],[15780,0],[15792,1],[15804,0],[15816,1],[15840,0],[15852,1],[15864,0],[15876,1],[15888,0],[15900,1],[15912,0],[15924,1],[15936,0],[15948,1],[15960,0],[15984,1],[15996,0],[16020,1],[16032,0],[16260,2],[16272,0],[16308,2],[16320,0],[16344,2],[16356,0],[16380,2],[16392,0],[16416,2],[16428,0],[16440,2],[16452,0],[16476,2],[16488,0],[16512,2],[16524,0],[16548,2],[16560,0],[16596,2],[16608,0],[16848,1],[16860,0],[16908,1],[16920,0],[16944,1],[16956,0],[16992,1],[17004,0],[17028,1],[17040,0],[17088,1],[17100,0],[17136,1],[17148,0],[17196,1],[17208,0],[17232,1],[17244,0],[17268,1],[17280,0],[17304,1],[17316,0],[17340,1],[17352,0],[17388,1],[17400,0],[17424,1],[17436,0],[17460,1],[17472,0],[17496,1],[17508,0],[17532,1],[17544,0],[17556,1],[17568,0],[17580,1],[17592,0],[17616,1],[17628,0],[17640,1],[17652,0],[17664,1],[17676,0],[17688,1],[17700,0],[17712,1],[17724,0],[17736,1],[17748,0],[17772,1],[17784,0],[17808,1],[17820,0],[17844,1],[17856,0],[17880,1],[17892,0],[17916,1],[17928,0],[17988,1],[18000,0],[18132,2],[18144,0],[18192,2],[18204,0],[18228,2],[18240,0],[18252,2],[18264,0],[18276,2],[18288,0],[18300,2],[18312,0],[18324,2],[18336,0],[18348,2],[18360,0],[18372,2],[18384,0],[18396,2],[18408,0],[18420,2],[18444,0],[18456,2],[18468,0],[18480,2],[18504,0],[18516,2],[18528,0],[18540,2],[18564,0],[18576,2],[18588,0],[18600,2],[18612,0],[18624,2],[18636,0],[18648,2],[18660,0],[18672,2],[18684,0],[18696,2],[18708,0],[18720,2],[18732,0],[18744,2],[18780,0],[18840,1],[18924,0],[18948,2],[18960,0],[19092,1],[19104,0],[19140,1],[19152,0],[19176,1],[19188,0],[19200,1],[19212,0],[19224,1],[19236,0],[19248,1],[19260,0],[19272,1],[19296,0],[19308,1],[19332,0],[19344,1],[19356,0],[19368,1],[19392,0],[19404,1],[19428,0],[19440,1],[19464,0],[19476,1],[19500,0],[19512,1],[19524,0],[19548,1],[19560,0],[19572,1],[19584,0],[19608,1],[19620,0],[19644,1],[19656,0],[19692,1],[19704,0],[19740,1],[19752,0],[19824,1],[19836,0],[19884,2],[19896,0],[19944,2],[19956,0],[19992,2],[20004,0],[20040,2],[20052,0],[20064,2],[20076,0],[20100,2],[20112,0],[20124,2],[20136,0],[20148,2],[20160,0],[20172,2],[20184,0],[20196,2],[20208,0],[20232,2],[20352,0],[20400,2],[20412,0],[20424,2],[20436,0],[20448,2],[20460,0],[20484,2],[20496,0],[20520,2],[20532,0],[20556,2],[20568,0],[20592,2],[20604,0],[20640,2],[20652,0],[20712,2],[20724,0],[20760,1],[20772,0],[20832,1],[20844,0],[20892,1],[20904,0],[20928,1],[20940,0],[20952,1],[20964,0],[20988,1],[21000,0],[21012,1],[21036,0],[21048,1],[21060,0],[21072,1],[21084,0],[21096,1],[21108,0],[21120,1],[21144,0],[21156,1],[21168,0],[21180,1],[21204,0],[21216,1],[21228,0],[21240,1],[21252,0],[21264,1],[21288,0],[21312,1],[21324,0],[21336,1],[21348,0],[21384,1],[21396,0],[21492,2],[21504,0],[21528,2],[21540,0],[21552,2],[21564,0],[21576,2],[21588,0],[21600,2],[21624,0],[21636,2],[21660,0],[21672,2],[21696,0],[21708,2],[21720,0],[21732,2],[21756,0],[21768,2],[21780,0],[21792,2],[21816,0],[21828,2],[21840,0],[21852,2],[21864,0],[21888,2],[21900,0],[21912,2],[21924,0],[21948,2],[21960,0],[21972,2],[21984,0],[21996,2],[22020,0],[22032,2],[22044,0],[22056,2],[22080,0],[22092,2],[22116,0],[22128,2],[22152,0],[22164,2],[22176,0],[22188,2],[22200,0],[22224,2],[22236,0],[22248,2],[22260,0],[22272,2],[22284,0],[22296,2],[22308,0],[22332,2],[22344,0],[22356,2],[22368,0],[22404,2],[22416,0],[22440,2],[22452,0],[22476,2],[22488,0],[22512,2],[22524,0],[22572,2],[22584,0],[22752,1],[22896,0],[22944,1],[22956,0],[23004,1],[23016,0],[23040,1],[23052,0],[23076,1],[23088,0],[23112,1],[23124,0],[23148,1],[23160,0],[23184,1],[23196,0],[23220,1],[23232,0],[23244,1],[23256,0],[23280,1],[23292,0],[23304,1],[23316,0],[23328,1],[23340,0],[23364,1],[23376,0],[23388,1],[23400,0],[23424,1],[23436,0],[23448,1],[23460,0],[23484,1],[23496,0],[23520,1],[23532,0],[23556,1],[23568,0],[23604,1],[23616,0],[23676,1],[23688,0],[23868,1],[23880,0],[23928,1],[23940,0],[24144,2],[24156,0],[24192,2],[24204,0],[24216,2],[24228,0],[24240,2],[24252,0],[24264,2],[24276,0],[24288,2],[24312,0],[24324,2],[24336,0],[24348,2],[24360,0],[24372,2],[24384,0],[24396,2],[24408,0],[24420,2],[24432,0],[24444,2],[24456,0],[24468,2],[24480,0],[24504,2],[24516,0],[24540,2],[24552,0],[24588,2],[24600,0],[24648,2],[24660,0],[24708,1],[24900,0],[24912,1],[24924,0],[24936,1],[24948,0],[24960,1],[24972,0],[24984,1],[24996,0],[25008,1],[25020,0],[25032,1],[25044,0],[25056,1],[25080,0],[25092,1],[25104,0],[25116,1],[25128,0],[25140,1],[25152,0],[25164,1],[25176,0],[25188,1],[25200,0],[25212,1],[25236,0],[25248,1],[25260,0],[25272,1],[25284,0],[25296,1],[25308,0],[25320,1],[25332,0],[25344,1],[25356,0],[25368,1],[25380,0],[25404,1],[25416,0],[25440,1],[25452,0],[25488,1],[25500,0],[25572,1],[25584,0],[25716,2],[25728,0],[25752,2],[25764,0],[25788,2],[25800,0],[25812,2],[25824,0],[25836,2],[25848,0],[25860,2],[25884,0],[25896,2],[25920,0],[25932,2],[25944,0],[25956,2],[25980,0],[25992,2],[26004,0],[26016,2],[26028,0],[26040,2],[26064,0],[26076,2],[26088,0],[26100,2],[26112,0],[26124,2],[26136,0],[26148,2],[26160,0],[26172,2],[26184,0],[26196,2],[26208,0],[26232,2],[26244,0],[26256,2],[26268,0],[26292,2],[26304,0],[26352,2],[26364,0],[26520,1],[26532,0],[26556,1],[26568,0],[26580,1],[26592,0],[26604,1],[26616,0],[26628,1],[26640,0],[26652,1],[26676,0],[26688,1],[26700,0],[26712,1],[26736,0],[26748,1],[26772,0],[26784,1],[26808,0],[26820,1],[26856,0],[26868,1],[26880,0],[26892,1],[26916,0],[26928,1],[26940,0],[26952,1],[26964,0],[26976,1],[26988,0],[27000,1],[27012,0],[27036,1],[27048,0],[27084,1],[27096,0],[27228,2],[27240,0],[27264,2],[27276,0],[27288,2],[27300,0],[27312,2],[27324,0],[27336,2],[27360,0],[27372,2],[27396,0],[27408,2],[27444,0],[27456,2],[27480,0],[27492,2],[27516,0],[27528,2],[27540,0],[27552,2],[27576,0],[27588,2],[27600,0],[27612,2],[27636,0],[27660,2],[27672,0],[27684,2],[27696,0],[27720,2],[27732,0],[27756,2],[27768,0],[27816,2],[27828,0],[27864,1],[27876,0],[27924,1],[27936,0],[27960,1],[27972,0],[27984,1],[27996,0],[28008,1],[28020,0],[28032,1],[28056,0],[28068,1],[28080,0],[28092,1],[28128,0],[28140,1],[28152,0],[28164,1],[28200,0],[28212,1],[28224,0],[28236,1],[28260,0],[28272,1],[28284,0],[28296,1],[28308,0],[28332,1],[28344,0],[28356,1],[28368,0],[28392,1],[28404,0],[28428,1],[28440,0],[28464,1],[28476,0],[28524,1],[28536,0],[28644,2],[28656,0],[28680,2],[28692,0],[28716,2],[28728,0],[28740,2],[28752,0],[28764,2],[28776,0],[28788,2],[28800,0],[28812,2],[28836,0],[28848,2],[28872,0],[28884,2],[28908,0],[28920,2],[28944,0],[28956,2],[28968,0],[28980,2],[29004,0],[29016,2],[29028,0],[29040,2],[29052,0],[29064,2],[29088,0],[29112,2],[29124,0],[29136,2],[29148,0],[29172,2],[29184,0],[29196,2],[29208,0],[29244,2],[29256,0],[29424,1],[29436,0],[29472,1],[29484,0],[29496,1],[29508,0],[29532,1],[29544,0],[29556,1],[29568,0],[29580,1],[29592,0],[29604,1],[29616,0],[29628,1],[29652,0],[29664,1],[29676,0],[29688,1],[29712,0],[29724,1],[29748,0],[29760,1],[29820,0],[29916,1],[29928,0],[29940,1],[29952,0],[29976,1],[29988,0],[30000,1],[30012,0],[30036,1],[30048,0],[30072,1],[30084,0],[30120,1],[30132,0],[30288,2],[30300,0],[30336,2],[30348,0],[30372,2],[30384,0],[30408,2],[30420,0],[30444,2],[30456,0],[30468,2],[30480,0],[30492,2],[30504,0],[30516,2],[30528,0],[30540,2],[30552,0],[30564,2],[30576,0],[30588,2],[30612,0],[30624,2],[30636,0],[30648,2],[30660,0],[30672,2],[30684,0],[30696,2],[30708,0],[30720,2],[30732,0],[30744,2],[30756,0],[30768,2],[30780,0],[30792,2],[30804,0],[30816,2],[30828,0],[30840,2],[30852,0],[30876,2],[30888,0],[30900,2],[30912,0],[30924,2],[30936,0],[30960,2],[30972,0],[30996,2],[31008,0],[31032,2],[31044,0],[31092,2],[31104,0],[31296,1],[31308,0],[31332,1],[31344,0],[31356,1],[31368,0],[31380,1],[31392,0],[31404,1],[31416,0],[31428,1],[31440,0],[31452,1],[31464,0],[31476,1],[31488,0],[31500,1],[31512,0],[31524,1],[31548,0],[31560,1],[31572,0],[31584,1],[31596,0],[31608,1],[31632,0],[31644,1],[31656,0],[31668,1],[31680,0],[31692,1],[31704,0],[31716,1],[31728,0],[31740,1],[31752,0],[31764,1],[31776,0],[31788,1],[31800,0],[31824,1],[31836,0],[31872,1],[31884,0],[31908,1],[31920,0],[31992,2],[32004,0],[32064,1],[32076,0],[32196,2],[32208,0],[32268,2],[32280,0],[32304,2],[32316,0],[32340,2],[32352,0],[32376,2],[32388,0],[32400,2],[32412,0],[32424,2],[32436,0],[32460,2],[32484,0],[32508,2],[32532,0],[32556,2],[32568,0],[32580,2],[32592,0],[32604,2],[32616,0],[32628,2],[32640,0],[32652,2],[32664,0],[32676,2],[32688,0],[32712,2],[32724,0],[32736,2],[32748,0],[32760,2],[32772,0],[32796,2],[32808,0],[32832,2],[32844,0],[32856,2],[32868,0],[32892,2],[32904,0],[32916,2],[32928,0],[32964,2],[32976,0],[33012,2],[33024,0],[33072,2],[33084,0],[33132,2],[33144,0],[33300,1],[33312,0],[33348,1],[33360,0],[33384,1],[33396,0],[33420,1],[33432,0],[33444,1],[33456,0],[33480,1],[33492,0],[33504,1],[33516,0],[33528,1],[33540,0],[33552,1],[33564,0],[33588,1],[33600,0],[33612,1],[33624,0],[33636,1],[33648,0],[33660,1],[33672,0],[33684,1],[33696,0],[33708,1],[33720,0],[33744,1],[33756,0],[33768,1],[33780,0],[33804,1],[33816,0],[34044,1],[34056,0],[34104,1],[34116,0],[34200,1],[34212,0],[34368,2],[34380,0],[34428,2],[34440,0],[34476,2],[34488,0],[34512,2],[34524,0],[34548,2],[34560,0],[34596,2],[34608,0],[34632,2],[34644,0],[34668,2],[34680,0],[34704,2],[34716,0],[34752,2],[34764,0],[34776,2],[34788,0],[34824,2],[34836,0],[34860,2],[34872,0],[34920,2],[34932,0],[35064,1],[35076,0],[35232,2],[35244,0]]}],[{"v":2,"trail":2,"skis":true,"kit":0,"keys":[[168,2],[180,0],[432,1],[444,0],[492,1],[504,0],[528,1],[540,0],[552,1],[576,0],[588,1],[600,0],[612,1],[624,0],[636,1],[660,0],[672,1],[696,0],[708,1],[732,0],[744,1],[756,0],[768,1],[792,0],[804,1],[816,0],[828,1],[840,0],[852,1],[864,0],[876,1],[912,0],[948,1],[960,0],[1020,1],[1032,0],[1056,1],[1068,0],[1080,1],[1092,0],[1104,1],[1116,0],[1140,1],[1152,0],[1188,1],[1200,0],[1224,1],[1236,0],[1284,1],[1296,0],[1344,1],[1356,0],[1428,2],[1440,0],[1488,2],[1500,0],[1524,2],[1536,0],[1548,2],[1560,0],[1572,2],[1584,0],[1596,2],[1608,0],[1620,2],[1644,0],[1656,2],[1668,0],[1680,2],[1704,0],[1716,2],[1740,0],[1752,2],[1776,0],[1788,2],[1812,0],[1824,2],[1848,0],[1860,2],[1872,0],[1884,2],[1908,0],[1920,2],[1944,0],[1956,2],[1968,0],[1980,2],[1992,0],[2004,2],[2028,0],[2040,2],[2052,0],[2064,2],[2076,0],[2100,2],[2112,0],[2124,2],[2136,0],[2160,2],[2172,0],[2232,1],[2244,0],[2268,1],[2280,0],[2292,1],[2304,0],[2316,1],[2328,0],[2340,1],[2376,0],[2388,1],[2424,0],[2436,1],[2472,0],[2484,1],[2520,0],[2532,1],[2568,0],[2580,1],[2592,0],[2604,1],[2904,0],[2916,1],[2928,0],[2952,1],[2964,0],[2976,1],[2988,0],[3012,1],[3024,0],[3036,1],[3048,0],[3072,1],[3084,0],[3096,1],[3108,0],[3132,1],[3144,0],[3168,1],[3180,0],[3204,1],[3216,0],[3240,1],[3252,0],[3276,1],[3288,0],[3324,1],[3336,0],[3372,1],[3384,0],[3420,1],[3432,0],[3492,1],[3504,0],[3588,1],[3600,0],[3804,2],[3816,0],[3876,2],[3888,0],[3924,2],[3936,0],[3972,2],[3984,0],[4008,2],[4020,0],[4032,2],[4044,0],[4068,2],[4080,0],[4104,2],[4116,0],[4140,2],[4152,0],[4164,2],[4176,0],[4200,2],[4212,0],[4224,2],[4236,0],[4248,2],[4260,0],[4284,2],[4296,0],[4308,2],[4320,0],[4332,2],[4344,0],[4368,2],[4380,0],[4392,2],[4404,0],[4428,2],[4440,0],[4452,2],[4464,0],[4524,1],[4596,0],[4632,2],[4644,0],[4680,2],[4692,0],[4728,2],[4740,0],[4788,2],[4800,0],[4848,2],[4860,0],[5016,2],[5028,0],[5244,1],[5256,0],[5304,1],[5316,0],[5352,1],[5364,0],[5376,1],[5388,0],[5412,1],[5424,0],[5436,1],[5448,0],[5460,1],[5472,0],[5484,1],[5508,0],[5520,1],[5532,0],[5544,1],[5556,0],[5568,1],[5580,0],[5592,1],[5604,0],[5616,1],[5628,0],[5640,1],[5652,0],[5676,1],[5688,0],[5700,1],[5712,0],[5736,1],[5748,0],[5772,1],[5784,0],[5820,1],[5832,0],[5952,2],[5964,0],[6000,2],[6012,0],[6036,2],[6048,0],[6060,2],[6072,0],[6096,2],[6108,0],[6120,2],[6132,0],[6144,2],[6156,0],[6168,2],[6180,0],[6192,2],[6216,0],[6228,2],[6240,0],[6264,2],[6408,0],[6420,2],[6432,0],[6444,2],[6456,0],[6468,2],[6480,0],[6492,2],[6504,0],[6516,2],[6528,0],[6552,2],[6564,0],[6588,2],[6600,0],[6624,2],[6636,0],[6660,2],[6672,0],[6696,2],[6708,0],[6792,2],[6804,1],[6816,0],[6996,2],[7008,0],[7032,2],[7044,0],[7068,2],[7080,0],[7104,2],[7116,0],[7140,2],[7152,0],[7164,2],[7176,0],[7200,2],[7212,0],[7236,2],[7248,0],[7260,2],[7272,0],[7284,2],[7296,0],[7320,2],[7332,0],[7344,2],[7356,0],[7380,2],[7392,0],[7404,2],[7416,0],[7440,2],[7452,0],[7464,2],[7476,0],[7500,2],[7512,0],[7524,2],[7536,0],[7560,2],[7572,0],[7584,2],[7596,0],[7620,2],[7632,0],[7644,2],[7656,0],[7680,2],[7692,0],[7716,2],[7728,0],[7752,2],[7764,0],[7788,2],[7800,0],[7824,2],[7836,0],[7872,2],[7884,0],[7920,2],[7932,0],[7968,2],[7980,0],[8016,2],[8028,0],[8064,2],[8076,0],[8184,2],[8196,0],[8244,1],[8256,0],[8280,1],[8292,0],[8304,1],[8316,0],[8424,2],[8436,0],[8544,1],[8556,0],[8652,1],[8664,0],[8712,1],[8724,0],[8772,1],[8784,0],[8808,1],[8820,0],[8844,1],[8856,0],[8880,1],[8892,0],[8916,1],[8928,0],[8940,1],[8952,0],[8976,1],[8988,0],[9000,1],[9012,0],[9024,1],[9036,0],[9048,1],[9060,0],[9072,1],[9084,0],[9096,1],[9108,0],[9120,1],[9132,0],[9144,1],[9156,0],[9168,1],[9180,0],[9192,1],[9204,0],[9216,1],[9228,0],[9252,1],[9264,0],[9276,1],[9288,0],[9300,1],[9312,0],[9336,1],[9348,0],[9360,1],[9372,0],[9384,1],[9396,0],[9420,1],[9432,0],[9444,1],[9456,0],[9480,1],[9492,0],[9516,1],[9528,0],[9564,1],[9576,0],[9636,1],[9648,0],[9732,1],[9744,2],[9756,0],[9768,1],[9780,2],[9792,0],[9828,1],[9840,2],[9852,0],[9864,1],[9876,0],[10128,2],[10140,0],[10212,2],[10224,0],[10260,2],[10272,0],[10296,2],[10308,0],[10332,2],[10344,0],[10368,2],[10380,0],[10404,2],[10416,0],[10452,2],[10464,0],[10476,2],[10488,0],[10512,2],[10524,0],[10548,2],[10560,0],[10572,2],[10584,0],[10596,2],[10608,0],[10620,2],[10632,0],[10644,2],[10656,0],[10668,2],[10680,0],[10704,2],[10716,0],[10728,2],[10740,0],[10752,2],[10764,0],[10776,2],[10788,0],[10812,2],[10824,0],[10836,2],[10848,0],[10872,2],[10884,0],[10908,2],[10920,0],[10944,2],[10956,0],[10992,2],[11004,0],[11064,2],[11076,0],[11124,1],[11136,0],[11196,1],[11208,0],[11244,1],[11256,0],[11280,1],[11292,0],[11316,1],[11328,0],[11340,1],[11352,0],[11364,1],[11376,0],[11400,1],[11412,0],[11424,1],[11436,0],[11448,1],[11460,0],[11472,1],[11484,0],[11496,1],[11520,0],[11532,1],[11544,0],[11556,1],[11568,0],[11580,1],[11604,0],[11616,1],[11640,0],[11652,1],[11676,0],[11688,1],[11712,0],[11724,1],[11748,0],[11760,1],[11784,0],[11796,1],[11820,0],[11832,1],[11844,0],[11856,1],[11880,0],[11904,1],[11916,0],[11928,1],[11940,0],[11976,1],[11988,0],[12096,2],[12108,0],[12156,2],[12168,0],[12204,2],[12216,0],[12252,2],[12264,0],[12300,2],[12312,0],[12348,2],[12360,0],[12384,2],[12396,0],[12420,2],[12432,0],[12456,2],[12468,0],[12492,2],[12504,0],[12516,2],[12528,0],[12552,2],[12564,0],[12600,2],[12612,0],[12648,2],[12660,0],[12684,2],[12696,0],[12720,2],[12732,0],[12888,1],[12900,0],[12924,1],[12936,0],[12960,1],[12972,0],[12984,1],[12996,0],[13008,1],[13020,0],[13032,1],[13044,0],[13056,1],[13092,0],[13104,1],[13140,0],[13152,1],[13212,0],[13224,1],[13260,0],[13272,1],[13308,0],[13320,1],[13332,0],[13344,1],[13356,0],[13368,1],[13380,0],[13392,1],[13404,0],[13416,1],[13428,0],[13476,1],[13488,0],[13584,2],[13596,0],[13728,1],[13740,0],[13800,1],[13812,0],[13836,1],[13848,0],[13872,1],[13884,0],[13908,1],[13920,0],[14052,2],[14064,0],[14076,2],[14088,0],[14100,2],[14112,0],[14124,2],[14136,0],[14148,2],[14172,0],[14184,2],[14208,0],[14220,2],[14244,0],[14256,2],[14268,0],[14280,2],[14316,0],[14328,2],[14340,0],[14352,2],[14376,0],[14388,2],[14400,0],[14412,2],[14424,0],[14436,2],[14448,0],[14472,2],[14484,0],[14508,2],[14520,0],[14544,2],[14556,0],[14712,1],[14724,0],[14748,1],[14772,0],[14784,1],[14796,0],[14808,1],[14832,0],[14844,1],[14868,0],[14880,1],[14928,0],[14940,1],[14964,0],[14976,1],[14988,0],[15024,1],[15036,0],[15048,1],[15060,0],[15156,1],[15168,0],[15180,1],[15192,0],[15204,1],[15216,0],[15240,1],[15252,0],[15264,1],[15276,0],[15324,1],[15336,0],[15432,2],[15444,0],[15480,2],[15492,0],[15516,2],[15528,0],[15552,2],[15564,0],[15576,2],[15588,0],[15600,2],[15624,0],[15636,2],[15648,0],[15660,2],[15672,0],[15684,2],[15696,0],[15708,2],[15732,0],[15744,2],[15756,0],[15768,2],[15792,0],[15804,2],[15816,0],[15828,2],[15840,0],[15852,2],[15864,0],[15876,2],[15888,0],[15900,2],[15912,0],[15924,2],[15948,0],[15972,2],[15984,0],[15996,2],[16008,0],[16032,2],[16044,0],[16068,2],[16080,0],[16104,2],[16116,0],[16260,1],[16272,0],[16296,1],[16308,0],[16320,1],[16332,0],[16344,1],[16356,0],[16368,1],[16380,0],[16392,1],[16416,0],[16428,1],[16440,0],[16452,1],[16488,0],[16500,1],[16536,0],[16548,1],[16572,0],[16584,1],[16608,0],[16620,1],[16644,0],[16656,1],[16668,0],[16680,1],[16692,0],[16704,1],[16728,0],[16776,2],[16992,0],[17016,2],[17028,0],[17052,2],[17064,0],[17076,2],[17088,0],[17100,2],[17112,0],[17124,2],[17148,0],[17160,2],[17184,0],[17196,2],[17220,0],[17232,2],[17256,0],[17268,2],[17304,0],[17316,2],[17328,0],[17340,2],[17364,0],[17376,2],[17388,0],[17400,2],[17412,0],[17424,2],[17436,0],[17448,2],[17460,0],[17472,2],[17484,0],[17496,2],[17508,0],[17520,2],[17532,0],[17556,2],[17568,0],[17604,2],[17616,0],[17652,2],[17664,0],[17748,1],[17760,0],[17796,1],[17808,0],[17820,1],[17832,0],[17844,1],[17856,0],[17868,1],[17880,0],[17892,1],[17916,0],[17928,1],[17952,0],[17964,1],[17988,0],[18000,1],[18024,0],[18036,1],[18060,0],[18072,1],[18096,0],[18108,1],[18120,0],[18132,1],[18144,0],[18168,1],[18180,0],[18192,1],[18204,0],[18216,1],[18240,0],[18252,1],[18276,0],[18288,1],[18300,0],[18312,1],[18324,0],[18336,1],[18360,0],[18372,1],[18384,0],[18396,1],[18408,0],[18420,1],[18432,0],[18444,1],[18456,0],[18468,1],[18492,0],[18516,1],[18528,0],[18540,1],[18552,0],[18576,1],[18588,0],[18612,1],[18624,0],[18660,1],[18672,0],[18780,2],[18792,0],[18816,2],[18828,0],[18852,2],[18864,0],[18876,2],[18888,0],[18900,2],[18912,0],[18924,2],[18936,0],[18960,2],[18972,0],[18984,2],[18996,0],[19008,2],[19032,0],[19044,2],[19056,0],[19068,2],[19080,0],[19092,2],[19104,0],[19116,2],[19128,0],[19140,2],[19152,0],[19164,2],[19176,0],[19188,2],[19212,0],[19224,2],[19236,0],[19248,2],[19260,0],[19272,2],[19284,0],[19296,2],[19308,0],[19332,2],[19344,0],[19356,2],[19368,0],[19380,2],[19392,0],[19404,2],[19416,0],[19440,2],[19452,0],[19476,2],[19488,0],[19512,2],[19524,0],[19548,2],[19560,0],[19584,2],[19596,0],[19620,2],[19632,0],[19680,2],[19692,0],[19764,2],[19776,0],[19956,1],[19968,0],[20004,1],[20016,0],[20052,1],[20064,0],[20100,1],[20112,0],[20136,1],[20148,0],[20160,1],[20172,0],[20232,1],[20328,0],[20340,1],[20352,0],[20364,1],[20376,0],[20388,1],[20400,0],[20424,1],[20436,0],[20448,1],[20472,0],[20496,1],[20520,0],[20532,1],[20544,0],[20556,1],[20568,0],[20580,1],[20592,0],[20604,1],[20616,0],[20640,1],[20652,0],[20676,1],[20688,0],[20712,1],[20724,0],[20916,2],[20928,0],[21000,2],[21012,0],[21276,2],[21288,0],[21312,2],[21324,0],[21336,2],[21360,0],[21372,2],[21384,0],[21396,2],[21420,0],[21432,2],[21456,0],[21468,2],[21492,0],[21504,2],[21528,0],[21540,2],[21552,0],[21564,2],[21588,0],[21600,2],[21624,0],[21636,2],[21648,0],[21660,2],[21672,0],[21684,2],[21696,0],[21708,2],[21720,0],[21732,2],[21744,0],[21756,2],[21768,0],[21792,2],[21804,0],[21840,2],[21852,0],[22020,1],[22032,0],[22044,1],[22284,0],[22296,1],[22308,0],[22320,1],[22332,0],[22344,1],[22368,0],[22380,1],[22392,0],[22404,1],[22416,0],[22428,1],[22440,0],[22452,1],[22464,0],[22476,1],[22488,0],[22500,1],[22512,0],[22524,1],[22536,0],[22560,1],[22572,0],[22584,1],[22596,0],[22620,1],[22632,0],[22656,1],[22668,0],[22692,1],[22704,0],[22740,1],[22752,0],[22884,2],[22896,0],[22932,2],[22944,0],[22956,2],[22968,0],[22980,2],[22992,0],[23004,2],[23016,0],[23028,2],[23040,0],[23052,2],[23076,0],[23088,2],[23112,0],[23124,2],[23160,0],[23172,2],[23184,0],[23196,2],[23220,0],[23232,2],[23244,0],[23256,2],[23280,0],[23292,2],[23304,0],[23316,2],[23328,0],[23340,2],[23352,0],[23364,2],[23376,0],[23400,2],[23412,0],[23424,2],[23436,0],[23460,2],[23472,0],[23544,2],[23556,1],[23568,0],[23664,1],[23676,0],[23700,1],[23712,0],[23724,1],[23736,0],[23748,1],[23760,0],[23772,1],[23796,0],[23808,1],[23820,0],[23832,1],[23868,0],[23880,1],[23904,0],[23916,1],[23952,0],[23964,1],[23988,0],[24000,1],[24024,0],[24036,1],[24048,0],[24060,1],[24072,0],[24084,1],[24096,0],[24108,1],[24120,0],[24132,1],[24144,0],[24156,1],[24168,0],[24192,1],[24204,0],[24228,1],[24240,0],[24276,1],[24288,0],[24348,2],[24360,0],[24444,2],[24456,0],[24468,2],[24480,0],[24492,2],[24504,0],[24516,2],[24540,0],[24552,2],[24576,0],[24588,2],[24624,0],[24636,2],[24660,0],[24672,2],[24708,0],[24720,2],[24732,0],[24744,2],[24768,0],[24780,2],[24804,0],[24816,2],[24828,0],[24840,2],[24852,0],[24876,2],[24888,0],[24900,2],[24912,0],[24948,2],[24960,0],[25068,1],[25080,0],[25104,1],[25116,0],[25128,1],[25152,0],[25164,1],[25188,0],[25200,1],[25236,0],[25248,1],[25296,0],[25308,1],[25344,0],[25356,1],[25380,0],[25392,1],[25416,0],[25428,1],[25440,0],[25452,1],[25476,0],[25488,1],[25500,0],[25512,1],[25524,0],[25536,1],[25548,0],[25572,1],[25584,0],[25704,2],[25956,0],[25968,2],[25980,0],[25992,2],[26004,0],[26016,2],[26040,0],[26052,2],[26076,0],[26088,2],[26100,0],[26112,2],[26124,0],[26136,2],[26148,0],[26160,2],[26172,0],[26184,2],[26208,0],[26232,2],[26244,0],[26256,2],[26268,0],[26280,2],[26292,0],[26316,2],[26328,0],[26364,2],[26376,0],[26424,2],[26436,0],[26496,1],[26508,0],[26544,1],[26556,0],[26568,1],[26580,0],[26592,1],[26604,0],[26616,1],[26628,0],[26640,1],[26652,0],[26664,1],[26688,0],[26700,1],[26904,0],[26916,1],[26928,0],[26940,1],[26964,0],[26976,1],[26988,0],[27000,1],[27012,0],[27024,1],[27036,0],[27060,1],[27072,0],[27084,1],[27096,0],[27120,1],[27132,0],[27156,1],[27168,0],[27216,1],[27228,0],[27384,2],[27396,0],[27492,2],[27504,0],[27672,2],[27684,0],[27768,1],[27780,0],[27876,1],[27888,0],[27960,2],[27972,0],[28044,2],[28056,0],[28104,2],[28116,0],[28140,2],[28152,0],[28176,2],[28188,0],[28212,2],[28224,0],[28248,2],[28260,0],[28272,2],[28284,0],[28308,2],[28320,0],[28344,2],[28356,0],[28452,1],[28464,0],[28488,1],[28500,0],[28512,1],[28524,0],[28536,1],[28548,0],[28560,1],[28596,0],[28608,1],[28752,0],[28764,1],[28848,0],[28860,1],[28884,0],[28896,1],[28932,0],[28944,1],[28956,0],[28968,1],[28980,0],[29004,1],[29016,0],[29064,1],[29076,0],[29100,2],[29112,0],[29148,2],[29160,0],[29184,2],[29196,0],[29208,2],[29220,0],[29232,2],[29244,0],[29256,2],[29268,0],[29280,2],[29292,0],[29304,2],[29316,0],[29340,2],[29352,0],[29364,2],[29376,0],[29388,2],[29400,0],[29424,2],[29436,0],[29496,2],[29508,1],[29520,0],[29664,1],[29676,0],[29724,1],[29736,0],[29772,1],[29784,0],[29832,1],[29844,0],[30204,1],[30216,0],[30228,1],[30240,0],[30252,1],[30264,0],[30276,1],[30300,0],[30312,1],[30348,0],[30360,1],[30384,0],[30396,1],[30432,0],[30444,1],[30468,0],[30480,1],[30504,0],[30516,1],[30528,0],[30540,1],[30564,0],[30576,1],[30588,0],[30600,1],[30612,0],[30624,1],[30636,0],[30648,1],[30660,0],[30684,1],[30696,0],[30708,1],[30720,0],[30768,1],[30780,0],[30852,2],[30864,0],[30888,2],[30900,0],[30924,2],[30936,0],[30960,2],[31152,1],[31164,0],[31212,2],[31224,0],[31416,2],[31428,0],[31488,2],[31500,0],[31536,2],[31548,0],[31584,2],[31596,0],[31632,2],[31644,0],[31692,2],[31704,0],[31872,1],[31884,0],[31920,1],[31932,0],[31956,1],[31968,0],[31980,1],[31992,0],[32016,1],[32028,0],[32040,1],[32052,0],[32064,1],[32076,0],[32088,1],[32100,0],[32124,1],[32136,0],[32148,1],[32160,0],[32172,1],[32184,0],[32196,1],[32208,0],[32220,1],[32232,0],[32244,1],[32256,0],[32268,1],[32280,0],[32292,1],[32304,0],[32316,1],[32328,0],[32340,1],[32352,0],[32364,1],[32376,0],[32388,1],[32400,0],[32412,1],[32424,0],[32436,1],[32448,0],[32460,1],[32472,0],[32484,1],[32496,0],[32508,1],[32520,0],[32532,1],[32544,0],[32568,1],[32580,0],[32592,1],[32604,0],[32628,1],[32640,0],[32664,1],[32676,0],[32688,1],[32700,0],[32724,1],[32736,0],[32760,1],[32772,0],[32796,1],[32808,0],[32844,1],[32856,0],[32880,1],[32892,0],[32940,1],[32952,0],[33012,1],[33024,0],[33036,2],[33192,0],[33228,2],[33240,0],[33300,2],[33312,0],[33348,2],[33360,0],[33384,2],[33396,0],[33420,2],[33432,0],[33444,2],[33456,0],[33480,2],[33492,0],[33504,2],[33516,0],[33540,2],[33552,0],[33576,2],[33588,0],[33600,2],[33612,0],[33636,2],[33648,0],[33660,2],[33672,0],[33684,2],[33696,0],[33708,2],[33720,0],[33744,2],[33756,0],[33768,2],[33780,0],[33792,2],[33804,0],[33816,2],[33828,0],[33840,2],[33852,0],[33864,2],[33888,0],[33900,2],[33912,0],[33924,2],[33948,0],[33960,2],[33972,0],[33984,2],[34008,0],[34020,2],[34032,0],[34044,2],[34068,0],[34080,2],[34092,0],[34104,2],[34128,0],[34140,2],[34152,0],[34164,2],[34176,0],[34188,2],[34200,0],[34212,2],[34224,0],[34248,2],[34260,0],[34272,2],[34284,0],[34308,2],[34320,0],[34356,2],[34368,0],[34416,1],[34428,0],[34452,1],[34464,0],[34488,1],[34500,0],[34512,1],[34524,0],[34536,1],[34548,0],[34560,1],[34584,0],[34596,1],[34608,0],[34620,1],[34644,0],[34656,1],[34668,0],[34680,1],[34692,0],[34704,1],[34716,0],[34752,1],[34764,0],[34776,1],[34800,0],[34812,1],[34824,0],[34836,1],[34848,0],[34860,1],[34872,0],[34884,1],[34908,0],[34920,1],[34932,0],[34956,1],[34968,0],[34980,1],[34992,0],[35016,1],[35028,0],[35040,1],[35052,0],[35076,1],[35088,0],[35124,1],[35136,0],[35196,1],[35208,0],[35256,2],[35268,0],[35316,2],[35328,0],[35340,2],[35352,0],[35376,2],[35388,0],[35400,2],[35412,0],[35424,2],[35448,0],[35460,2],[35484,0],[35496,2],[35520,0],[35532,2],[35556,0],[35568,2],[35580,0],[35592,2],[35616,0],[35628,2],[35640,0],[35652,2],[35664,0],[35676,2],[35700,0],[35724,2],[35736,0],[35748,2],[35760,0],[35772,2],[35784,0],[35808,2],[35820,0],[35832,2],[35844,0],[35880,2],[35892,0],[35952,2],[35964,0],[36072,1],[36084,0],[36144,1],[36156,0],[36192,1],[36204,0],[36216,1],[36228,0],[36252,1],[36264,0],[36288,1],[36300,0],[36312,1],[36324,0],[36336,1],[36348,0],[36372,1],[36384,0],[36396,1],[36408,0],[36420,1],[36432,0],[36444,1],[36456,0],[36468,1],[36480,0],[36492,1],[36504,0],[36516,1],[36528,0],[36552,1],[36564,0],[36576,1],[36588,0],[36600,1],[36612,0],[36636,1],[36648,0],[36672,1],[36684,0],[36708,1],[36720,0],[36744,1],[36756,0],[36780,1],[36792,0],[36816,1],[36828,0],[36852,1],[36864,0],[36900,1],[36924,0],[37044,2],[37056,0],[37080,1],[37092,0],[37284,2],[37296,0],[37380,2],[37392,0],[37452,2],[37464,0],[37500,2],[37512,0],[37548,2],[37560,0],[37584,2],[37596,0],[37620,2],[37632,0],[37656,2],[37668,0],[37680,2],[37692,0],[37716,2],[37728,0],[37740,2],[37752,0],[37776,2],[37788,0],[37800,2],[37812,0],[37836,2],[37848,0],[37872,2],[37884,0],[37896,2],[37908,0],[37932,2],[37944,0],[37956,2],[37968,0],[37992,2],[38004,0],[38028,2],[38040,0],[38064,2],[38076,0],[38112,2],[38124,0],[38136,2],[38148,0],[38172,2],[38184,0],[38220,2],[38232,0],[38268,2],[38280,0],[38316,2],[38328,0],[38364,2],[38376,0],[38412,2],[38424,0],[38460,2],[38472,0],[38544,2],[38556,0],[38664,1],[38676,0],[38784,1],[38796,0],[38868,1],[38880,0],[38928,1],[38940,0],[38964,1],[38976,0],[39012,1],[39024,0],[39048,1],[39060,0],[39084,1],[39096,0],[39120,1],[39132,0],[39156,1],[39168,0],[39192,1],[39204,0],[39216,1],[39228,0],[39252,1],[39264,0],[39288,1],[39300,0],[39324,1],[39336,0],[39360,1],[39372,0],[39408,1],[39420,0],[39456,1],[39468,0],[39504,1],[39516,0],[39552,1],[39564,0],[39600,1],[39612,0],[39648,1],[39660,0],[39708,1],[39720,0],[39768,1],[39780,0],[39852,1],[39864,0],[40068,2],[40368,0],[40392,2],[40404,0],[40440,2],[40452,0],[40464,2],[40476,0],[40500,2],[40512,0],[40536,2],[40548,0],[40584,2],[40596,0],[40632,2],[40644,0],[40692,2],[40704,0],[40872,1],[40884,0],[41004,2],[41016,0],[41220,1]]},{"v":2,"trail":2,"skis":false,"kit":0,"keys":[[168,2],[180,0],[444,1],[456,0],[492,1],[504,0],[516,1],[528,0],[540,1],[552,0],[564,1],[576,0],[588,1],[612,0],[624,1],[648,0],[660,1],[684,0],[696,1],[720,0],[732,1],[756,0],[768,1],[792,0],[804,1],[816,0],[828,1],[840,0],[852,1],[864,0],[876,1],[960,0],[1032,1],[1044,0],[1056,1],[1068,0],[1080,1],[1092,0],[1104,1],[1116,0],[1140,1],[1152,0],[1176,1],[1188,0],[1212,1],[1224,0],[1260,1],[1272,0],[1308,1],[1320,0],[1476,2],[1488,0],[1512,2],[1524,0],[1536,2],[1548,0],[1560,2],[1572,0],[1584,2],[1596,0],[1608,2],[1632,0],[1644,2],[1668,0],[1680,2],[1692,0],[1704,2],[1740,0],[1752,2],[1776,0],[1788,2],[1824,0],[1836,2],[1860,0],[1872,2],[1896,0],[1908,2],[1920,0],[1932,2],[1956,0],[1968,2],[1992,0],[2004,2],[2016,0],[2028,2],[2052,0],[2064,2],[2076,0],[2088,2],[2100,0],[2124,2],[2136,0],[2148,2],[2160,0],[2172,2],[2184,0],[2196,2],[2208,0],[2220,2],[2232,0],[2256,2],[2268,0],[2280,2],[2292,0],[2316,2],[2328,0],[2352,2],[2364,0],[2388,2],[2400,0],[2424,2],[2436,0],[2472,2],[2484,0],[2544,2],[2556,0],[2580,1],[2592,0],[2628,1],[2640,0],[2652,1],[2664,0],[2676,1],[2688,0],[2700,1],[2712,0],[2724,1],[2736,0],[2748,1],[2772,0],[2784,1],[2796,0],[2808,1],[2820,0],[2832,1],[2844,0],[2856,1],[2868,0],[2880,1],[2892,0],[2904,1],[2916,0],[2928,1],[2952,0],[2964,1],[2976,0],[2988,1],[3000,0],[3012,1],[3024,0],[3048,1],[3060,0],[3072,1],[3084,0],[3108,1],[3120,0],[3144,1],[3156,0],[3192,1],[3204,0],[3300,1],[3312,0],[3360,2],[3372,0],[3420,2],[3432,0],[3468,2],[3480,0],[3504,2],[3516,0],[3528,2],[3540,0],[3588,2],[3720,0],[3732,2],[3744,0],[3756,2],[3768,0],[3780,2],[3792,0],[3804,2],[3816,0],[3828,2],[3840,0],[3852,2],[3864,0],[3876,2],[3888,0],[3900,2],[3912,0],[3924,2],[3936,0],[3948,2],[3960,0],[3972,2],[3984,0],[3996,2],[4008,0],[4032,2],[4044,0],[4056,2],[4068,0],[4092,2],[4104,0],[4128,2],[4140,0],[4176,2],[4188,0],[4284,1],[4296,0],[4320,1],[4344,0],[4356,1],[4380,0],[4392,1],[4440,0],[4452,1],[4560,0],[4572,1],[4632,0],[4644,1],[4680,0],[4692,1],[4728,0],[4740,1],[4764,0],[4776,1],[4788,0],[4800,1],[4824,0],[4836,1],[4848,0],[4860,1],[4872,0],[4896,1],[4908,0],[4920,1],[4932,0],[4944,1],[4956,0],[4968,1],[4980,0],[4992,1],[5004,0],[5028,1],[5040,0],[5064,1],[5076,0],[5100,1],[5112,0],[5148,1],[5160,0],[5268,2],[5280,0],[5316,2],[5328,0],[5352,2],[5364,0],[5388,2],[5400,0],[5412,2],[5424,0],[5436,2],[5448,0],[5460,2],[5472,0],[5484,2],[5496,0],[5508,2],[5532,0],[5544,2],[5556,0],[5568,2],[5580,0],[5628,2],[5712,0],[5736,2],[5748,0],[5760,2],[5772,0],[5784,2],[5796,0],[5808,2],[5820,0],[5832,2],[5844,0],[5856,2],[5868,0],[5892,2],[5904,0],[5916,2],[5928,0],[5952,2],[5964,0],[5988,2],[6000,0],[6024,2],[6036,0],[6096,2],[6108,0],[6264,1],[6276,0],[6300,2],[6312,0],[6348,2],[6360,0],[6384,2],[6396,0],[6420,2],[6432,0],[6456,2],[6468,0],[6480,2],[6492,0],[6504,2],[6516,0],[6540,2],[6552,0],[6564,2],[6576,0],[6600,2],[6612,0],[6624,2],[6636,0],[6648,2],[6660,0],[6672,2],[6684,0],[6708,2],[6720,0],[6732,2],[6744,0],[6768,2],[6780,0],[6792,2],[6804,0],[6816,2],[6828,0],[6852,2],[6864,0],[6876,2],[6888,0],[6900,2],[6912,0],[6936,2],[6948,0],[6960,2],[6972,0],[6996,2],[7008,0],[7020,2],[7032,0],[7056,2],[7068,0],[7092,2],[7104,0],[7128,2],[7140,0],[7152,2],[7164,0],[7188,2],[7200,0],[7248,2],[7260,0],[7296,2],[7308,0],[7332,2],[7344,0],[7380,2],[7392,0],[7452,2],[7464,0],[7620,1],[7632,0],[7644,1],[7764,0],[7980,1],[7992,0],[8052,1],[8064,0],[8100,1],[8112,0],[8160,1],[8172,0],[8196,1],[8208,0],[8232,1],[8244,0],[8268,1],[8280,0],[8292,1],[8304,0],[8328,1],[8340,0],[8352,1],[8364,0],[8376,1],[8388,0],[8400,1],[8412,0],[8424,1],[8436,0],[8448,1],[8460,0],[8472,1],[8484,0],[8496,1],[8508,0],[8520,1],[8532,0],[8544,1],[8556,0],[8568,1],[8580,0],[8592,1],[8604,0],[8616,1],[8628,0],[8640,1],[8652,0],[8664,1],[8676,0],[8688,1],[8700,0],[8712,1],[8724,0],[8748,1],[8760,0],[8772,1],[8784,0],[8796,1],[8808,0],[8832,1],[8844,0],[8856,1],[8868,0],[8892,1],[8904,0],[8928,1],[8940,0],[8988,1],[9000,0],[9048,1],[9060,0],[9156,1],[9168,0],[9372,1],[9384,0],[9408,2],[9420,0],[9588,2],[9600,0],[9636,2],[9648,0],[9672,2],[9684,0],[9720,2],[9732,0],[9744,2],[9756,0],[9780,2],[9792,0],[9816,2],[9828,0],[9852,2],[9864,0],[9888,2],[9900,0],[9912,2],[9924,0],[9948,2],[9960,0],[9972,2],[9996,0],[10020,2],[10032,0],[10044,2],[10056,0],[10068,2],[10080,0],[10092,2],[10104,0],[10116,2],[10128,0],[10140,2],[10152,0],[10164,2],[10176,0],[10200,2],[10212,0],[10224,2],[10236,0],[10248,2],[10260,0],[10284,2],[10296,0],[10320,2],[10332,0],[10356,2],[10368,0],[10404,2],[10416,0],[10464,2],[10476,0],[10536,1],[10548,0],[10608,1],[10620,0],[10644,1],[10656,0],[10680,1],[10692,0],[10716,1],[10728,0],[10740,1],[10752,0],[10764,1],[10776,0],[10788,1],[10800,0],[10812,1],[10824,0],[10836,1],[10848,0],[10860,1],[10872,0],[10884,1],[10896,0],[10908,1],[10932,0],[10944,1],[10956,0],[10968,1],[10992,0],[11004,1],[11028,0],[11040,1],[11064,0],[11076,1],[11112,0],[11124,1],[11160,0],[11172,1],[11196,0],[11208,1],[11232,0],[11244,1],[11268,0],[11280,1],[11292,0],[11304,1],[11316,0],[11340,1],[11352,0],[11376,1],[11388,0],[11508,2],[11520,0],[11568,2],[11580,0],[11616,2],[11628,0],[11652,2],[11664,0],[11700,2],[11712,0],[11748,2],[11760,0],[11784,2],[11796,0],[11820,2],[11832,0],[11856,2],[11868,0],[11880,2],[11892,0],[11916,2],[11928,0],[11940,2],[11952,0],[11976,2],[11988,0],[12024,2],[12036,0],[12060,2],[12072,0],[12096,2],[12108,0],[12144,2],[12156,0],[12288,1],[12300,0],[12336,1],[12348,0],[12360,1],[12372,0],[12384,1],[12396,0],[12408,1],[12420,0],[12432,1],[12444,0],[12456,1],[12492,0],[12504,1],[12564,0],[12576,1],[12648,0],[12660,1],[12708,0],[12720,1],[12744,0],[12756,1],[12768,0],[12780,1],[12792,0],[12804,1],[12816,0],[12840,1],[12852,0],[12888,1],[12900,0],[13020,2],[13032,0],[13140,1],[13152,0],[13200,1],[13212,0],[13236,1],[13248,0],[13272,1],[13284,0],[13308,1],[13320,0],[13356,1],[13368,0],[13440,2],[13452,0],[13476,2],[13488,0],[13500,2],[13512,0],[13524,2],[13548,0],[13560,2],[13584,0],[13596,2],[13620,0],[13632,2],[13656,0],[13668,2],[13692,0],[13704,2],[13728,0],[13740,2],[13764,0],[13776,2],[13800,0],[13812,2],[13824,0],[13836,2],[13848,0],[13860,2],[13872,0],[13884,2],[13896,0],[13920,2],[13932,0],[13968,2],[13980,0],[14124,1],[14136,0],[14160,1],[14172,0],[14184,1],[14208,0],[14220,1],[14244,0],[14256,1],[14304,0],[14316,1],[14364,0],[14376,1],[14400,0],[14520,1],[14532,0],[14568,1],[14580,0],[14592,1],[14604,0],[14616,1],[14628,0],[14640,1],[14652,0],[14676,1],[14688,0],[14712,1],[14724,0],[14880,2],[14892,0],[14916,2],[14928,0],[14940,2],[14952,0],[14976,2],[15000,0],[15012,2],[15024,0],[15036,2],[15048,0],[15060,2],[15084,0],[15096,2],[15108,0],[15120,2],[15144,0],[15156,2],[15168,0],[15180,2],[15204,0],[15216,2],[15240,0],[15252,2],[15264,0],[15276,2],[15288,0],[15300,2],[15312,0],[15324,2],[15348,0],[15360,2],[15372,0],[15384,2],[15396,0],[15420,2],[15432,0],[15456,2],[15468,0],[15480,2],[15492,0],[15516,2],[15528,0],[15576,2],[15588,0],[15624,1],[15636,0],[15684,1],[15696,0],[15720,1],[15732,0],[15744,1],[15756,0],[15768,1],[15780,0],[15792,1],[15816,0],[15828,1],[15852,0],[15864,1],[15900,0],[15912,1],[15960,0],[15972,1],[15996,0],[16008,1],[16032,0],[16044,1],[16068,0],[16080,1],[16104,0],[16116,1],[16128,0],[16200,2],[16416,0],[16452,2],[16464,0],[16476,2],[16488,0],[16500,2],[16512,0],[16524,2],[16548,0],[16560,2],[16584,0],[16596,2],[16620,0],[16632,2],[16668,0],[16680,2],[16716,0],[16728,2],[16752,0],[16764,2],[16788,0],[16800,2],[16812,0],[16824,2],[16848,0],[16860,2],[16872,0],[16884,2],[16896,0],[16908,2],[16920,0],[16932,2],[16944,0],[16968,2],[16980,0],[17016,2],[17028,0],[17052,2],[17064,0],[17196,1],[17208,0],[17232,1],[17244,0],[17256,1],[17268,0],[17280,1],[17304,0],[17316,1],[17340,0],[17352,1],[17376,0],[17388,1],[17424,0],[17436,1],[17472,0],[17484,1],[17508,0],[17520,1],[17532,0],[17544,1],[17556,0],[17568,1],[17580,0],[17604,1],[17616,0],[17628,1],[17640,0],[17652,1],[17664,0],[17688,1],[17700,0],[17820,2],[17832,0],[17856,2],[17868,0],[17880,2],[17892,0],[17904,2],[17928,0],[17940,2],[17952,0],[17964,2],[17988,0],[18000,2],[18024,0],[18036,2],[18060,0],[18072,2],[18084,0],[18096,2],[18108,0],[18120,2],[18132,0],[18144,2],[18156,0],[18168,2],[18180,0],[18192,2],[18204,0],[18216,2],[18228,0],[18240,2],[18252,0],[18264,2],[18276,0],[18288,2],[18300,0],[18312,2],[18336,0],[18348,2],[18360,0],[18372,2],[18396,0],[18408,2],[18420,0],[18432,2],[18456,0],[18468,2],[18492,0],[18504,2],[18516,0],[18528,2],[18552,0],[18564,2],[18576,0],[18588,2],[18612,0],[18624,2],[18636,0],[18648,2],[18660,0],[18672,2],[18696,0],[18708,2],[18720,0],[18732,2],[18744,0],[18756,2],[18768,0],[18792,2],[18804,0],[18816,2],[18828,0],[18840,2],[18852,0],[18864,2],[18876,0],[18888,2],[18900,0],[18924,2],[18936,0],[18972,2],[18984,0],[19032,1],[19164,0],[19272,1],[19284,0],[19320,1],[19332,0],[19368,1],[19380,0],[19392,1],[19404,0],[19428,1],[19440,0],[19452,1],[19464,0],[19476,1],[19488,0],[19500,1],[19512,0],[19524,1],[19536,0],[19548,1],[19572,0],[19584,1],[19596,0],[19608,1],[19620,0],[19632,1],[19656,0],[19668,1],[19680,0],[19692,1],[19704,0],[19716,1],[19728,0],[19740,1],[19752,0],[19764,1],[19776,0],[19788,1],[19800,0],[19812,1],[19836,0],[19848,1],[19860,0],[19872,1],[19896,0],[19908,1],[19932,0],[19944,1],[19980,0],[19992,1],[20028,0],[20040,1],[20064,0],[20076,1],[20112,0],[20124,1],[20148,0],[20160,1],[20196,0],[20208,1],[20220,0],[20232,1],[20256,0],[20268,1],[20280,0],[20304,1],[20316,0],[20328,1],[20340,0],[20376,1],[20388,0],[20520,2],[20532,0],[20568,2],[20580,0],[20592,2],[20604,0],[20616,2],[20628,0],[20640,2],[20664,0],[20676,2],[20688,0],[20700,2],[20724,0],[20736,2],[20760,0],[20772,2],[20796,0],[20808,2],[20832,0],[20844,2],[20868,0],[20880,2],[20904,0],[20916,2],[20928,0],[20940,2],[20952,0],[20964,2],[20976,0],[20988,2],[21012,0],[21024,2],[21036,0],[21060,2],[21072,0],[21084,2],[21096,0],[21144,2],[21156,0],[21228,2],[21240,1],[21252,0],[21312,1],[21324,0],[21336,1],[21348,0],[21372,1],[21588,0],[21600,1],[21612,0],[21624,1],[21636,0],[21648,1],[21660,0],[21672,1],[21696,0],[21708,1],[21720,0],[21732,1],[21744,0],[21756,1],[21780,0],[21792,1],[21804,0],[21828,1],[21840,0],[21852,1],[21864,0],[21876,1],[21888,0],[21912,1],[21924,0],[21936,1],[21948,0],[21972,1],[21984,0],[22008,1],[22020,0],[22056,1],[22068,0],[22176,2],[22188,0],[22212,2],[22224,0],[22248,2],[22260,0],[22272,2],[22284,0],[22296,2],[22308,0],[22320,2],[22332,0],[22344,2],[22368,0],[22380,2],[22416,0],[22428,2],[22464,0],[22476,2],[22488,0],[22500,2],[22524,0],[22536,2],[22560,0],[22572,2],[22596,0],[22608,2],[22620,0],[22632,2],[22644,0],[22656,2],[22668,0],[22680,2],[22692,0],[22704,2],[22716,0],[22740,2],[22752,0],[22776,2],[22788,0],[22860,2],[22872,1],[22884,0],[22968,1],[22980,0],[23004,1],[23016,0],[23028,1],[23040,0],[23052,1],[23076,0],[23088,1],[23100,0],[23112,1],[23136,0],[23148,1],[23184,0],[23196,1],[23244,0],[23256,1],[23292,0],[23304,1],[23328,0],[23340,1],[23352,0],[23364,1],[23376,0],[23388,1],[23412,0],[23424,1],[23436,0],[23460,1],[23472,0],[23484,1],[23496,0],[23508,1],[23520,0],[23544,1],[23556,0],[23748,2],[23760,0],[23772,2],[23784,0],[23796,2],[23820,0],[23832,2],[23856,0],[23868,2],[23904,0],[23916,2],[23952,0],[23964,2],[24000,0],[24012,2],[24036,0],[24048,2],[24072,0],[24084,2],[24108,0],[24120,2],[24132,0],[24144,2],[24168,0],[24192,2],[24204,0],[24228,2],[24240,0],[24264,2],[24276,0],[24372,1],[24384,0],[24396,1],[24408,0],[24420,1],[24432,0],[24444,1],[24456,0],[24468,1],[24516,0],[24528,1],[24576,0],[24588,1],[24636,0],[24648,1],[24684,0],[24696,1],[24720,0],[24732,1],[24756,0],[24768,1],[24792,0],[24804,1],[24816,0],[24828,1],[24840,0],[24852,1],[24864,0],[24888,1],[24900,0],[25008,2],[25284,0],[25296,2],[25308,0],[25320,2],[25332,0],[25344,2],[25380,0],[25392,2],[25404,0],[25416,2],[25428,0],[25440,2],[25464,0],[25476,2],[25488,0],[25500,2],[25512,0],[25524,2],[25536,0],[25548,2],[25560,0],[25572,2],[25584,0],[25596,2],[25608,0],[25620,2],[25632,0],[25668,2],[25680,0],[25716,2],[25728,0],[25824,1],[25836,0],[25860,1],[25872,0],[25896,1],[25920,0],[25932,1],[25944,0],[25956,1],[25968,0],[25980,1],[26016,0],[26028,1],[26232,0],[26244,1],[26268,0],[26280,1],[26292,0],[26304,1],[26316,0],[26328,1],[26340,0],[26352,1],[26364,0],[26376,1],[26388,0],[26400,1],[26412,0],[26436,1],[26448,0],[26472,1],[26484,0],[26532,1],[26544,0],[26712,2],[26724,0],[26832,2],[26844,0],[26988,2],[27000,0],[27096,1],[27108,0],[27192,1],[27204,0],[27288,2],[27300,0],[27372,2],[27384,0],[27420,2],[27432,0],[27456,2],[27468,0],[27492,2],[27504,0],[27528,2],[27540,0],[27552,2],[27564,0],[27576,2],[27588,0],[27612,2],[27624,0],[27636,2],[27648,0],[27696,2],[27708,0],[27744,1],[27756,0],[27792,1],[27804,0],[27816,1],[27828,0],[27840,1],[27852,0],[27864,1],[27900,0],[27912,1],[28140,0],[28152,1],[28212,0],[28224,1],[28248,0],[28260,1],[28272,0],[28284,1],[28296,0],[28308,1],[28320,0],[28332,1],[28344,0],[28464,2],[28476,0],[28500,2],[28512,0],[28524,2],[28536,0],[28548,2],[28560,0],[28572,2],[28584,0],[28596,2],[28608,0],[28620,2],[28632,0],[28644,2],[28656,0],[28668,2],[28680,0],[28692,2],[28704,0],[28716,2],[28728,0],[28752,2],[28764,0],[28848,2],[28860,1],[28872,0],[28980,1],[28992,0],[29040,1],[29052,0],[29076,1],[29088,0],[29136,1],[29148,0],[29220,1],[29232,0],[29412,2],[29424,0],[29508,1],[29520,0],[29532,1],[29544,0],[29556,1],[29568,0],[29580,1],[29592,0],[29604,1],[29640,0],[29652,1],[29688,0],[29700,1],[29736,0],[29748,1],[29784,0],[29796,1],[29832,0],[29844,1],[29856,0],[29868,1],[29892,0],[29904,1],[29916,0],[29928,1],[29940,0],[29952,1],[29964,0],[29976,1],[29988,0],[30000,1],[30012,0],[30036,1],[30048,0],[30072,1],[30084,0],[30192,2],[30204,0],[30228,2],[30240,0],[30264,2],[30276,0],[30288,2],[30708,0],[30720,2],[30756,0],[30768,2],[30792,0],[30804,2],[30840,0],[30852,2],[30864,0],[30876,2],[30888,0],[30900,2],[30912,0],[30936,2],[30948,0],[30960,2],[30972,0],[30984,2],[30996,0],[31020,2],[31032,0],[31068,2],[31080,0],[31248,1],[31260,0],[31308,1],[31320,0],[31356,1],[31368,0],[31392,1],[31404,0],[31416,1],[31428,0],[31440,1],[31452,0],[31476,1],[31488,0],[31500,1],[31512,0],[31524,1],[31548,0],[31560,1],[31572,0],[31584,1],[31608,0],[31620,1],[31632,0],[31644,1],[31668,0],[31680,1],[31704,0],[31716,1],[31728,0],[31740,1],[31752,0],[31764,1],[31776,0],[31788,1],[31800,0],[31812,1],[31824,0],[31836,1],[31860,0],[32076,1],[32088,0],[32100,1],[32112,0],[32136,1],[32148,0],[32172,1],[32184,0],[32220,1],[32232,0],[32256,1],[32268,0],[32316,1],[32328,0],[32520,2],[32532,0],[32556,2],[32568,0],[32592,2],[32604,0],[32616,2],[32628,0],[32640,2],[32664,0],[32676,2],[32688,0],[32700,2],[32712,0],[32724,2],[32748,0],[32760,2],[32772,0],[32784,2],[32808,0],[32820,2],[32844,0],[32856,2],[32880,0],[32892,2],[32916,0],[32928,2],[32952,0],[32964,2],[32976,0],[32988,2],[33000,0],[33012,2],[33024,0],[33048,2],[33060,0],[33096,2],[33108,0],[33192,1],[33204,0],[33264,1],[33276,0],[33312,1],[33324,0],[33360,1],[33372,0],[33396,1],[33408,0],[33432,1],[33444,0],[33468,1],[33480,0],[33492,1],[33504,0],[33516,1],[33528,0],[33540,1],[33552,0],[33564,1],[33588,0],[33600,1],[33636,0],[33648,1],[33672,0],[33684,1],[33708,0],[33720,1],[33732,0],[33744,1],[33756,0],[33780,1],[33804,0],[33816,1],[33840,0],[33852,1],[33876,0],[33888,1],[33900,0],[33912,1],[33924,0],[33936,1],[33948,0],[33960,1],[33972,0],[33984,1],[33996,0],[34008,1],[34020,0],[34044,1],[34056,0],[34080,1],[34092,0],[34116,1],[34128,0],[34212,1],[34224,2],[34236,0],[34284,2],[34296,0],[34320,2],[34332,0],[34344,2],[34356,0],[34368,2],[34380,0],[34392,2],[34416,0],[34428,2],[34452,0],[34464,2],[34500,0],[34512,2],[34536,0],[34548,2],[34572,0],[34584,2],[34596,0],[34608,2],[34632,0],[34644,2],[34668,0],[34680,2],[34692,0],[34716,2],[34728,0],[34740,2],[34752,0],[34764,2],[34776,0],[34788,2],[34800,0],[34824,2],[34836,0],[34872,2],[34884,0],[34944,2],[34956,0],[35040,1],[35052,0],[35112,1],[35124,0],[35160,1],[35172,0],[35184,1],[35196,0],[35220,1],[35232,0],[35244,1],[35256,0],[35280,1],[35292,0],[35304,1],[35316,0],[35328,1],[35340,0],[35352,1],[35364,0],[35376,1],[35388,0],[35400,1],[35412,0],[35424,1],[35436,0],[35448,1],[35460,0],[35472,1],[35484,0],[35496,1],[35508,0],[35520,1],[35532,0],[35544,1],[35556,0],[35580,1],[35592,0],[35604,1],[35616,0],[35640,1],[35652,0],[35664,1],[35676,0],[35700,1],[35712,0],[35748,1],[35760,0],[35772,1],[35784,0],[35808,1],[35820,0],[35844,1],[35856,0],[35892,1],[35904,0],[36132,1],[36144,0],[36180,2],[36192,0],[36312,2],[36324,0],[36384,2],[36396,0],[36444,2],[36456,0],[36480,2],[36492,0],[36528,2],[36540,0],[36564,2],[36576,0],[36600,2],[36612,0],[36624,2],[36636,0],[36660,2],[36672,0],[36684,2],[36696,0],[36708,2],[36720,0],[36744,2],[36756,0],[36768,2],[36780,0],[36792,2],[36804,0],[36828,2],[36840,0],[36864,2],[36876,0],[36888,2],[36900,0],[36912,2],[36924,0],[36948,2],[36960,0],[36972,2],[36984,0],[37008,2],[37020,0],[37056,2],[37068,0],[37080,2],[37092,0],[37116,2],[37128,0],[37152,2],[37164,0],[37188,2],[37200,0],[37236,2],[37248,0],[37284,2],[37296,0],[37332,2],[37344,0],[37368,2],[37380,0],[37416,2],[37428,0],[37476,2],[37488,0],[37740,1],[37752,0],[37812,1],[37824,0],[37884,1],[37896,0],[37932,1],[37944,0],[37968,1],[37980,0],[38004,1],[38016,0],[38040,1],[38052,0],[38076,1],[38088,0],[38112,1],[38124,0],[38136,1],[38148,0],[38172,1],[38184,0],[38196,1],[38208,0],[38232,1],[38244,0],[38256,1],[38268,0],[38292,1],[38304,0],[38328,1],[38340,0],[38376,1],[38388,0],[38412,1],[38424,0],[38460,1],[38472,0],[38508,1],[38520,0],[38556,1],[38568,0],[38604,1],[38616,0],[38652,1],[38664,0],[38700,1],[38712,0],[38760,1],[38772,0],[38844,1],[38856,0],[39048,2],[39360,0],[39372,2],[39384,1],[39396,0],[39420,2],[39432,0],[39444,2],[39456,0],[39480,2],[39492,0],[39516,2],[39528,0],[39552,2],[39564,0],[39588,2],[39600,0],[39648,2],[39660,0]]}],[{"v":2,"trail":3,"skis":true,"kit":0,"keys":[[168,2],[180,0],[204,4],[216,0],[276,4],[288,0],[312,2],[324,0],[336,4],[348,0],[396,4],[408,0],[444,2],[456,4],[468,0],[528,4],[540,0],[624,4],[636,0],[984,4],[996,0],[1056,4],[1068,0],[1140,4],[1152,0],[1176,1],[1188,0],[1224,4],[1236,0],[1320,4],[1332,0],[1428,1],[1440,0],[1464,1],[1476,0],[1524,1],[1536,0],[1620,4],[1632,0],[1680,5],[1692,0],[1752,4],[1764,0],[1836,4],[1848,0],[1920,4],[1932,0],[2016,4],[2028,0],[2148,2],[2172,0],[2196,2],[2208,0],[2256,2],[2268,0],[2352,4],[2364,0],[2436,6],[2448,0],[2508,4],[2520,0],[2592,4],[2604,0],[2652,4],[2664,0],[2724,4],[2736,0],[3000,2],[3012,0],[3144,4],[3156,1],[3168,0],[3180,1],[3192,0],[3204,1],[3216,0],[3228,1],[3264,4],[3276,1],[3300,0],[3312,1],[3348,0],[3360,1],[3372,0],[3384,1],[3408,0],[3432,1],[3444,0],[3456,1],[3468,4],[3480,1],[3492,0],[3516,1],[3528,0],[3540,1],[3552,0],[3576,1],[3588,0],[3624,1],[3636,0],[3684,1],[3696,0],[3804,2],[3816,0],[3852,2],[3864,0],[3876,2],[3888,0],[3900,2],[3912,0],[3924,2],[3936,0],[3948,2],[3960,0],[3972,2],[3984,0],[4008,2],[4020,0],[4044,2],[4056,0],[4092,2],[4104,0],[4152,2],[4164,0],[4224,2],[4236,0],[4308,2],[4320,0],[4380,2],[4392,0],[4524,1],[4536,0],[4548,1],[4560,0],[4572,1],[4584,0],[4596,1],[4620,0],[4632,1],[4656,0],[4668,1],[4704,0],[4716,1],[4752,0],[4764,1],[4800,0],[4812,1],[4836,0],[4848,1],[4860,0],[4872,1],[4884,0],[4896,1],[4920,0],[4932,1],[4944,0],[4956,1],[4968,0],[4992,1],[5004,0],[5016,1],[5028,0],[5052,1],[5064,0],[5100,1],[5112,0],[5232,2],[5244,0],[5304,2],[5316,0],[5352,2],[5520,0],[5544,2],[5556,0],[5580,2],[5592,0],[5604,2],[5616,0],[5640,2],[5652,0],[5664,2],[5676,0],[5700,2],[5712,0],[5724,2],[5736,0],[5748,2],[5760,0],[5784,2],[5796,0],[5808,2],[5820,0],[5832,2],[5844,0],[5868,2],[5880,0],[5892,2],[5904,0],[5916,2],[5928,0],[5952,2],[5964,0],[5976,2],[5988,0],[6000,2],[6012,0],[6036,2],[6048,0],[6060,2],[6072,0],[6084,2],[6096,0],[6108,2],[6132,0],[6144,2],[6156,0],[6168,2],[6180,0],[6192,2],[6204,0],[6216,2],[6228,0],[6240,2],[6252,0],[6264,2],[6276,0],[6288,2],[6300,0],[6312,2],[6324,0],[6336,2],[6348,0],[6360,2],[6372,0],[6384,2],[6396,0],[6420,2],[6432,0],[6456,2],[6468,0],[6504,2],[6516,0],[6636,1],[6648,0],[6660,1],[6672,0],[6684,1],[6696,0],[6708,1],[6720,0],[6732,1],[6756,0],[6768,1],[6780,0],[6792,1],[6816,0],[6828,1],[6852,0],[6864,1],[6900,0],[6912,1],[6936,0],[6948,1],[6972,0],[6984,1],[6996,0],[7008,1],[7032,0],[7044,1],[7056,0],[7080,1],[7092,0],[7104,1],[7116,0],[7128,1],[7140,0],[7152,1],[7164,0],[7200,1],[7212,0],[7236,2],[7464,0],[7488,2],[7500,0],[7536,2],[7548,0],[7572,2],[7584,0],[7608,2],[7620,0],[7644,2],[7656,0],[7680,2],[7692,0],[7704,2],[7716,0],[7728,2],[7740,0],[7752,2],[7764,0],[7776,2],[7788,0],[7800,2],[7812,0],[7824,2],[7836,0],[7848,2],[7860,0],[7872,2],[7884,0],[7896,2],[7908,0],[7920,2],[7932,0],[7944,2],[7956,0],[7968,2],[7980,0],[7992,2],[8004,0],[8016,2],[8028,0],[8040,2],[8052,0],[8064,2],[8076,0],[8088,2],[8100,0],[8124,2],[8136,0],[8148,2],[8160,0],[8184,2],[8196,0],[8208,2],[8220,0],[8232,2],[8244,0],[8280,2],[8292,0],[8316,2],[8328,0],[8376,2],[8388,0],[8532,1],[8544,0],[8580,1],[8592,0],[8604,1],[8616,0],[8628,1],[8640,0],[8652,1],[8664,0],[8676,1],[8688,0],[8700,1],[8724,0],[8736,1],[8748,0],[8760,1],[8784,0],[8796,1],[8820,0],[8832,1],[8856,0],[8868,1],[8892,0],[8904,1],[8928,0],[8940,1],[8964,0],[8976,1],[8988,0],[9000,1],[9012,0],[9024,1],[9036,0],[9060,1],[9072,0],[9084,1],[9096,0],[9132,1],[9144,0],[9180,1],[9192,0],[9264,1],[9276,2],[9288,0],[9396,2],[9408,0],[9432,2],[9444,0],[9468,2],[9480,0],[9492,2],[9504,0],[9516,2],[9528,0],[9540,2],[9552,0],[9564,2],[9588,0],[9600,2],[9612,0],[9624,2],[9648,0],[9660,2],[9672,0],[9684,2],[9696,0],[9708,2],[9720,0],[9732,2],[9756,0],[9768,2],[9792,0],[9804,2],[9816,0],[9828,2],[9840,0],[9852,2],[9864,0],[9876,2],[9888,0],[9900,2],[9912,0],[9924,2],[9960,0],[10020,1],[10104,0],[10116,2],[10128,0],[10296,1],[10308,0],[10344,1],[10356,0],[10380,1],[10392,0],[10404,1],[10416,0],[10440,1],[10452,0],[10464,1],[10476,0],[10488,1],[10500,0],[10512,1],[10524,0],[10536,1],[10548,0],[10560,1],[10572,0],[10584,1],[10608,0],[10620,1],[10644,0],[10656,1],[10680,0],[10692,1],[10716,0],[10728,1],[10740,0],[10752,1],[10776,0],[10788,1],[10800,0],[10812,1],[10824,0],[10836,1],[10848,0],[10860,1],[10872,0],[10896,1],[10908,0],[10932,1],[10944,0],[10992,1],[11004,0],[11064,2],[11076,0],[11148,2],[11160,0],[11184,2],[11196,0],[11208,2],[11220,0],[11232,2],[11244,0],[11256,2],[11268,0],[11280,2],[11292,0],[11304,2],[11316,0],[11328,2],[11340,0],[11352,2],[11364,0],[11376,2],[11388,0],[11400,2],[11412,0],[11436,2],[11460,0],[11472,2],[11484,0],[11496,2],[11508,0],[11520,2],[11544,0],[11556,2],[11568,0],[11580,2],[11592,0],[11604,2],[11628,0],[11640,2],[11652,0],[11664,2],[11688,0],[11700,2],[11724,0],[11736,2],[11760,0],[11772,2],[11796,0],[11808,2],[11820,0],[11832,2],[11844,0],[11856,2],[11880,0],[11892,2],[11904,0],[11916,2],[11928,0],[11952,2],[11964,0],[12024,2],[12036,1],[12048,0],[12084,1],[12096,0],[12120,1],[12144,0],[12156,1],[12192,0],[12204,1],[12588,0],[12600,1],[12612,0],[12624,1],[12636,0],[12648,1],[12660,0],[12672,1],[12684,0],[12720,1],[12732,0],[12828,2],[12840,0],[12864,2],[12876,0],[12888,2],[12900,0],[12912,2],[12924,0],[12936,2],[12948,0],[12960,2],[12972,0],[12984,2],[13008,0],[13020,2],[13032,0],[13044,2],[13056,0],[13068,2],[13092,0],[13104,2],[13116,0],[13128,2],[13140,0],[13152,2],[13164,0],[13176,2],[13188,0],[13212,2],[13224,0],[13248,2],[13260,0],[13296,2],[13308,0],[13392,2],[13404,0],[13500,1],[13512,0],[13560,1],[13572,0],[13620,1],[13632,0],[13668,1],[13680,0],[13704,1],[13716,0],[13752,1],[13764,0],[13788,1],[13800,0],[13812,1],[13824,0],[13836,1],[13848,0],[13872,1],[13884,0],[13896,1],[13920,0],[13932,1],[13944,0],[13956,1],[13968,0],[13980,1],[14004,0],[14016,1],[14028,0],[14040,1],[14052,0],[14064,1],[14076,0],[14088,1],[14100,0],[14112,1],[14124,0],[14136,1],[14148,0],[14160,1],[14172,0],[14184,1],[14196,0],[14280,2],[14304,0],[14316,2],[14328,0],[14340,2],[14352,0],[14376,1],[14388,0],[14460,2],[14472,0],[14568,2],[14580,0],[14952,2],[15192,1],[15288,0],[15336,2],[15348,0],[15672,1],[15684,0],[15720,1],[15732,0],[15744,1],[15756,0],[15768,1],[15780,0],[15792,1],[15816,0],[15840,1],[15984,0],[15996,1],[16008,0],[16020,1],[16032,0],[16044,1],[16056,0],[16068,1],[16080,0],[16092,1],[16104,0],[16116,1],[16128,0],[16140,1],[16152,0],[16164,1],[16176,0],[16188,1],[16200,0],[16212,1],[16224,0],[16248,1],[16260,0],[16272,1],[16284,0],[16308,1],[16320,0],[16332,1],[16344,0],[16368,1],[16380,0],[16392,1],[16404,0],[16428,1],[16440,0],[16464,1],[16476,0],[16536,1],[16548,0],[16632,2],[16644,0],[16692,2],[16704,0],[16752,2],[16764,0],[16788,2],[16800,0],[16824,2],[16836,0],[16860,2],[16872,0],[16884,2],[16896,0],[16908,2],[16920,0],[16932,2],[16956,0],[16968,2],[16980,0],[16992,2],[17004,0],[17016,2],[17040,0],[17052,2],[17064,0],[17076,2],[17088,0],[17100,2],[17112,0],[17124,2],[17136,0],[17148,2],[17172,0],[17184,2],[17196,0],[17208,2],[17220,0],[17244,2],[17256,0],[17268,2],[17280,0],[17292,2],[17304,0],[17316,2],[17328,0],[17352,2],[17364,0],[17496,1],[17508,0],[17532,1],[17544,0],[17556,1],[17568,0],[17592,1],[17604,0],[17616,1],[17640,0],[17652,1],[17664,0],[17676,1],[17688,0],[17700,1],[17724,0],[17736,1],[17760,0],[17772,1],[17796,0],[17808,1],[17832,0],[17844,1],[17856,0],[17868,1],[17892,0],[17904,1],[17916,0],[17928,1],[17964,0],[17976,1],[18000,0],[18012,1],[18048,0],[18060,1],[18072,0],[18084,1],[18108,0],[18120,1],[18132,0],[18144,1],[18168,0],[18180,1],[18192,0],[18204,1],[18216,0],[18228,1],[18240,0],[18252,1],[18264,0],[18288,1],[18300,0],[18312,1],[18324,0],[18348,1],[18360,0],[18384,1],[18396,0],[18456,1],[18468,2],[18480,0],[18600,2],[18612,0],[18648,2],[18660,0],[18684,2],[18696,0],[18720,2],[18732,0],[18744,2],[18756,0],[18780,2],[18792,0],[18804,2],[18816,0],[18840,2],[18852,0],[18864,2],[18876,0],[18900,2],[18912,0],[18924,2],[18936,0],[18948,2],[18960,0],[18972,2],[19056,0],[19128,2],[19140,0],[19152,2],[19164,0],[19188,2],[19200,0],[19212,2],[19224,0],[19248,2],[19260,0],[19284,2],[19296,0],[19320,2],[19332,0],[19380,2],[19392,0],[19428,2],[19440,0],[19476,2],[19488,0],[19512,2],[19524,0],[19548,2],[19560,0],[19596,2],[19608,0],[19644,2],[19656,0],[19692,2],[19704,0],[19896,1],[19908,0],[19944,1],[19956,0],[19980,1],[19992,0],[20016,1],[20028,0],[20040,1],[20052,0],[20076,1],[20088,0],[20112,1],[20124,0],[20148,1],[20160,0],[20196,1],[20208,0],[20256,1],[20268,0],[20316,1],[20328,0],[20376,1],[20388,0],[20412,1],[20424,0],[20460,1],[20472,0],[20508,1],[20520,0],[20580,1],[20592,0],[20640,1],[20652,0],[20700,1],[20712,0],[20748,1],[20760,0],[20808,1],[20820,0],[20952,2],[20964,0],[21012,2],[21024,0],[21060,2],[21072,0],[21096,2],[21108,0],[21120,2],[21132,0],[21144,2],[21156,0],[21180,2],[21192,0],[21204,2],[21216,0],[21228,2],[21252,0],[21264,2],[21276,0],[21288,2],[21300,0],[21312,2],[21336,0],[21348,2],[21360,0],[21372,2],[21396,0],[21408,2],[21420,0],[21432,2],[21456,0],[21468,2],[21480,0],[21492,2],[21516,0],[21528,2],[21540,0],[21552,2],[21564,0],[21576,2],[21588,0],[21600,2],[21612,0],[21636,2],[21648,0],[21672,2],[21684,0],[21744,1],[21924,0],[21972,1],[21984,0],[22020,1],[22032,0],[22044,1],[22056,0],[22080,1],[22092,0],[22104,1],[22116,0],[22128,1],[22140,0],[22152,1],[22164,0],[22176,1],[22200,0],[22212,1],[22224,0],[22236,1],[22260,0],[22272,1],[22284,0],[22296,1],[22320,0],[22332,1],[22344,0],[22356,1],[22368,0],[22380,1],[22392,0],[22404,1],[22416,0],[22428,1],[22440,0],[22452,1],[22464,0],[22476,1],[22488,0],[22512,1],[22524,0],[22536,1],[22548,0],[22560,1],[22572,0],[22596,1],[22608,0],[22632,1],[22644,0],[22668,1],[22680,0],[22824,2],[22836,0],[22860,2],[22872,0],[22896,2],[22908,0],[22932,2],[22944,0],[22956,2],[22968,0],[23028,2],[23040,0],[23052,2],[23064,0],[23076,2],[23100,0],[23112,2],[23124,0],[23136,2],[23160,0],[23172,2],[23184,0],[23196,2],[23208,0],[23220,2],[23244,0],[23256,2],[23268,0],[23280,2],[23292,0],[23304,2],[23328,0],[23352,2],[23364,0],[23376,2],[23388,0],[23400,2],[23412,0],[23436,2],[23448,0],[23472,2],[23484,0],[23652,1],[23664,0],[23688,1],[23700,0],[23712,1],[23724,0],[23736,1],[23748,0],[23760,1],[23772,0],[23784,1],[23796,0],[23808,1],[23832,0],[23844,1],[23856,0],[23868,1],[23892,0],[23904,1],[23916,0],[23928,1],[23940,0],[23952,1],[23964,0],[23976,1],[23988,0],[24000,1],[24012,0],[24024,1],[24036,0],[24048,1],[24060,0],[24084,1],[24096,0],[24108,1],[24120,0],[24132,1],[24144,0],[24156,1],[24168,0],[24192,1],[24204,0],[24216,1],[24228,0],[24240,1],[24252,0],[24264,1],[24276,0],[24288,1],[24300,0],[24324,1],[24336,0],[24348,1],[24360,0],[24384,1],[24396,0],[24408,1],[24420,0],[24432,1],[24444,0],[24456,1],[24468,0],[24492,1],[24504,0],[24540,1],[24552,0],[24660,2],[24672,0],[24696,2],[24708,0],[24720,2],[24732,0],[24744,2],[24756,0],[24768,2],[24792,0],[24804,2],[24828,0],[24840,2],[24876,0],[24888,2],[24936,0],[24948,2],[24984,0],[24996,2],[25044,0],[25056,2],[25080,0],[25092,2],[25104,0],[25116,2],[25140,0],[25164,2],[25176,0],[25188,2],[25200,0],[25248,2],[25260,1],[25272,0],[25332,1],[25344,0],[25356,1],[25368,0],[25380,1],[25392,0],[25404,1],[25776,0],[25788,1],[25824,0],[25836,1],[25860,0],[25872,1],[25884,0],[25896,1],[25908,0],[25920,1],[25944,0],[25968,1],[25980,0],[25992,1],[26004,0],[26016,1],[26028,0],[26052,1],[26064,0],[26088,1],[26100,0],[26160,1],[26172,0],[26244,2],[26256,0],[26316,2],[26328,0],[26376,2],[26388,0],[26424,2],[26436,0],[26472,2],[26484,0],[26508,2],[26520,0],[26544,2],[26556,0],[26580,2],[26592,0],[26616,2],[26628,0],[26652,2],[26664,0],[26676,2],[26688,0],[26712,2],[26724,0],[26736,2],[26748,0],[26760,2],[26772,0],[26784,2],[26796,0],[26808,2],[26820,0],[26832,2],[26844,0],[26868,2],[26880,0],[26892,2],[26904,0],[26916,2],[26928,0],[26952,2],[26964,0],[26976,2],[26988,0],[27024,2],[27036,0],[27060,2],[27072,0],[27120,2],[27132,0],[27204,1],[27216,0],[27252,1],[27264,0],[27276,1],[27288,0],[27300,1],[27312,0],[27324,1],[27336,0],[27348,1],[27372,0],[27384,1],[27396,0],[27408,1],[27432,0],[27444,1],[27468,0],[27480,1],[27492,0],[27504,1],[27528,0],[27540,1],[27552,0],[27564,1],[27588,0],[27600,1],[27624,0],[27636,1],[27660,0],[27672,1],[27684,0],[27696,1],[27708,0],[27720,1],[27732,0],[27744,1],[27756,0],[27768,1],[27780,0],[27804,1],[27816,0],[27828,1],[27840,0],[27852,1],[27864,0],[27888,1],[27900,0],[27924,1],[27936,0],[27972,1],[27984,0],[28128,2],[28140,0],[28176,2],[28188,0],[28200,2],[28212,0],[28236,2],[28248,0],[28260,2],[28272,0],[28284,2],[28296,0],[28308,2],[28320,0],[28332,2],[28344,0],[28356,2],[28380,0],[28392,2],[28560,0],[28572,2],[28584,0],[28596,2],[28608,0],[28632,2],[28644,0],[28656,2],[28668,0],[28704,2],[28716,0],[28740,2],[28752,0],[28788,2],[28800,0],[28848,2],[28860,0],[28956,1],[28968,0],[28992,1],[29004,0],[29028,1],[29040,0],[29052,1],[29076,0],[29088,1],[29100,0],[29112,1],[29124,0],[29136,1],[29172,0],[29184,1],[29208,0],[29220,1],[29244,0],[29256,1],[29280,0],[29292,1],[29304,0],[29316,1],[29340,0],[29352,1],[29364,0],[29376,1],[29400,0],[29412,1],[29424,0],[29436,1],[29448,0],[29460,1],[29472,0],[29484,1],[29496,0],[29508,1],[29520,0],[29544,1],[29556,0],[29580,1],[29592,0],[29640,1],[29652,0],[29748,2],[29760,0],[29796,2],[29808,0],[29832,2],[29844,0],[29856,2],[29868,0],[29880,2],[29892,0],[29904,2],[29928,0],[29940,2],[29952,0],[29964,2],[29988,0],[30000,2],[30012,0],[30024,2],[30048,0],[30060,2],[30096,0],[30108,2],[30132,0],[30144,2],[30168,0],[30180,2],[30192,0],[30204,2],[30228,0],[30240,2],[30252,0],[30264,2],[30288,0],[30300,2],[30312,0],[30324,2],[30336,0],[30348,2],[30360,0],[30384,2],[30396,0],[30408,2],[30420,0],[30444,2],[30456,0],[30480,2],[30492,0],[30528,2],[30540,0],[30672,1],[30684,0],[30720,1],[30996,0],[31008,1],[31020,0],[31032,1],[31044,0],[31056,1],[31068,0],[31080,1],[31092,0],[31104,1],[31116,0],[31128,1],[31140,0],[31152,1],[31164,0],[31176,1],[31188,0],[31200,1],[31212,0],[31236,1],[31248,0],[31272,1],[31284,0],[31320,1],[31332,0],[31416,1],[31428,2],[31440,0],[31488,2],[31500,0],[31524,2],[31536,0],[31548,2],[31560,0],[31572,2],[31584,0],[31596,2],[31608,0],[31620,2],[31644,0],[31656,2],[31680,0],[31692,2],[31728,0],[31740,2],[31752,0],[31764,2],[31788,0],[31800,2],[31824,0],[31836,2],[31860,0],[31872,2],[31884,0],[31896,2],[31908,0],[31920,2],[31932,0],[31956,2],[31968,0],[31980,2],[31992,0],[32004,2],[32016,0],[32052,2],[32064,0],[32220,1],[32232,0],[32256,1],[32268,0],[32292,1],[32304,0],[32316,1],[32328,0],[32340,1],[32352,0],[32376,1],[32388,0],[32412,1],[32424,0],[32436,1],[32460,0],[32472,1],[32496,0],[32508,1],[32532,0],[32544,1],[32568,0],[32580,1],[32592,0],[32604,1],[32628,0],[32640,1],[32652,0],[32664,1],[32676,0],[32700,1],[32712,0],[32724,1],[32736,0],[32748,1],[32760,0],[32784,1],[32796,0],[32832,1],[32844,0],[32904,1],[32916,2],[32928,0],[33012,2],[33024,0],[33060,2],[33072,0],[33096,2],[33108,0],[33120,2],[33132,0],[33156,2],[33168,0],[33180,2],[33204,0],[33216,2],[33228,0],[33240,2],[33252,0],[33264,2],[33276,0],[33288,2],[33312,0],[33324,2],[33336,0],[33348,2],[33360,0],[33372,2],[33384,0],[33396,2],[33420,0],[33432,2],[33444,0],[33456,2],[33480,0],[33492,2],[33504,0],[33516,2],[33528,0],[33540,2],[33552,0],[33564,2],[33576,0],[33600,2],[33612,0],[33648,2],[33660,1],[33672,0],[33780,1],[33792,0],[33828,1],[33840,0],[33876,1],[33888,0],[33912,1],[33924,0],[33936,1],[33948,0],[33972,1],[33984,0],[34008,1],[34020,0],[34044,1],[34056,0],[34080,1],[34092,0],[34104,1],[34116,0],[34128,1],[34140,0],[34152,1],[34164,0],[34176,1],[34200,0],[34212,1],[34224,0],[34236,1],[34260,0],[34272,1],[34284,0],[34296,1],[34320,0],[34332,1],[34356,0],[34368,1],[34380,0],[34392,1],[34416,0],[34428,1],[34440,0],[34452,1],[34476,0],[34488,1],[34500,0],[34512,1],[34524,0],[34536,1],[34548,0],[34572,1],[34584,0],[34608,1],[34620,0],[34644,1],[34656,0],[34716,1],[34728,0],[34812,2],[34824,0],[34884,2],[34896,0],[34932,2],[34944,0],[34968,2],[34980,0],[34992,2],[35004,0],[35028,2],[35040,0],[35052,2],[35064,0],[35076,2],[35088,0],[35112,2],[35232,0],[35244,2],[35256,0],[35268,2],[35280,0],[35292,2],[35304,0],[35316,2],[35328,0],[35340,2],[35352,0],[35376,2],[35388,0],[35400,2],[35412,0],[35424,2],[35436,0],[35448,2],[35460,0],[35472,2],[35484,0],[35496,2],[35508,0],[35532,2],[35544,0],[35556,2],[35568,0],[35580,2],[35592,0],[35616,2],[35628,0],[35652,2],[35664,0],[35676,2],[35688,0],[35700,2],[35712,0],[35736,2],[35748,0],[35772,2],[35784,0],[35796,2],[35808,0],[35832,2],[35844,0],[35856,2],[35868,0],[35892,2],[35904,0],[35916,2],[35928,0],[35952,2],[35964,0],[35976,2],[35988,0],[36012,2],[36024,0],[36048,2],[36060,0],[36084,2],[36096,0],[36120,2],[36132,0],[36288,1],[36300,0],[36324,1],[36336,0],[36348,1],[36360,0],[36372,1],[36396,0],[36408,1],[36432,0],[36444,1],[36468,0],[36480,1],[36492,0],[36504,1],[36528,0],[36540,1],[36552,0],[36564,1],[36588,0],[36600,1],[36612,0],[36624,1],[36636,0],[36648,1],[36660,0],[36672,1],[36684,0],[36696,1],[36708,0],[36720,1],[36732,0],[36744,1],[36756,0],[36780,1],[36792,0],[36816,1],[36828,0],[36876,1],[36888,0],[36948,2],[36960,0],[37008,2],[37020,0],[37044,2],[37056,0],[37080,2],[37092,0],[37104,2],[37116,0],[37128,2],[37140,0],[37152,2],[37164,0],[37176,2],[37188,0],[37200,2],[37212,0],[37224,2],[37248,0],[37260,2],[37272,0],[37284,2],[37308,0],[37320,2],[37332,0],[37344,2],[37368,0],[37380,2],[37392,0],[37404,2],[37416,0],[37428,2],[37440,0],[37452,2],[37464,0],[37476,2],[37488,0],[37500,2],[37512,0],[37536,2],[37548,0],[37572,2],[37584,0],[37608,2],[37620,0],[37728,1],[37956,0],[37968,1],[37980,0],[37992,1],[38004,0],[38016,1],[38028,0],[38040,1],[38052,0],[38064,1],[38076,0],[38088,1],[38100,0],[38112,1],[38136,0],[38148,1],[38160,0],[38172,1],[38184,0],[38196,1],[38220,0],[38232,1],[38244,0],[38256,1],[38280,0],[38292,1],[38304,0],[38316,1],[38340,0],[38352,1],[38364,0],[38376,1],[38388,0],[38400,1],[38412,0],[38436,1],[38448,0],[38460,1],[38472,0],[38496,1],[38508,0],[38520,1],[38532,0],[38556,1],[38568,0],[38604,1],[38616,0],[38676,1],[38688,2],[38700,0],[38784,2],[38796,0],[38832,2],[38844,0],[38868,2],[38880,0],[38904,2],[38916,0],[38928,2],[38940,0],[38952,2],[38964,0],[38976,2],[38988,0],[39000,2],[39012,0],[39024,2],[39036,0],[39048,2],[39072,0],[39084,2],[39096,0],[39108,2],[39120,0],[39132,2],[39144,0],[39156,2],[39168,0],[39180,2],[39192,0],[39204,2],[39216,0],[39228,2],[39240,0],[39252,2],[39264,0],[39276,2],[39288,0],[39300,2],[39312,0],[39324,2],[39336,0],[39348,2],[39360,0],[39372,2],[39384,0],[39408,2],[39420,0],[39432,2],[39444,0],[39456,2],[39468,0],[39504,2],[39516,0],[39540,2],[39552,0],[39660,1],[39804,0],[39840,1],[39852,0],[39888,1],[39900,0],[39924,1],[39936,0],[39948,1],[39960,0],[39972,1],[39984,0],[39996,1],[40008,0],[40020,1],[40032,0],[40044,1],[40056,0],[40068,1],[40080,0],[40092,1],[40104,0],[40116,1],[40128,0],[40140,1],[40152,0],[40164,1],[40176,0],[40188,1],[40200,0],[40212,1],[40224,0],[40236,1],[40260,0],[40272,1],[40284,0],[40296,1],[40308,0],[40320,1],[40332,0],[40344,1],[40356,0],[40368,1],[40380,0],[40392,1],[40404,0],[40416,1],[40428,0],[40452,1],[40464,0],[40488,1],[40500,0],[40512,1],[40524,0],[40548,1],[40560,0],[40584,1],[40596,0],[40632,1],[40644,0],[40692,1],[40704,0],[40812,2],[40824,0],[40884,2],[40896,0],[40920,2],[40932,0],[40956,2],[40968,0],[40980,2],[40992,0],[41016,2],[41028,0],[41040,2],[41052,0],[41064,2],[41076,0],[41088,2],[41100,0],[41112,2],[41124,0],[41136,2],[41148,0],[41160,2],[41172,0],[41184,2],[41196,0],[41220,2],[41232,0],[41244,2],[41256,0],[41268,2],[41280,0],[41304,2],[41316,0],[41328,2],[41340,0],[41364,2],[41376,0],[41400,2],[41412,0],[41448,2],[41460,0],[41496,2],[41508,0],[41568,2],[41580,0],[41736,1],[41748,0],[41808,1],[41820,0],[41868,1],[41880,0],[41916,1],[41928,0],[41964,1],[41976,0],[42012,1],[42024,0],[42048,1],[42060,0],[42084,1],[42096,0],[42120,1],[42132,0],[42168,1],[42180,0],[42204,1],[42216,0],[42240,1],[42252,0],[42276,1],[42288,0],[42300,1],[42312,0],[42324,1],[42420,0],[42492,1],[42504,0],[42576,1],[42588,0],[42660,1],[42672,0],[43008,2],[43020,0],[43104,1],[43116,0]]},{"v":2,"trail":3,"skis":false,"kit":0,"keys":[[156,2],[168,1],[180,2],[192,0],[204,4],[216,0],[276,4],[288,0],[312,2],[324,0],[336,4],[348,0],[396,4],[408,0],[432,2],[444,1],[456,6],[468,0],[540,4],[552,0],[624,4],[636,0],[984,4],[996,0],[1056,4],[1068,0],[1152,4],[1164,0],[1224,5],[1236,0],[1320,4],[1332,0],[1440,1],[1452,0],[1488,1],[1500,0],[1536,1],[1548,2],[1560,1],[1572,0],[1620,4],[1632,0],[1680,5],[1692,0],[1752,4],[1764,0],[1836,4],[1848,0],[1920,4],[1932,0],[2028,4],[2040,0],[2148,2],[2160,0],[2184,2],[2196,0],[2208,2],[2220,1],[2232,2],[2244,0],[2352,4],[2364,0],[2400,2],[2412,0],[2436,4],[2448,0],[2508,4],[2520,0],[2592,4],[2604,0],[2652,4],[2664,0],[2724,4],[2736,0],[2964,2],[2976,1],[2988,2],[3000,0],[3144,4],[3156,1],[3168,0],[3180,1],[3192,0],[3204,1],[3216,0],[3228,1],[3240,0],[3252,5],[3264,1],[3288,0],[3300,1],[3336,0],[3348,1],[3372,0],[3384,1],[3396,0],[3408,1],[3420,0],[3432,1],[3444,0],[3456,1],[3468,4],[3480,1],[3492,0],[3516,1],[3528,0],[3540,1],[3552,0],[3576,1],[3588,0],[3612,1],[3624,0],[3660,1],[3672,0],[3696,4],[3708,0],[3732,1],[3744,2],[3756,4],[3768,0],[3816,4],[3828,0],[3864,6],[3876,0],[3900,2],[3912,4],[3924,2],[3936,0],[3948,2],[3960,0],[3972,2],[3984,6],[3996,0],[4008,2],[4032,0],[4044,6],[4056,2],[4092,0],[4104,2],[4188,0],[4200,2],[4308,0],[4320,2],[4380,0],[4392,2],[4428,0],[4440,2],[4464,0],[4476,2],[4488,4],[4500,2],[4512,0],[4524,2],[4536,0],[4548,2],[4560,0],[4584,4],[4596,6],[4608,0],[4644,2],[4656,1],[4668,2],[4680,1],[4692,2],[4704,1],[4716,4],[4728,0],[4788,4],[4800,0],[4812,1],[4824,0],[4848,1],[4860,4],[4872,1],[4884,0],[4896,1],[4908,0],[4920,4],[4932,1],[4944,0],[4956,1],[4968,0],[4980,1],[4992,5],[5004,0],[5016,1],[5028,0],[5040,1],[5052,0],[5064,1],[5088,0],[5100,5],[5112,1],[5124,0],[5136,1],[5160,0],[5172,1],[5184,0],[5196,1],[5220,0],[5232,1],[5244,0],[5256,1],[5268,0],[5328,2],[5424,0],[5436,1],[5448,0],[5484,1],[5496,0],[5556,1],[5568,2],[5580,1],[5592,2],[5604,0],[5688,4],[5700,6],[5712,0],[5748,2],[5760,0],[5784,2],[5796,0],[5820,2],[5832,0],[5856,2],[5868,0],[5880,2],[5892,0],[5904,6],[5916,0],[5928,2],[5940,0],[5952,2],[5964,0],[5976,2],[5988,0],[6000,2],[6012,4],[6024,2],[6036,0],[6048,2],[6060,0],[6072,2],[6084,0],[6096,2],[6108,0],[6120,2],[6132,4],[6144,2],[6168,0],[6180,2],[6192,0],[6204,2],[6216,0],[6228,2],[6240,0],[6252,6],[6264,2],[6276,0],[6288,2],[6300,0],[6312,2],[6324,0],[6336,2],[6348,0],[6372,2],[6384,0],[6408,2],[6420,0],[6456,4],[6468,0],[6612,1],[6624,0],[6636,4],[6648,0],[6672,1],[6684,0],[6720,1],[6732,0],[6756,5],[6768,0],[6792,1],[6804,0],[6828,1],[6840,4],[6852,1],[6864,0],[6888,1],[6900,0],[6924,1],[6936,4],[6948,1],[6960,0],[6984,1],[6996,0],[7008,1],[7020,0],[7032,5],[7044,0],[7056,1],[7068,0],[7080,1],[7092,0],[7104,1],[7116,0],[7128,1],[7152,0],[7164,1],[7176,0],[7188,5],[7200,1],[7212,0],[7224,1],[7248,0],[7260,1],[7284,0],[7296,1],[7320,0],[7332,1],[7344,0],[7356,1],[7368,0],[7380,1],[7392,0],[7404,1],[7416,0],[7428,1],[7440,0],[7464,1],[7476,0],[7488,1],[7500,0],[7524,1],[7536,0],[7560,1],[7572,0],[7656,2],[7800,0],[7824,2],[7836,0],[7884,2],[7896,0],[7944,2],[7956,0],[7980,2],[7992,0],[8016,2],[8028,0],[8052,2],[8064,0],[8076,6],[8088,0],[8112,2],[8124,0],[8136,2],[8148,0],[8160,6],[8172,0],[8184,2],[8196,0],[8208,2],[8220,0],[8232,2],[8244,0],[8256,2],[8268,0],[8292,2],[8304,4],[8316,2],[8328,0],[8340,2],[8352,0],[8364,2],[8376,0],[8388,2],[8400,0],[8424,2],[8436,0],[8448,2],[8460,0],[8472,2],[8484,0],[8496,2],[8508,0],[8532,2],[8544,0],[8568,2],[8580,0],[8592,2],[8604,0],[8616,2],[8628,0],[8652,2],[8664,0],[8676,2],[8688,0],[8712,2],[8724,0],[8748,2],[8760,0],[8784,2],[8796,0],[8820,4],[8832,2],[8844,0],[8880,2],[8892,0],[8988,4],[9000,0],[9048,1],[9060,0],[9096,5],[9108,0],[9120,1],[9132,0],[9156,1],[9168,0],[9180,1],[9192,0],[9204,1],[9216,0],[9228,5],[9240,1],[9252,0],[9264,1],[9276,0],[9288,1],[9312,0],[9324,1],[9336,0],[9348,1],[9360,5],[9372,0],[9384,1],[9396,0],[9408,1],[9432,0],[9444,1],[9468,0],[9480,1],[9492,0],[9504,1],[9516,0],[9528,1],[9552,0],[9564,1],[9576,0],[9600,1],[9612,0],[9624,1],[9636,0],[9660,1],[9672,0],[9708,1],[9720,0],[9744,1],[9756,2],[9768,1],[9780,0],[9828,1],[9840,2],[9852,1],[9864,2],[9876,0],[9948,4],[9960,0],[10032,2],[10044,0],[10068,4],[10080,2],[10092,0],[10104,2],[10116,0],[10140,2],[10152,0],[10164,6],[10176,0],[10188,2],[10200,0],[10212,2],[10224,0],[10236,2],[10248,0],[10260,2],[10272,0],[10284,2],[10296,0],[10308,2],[10320,0],[10332,2],[10344,4],[10356,2],[10368,0],[10380,2],[10392,0],[10404,2],[10428,0],[10440,2],[10452,0],[10464,2],[10476,0],[10488,2],[10500,0],[10512,2],[10524,0],[10536,2],[10548,0],[10560,2],[10572,0],[10584,2],[10608,4],[10620,2],[10644,0],[10668,2],[10680,0],[10704,2],[10716,0],[10752,2],[10764,0],[10800,2],[10812,0],[10884,6],[10896,1],[10908,0],[11004,4],[11016,1],[11028,0],[11052,1],[11064,0],[11088,1],[11100,0],[11124,1],[11136,0],[11160,1],[11172,0],[11184,1],[11196,0],[11208,1],[11220,0],[11232,5],[11244,0],[11256,1],[11268,0],[11280,1],[11304,0],[11316,5],[11328,0],[11340,1],[11364,0],[11376,1],[11400,0],[11412,5],[11424,0],[11436,1],[11460,0],[11472,1],[11484,0],[11496,1],[11520,0],[11532,1],[11544,0],[11556,1],[11568,0],[11580,1],[11592,0],[11604,4],[11616,1],[11628,0],[11652,1],[11664,0],[11688,1],[11700,0],[11736,1],[11748,2],[11760,1],[11772,0],[11808,4],[11820,0],[11904,2],[11916,0],[11928,4],[11940,0],[11964,2],[11976,0],[12000,2],[12012,0],[12036,2],[12048,4],[12060,0],[12072,2],[12084,0],[12096,2],[12108,0],[12120,2],[12132,0],[12144,2],[12156,0],[12180,2],[12192,0],[12204,2],[12216,0],[12228,2],[12240,0],[12264,2],[12276,0],[12288,2],[12300,0],[12312,2],[12324,0],[12336,2],[12348,0],[12360,2],[12372,0],[12384,2],[12408,0],[12420,2],[12432,0],[12444,2],[12456,0],[12468,2],[12480,0],[12492,2],[12516,4],[12528,2],[12540,0],[12552,2],[12576,0],[12588,2],[12612,0],[12624,2],[12636,0],[12648,2],[12672,0],[12684,2],[12708,0],[12720,2],[12732,0],[12744,2],[12768,0],[12780,2],[12792,4],[12804,2],[12816,0],[12840,2],[12852,0],[12876,2],[12888,0],[12936,2],[12948,1],[12960,0],[12984,4],[12996,0],[13008,1],[13020,0],[13032,1],[13044,0],[13056,1],[13068,0],[13080,1],[13104,4],[13116,1],[13284,5],[13296,1],[13536,0],[13548,1],[13572,0],[13584,1],[13596,0],[13608,1],[13620,0],[13632,1],[13644,4],[13656,1],[13668,0],[13692,1],[13704,0],[13740,5],[13752,0],[13824,4],[13836,0],[13848,2],[13860,0],[13884,2],[13896,0],[13908,4],[13920,2],[13932,0],[13956,2],[13968,0],[13980,2],[13992,0],[14016,2],[14028,0],[14040,6],[14052,0],[14064,2],[14076,0],[14088,2],[14100,0],[14124,2],[14136,0],[14148,2],[14160,0],[14172,2],[14184,0],[14196,2],[14208,0],[14232,2],[14244,0],[14268,6],[14280,0],[14316,2],[14328,0],[14364,2],[14376,0],[14412,2],[14424,1],[14436,0],[14496,2],[14508,1],[14520,0],[14556,2],[14568,1],[14580,0],[14604,4],[14616,0],[14664,1],[14676,0],[14700,4],[14712,0],[14760,1],[14772,0],[14784,4],[14796,0],[14832,1],[14844,0],[14868,4],[14880,0],[14904,1],[14916,0],[14940,4],[14952,1],[14964,0],[14988,1],[15000,0],[15024,1],[15036,0],[15048,4],[15060,1],[15072,0],[15096,1],[15108,0],[15120,1],[15132,0],[15144,1],[15156,0],[15168,1],[15180,0],[15192,1],[15204,0],[15216,1],[15228,0],[15240,1],[15252,4],[15264,1],[15276,0],[15288,1],[15300,0],[15312,1],[15324,0],[15336,1],[15348,0],[15360,1],[15372,0],[15384,1],[15396,4],[15408,0],[15420,1],[15432,0],[15444,1],[15456,0],[15480,5],[15492,0],[15552,6],[15564,4],[15576,0],[15588,2],[15600,0],[15612,2],[15624,0],[15660,4],[15684,0],[15756,4],[15768,0],[15804,4],[15828,2],[15840,0],[15900,4],[15924,0],[15936,2],[15948,1],[15960,2],[15972,0],[15984,4],[15996,0],[16032,4],[16044,0],[16080,4],[16092,0],[16152,4],[16164,0],[16224,4],[16236,0],[16344,4],[16356,0],[16452,4],[16464,0],[16488,2],[16500,0],[16524,2],[16536,6],[16548,2],[16764,0],[16776,2],[16788,0],[16812,2],[16824,0],[16848,2],[16860,0],[16884,2],[16896,1],[16908,0],[16920,2],[16932,1],[16944,0],[16956,2],[16968,1],[16980,0],[17076,2],[17088,0],[17220,1],[17232,0],[17280,1],[17292,0],[17316,1],[17340,0],[17352,1],[17556,0],[17568,1],[17580,0],[17592,1],[17604,0],[17616,1],[17628,0],[17640,1],[17664,0],[17676,1],[17688,0],[17700,1],[17712,0],[17724,1],[17736,0],[17748,1],[17760,0],[17772,1],[17784,0],[17796,1],[17808,0],[17832,1],[17844,0],[17856,1],[17868,0],[17880,1],[17892,0],[17916,1],[17928,0],[17940,1],[17952,0],[17976,1],[17988,0],[18012,1],[18024,0],[18048,1],[18060,0],[18096,1],[18108,2],[18120,1],[18132,2],[18144,1],[18156,2],[18168,0],[18228,4],[18240,0],[18264,2],[18276,0],[18324,6],[18336,0],[18372,2],[18384,0],[18408,2],[18420,0],[18432,4],[18444,2],[18456,0],[18480,2],[18492,0],[18504,2],[18516,0],[18528,2],[18540,0],[18552,2],[18564,0],[18576,6],[18588,0],[18600,2],[18612,0],[18624,2],[18636,0],[18648,2],[18660,0],[18672,2],[18684,0],[18696,2],[18708,0],[18720,2],[18732,0],[18744,2],[18756,0],[18768,2],[18780,0],[18792,2],[18816,0],[18828,2],[18840,0],[18864,2],[18876,0],[18888,2],[18900,0],[18912,2],[18924,0],[18948,2],[18960,0],[18972,2],[18984,0],[18996,2],[19020,0],[19032,2],[19044,0],[19056,2],[19068,0],[19080,2],[19092,0],[19104,2],[19116,0],[19128,2],[19140,0],[19152,2],[19176,0],[19188,2],[19212,0],[19224,2],[19236,4],[19248,2],[19260,0],[19272,2],[19284,0],[19296,2],[19308,0],[19320,2],[19332,0],[19344,6],[19356,0],[19380,2],[19392,0],[19404,2],[19416,0],[19464,2],[19476,1],[19488,6],[19500,1],[19512,0],[19560,1],[19572,0],[19596,1],[19608,4],[19620,0],[19632,1],[19644,0],[19656,1],[19668,0],[19680,1],[19692,0],[19704,1],[19716,0],[19728,1],[19740,0],[19752,1],[19764,0],[19776,5],[19788,1],[19800,0],[19812,1],[19824,0],[19836,1],[19860,0],[19872,1],[19896,0],[19908,1],[19920,0],[19932,1],[19944,0],[19956,1],[19980,0],[19992,1],[20004,0],[20016,1],[20028,0],[20052,1],[20064,0],[20076,1],[20088,0],[20100,1],[20112,0],[20136,5],[20148,0],[20172,1],[20184,0],[20208,1],[20220,0],[20244,1],[20256,0],[20304,1],[20316,0],[20352,2],[20484,0],[20520,2],[20532,0],[20556,2],[20568,0],[20580,2],[20592,0],[20604,2],[20616,0],[20628,2],[20640,0],[20652,2],[20664,0],[20676,2],[20688,0],[20700,2],[20712,6],[20724,0],[20736,2],[20748,0],[20760,2],[20772,0],[20796,2],[20808,0],[20820,2],[20832,0],[20844,2],[20856,0],[20868,2],[20880,0],[20892,2],[20904,0],[20916,2],[20940,0],[20952,2],[20964,0],[20976,2],[20988,0],[21000,2],[21012,0],[21024,2],[21036,0],[21048,2],[21072,0],[21084,2],[21096,0],[21108,2],[21120,0],[21144,2],[21156,1],[21168,2],[21180,0],[21204,4],[21216,0],[21288,1],[21300,0],[21348,1],[21360,0],[21396,1],[21408,0],[21444,5],[21456,0],[21468,1],[21480,0],[21492,1],[21504,0],[21516,1],[21528,0],[21540,1],[21576,0],[21588,1],[21624,0],[21636,1],[21744,0],[21756,1],[21840,0],[21852,1],[21900,0],[21912,1],[21936,0],[21948,1],[21972,0],[21984,1],[22008,0],[22020,1],[22044,0],[22056,1],[22068,0],[22080,1],[22092,0],[22104,1],[22116,0],[22140,1],[22152,0],[22188,1],[22200,2],[22212,1],[22224,2],[22236,1],[22248,2],[22260,0],[22272,4],[22284,0],[22380,4],[22392,0],[22404,2],[22416,0],[22452,2],[22464,0],[22476,4],[22488,0],[22500,2],[22512,0],[22536,2],[22548,4],[22560,0],[22572,2],[22584,0],[22608,6],[22620,0],[22632,2],[22644,0],[22656,2],[22668,0],[22692,2],[22704,0],[22716,2],[22728,0],[22740,2],[22764,0],[22776,2],[22788,0],[22800,2],[22812,4],[22824,2],[22836,0],[22848,2],[22872,0],[22884,2],[22896,0],[22908,2],[22920,0],[22932,2],[22956,0],[22968,2],[22980,0],[22992,2],[23016,0],[23028,6],[23040,0],[23052,2],[23064,0],[23076,2],[23088,0],[23100,2],[23112,4],[23124,0],[23136,2],[23148,0],[23172,2],[23184,0],[23232,1],[23400,2],[23412,1],[23424,0],[23508,1],[23520,0],[23556,1],[23568,0],[23592,1],[23604,0],[23628,1],[23640,0],[23652,1],[23664,0],[23688,1],[23700,4],[23712,1],[23724,0],[23736,1],[23748,0],[23760,1],[23772,0],[23784,1],[23796,0],[23808,1],[23820,0],[23832,1],[23856,0],[23868,1],[23880,0],[23892,1],[23904,0],[23916,1],[23928,0],[23940,1],[23964,0],[23976,1],[23988,0],[24012,1],[24024,0],[24036,1],[24048,0],[24060,1],[24072,0],[24084,1],[24096,0],[24108,1],[24120,0],[24144,1],[24156,0],[24168,1],[24180,0],[24192,1],[24204,0],[24228,1],[24240,0],[24264,1],[24276,0],[24336,1],[24348,2],[24360,4],[24372,0],[24468,6],[24480,0],[24504,2],[24516,0],[24552,2],[24564,0],[24588,2],[24600,0],[24636,1],[24648,0],[24672,2],[24684,0],[24696,2],[24708,0],[24720,2],[24732,0],[24744,2],[24768,0],[24780,2],[24792,0],[24804,2],[24828,0],[24840,2],[24852,0],[24864,2],[24876,0],[24888,2],[24900,4],[24912,2],[24924,0],[24936,2],[24948,0],[24960,2],[24984,0],[24996,2],[25008,0],[25032,2],[25044,0],[25056,2],[25068,0],[25080,2],[25092,0],[25116,2],[25128,4],[25140,0],[25152,2],[25164,0],[25212,2],[25224,1],[25236,2],[25248,1],[25260,0],[25296,4],[25308,0],[25356,1],[25368,0],[25404,5],[25416,0],[25428,1],[25440,0],[25464,1],[25476,0],[25488,1],[25500,0],[25512,4],[25524,1],[25536,0],[25548,1],[25560,0],[25572,1],[25584,0],[25596,1],[25620,0],[25632,1],[25644,0],[25656,1],[25668,0],[25680,5],[25692,0],[25716,1],[25728,0],[25740,1],[25752,0],[25764,1],[25776,0],[25800,1],[25812,0],[25824,1],[25836,0],[25860,1],[25872,0],[25884,1],[25896,0],[25920,1],[25932,4],[25944,1],[25956,0],[25968,1],[25980,0],[25992,1],[26004,0],[26016,1],[26028,0],[26040,1],[26052,0],[26064,1],[26076,4],[26088,1],[26100,0],[26112,1],[26124,0],[26136,1],[26148,0],[26160,5],[26172,0],[26184,1],[26196,0],[26208,1],[26220,0],[26232,5],[26244,0],[26256,1],[26268,0],[26280,1],[26292,0],[26304,1],[26316,0],[26328,1],[26340,0],[26352,5],[26364,0],[26388,1],[26400,0],[26424,1],[26436,0],[26484,1],[26496,4],[26508,0],[26580,2],[26592,0],[26604,4],[26616,0],[26628,2],[26640,0],[26652,2],[26664,0],[26676,2],[26688,0],[26700,2],[26724,0],[26736,2],[26748,0],[26760,2],[26784,0],[26796,2],[26832,0],[26844,2],[26892,0],[26904,2],[26940,0],[26952,2],[26988,0],[27000,2],[27024,0],[27036,2],[27060,0],[27072,2],[27096,0],[27108,2],[27120,0],[27132,2],[27144,0],[27156,4],[27168,2],[27180,0],[27216,2],[27228,1],[27240,0],[27252,4],[27264,0],[27348,1],[27360,0],[27372,5],[27384,0],[27396,1],[27420,0],[27432,1],[27756,0],[27768,1],[27828,0],[27840,1],[27876,0],[27888,1],[27912,0],[27924,1],[27948,0],[27960,1],[27972,0],[27984,1],[27996,0],[28008,1],[28020,0],[28032,1],[28044,0],[28056,1],[28068,0],[28080,1],[28092,0],[28104,1],[28116,0],[28140,1],[28152,0],[28164,1],[28176,0],[28188,4],[28200,0],[28224,1],[28236,0],[28284,4],[28308,0],[28320,1],[28332,0],[28404,4],[28416,0],[28464,6],[28476,1],[28488,0],[28524,2],[28536,1],[28548,0],[28560,2],[28572,4],[28584,0],[28632,2],[28644,0],[28680,2],[28692,0],[28728,2],[28740,0],[28764,6],[28776,0],[28800,2],[28812,0],[28836,2],[28848,0],[28872,2],[28884,0],[28896,2],[28908,0],[28920,2],[28932,0],[28944,6],[28956,0],[28980,2],[28992,0],[29004,2],[29016,0],[29040,2],[29052,4],[29064,2],[29076,0],[29100,2],[29112,0],[29124,2],[29136,0],[29148,2],[29160,0],[29184,2],[29196,0],[29220,6],[29232,0],[29256,2],[29268,0],[29292,2],[29304,0],[29340,6],[29352,0],[29400,2],[29412,1],[29424,2],[29436,5],[29448,0],[29508,4],[29520,0],[29544,1],[29556,0],[29580,5],[29592,0],[29616,1],[29628,0],[29640,1],[29652,0],[29664,1],[29676,0],[29688,1],[29700,0],[29724,1],[29736,0],[29748,1],[29772,0],[29784,1],[29796,0],[29808,1],[29820,0],[29832,1],[29844,0],[29856,1],[29868,0],[29880,1],[29892,0],[29904,1],[29928,0],[29940,1],[29952,0],[29964,1],[29988,0],[30000,1],[30012,0],[30024,1],[30036,0],[30048,1],[30072,0],[30084,1],[30096,0],[30108,1],[30120,0],[30144,1],[30156,0],[30168,1],[30180,0],[30192,1],[30204,0],[30228,1],[30240,0],[30252,1],[30264,0],[30288,1],[30300,0],[30312,1],[30324,0],[30348,1],[30360,4],[30372,0],[30408,1],[30420,2],[30432,0],[30444,1],[30456,2],[30468,1],[30480,2],[30492,4],[30504,0],[30564,4],[30576,2],[30588,0],[30624,2],[30636,0],[30648,4],[30660,0],[30672,2],[30684,0],[30708,2],[30720,0],[30744,6],[30756,0],[30768,2],[30780,0],[30792,2],[30804,0],[30816,2],[30888,0],[30900,2],[30912,0],[30924,2],[30936,0],[30948,2],[30960,0],[30972,2],[30984,0],[31008,2],[31020,0],[31032,2],[31044,0],[31056,2],[31068,0],[31080,2],[31092,0],[31104,2],[31116,0],[31140,2],[31152,0],[31164,2],[31176,0],[31212,2],[31224,0],[31236,4],[31248,2],[31260,0],[31296,2],[31308,0],[31344,4],[31356,2],[31368,0],[31416,4],[31428,0],[31476,1],[31488,4],[31500,0],[31524,1],[31536,0],[31548,1],[31560,4],[31572,0],[31584,1],[31596,0],[31608,1],[31620,0],[31632,1],[31644,4],[31656,1],[31668,0],[31680,1],[31692,0],[31704,1],[31716,0],[31728,5],[31740,1],[31752,0],[31764,1],[31776,0],[31788,1],[31800,0],[31812,1],[31836,0],[31848,1],[31860,0],[31872,1],[31884,4],[31896,1],[31908,0],[31920,1],[31932,0],[31944,1],[31956,0],[31968,1],[31992,0],[32004,1],[32016,0],[32028,1],[32040,0],[32052,1],[32064,0],[32076,1],[32088,0],[32100,1],[32112,0],[32136,1],[32148,0],[32160,1],[32172,0],[32196,5],[32208,0],[32244,1],[32256,0],[32280,4],[32292,0],[32316,1],[32328,2],[32340,1],[32352,6],[32364,4],[32376,0],[32436,4],[32448,0],[32472,2],[32484,0],[32496,4],[32508,0],[32520,2],[32532,0],[32556,6],[32568,0],[32592,2],[32604,0],[32616,2],[32628,4],[32640,2],[32652,0],[32676,2],[32688,0],[32700,6],[32712,0],[32724,2],[32736,0],[32748,2],[32760,0],[32772,2],[32784,0],[32796,6],[32808,0],[32820,2],[32832,0],[32844,2],[32868,0],[32880,2],[32892,0],[32904,6],[32916,2],[32928,0],[32940,2],[32952,0],[32964,2],[32976,0],[32988,2],[33000,0],[33012,2],[33024,0],[33036,2],[33060,0],[33072,2],[33084,0],[33096,2],[33108,0],[33120,6],[33132,0],[33156,2],[33168,0],[33180,2],[33192,0],[33204,2],[33216,0],[33228,2],[33240,0],[33264,2],[33276,0],[33288,2],[33300,0],[33312,4],[33324,2],[33336,0],[33372,2],[33384,0],[33396,4],[33408,0],[33432,2],[33444,4],[33456,0],[33504,4],[33516,0],[33564,4],[33576,0],[33648,1],[33852,0],[33864,1],[33876,0],[33888,1],[33900,0],[33912,1],[33924,0],[33936,1],[33948,0],[33960,1],[33972,0],[33984,1],[33996,0],[34008,1],[34020,0],[34032,1],[34044,0],[34056,1],[34080,0],[34092,1],[34104,0],[34116,5],[34128,0],[34140,1],[34152,0],[34164,1],[34176,0],[34188,1],[34200,0],[34224,1],[34236,0],[34248,1],[34260,0],[34284,1],[34296,0],[34308,4],[34320,0],[34332,1],[34344,0],[34380,1],[34392,0],[34440,4],[34452,0],[34476,1],[34488,2],[34500,0],[34512,4],[34524,0],[34572,6],[34584,0],[34620,2],[34632,0],[34644,6],[34656,0],[34680,2],[34692,0],[34704,2],[34716,4],[34728,2],[34740,0],[34752,2],[34764,0],[34776,2],[34788,0],[34800,2],[34824,4],[34836,2],[34848,0],[34860,2],[34872,0],[34884,2],[34896,0],[34908,2],[34932,0],[34944,2],[34956,0],[34968,2],[34980,0],[34992,2],[35004,0],[35016,2],[35028,0],[35040,2],[35052,0],[35064,2],[35076,0],[35088,2],[35100,0],[35112,2],[35124,0],[35136,2],[35148,0],[35172,2],[35184,0],[35196,2],[35208,0],[35244,2],[35256,4],[35268,0],[35388,4],[35400,0],[35460,1],[35472,0],[35508,1],[35520,4],[35532,0],[35544,1],[35556,0],[35640,1],[35796,0],[35808,1],[35820,0],[35832,1],[35844,0],[35856,1],[35868,0],[35880,1],[35904,0],[35916,1],[35928,0],[35940,1],[35952,0],[35964,1],[35976,0],[35988,1],[36000,0],[36024,1],[36036,0],[36048,1],[36060,0],[36084,1],[36096,0],[36108,1],[36120,0],[36144,1],[36156,0],[36192,1],[36204,0],[36240,1],[36252,2],[36264,1],[36276,2],[36288,1],[36300,2],[36312,0],[36336,4],[36348,0],[36432,6],[36444,0],[36480,2],[36492,0],[36516,2],[36528,0],[36540,4],[36552,2],[36564,0],[36576,2],[36588,0],[36612,2],[36624,0],[36636,2],[36648,0],[36660,2],[36672,0],[36684,2],[36696,0],[36708,2],[36720,0],[36732,2],[36744,0],[36756,2],[36768,0],[36780,2],[36792,0],[36804,2],[36816,0],[36828,6],[36840,0],[36852,2],[36876,0],[36888,2],[36900,0],[36912,2],[36924,0],[36936,2],[36948,0],[36960,2],[36972,0],[36984,2],[36996,0],[37008,2],[37032,0],[37044,2],[37068,0],[37080,2],[37092,6],[37104,2],[37116,0],[37128,2],[37140,0],[37152,2],[37188,0],[37200,2],[37224,0],[37236,2],[37272,0],[37284,2],[37308,0],[37320,2],[37344,0],[37356,2],[37380,0],[37392,2],[37404,0],[37416,2],[37440,0],[37452,2],[37464,0],[37476,2],[37488,0],[37512,2],[37524,0],[37548,2],[37560,5],[37572,0],[37656,4],[37668,1],[37680,0],[37704,1],[37716,0],[37740,1],[37752,0],[37776,1],[37788,4],[37800,1],[37812,0],[37824,1],[37836,0],[37848,1],[37860,0],[37872,1],[37884,0],[37896,1],[37920,0],[37932,1],[37944,0],[37956,5],[37968,1],[37980,0],[37992,1],[38004,0],[38016,1],[38040,0],[38052,1],[38064,4],[38076,1],[38088,0],[38100,1],[38112,0],[38124,1],[38136,0],[38148,1],[38160,0],[38172,1],[38184,4],[38196,1],[38208,0],[38220,1],[38232,0],[38244,1],[38256,0],[38280,1],[38292,0],[38304,1],[38316,0],[38388,2],[38508,1],[38520,2],[38532,0],[38592,2],[38604,0],[38652,2],[38664,0],[38688,2],[38700,0],[38724,2],[38736,4],[38748,0],[38760,2],[38772,0],[38784,2],[38796,0],[38808,2],[38820,0],[38832,2],[38844,0],[38856,2],[38880,0],[38892,2],[38904,0],[38916,2],[38940,0],[38952,2],[38964,0],[38976,2],[38988,0],[39000,2],[39012,4],[39024,2],[39048,0],[39060,2],[39072,0],[39084,2],[39108,0],[39120,2],[39132,0],[39144,2],[39168,0],[39180,6],[39192,0],[39204,2],[39216,0],[39228,2],[39252,0],[39264,2],[39276,0],[39288,2],[39300,0],[39312,2],[39324,4],[39336,2],[39348,0],[39360,2],[39372,0],[39396,2],[39408,0],[39444,6],[39456,0],[39552,1],[39564,0],[39600,1],[39612,0],[39624,1],[39636,0],[39648,1],[39660,4],[39672,0],[39684,1],[39696,0],[39708,1],[39720,0],[39732,1],[39756,0],[39768,1],[39792,0],[39804,1],[39816,0],[39828,1],[39852,4],[39864,1],[39888,0],[39900,1],[39924,0],[39936,1],[39948,0],[39960,1],[39984,0],[39996,1],[40008,0],[40020,1],[40032,0],[40044,1],[40056,0],[40068,1],[40092,0],[40104,1],[40116,0],[40128,1],[40152,0],[40164,1],[40176,0],[40188,1],[40200,0],[40212,1],[40236,0],[40248,1],[40260,0],[40272,1],[40284,0],[40296,1],[40308,0],[40320,1],[40332,0],[40344,5],[40356,0],[40368,1],[40380,0],[40392,1],[40404,0],[40428,1],[40440,0],[40452,1],[40464,0],[40488,4],[40500,1],[40512,0],[40560,1],[40572,2],[40584,1],[40596,2],[40608,4],[40620,0],[40716,2],[40728,0],[40740,4],[40752,2],[40764,0],[40788,2],[40800,0],[40824,2],[40836,0],[40848,2],[40860,4],[40872,0],[40884,2],[40896,0],[40908,2],[40920,0],[40944,2],[40956,0],[40968,2],[40980,6],[40992,0],[41004,2],[41016,0],[41028,2],[41040,0],[41052,2],[41064,0],[41076,2],[41088,0],[41100,2],[41112,0],[41124,2],[41136,0],[41148,2],[41160,0],[41172,2],[41184,4],[41196,2],[41208,0],[41220,2],[41232,0],[41244,2],[41256,0],[41280,2],[41292,0],[41304,2],[41316,0],[41340,2],[41352,0],[41376,2],[41388,4],[41400,0],[41424,2],[41436,0],[41472,2],[41484,0],[41532,4],[41544,0],[41580,1],[41712,0],[41724,1],[41736,0],[41760,1],[41772,0],[41784,1],[41796,0],[41808,1],[41820,0],[41832,1],[41844,0],[41856,1],[41868,0],[41880,1],[41892,0],[41904,1],[41916,0],[41928,1],[41940,0],[41952,1],[41964,0],[41976,1],[41988,0],[42000,1],[42012,0],[42024,1],[42048,0],[42060,1],[42072,0],[42084,1],[42096,0],[42108,1],[42132,0],[42144,1],[42168,0],[42180,1],[42192,0],[42204,1],[42216,0],[42228,1],[42240,0],[42252,1],[42264,0],[42276,1],[42288,0],[42300,1],[42312,0],[42324,1],[42336,0],[42360,1],[42372,0],[42384,1],[42396,0],[42420,1],[42432,0],[42444,1],[42456,0],[42492,1],[42504,0],[42528,1],[42540,2],[42552,1],[42564,2],[42576,5],[42588,2],[42600,0],[42672,4],[42684,0],[42720,2],[42732,0],[42744,4],[42756,0],[42768,2],[42780,0],[42816,2],[42828,0],[42840,4],[42852,2],[42864,0],[42876,2],[42888,0],[42912,2],[42924,0],[42936,2],[42948,0],[42960,2],[42972,0],[42984,2],[42996,0],[43008,2],[43020,0],[43032,2],[43044,0],[43056,2],[43068,0],[43080,2],[43092,0],[43104,2],[43116,0],[43128,2],[43140,0],[43152,2],[43164,0],[43176,2],[43188,0],[43200,2],[43212,0],[43224,2],[43236,0],[43248,2],[43260,0],[43272,2],[43284,0],[43308,2],[43320,0],[43332,2],[43344,0],[43356,2],[43368,0],[43380,2],[43392,0],[43404,2],[43416,0],[43440,2],[43452,0],[43476,2],[43488,0],[43512,2],[43524,0],[43560,2],[43572,0],[43596,1],[43788,0],[43800,1],[43812,2],[43824,1],[43836,0],[43884,1],[43896,0],[43920,1],[43932,0],[43944,1],[43956,0],[43980,1],[43992,0],[44004,1],[44016,0],[44028,1],[44040,0],[44052,1],[44064,0],[44076,1],[44088,0],[44100,1],[44112,0],[44124,1],[44136,0],[44148,1],[44160,0],[44172,1],[44184,0],[44196,1],[44208,0],[44220,1],[44232,0],[44244,1],[44256,0],[44268,1],[44292,0],[44304,1],[44316,0],[44328,1],[44340,0],[44352,1],[44364,0],[44376,1],[44388,0],[44400,1],[44412,0],[44424,1],[44436,0],[44448,1],[44460,0],[44484,1],[44496,0],[44508,1],[44520,0],[44544,1],[44556,0],[44580,1],[44592,0],[44616,1],[44628,0],[44652,1],[44664,0],[44688,1],[44700,0],[44760,1],[44772,2],[44784,0],[44916,2],[44928,0],[44940,4],[44952,0],[44964,2],[44976,0],[45000,2],[45012,0],[45036,2],[45048,0],[45060,2],[45072,0],[45084,2],[45096,0],[45108,2],[45120,0],[45132,2],[45144,0],[45156,2],[45168,0],[45192,2],[45204,0],[45216,2],[45228,0],[45240,2],[45252,0],[45276,2],[45288,0],[45300,2],[45312,0],[45324,2],[45336,0],[45348,2],[45360,0],[45384,2],[45396,0],[45408,2],[45420,0],[45444,2],[45456,0],[45492,2],[45504,0],[45540,2],[45552,0],[45588,2],[45600,0],[45648,2],[45660,0],[45780,4],[45792,0],[45840,1],[45852,0],[45900,4],[45912,1],[45924,0],[45960,1],[45972,0],[46020,1],[46032,0],[46068,1],[46080,4],[46092,0],[46116,1],[46128,0],[46164,1],[46176,0],[46200,1],[46212,0],[46236,1],[46248,0],[46284,5],[46296,0],[46320,1],[46332,0],[46356,1],[46368,0],[46392,1],[46404,0],[46428,1],[46476,0],[46488,1],[46500,0],[46536,1],[46548,0],[46596,1],[46608,0],[46656,1],[46668,0],[46728,5],[46740,0],[46812,1],[46824,2],[46836,1],[46848,6],[46860,0],[46872,1],[46884,2],[46896,1],[46908,2],[46920,1],[46932,2],[46944,0],[46956,4],[46968,0],[47076,4],[47088,0],[47232,4],[47244,0],[47388,4],[47400,0]]}],[{"v":2,"trail":4,"skis":true,"kit":0,"keys":[[168,2],[180,0],[420,1],[432,0],[552,2],[564,0],[588,2],[600,0],[624,2],[636,0],[648,2],[672,0],[684,2],[696,0],[708,2],[732,0],[744,2],[768,0],[780,2],[804,0],[816,2],[852,0],[864,2],[900,0],[912,2],[936,0],[948,2],[960,0],[972,2],[996,0],[1008,2],[1032,0],[1044,2],[1056,0],[1068,2],[1080,0],[1092,2],[1104,0],[1116,2],[1128,0],[1152,2],[1164,0],[1200,2],[1212,0],[1236,2],[1248,0],[1284,1],[1440,0],[1452,1],[1464,0],[1476,1],[1488,0],[1500,1],[1524,0],[1536,1],[1548,0],[1560,1],[1584,0],[1596,1],[1608,0],[1620,1],[1644,0],[1656,1],[1680,0],[1692,1],[1716,0],[1728,1],[1752,0],[1764,1],[1788,0],[1800,1],[1824,0],[1836,1],[1848,0],[1860,1],[1872,0],[1884,1],[1896,0],[1920,1],[1932,0],[1944,1],[1956,0],[1980,1],[1992,0],[2016,1],[2028,0],[2064,1],[2076,0],[2112,1],[2124,2],[2136,0],[2256,2],[2268,0],[2292,2],[2304,0],[2328,2],[2340,0],[2352,2],[2364,0],[2376,2],[2388,0],[2400,2],[2412,0],[2424,2],[2436,0],[2460,2],[2472,0],[2496,2],[2508,0],[2544,2],[2556,0],[2628,2],[2640,0],[2700,2],[2712,0],[2760,2],[2772,0],[2820,2],[2832,0],[2856,2],[2868,0],[2892,2],[2904,0],[2928,2],[2940,0],[2976,2],[2988,0],[3036,2],[3048,0],[3168,1],[3180,0],[3204,1],[3216,0],[3228,1],[3240,0],[3252,1],[3264,0],[3276,1],[3288,0],[3300,1],[3324,0],[3336,1],[3372,0],[3384,1],[3408,0],[3420,1],[3456,0],[3468,1],[3492,0],[3504,1],[3528,0],[3540,1],[3564,0],[3576,1],[3588,0],[3600,1],[3612,0],[3624,1],[3636,0],[3648,1],[3660,0],[3672,1],[3684,0],[3696,1],[3708,0],[3720,1],[3732,0],[3744,1],[3756,0],[3768,1],[3780,0],[3804,1],[3816,0],[3852,1],[3864,0],[3984,2],[4128,0],[4164,2],[4176,0],[4200,2],[4212,0],[4236,2],[4248,0],[4272,2],[4284,0],[4308,2],[4320,0],[4344,2],[4356,0],[4380,2],[4392,0],[4404,2],[4416,0],[4428,2],[4440,0],[4452,2],[4464,0],[4476,2],[4488,0],[4512,2],[4524,0],[4536,2],[4548,0],[4560,2],[4572,0],[4584,2],[4596,0],[4608,2],[4620,0],[4632,2],[4644,0],[4656,2],[4668,0],[4680,2],[4704,0],[4716,2],[4728,0],[4740,2],[4764,0],[4776,2],[4788,0],[4800,2],[4812,0],[4824,2],[4848,0],[4860,2],[4872,0],[4884,2],[4908,0],[4920,2],[4932,0],[4944,2],[4956,0],[4968,2],[4980,0],[4992,2],[5004,0],[5028,2],[5040,0],[5052,2],[5064,0],[5076,2],[5088,0],[5112,2],[5124,0],[5160,2],[5172,0],[5196,1],[5208,0],[5232,1],[5244,0],[5256,1],[5268,0],[5280,1],[5292,0],[5304,1],[5328,0],[5340,1],[5364,0],[5376,1],[5412,0],[5424,1],[5448,0],[5460,1],[5484,0],[5496,1],[5520,0],[5532,1],[5556,0],[5568,1],[5592,0],[5604,1],[5628,0],[5640,1],[5652,0],[5664,1],[5676,0],[5688,1],[5700,0],[5712,1],[5724,0],[5748,1],[5760,0],[5784,1],[5796,0],[5820,1],[5832,0],[5880,1],[5892,0],[5976,2],[5988,0],[6024,2],[6036,0],[6060,2],[6072,0],[6096,2],[6120,0],[6132,2],[6144,0],[6156,2],[6168,0],[6180,2],[6204,0],[6216,2],[6240,0],[6252,2],[6276,0],[6288,2],[6300,0],[6312,2],[6336,0],[6348,2],[6360,0],[6372,2],[6396,0],[6408,2],[6420,0],[6432,2],[6444,0],[6468,2],[6480,0],[6492,2],[6504,0],[6528,2],[6540,0],[6564,2],[6576,0],[6624,2],[6636,1],[6648,0],[6720,1],[6732,0],[6756,1],[6768,0],[6780,1],[6792,0],[6816,1],[7104,0],[7116,1],[7128,0],[7140,1],[7152,0],[7164,1],[7176,0],[7200,1],[7224,0],[7236,1],[7248,0],[7260,1],[7272,0],[7284,1],[7296,0],[7308,1],[7320,0],[7332,1],[7344,0],[7356,1],[7368,0],[7380,1],[7392,0],[7404,1],[7416,0],[7428,1],[7440,0],[7452,1],[7464,0],[7500,1],[7512,0],[7548,1],[7560,2],[7572,0],[7656,2],[7668,0],[7680,2],[7716,0],[7728,2],[8124,0],[8136,2],[8148,0],[8184,2],[8196,1],[8208,0],[8256,1],[8268,0],[8280,1],[8292,0],[8304,1],[8316,0],[8328,1],[8340,0],[8352,1],[8364,0],[8376,1],[8400,0],[8412,1],[8436,0],[8448,1],[8472,0],[8484,1],[8508,0],[8520,1],[8544,0],[8556,1],[8580,0],[8592,1],[8604,0],[8616,1],[8640,0],[8652,1],[8664,0],[8676,1],[8688,0],[8700,1],[8712,0],[8724,1],[8748,0],[8760,1],[8772,0],[8784,1],[8796,0],[8808,1],[8820,0],[8832,1],[8844,0],[8856,1],[8868,0],[8892,1],[8904,0],[8916,1],[8928,0],[8964,1],[8976,0],[9036,1],[9048,2],[9060,0],[9120,2],[9132,0],[9156,2],[9168,0],[9180,2],[9192,0],[9204,2],[9216,0],[9228,2],[9252,0],[9264,2],[9288,0],[9300,2],[9324,0],[9336,2],[9360,0],[9372,2],[9396,0],[9408,2],[9432,0],[9444,2],[9468,0],[9480,2],[9504,0],[9516,2],[9528,0],[9540,2],[9552,0],[9564,2],[9588,0],[9612,2],[9624,0],[9636,2],[9648,0],[9660,2],[9672,0],[9696,2],[9708,0],[9756,2],[9768,0],[9900,1],[9912,0],[9924,1],[10188,0],[10200,1],[10212,0],[10224,1],[10236,0],[10248,1],[10260,0],[10272,1],[10284,0],[10296,1],[10308,0],[10320,1],[10332,0],[10344,1],[10356,0],[10368,1],[10380,0],[10392,1],[10404,0],[10416,1],[10428,0],[10440,1],[10452,0],[10476,1],[10488,0],[10512,1],[10524,0],[10548,1],[10560,0],[10620,1],[10632,2],[10644,0],[10752,2],[10764,0],[10800,2],[10812,0],[10836,2],[10848,0],[10860,2],[10872,0],[10884,2],[10896,0],[10908,2],[10920,0],[10932,2],[10944,0],[10956,2],[10980,0],[10992,2],[11004,0],[11016,2],[11028,0],[11040,2],[11064,0],[11076,2],[11100,0],[11112,2],[11136,0],[11148,2],[11160,0],[11172,2],[11196,0],[11208,2],[11220,0],[11424,2],[11436,0],[11460,2],[11472,0],[11484,2],[11496,0],[11508,2],[11520,0],[11544,2],[11556,0],[11580,2],[11592,0],[11616,2],[11628,0],[11664,2],[11676,0],[11724,2],[11736,0],[11808,1],[11820,0],[11856,1],[11868,0],[11892,1],[11904,0],[11916,1],[11940,0],[11952,1],[11976,0],[11988,1],[12024,0],[12036,1],[12072,0],[12084,1],[12120,0],[12132,1],[12156,0],[12168,1],[12180,0],[12192,1],[12216,0],[12228,1],[12240,0],[12252,1],[12264,0],[12288,1],[12300,0],[12312,1],[12324,0],[12336,1],[12348,0],[12372,1],[12384,0],[12408,1],[12420,0],[12444,1],[12456,0],[12480,1],[12492,0],[12528,1],[12540,0],[12576,1],[12588,0],[12624,1],[12636,0],[12684,1],[12696,0],[12840,2],[12852,0],[12888,2],[12900,0],[12912,2],[12924,0],[12936,2],[12948,0],[12960,2],[12972,0],[12984,2],[13008,0],[13020,2],[13044,0],[13056,2],[13068,0],[13080,2],[13104,0],[13116,2],[13128,0],[13140,2],[13164,0],[13176,2],[13188,0],[13200,2],[13212,0],[13224,2],[13236,0],[13260,2],[13272,0],[13296,2],[13308,0],[13344,2],[13356,0],[13500,1],[13512,0],[13524,1],[13536,0],[13548,1],[13572,0],[13584,1],[13608,0],[13620,1],[13656,0],[13668,1],[13740,0],[13752,1],[13824,0],[13836,1],[13884,0],[13896,1],[13944,0],[13956,1],[13992,0],[14004,1],[14028,0],[14040,1],[14064,0],[14076,1],[14100,0],[14112,1],[14136,0],[14148,1],[14160,0],[14172,1],[14184,0],[14196,1],[14208,0],[14220,1],[14232,0],[14256,1],[14268,0],[14364,2],[14376,0],[14400,2],[14412,0],[14424,2],[14448,0],[14460,2],[14472,0],[14484,2],[14508,0],[14520,2],[14568,0],[14580,2],[14604,0],[14616,2],[14640,0],[14652,2],[14676,0],[14688,2],[14712,0],[14724,2],[14736,0],[14748,2],[14760,0],[14784,2],[14796,0],[14808,2],[14820,0],[14844,2],[14856,0],[14904,2],[14916,0],[14964,1],[14976,0],[15012,1],[15024,0],[15048,1],[15060,0],[15072,1],[15084,0],[15096,1],[15108,0],[15120,1],[15132,0],[15144,1],[15168,0],[15180,1],[15192,0],[15204,1],[15228,0],[15240,1],[15276,0],[15288,1],[15312,0],[15324,1],[15348,0],[15360,1],[15372,0],[15384,1],[15408,0],[15420,1],[15444,0],[15456,1],[15468,0],[15480,1],[15504,0],[15516,1],[15528,0],[15540,1],[15552,0],[15564,1],[15576,0],[15588,1],[15600,0],[15612,1],[15624,0],[15648,1],[15660,0],[15672,1],[15684,0],[15708,1],[15720,0],[15756,1],[15768,0],[15804,1],[15816,0],[15912,1],[15924,0],[15996,1],[16008,0],[16152,2],[16164,0],[16200,2],[16212,0],[16236,2],[16248,0],[16272,2],[16284,0],[16308,2],[16320,0],[16344,2],[16356,0],[16368,2],[16380,0],[16392,2],[16404,0],[16416,2],[16428,0],[16440,2],[16452,0],[16464,2],[16476,0],[16500,2],[16512,0],[16536,2],[16548,0],[16572,2],[16584,0],[16620,2],[16632,0],[16752,1],[16764,0],[16788,1],[16800,0],[16812,1],[16824,0],[16836,1],[16848,0],[16860,1],[16884,0],[16896,1],[16908,0],[16920,1],[16944,0],[16956,1],[16980,0],[16992,1],[17004,0],[17016,1],[17040,0],[17052,1],[17076,0],[17088,1],[17112,0],[17124,1],[17136,0],[17148,1],[17172,0],[17184,1],[17196,0],[17208,1],[17232,0],[17244,1],[17256,0],[17268,1],[17280,0],[17292,1],[17304,0],[17328,1],[17340,0],[17352,1],[17364,0],[17388,1],[17400,0],[17436,2],[17580,0],[17700,2],[17712,0],[17748,2],[17760,0],[17772,2],[17784,0],[17796,2],[17808,0],[17820,2],[17832,0],[17844,2],[17856,0],[17868,2],[17892,0],[17904,2],[17928,0],[17940,2],[17952,0],[17964,2],[17988,0],[18000,2],[18036,0],[18048,2],[18060,0],[18072,2],[18108,0],[18120,2],[18156,0],[18168,2],[18204,0],[18216,2],[18252,0],[18264,2],[18276,0],[18288,2],[18324,0],[18336,2],[18348,0],[18360,2],[18384,0],[18396,2],[18408,0],[18420,2],[18432,0],[18456,2],[18468,0],[18492,2],[18504,0],[18624,1],[18636,0],[18648,1],[18672,0],[18684,1],[18696,0],[18708,1],[18720,0],[18732,1],[18756,0],[18768,1],[18792,0],[18804,1],[18816,0],[18828,1],[18852,0],[18864,1],[18888,0],[18900,1],[18924,0],[18936,1],[18948,0],[18960,1],[18984,0],[18996,1],[19008,0],[19020,1],[19032,0],[19056,1],[19068,0],[19080,1],[19092,0],[19116,1],[19128,0],[19164,1],[19176,0],[19224,1],[19236,0],[19284,2],[19296,0],[19356,2],[19368,0],[19392,2],[19404,0],[19428,2],[19440,0],[19476,2],[19488,0],[19512,2],[19536,0],[19548,2],[19560,0],[19572,2],[19596,0],[19608,2],[19632,0],[19644,2],[19668,0],[19680,2],[19704,0],[19716,2],[19740,0],[19752,2],[19776,0],[19788,2],[19800,0],[19812,2],[19836,0],[19848,2],[19860,0],[19872,2],[19896,0],[19908,2],[19920,0],[19932,2],[19944,0],[19956,2],[19968,0],[19980,2],[19992,0],[20016,2],[20028,0],[20040,2],[20052,0],[20064,2],[20076,0],[20100,2],[20112,0],[20148,2],[20160,0],[20340,1],[20352,0],[20376,1],[20388,0],[20400,1],[20412,0],[20424,1],[20436,0],[20448,1],[20472,0],[20484,1],[20508,0],[20520,1],[20544,0],[20556,1],[20580,0],[20592,1],[20616,0],[20628,1],[20652,0],[20664,1],[20676,0],[20700,1],[20724,0],[20736,1],[20760,0],[20772,1],[20784,0],[20796,1],[20808,0],[20820,1],[20832,0],[20856,1],[20868,0],[20880,1],[20892,0],[20916,1],[20928,0],[20964,1],[20976,0],[21012,1],[21024,0],[21108,2],[21120,0],[21168,2],[21180,0],[21204,2],[21216,0],[21240,2],[21252,0],[21264,2],[21276,0],[21288,2],[21300,0],[21312,2],[21336,0],[21348,2],[21360,0],[21372,2],[21396,0],[21408,2],[21420,0],[21432,2],[21456,0],[21468,2],[21480,0],[21492,2],[21516,0],[21528,2],[21552,0],[21564,2],[21588,0],[21600,2],[21612,0],[21624,2],[21636,0],[21648,2],[21660,0],[21672,2],[21696,0],[21720,2],[21732,0],[21744,2],[21756,0],[21768,2],[21780,0],[21804,2],[21816,0],[21840,2],[21852,0],[21888,2],[21900,0],[22056,1],[22068,0],[22080,1],[22092,0],[22116,1],[22140,0],[22164,1],[22416,0],[22428,1],[22440,0],[22452,1],[22464,0],[22476,1],[22488,0],[22500,1],[22512,0],[22524,1],[22536,0],[22548,1],[22572,0],[22584,1],[22596,0],[22608,1],[22620,0],[22644,1],[22656,0],[22668,1],[22680,0],[22704,1],[22716,0],[22752,1],[22764,0],[22920,2],[22932,0],[22956,2],[22968,0],[22992,2],[23004,0],[23016,2],[23028,0],[23040,2],[23052,0],[23064,2],[23076,0],[23088,2],[23100,0],[23112,2],[23124,0],[23136,2],[23160,0],[23172,2],[23184,0],[23196,2],[23220,0],[23232,2],[23244,0],[23256,2],[23280,0],[23292,2],[23316,0],[23328,2],[23340,0],[23352,2],[23376,0],[23388,2],[23400,0],[23412,2],[23436,0],[23448,2],[23460,0],[23472,2],[23484,0],[23508,2],[23520,0],[23544,2],[23556,0],[23640,1],[23652,0],[23664,1],[23676,0],[23688,1],[23712,0],[23724,1],[24156,0],[24168,1],[24180,0],[24192,1],[24204,0],[24216,1],[24228,0],[24240,1],[24252,0],[24264,1],[24276,0],[24300,1],[24312,0],[24336,1],[24348,0],[24492,2],[24504,0],[24528,2],[24540,0],[24564,2],[24576,0],[24588,2],[24600,0],[24612,2],[24624,0],[24636,2],[24648,0],[24660,2],[24672,0],[24684,2],[24696,0],[24708,2],[24720,0],[24732,2],[24744,0],[24756,2],[24768,0],[24792,2],[24804,0],[24816,2],[24828,0],[24840,2],[24852,0],[24876,2],[24888,0],[24900,2],[24912,0],[24936,2],[24948,0],[24972,2],[24984,0],[25008,2],[25020,0],[25056,2],[25068,0],[25104,2],[25116,0],[25176,2],[25188,0],[25344,1],[25356,0],[25392,1],[25404,0],[25416,1],[25428,0],[25440,1],[25452,0],[25464,1],[25476,0],[25488,1],[25512,0],[25524,1],[25536,0],[25548,1],[25572,0],[25584,1],[25608,0],[25620,1],[25644,0],[25656,1],[25680,0],[25692,1],[25716,0],[25728,1],[25752,0],[25764,1],[25788,0],[25800,1],[25812,0],[25824,1],[25848,0],[25860,1],[25872,0],[25884,1],[25896,0],[25920,1],[25932,0],[25944,1],[25956,0],[25980,1],[25992,0],[26016,1],[26028,0],[26064,1],[26076,0],[26220,2],[26232,0],[26256,2],[26268,0],[26280,2],[26292,0],[26316,2],[26340,0],[26352,2],[26364,0],[26376,2],[26400,0],[26412,2],[26436,0],[26448,2],[26472,0],[26484,2],[26508,0],[26520,2],[26544,0],[26556,2],[26568,0],[26580,2],[26592,0],[26604,2],[26616,0],[26628,2],[26640,0],[26676,2],[26688,0],[26832,1],[26844,0],[26868,1],[26880,0],[26904,1],[26916,0],[26928,1],[26940,0],[26952,1],[26964,0],[26976,1],[26988,0],[27000,1],[27012,0],[27024,1],[27048,0],[27060,1],[27072,0],[27084,1],[27096,0],[27108,1],[27132,0],[27144,1],[27156,0],[27168,1],[27204,0],[27216,1],[27252,0],[27264,1],[27300,0],[27312,1],[27348,0],[27360,1],[27384,0],[27396,1],[27420,0],[27432,1],[27456,0],[27468,1],[27480,0],[27492,1],[27504,0],[27516,1],[27528,0],[27540,1],[27552,0],[27564,1],[27576,0],[27588,1],[27600,0],[27624,1],[27636,0],[27660,1],[27672,0],[27696,1],[27708,0],[27888,2],[27900,0],[27936,2],[27948,0],[27972,2],[27984,0],[28008,2],[28020,0],[28032,2],[28044,0],[28056,2],[28068,0],[28080,2],[28092,0],[28104,2],[28116,0],[28128,2],[28140,0],[28152,2],[28272,0],[28284,2],[28296,0],[28320,2],[28344,0],[28356,2],[28368,0],[28380,2],[28392,0],[28404,2],[28416,0],[28440,2],[28452,0],[28464,2],[28476,0],[28488,2],[28500,0],[28512,2],[28524,0],[28536,2],[28548,0],[28560,2],[28572,0],[28596,2],[28608,0],[28620,2],[28632,0],[28656,2],[28668,0],[28692,2],[28704,0],[28728,2],[28740,0],[28764,2],[28776,0],[28788,2],[28800,0],[28824,2],[28836,0],[28860,2],[28872,0],[28896,2],[28908,0],[28944,2],[28956,0],[28992,2],[29004,0],[29028,2],[29040,0],[29064,2],[29076,0],[29100,2],[29112,0],[29148,2],[29160,0],[29232,1],[29244,0],[29280,1],[29292,0],[29316,1],[29328,0],[29340,1],[29352,0],[29364,1],[29388,0],[29400,1],[29412,0],[29424,1],[29448,0],[29460,1],[29484,0],[29496,1],[29520,0],[29532,1],[29556,0],[29568,1],[29580,0],[29592,1],[29604,0],[29616,1],[29628,0],[29640,1],[29652,0],[29676,1],[29688,0],[29724,1],[29736,2],[29748,0],[29784,2],[30036,0],[30048,2],[30060,0],[30072,2],[30084,0],[30096,2],[30120,0],[30132,2],[30156,0],[30168,2],[30192,0],[30204,2],[30228,0],[30240,2],[30264,0],[30276,2],[30300,0],[30312,2],[30336,0],[30348,2],[30360,0],[30372,2],[30396,0],[30408,2],[30420,0],[30432,2],[30444,0],[30456,2],[30468,0],[30480,2],[30492,0],[30516,2],[30528,0],[30540,2],[30552,0],[30588,2],[30600,0],[30648,2],[30660,0],[30756,1],[30768,0],[30792,1],[30804,0],[30828,1],[30840,0],[30852,1],[30864,0],[30876,1],[31104,0],[31116,1],[31128,0],[31140,1],[31152,0],[31164,1],[31176,0],[31188,1],[31212,0],[31224,1],[31236,0],[31248,1],[31260,0],[31272,1],[31284,0],[31308,1],[31320,0],[31332,1],[31344,0],[31380,1],[31392,0],[31440,1],[31452,0],[31548,2],[31560,0],[31584,2],[31596,0],[31620,2],[31632,0],[31644,2],[31668,0],[31680,2],[31692,0],[31704,2],[31728,0],[31740,2],[31764,0],[31776,2],[31800,0],[31812,2],[31824,0],[31836,2],[31860,0],[31872,2],[31896,0],[31908,2],[31920,0],[31932,2],[31944,0],[32088,1],[32148,0],[32160,2],[32172,0],[32220,2],[32232,0],[32352,1],[32364,0],[32412,1],[32424,0],[32436,1],[32448,0],[32472,1],[32484,0],[32496,1],[32508,0],[32520,1],[32532,0],[32544,1],[32568,0],[32580,1],[32592,0],[32604,1],[32628,0],[32640,1],[32664,0],[32676,1],[32700,0],[32712,1],[32736,0],[32748,1],[32772,0],[32784,1],[32796,0],[32808,1],[32832,0],[32844,1],[32856,0],[32868,1],[32880,0],[32892,1],[32904,0],[32916,1],[32928,0],[32940,1],[32952,0],[32964,1],[32976,0],[32988,1],[33000,0],[33024,1],[33036,0],[33060,1],[33072,0],[33096,1],[33108,0],[33264,2],[33276,0],[33300,2],[33312,0],[33336,2],[33348,0],[33360,2],[33372,0],[33384,2],[33396,0],[33408,2],[33432,0],[33444,2],[33456,0],[33468,2],[33480,0],[33492,2],[33504,0],[33516,2],[33528,0],[33552,2],[33564,0],[33576,2],[33600,0],[33612,2],[33624,0],[33636,2],[33648,0],[33660,2],[33672,0],[33684,2],[33708,0],[33720,2],[33732,0],[33744,2],[33756,0],[33768,2],[33780,0],[33804,2],[33816,0],[33828,2],[33840,0],[33864,2],[33876,0],[33912,2],[33924,0],[33972,2],[33984,1],[33996,0],[34080,1],[34092,0],[34116,1],[34128,0],[34140,1],[34152,0],[34164,1],[34176,0],[34188,1],[34200,0],[34212,1],[34236,0],[34248,1],[34272,0],[34284,1],[34308,0],[34320,1],[34344,0],[34356,1],[34380,0],[34392,1],[34416,0],[34428,1],[34452,0],[34464,1],[34488,0],[34500,1],[34512,0],[34524,1],[34548,0],[34560,1],[34584,0],[34596,1],[34608,0],[34632,1],[34644,0],[34656,1],[34668,0],[34680,1],[34692,0],[34716,1],[34728,0],[34740,1],[34752,0],[34776,1],[34788,0],[34824,1],[34836,0],[34980,2],[34992,0],[35028,2],[35040,0],[35052,2],[35064,0],[35076,2],[35088,0],[35100,2],[35112,0],[35124,2],[35136,0],[35148,2],[35160,0],[35172,2],[35184,0],[35208,2],[35220,0],[35232,2],[35244,0],[35280,2],[35292,0],[35340,2],[35352,0],[35388,2],[35400,0],[35448,2],[35460,0],[35556,2],[35568,0],[35628,2],[35640,0],[35676,2],[35688,0],[35760,1],[35772,0],[35796,1],[35808,0],[35832,1],[35844,0],[35856,1],[35880,0],[35892,1],[35916,0],[35928,1],[35952,0],[35964,1],[36000,0],[36012,1],[36036,0],[36048,1],[36072,0],[36084,1],[36108,0],[36120,1],[36144,0],[36156,1],[36180,0],[36192,1],[36204,0],[36216,1],[36240,0],[36252,1],[36264,0],[36276,1],[36288,0],[36300,1],[36312,0],[36336,1],[36348,0],[36360,1],[36372,0],[36420,1],[36432,0],[36588,2],[36600,0],[36636,2],[36648,0],[36696,2],[36828,0],[36852,2],[36864,0],[36888,2],[36900,0],[36912,2],[36924,0],[36948,2],[36960,0],[36972,2],[36984,0],[36996,2],[37008,0],[37032,2],[37044,0],[37056,2],[37068,0],[37080,2],[37092,0],[37104,2],[37116,0],[37128,2],[37140,0],[37152,2],[37164,0],[37176,2],[37188,0],[37212,2],[37224,0],[37236,2],[37248,0],[37260,2],[37272,0],[37284,2],[37296,0],[37308,2],[37320,0],[37344,2],[37356,0],[37368,2],[37380,0],[37404,2],[37416,0],[37428,2],[37440,0],[37464,2],[37476,0],[37488,2],[37500,0],[37512,2],[37524,0],[37536,2],[37548,0],[37560,2],[37572,0],[37584,2],[37596,0],[37608,2],[37620,0],[37632,2],[37644,0],[37656,2],[37668,0],[37680,2],[37692,0],[37704,2],[37716,0],[37728,2],[37740,0],[37752,2],[37764,0],[37776,2],[37788,0],[37800,2],[37812,0],[37836,2],[37848,0],[37908,1],[37920,0],[37944,1],[37956,0],[37968,1],[37980,0],[37992,1],[38052,0],[38064,1],[38136,0],[38148,1],[38184,0],[38196,1],[38220,0],[38232,1],[38256,0],[38268,1],[38280,0],[38292,1],[38316,0],[38340,1],[38352,0],[38364,1],[38376,0],[38532,2],[38544,0],[38556,2],[38568,0],[38592,2],[38604,0],[38616,2],[38628,0],[38640,2],[38652,0],[38664,2],[38688,0],[38700,2],[38712,0],[38724,2],[38736,0],[38748,2],[38772,0],[38784,2],[38952,0],[38964,2],[38976,0],[38988,2],[39012,0],[39024,2],[39036,0],[39048,2],[39060,0],[39072,2],[39084,0],[39096,2],[39108,0],[39120,2],[39132,0],[39156,2],[39168,0],[39180,2],[39192,0],[39204,2],[39216,0],[39240,2],[39252,0],[39276,2],[39288,0],[39336,2],[39348,0],[39480,1],[39492,0],[39528,1],[39540,0],[39564,1],[39576,0],[39588,1],[39600,0],[39612,1],[39624,0],[39636,1],[39648,0],[39660,1],[39684,0],[39696,1],[39708,0],[39720,1],[39744,0],[39756,1],[39780,0],[39792,1],[39816,0],[39828,1],[39840,0],[39852,1],[39876,0],[39888,1],[39900,0],[39912,1],[39924,0],[40068,2],[40128,0],[40140,1],[40152,0],[40188,1],[40200,0],[40236,1],[40248,0],[40368,2],[40380,0],[40416,2],[40428,0],[40440,2],[40452,0],[40476,2],[40488,0],[40500,2],[40524,0],[40536,2],[40548,0],[40560,2],[40584,0],[40596,2],[40620,0],[40632,2],[40656,0],[40668,2],[40680,0],[40692,2],[40716,0],[40728,2],[40740,0],[40752,2],[40764,0],[40776,2],[40800,0],[40812,2],[40824,0],[40836,2],[40848,0],[40872,2],[40884,0],[40908,2],[40920,0],[40944,2],[40956,0],[40980,2],[40992,0],[41148,1],[41160,0],[41184,1],[41196,0],[41220,1],[41232,0],[41244,1],[41256,0],[41268,1],[41280,0],[41292,1],[41304,0],[41316,1],[41340,0],[41352,1],[41364,0],[41376,1],[41400,0],[41412,1],[41424,0],[41436,1],[41460,0],[41472,1],[41484,0],[41496,1],[41508,0],[41520,1],[41544,0],[41556,1],[41568,0],[41580,1],[41592,0],[41604,1],[41628,0],[41640,1],[41652,0],[41664,1],[41676,0],[41688,1],[41700,0],[41712,1],[41724,0],[41736,1],[41748,0],[41760,1],[41772,0],[41796,1],[41808,0],[41844,1],[41856,0],[41880,1],[41892,0],[41952,1],[41964,0],[42132,2],[42144,0],[42180,2],[42192,0],[42216,2],[42228,0],[42240,2],[42252,0],[42264,2],[42276,0],[42288,2],[42300,0],[42312,2],[42324,0],[42336,2],[42360,0],[42372,2],[42384,0],[42396,2],[42408,0],[42420,2],[42444,0],[42456,2],[42468,0],[42480,2],[42504,0],[42516,2],[42528,0],[42540,2],[42552,0],[42564,2],[42588,0],[42600,2],[42612,0],[42636,2],[42648,0],[42660,2],[42672,0],[42684,2],[42696,0],[42708,2],[42720,0],[42732,2],[42744,0],[42768,2],[42780,0],[42804,2],[42816,0],[42840,2],[42852,0],[42876,2],[42888,0],[42924,2],[42936,0],[43140,1],[43152,0],[43272,2],[43296,0],[43416,1],[43428,0],[43464,1],[43476,0],[43500,1],[43512,0],[43536,1],[43548,0],[43572,1],[43584,0],[43608,1],[43620,0],[43644,1],[43656,0],[43680,1],[43692,0],[43716,1],[43728,0],[43752,1],[43764,0],[43788,1],[43800,0],[43824,1],[43836,0],[43860,1],[43872,0],[43908,1],[43920,0],[43968,1],[43980,0],[44028,1],[44040,0],[44136,1],[44148,0],[44292,2],[44304,0],[44544,1],[44556,0]]},{"v":2,"trail":4,"skis":false,"kit":0,"keys":[[168,2],[180,0],[432,1],[444,0],[552,2],[564,0],[588,2],[600,0],[612,2],[624,0],[636,2],[648,0],[660,2],[684,0],[696,2],[720,0],[732,2],[756,0],[768,2],[792,0],[804,2],[852,0],[864,2],[900,0],[912,2],[936,0],[948,2],[972,0],[984,2],[1008,0],[1020,2],[1044,0],[1056,2],[1068,0],[1080,2],[1092,0],[1104,2],[1116,0],[1128,2],[1140,0],[1164,2],[1176,0],[1200,2],[1212,0],[1236,2],[1248,0],[1296,1],[1440,0],[1452,1],[1464,0],[1476,1],[1500,0],[1512,1],[1536,0],[1548,1],[1560,0],[1572,1],[1596,0],[1608,1],[1644,0],[1656,1],[1680,0],[1692,1],[1728,0],[1740,1],[1764,0],[1776,1],[1800,0],[1812,1],[1836,0],[1848,1],[1860,0],[1872,1],[1884,0],[1896,1],[1908,0],[1932,1],[1944,0],[1956,1],[1968,0],[1992,1],[2004,0],[2028,1],[2040,0],[2064,1],[2076,0],[2136,1],[2148,0],[2172,2],[2184,0],[2256,2],[2268,0],[2292,2],[2304,0],[2316,2],[2328,0],[2340,2],[2352,0],[2364,2],[2376,0],[2388,2],[2436,0],[2448,2],[2592,0],[2604,2],[2712,0],[2724,2],[2772,0],[2784,2],[2820,0],[2832,2],[2856,0],[2868,2],[2880,0],[2892,2],[2916,0],[2940,2],[2952,0],[2964,2],[2976,0],[3000,2],[3012,0],[3024,2],[3036,0],[3060,2],[3072,0],[3120,2],[3132,0],[3252,1],[3264,0],[3288,1],[3300,0],[3312,1],[3324,0],[3336,1],[3360,0],[3372,1],[3396,0],[3408,1],[3444,0],[3456,1],[3504,0],[3516,1],[3552,0],[3564,1],[3600,0],[3732,1],[3744,0],[3756,1],[3768,0],[3780,1],[3792,0],[3804,1],[3816,0],[3828,1],[3840,0],[3864,1],[3876,0],[3888,1],[3900,0],[3924,1],[3936,0],[3996,1],[4008,0],[4056,2],[4068,0],[4116,2],[4128,0],[4152,2],[4164,0],[4188,2],[4200,0],[4224,2],[4236,0],[4248,2],[4272,0],[4284,2],[4296,0],[4308,2],[4332,0],[4344,2],[4368,0],[4380,2],[4404,0],[4416,2],[4440,0],[4452,2],[4476,0],[4488,2],[4500,0],[4512,2],[4536,0],[4548,2],[4560,0],[4584,2],[4596,0],[4776,1],[4788,0],[4812,1],[4824,0],[4848,1],[4860,0],[4872,1],[4884,0],[4908,1],[4920,0],[4932,1],[4944,0],[4956,1],[4968,0],[4980,1],[4992,0],[5004,1],[5016,0],[5028,1],[5052,0],[5064,1],[5100,0],[5112,1],[5160,0],[5172,1],[5232,0],[5244,1],[5280,0],[5292,1],[5316,0],[5328,1],[5364,0],[5376,1],[5388,0],[5400,1],[5424,0],[5436,1],[5448,0],[5472,1],[5484,0],[5496,1],[5508,0],[5532,1],[5544,0],[5580,1],[5592,0],[5724,2],[5736,0],[5772,2],[5784,0],[5796,2],[5808,0],[5820,2],[5832,0],[5844,2],[5868,0],[5880,2],[5904,0],[5916,2],[5940,0],[5952,2],[5976,0],[5988,2],[6012,0],[6024,2],[6048,0],[6060,2],[6084,0],[6096,2],[6108,0],[6120,2],[6132,0],[6144,2],[6168,0],[6192,2],[6204,0],[6216,2],[6228,0],[6240,2],[6252,0],[6288,2],[6300,0],[6336,2],[6348,0],[6396,1],[6408,0],[6444,1],[6456,0],[6480,1],[6492,0],[6504,1],[6516,0],[6528,1],[6828,0],[6840,1],[6852,0],[6864,1],[6876,0],[6888,1],[6900,0],[6912,1],[6924,0],[6936,1],[6948,0],[6960,1],[6972,0],[6984,1],[7008,0],[7020,1],[7032,0],[7044,1],[7056,0],[7068,1],[7080,0],[7092,1],[7116,0],[7140,1],[7152,0],[7164,1],[7176,0],[7188,1],[7200,0],[7236,1],[7248,0],[7380,2],[7404,0],[7416,2],[7872,0],[7908,2],[7920,1],[7932,0],[7956,1],[7968,0],[7992,1],[8004,0],[8016,1],[8028,0],[8040,1],[8064,0],[8076,1],[8088,0],[8100,1],[8124,0],[8136,1],[8172,0],[8184,1],[8220,0],[8232,1],[8256,0],[8268,1],[8292,0],[8304,1],[8328,0],[8340,1],[8352,0],[8364,1],[8376,0],[8388,1],[8412,0],[8424,1],[8436,0],[8448,1],[8472,0],[8484,1],[8496,0],[8508,1],[8532,0],[8544,1],[8556,0],[8580,1],[8592,0],[8604,1],[8616,0],[8628,1],[8640,0],[8664,1],[8676,0],[8724,1],[8736,0],[8808,2],[8820,0],[8856,2],[8868,0],[8880,2],[8892,0],[8904,2],[8916,0],[8928,2],[8952,0],[8964,2],[8988,0],[9000,2],[9024,0],[9036,2],[9060,0],[9072,2],[9108,0],[9120,2],[9156,0],[9168,2],[9192,0],[9204,2],[9228,0],[9240,2],[9252,0],[9264,2],[9288,0],[9300,2],[9312,0],[9324,2],[9336,0],[9348,2],[9360,0],[9372,2],[9384,0],[9420,2],[9432,0],[9456,2],[9468,0],[9540,2],[9552,1],[9564,0],[9612,1],[9624,0],[9636,1],[9648,0],[9660,1],[9936,0],[9960,1],[9972,0],[9984,1],[9996,0],[10008,1],[10032,0],[10044,1],[10056,0],[10068,1],[10080,0],[10092,1],[10104,0],[10116,1],[10128,0],[10140,1],[10152,0],[10164,1],[10176,0],[10188,1],[10200,0],[10224,1],[10236,0],[10260,1],[10272,0],[10320,1],[10332,0],[10452,2],[10464,0],[10512,2],[10524,0],[10548,2],[10560,0],[10572,2],[10584,0],[10596,2],[10608,0],[10620,2],[10632,0],[10644,2],[10668,0],[10680,2],[10692,0],[10704,2],[10716,0],[10728,2],[10752,0],[10764,2],[10788,0],[10800,2],[10824,0],[10836,2],[10860,0],[10872,2],[10896,0],[10908,2],[10932,0],[10944,2],[10956,0],[11160,2],[11172,0],[11184,2],[11196,0],[11208,2],[11220,0],[11232,2],[11244,0],[11268,2],[11280,0],[11292,2],[11304,0],[11328,2],[11340,0],[11364,2],[11376,0],[11412,2],[11424,0],[11580,1],[11592,0],[11604,1],[11616,0],[11628,1],[11640,0],[11652,1],[11676,0],[11688,1],[11712,0],[11724,1],[11772,0],[11784,1],[11832,0],[11844,1],[11880,0],[11892,1],[11916,0],[11928,1],[11940,0],[11952,1],[11964,0],[11976,1],[11988,0],[12000,1],[12024,0],[12048,1],[12060,0],[12072,1],[12084,0],[12108,1],[12120,0],[12132,1],[12144,0],[12168,1],[12180,0],[12204,1],[12216,0],[12240,1],[12252,0],[12288,1],[12300,0],[12336,1],[12348,0],[12384,1],[12396,0],[12480,1],[12492,0],[12552,2],[12564,0],[12600,2],[12612,0],[12636,2],[12648,0],[12660,2],[12672,0],[12684,2],[12708,0],[12720,2],[12744,0],[12756,2],[12780,0],[12792,2],[12816,0],[12828,2],[12840,0],[12852,2],[12876,0],[12888,2],[12912,0],[12924,2],[12936,0],[12948,2],[12960,0],[12984,2],[12996,0],[13008,2],[13020,0],[13044,2],[13056,0],[13092,2],[13104,0],[13212,1],[13224,0],[13248,1],[13260,0],[13272,1],[13284,0],[13296,1],[13320,0],[13332,1],[13380,0],[13392,1],[13500,0],[13512,1],[13596,0],[13608,1],[13668,0],[13680,1],[13728,0],[13740,1],[13776,0],[13788,1],[13812,0],[13824,1],[13848,0],[13860,1],[13884,0],[13896,1],[13920,0],[13932,1],[13944,0],[13956,1],[13968,0],[13992,1],[14004,0],[14112,2],[14124,0],[14136,2],[14148,0],[14160,2],[14172,0],[14184,2],[14208,0],[14220,2],[14256,0],[14268,2],[14316,0],[14328,2],[14352,0],[14364,2],[14400,0],[14412,2],[14436,0],[14448,2],[14460,0],[14472,2],[14484,0],[14496,2],[14508,0],[14520,2],[14532,0],[14544,2],[14556,0],[14580,2],[14592,0],[14616,2],[14628,0],[14736,1],[14748,0],[14772,1],[14784,0],[14796,1],[14808,0],[14820,1],[14832,0],[14844,1],[14856,0],[14868,1],[14880,0],[14892,1],[14916,0],[14928,1],[14964,0],[14976,1],[15000,0],[15012,1],[15048,0],[15060,1],[15084,0],[15096,1],[15120,0],[15132,1],[15156,0],[15168,1],[15192,0],[15204,1],[15228,0],[15240,1],[15252,0],[15264,1],[15288,0],[15300,1],[15312,0],[15324,1],[15336,0],[15348,1],[15360,0],[15372,1],[15384,0],[15408,1],[15420,0],[15444,1],[15456,0],[15480,1],[15492,0],[15516,1],[15528,0],[15648,2],[15660,0],[15672,2],[15696,0],[15708,2],[15756,0],[15768,2],[15960,0],[15972,2],[16044,0],[16056,2],[16080,0],[16092,2],[16116,0],[16128,2],[16152,0],[16164,2],[16176,0],[16188,2],[16200,0],[16212,2],[16224,0],[16236,2],[16248,0],[16260,2],[16272,0],[16284,2],[16296,0],[16308,2],[16320,0],[16332,2],[16344,0],[16368,2],[16380,0],[16440,2],[16452,0],[16500,1],[16512,0],[16560,1],[16572,0],[16584,1],[16596,0],[16620,1],[16632,0],[16644,1],[16656,0],[16668,1],[16680,0],[16692,1],[16728,0],[16740,1],[16764,0],[16776,1],[16956,0],[16968,1],[16992,0],[17004,1],[17016,0],[17028,1],[17040,0],[17052,1],[17076,0],[17088,1],[17100,0],[17112,1],[17136,0],[17148,1],[17160,0],[17172,1],[17184,0],[17208,1],[17220,0],[17244,1],[17256,0],[17292,1],[17304,0],[17388,2],[17400,0],[17412,2],[17424,0],[17436,2],[17448,0],[17460,2],[17472,0],[17484,2],[17520,0],[17532,2],[17580,0],[17592,2],[17712,0],[17724,2],[17748,0],[17760,2],[17784,0],[17808,2],[17820,0],[17832,2],[17844,0],[17928,1],[17940,0],[17976,1],[17988,0],[18012,1],[18024,0],[18036,1],[18048,0],[18060,1],[18072,0],[18084,1],[18096,0],[18108,1],[18132,0],[18144,1],[18156,0],[18168,1],[18180,0],[18192,1],[18216,0],[18228,1],[18252,0],[18264,1],[18300,0],[18312,1],[18348,0],[18360,1],[18384,0],[18396,1],[18432,0],[18444,1],[18468,0],[18480,1],[18504,0],[18516,1],[18528,0],[18540,1],[18552,0],[18564,1],[18576,0],[18588,1],[18600,0],[18624,1],[18636,0],[18660,1],[18672,0],[18720,1],[18732,0],[18816,2],[18828,0],[18864,2],[18876,0],[18900,2],[18912,0],[18924,2],[18936,0],[18960,2],[18972,0],[19008,2],[19032,0],[19044,2],[19080,0],[19092,2],[19116,0],[19128,2],[19152,0],[19164,2],[19200,0],[19212,2],[19236,0],[19248,2],[19272,0],[19284,2],[19308,0],[19320,2],[19344,0],[19356,2],[19368,0],[19380,2],[19404,0],[19416,2],[19428,0],[19440,2],[19452,0],[19464,2],[19476,0],[19488,2],[19500,0],[19512,2],[19524,0],[19536,2],[19548,0],[19560,2],[19572,0],[19596,2],[19608,0],[19644,2],[19656,0],[19752,2],[19764,1],[19776,0],[19836,1],[19848,0],[19860,1],[19872,0],[19884,1],[19896,0],[19908,1],[19920,0],[19932,1],[19944,0],[19956,1],[19992,0],[20004,1],[20028,0],[20040,1],[20064,0],[20076,1],[20112,0],[20124,1],[20148,0],[20160,1],[20172,0],[20196,1],[20220,0],[20232,1],[20256,0],[20268,1],[20280,0],[20292,1],[20304,0],[20316,1],[20328,0],[20340,1],[20352,0],[20364,1],[20376,0],[20400,1],[20412,0],[20436,1],[20448,0],[20472,1],[20484,0],[20544,1],[20556,0],[20580,2],[20592,0],[20652,2],[20664,0],[20700,2],[20712,0],[20724,2],[20736,0],[20748,2],[20760,0],[20772,2],[20784,0],[20796,2],[20808,0],[20820,2],[20844,0],[20856,2],[20880,0],[20892,2],[20916,0],[20928,2],[20940,0],[20952,2],[20976,0],[20988,2],[21012,0],[21024,2],[21048,0],[21060,2],[21084,0],[21096,2],[21120,0],[21132,2],[21144,0],[21156,2],[21168,0],[21180,2],[21204,0],[21216,2],[21228,0],[21240,2],[21252,0],[21264,2],[21276,0],[21300,2],[21312,0],[21336,2],[21348,0],[21384,2],[21396,0],[21444,2],[21456,0],[21528,1],[21540,0],[21576,1],[21588,0],[21600,1],[21612,0],[21624,1],[21636,0],[21648,1],[21972,0],[21984,1],[21996,0],[22008,1],[22020,0],[22032,1],[22044,0],[22056,1],[22080,0],[22092,1],[22104,0],[22116,1],[22128,0],[22140,1],[22152,0],[22164,1],[22176,0],[22200,1],[22212,0],[22236,1],[22248,0],[22284,1],[22296,0],[22416,2],[22428,0],[22464,2],[22476,0],[22500,2],[22512,0],[22524,2],[22536,0],[22548,2],[22560,0],[22572,2],[22584,0],[22596,2],[22608,0],[22620,2],[22644,0],[22656,2],[22668,0],[22680,2],[22704,0],[22716,2],[22740,0],[22752,2],[22776,0],[22788,2],[22812,0],[22824,2],[22848,0],[22860,2],[22872,0],[22884,2],[22908,0],[22920,2],[22944,0],[22956,2],[22968,0],[22980,2],[22992,0],[23004,2],[23016,0],[23028,2],[23040,0],[23064,2],[23076,0],[23160,1],[23172,0],[23184,1],[23196,0],[23208,1],[23232,0],[23244,1],[23748,0],[23760,1],[23772,0],[23796,1],[23808,0],[23832,1],[23844,0],[23880,1],[23892,0],[24012,2],[24024,0],[24048,2],[24060,0],[24084,2],[24096,0],[24108,2],[24132,0],[24144,2],[24156,0],[24168,2],[24180,0],[24192,2],[24204,0],[24216,2],[24228,0],[24252,2],[24264,0],[24276,2],[24288,0],[24300,2],[24312,0],[24324,2],[24336,0],[24348,2],[24360,0],[24372,2],[24384,0],[24408,2],[24420,0],[24432,2],[24444,0],[24468,2],[24480,0],[24492,2],[24504,0],[24540,2],[24552,0],[24576,2],[24588,0],[24612,2],[24624,0],[24684,2],[24696,0],[24756,2],[24768,0],[24840,1],[24852,0],[24900,1],[24912,0],[24924,1],[24936,0],[24948,1],[24960,0],[24972,1],[24984,0],[24996,1],[25008,0],[25020,1],[25044,0],[25056,1],[25068,0],[25080,1],[25116,0],[25128,1],[25152,0],[25164,1],[25200,0],[25212,1],[25236,0],[25248,1],[25272,0],[25284,1],[25308,0],[25320,1],[25344,0],[25356,1],[25380,0],[25392,1],[25404,0],[25416,1],[25428,0],[25440,1],[25452,0],[25476,1],[25488,0],[25500,1],[25512,0],[25536,1],[25548,0],[25572,1],[25584,0],[25620,1],[25632,0],[25740,2],[25752,0],[25776,2],[25788,0],[25812,2],[25824,0],[25836,2],[25848,0],[25860,2],[25884,0],[25896,2],[25920,0],[25932,2],[25956,0],[25968,2],[26004,0],[26016,2],[26040,0],[26052,2],[26076,0],[26088,2],[26124,0],[26136,2],[26172,0],[26184,2],[26232,0],[26244,2],[26292,0],[26304,2],[26340,0],[26352,2],[26376,0],[26388,2],[26412,0],[26424,2],[26436,0],[26448,2],[26472,0],[26484,2],[26496,0],[26520,2],[26532,0],[26568,2],[26580,0],[26640,1],[26652,0],[26676,1],[26688,0],[26700,1],[26712,0],[26724,1],[26736,0],[26748,1],[26760,0],[26772,1],[26796,0],[26808,1],[26820,0],[26832,1],[26868,0],[26880,1],[26904,0],[26916,1],[26952,0],[26964,1],[26988,0],[27000,1],[27036,0],[27048,1],[27072,0],[27084,1],[27096,0],[27108,1],[27132,0],[27144,1],[27156,0],[27168,1],[27180,0],[27192,1],[27204,0],[27216,1],[27228,0],[27252,1],[27264,0],[27312,1],[27324,0],[27348,2],[27552,0],[27564,2],[27576,0],[27600,2],[27612,0],[27624,2],[27636,0],[27648,2],[27660,0],[27672,2],[27684,0],[27696,2],[27708,0],[27720,2],[27732,0],[27744,2],[27768,0],[27780,2],[27792,0],[27804,2],[27840,0],[27852,2],[27876,0],[27888,2],[27900,0],[27912,2],[27936,0],[27948,2],[27972,0],[27984,2],[28008,0],[28020,2],[28032,0],[28044,2],[28068,0],[28080,2],[28092,0],[28104,2],[28116,0],[28128,2],[28152,0],[28164,2],[28176,0],[28188,2],[28200,0],[28212,2],[28224,0],[28236,2],[28248,0],[28272,2],[28284,0],[28404,1],[28416,0],[28440,1],[28452,0],[28464,1],[28476,0],[28488,1],[28512,0],[28524,1],[28548,0],[28560,1],[28620,0],[28632,1],[28704,0],[28716,1],[28776,0],[28788,1],[28824,0],[28836,1],[28860,0],[28872,1],[28884,0],[28896,1],[28920,0],[28932,1],[28956,0],[28968,1],[28980,0],[28992,1],[29016,0],[29028,1],[29040,0],[29064,1],[29076,0],[29100,1],[29112,0],[29184,2],[29196,0],[29208,2],[29448,0],[29460,2],[29472,0],[29484,2],[29496,0],[29508,2],[29532,0],[29544,2],[29580,0],[29592,2],[29616,0],[29628,2],[29652,0],[29664,2],[29700,0],[29712,2],[29736,0],[29748,2],[29772,0],[29784,2],[29796,0],[29808,2],[29832,0],[29844,2],[29856,0],[29868,2],[29880,0],[29892,2],[29904,0],[29916,2],[29928,0],[29952,2],[29964,0],[29988,2],[30000,0],[30036,2],[30048,0],[30192,1],[30204,0],[30228,1],[30240,0],[30252,1],[30264,0],[30276,1],[30300,0],[30312,1],[30516,0],[30528,1],[30540,0],[30552,1],[30576,0],[30588,1],[30600,0],[30612,1],[30636,0],[30648,1],[30660,0],[30672,1],[30684,0],[30696,1],[30708,0],[30720,1],[30732,0],[30756,1],[30768,0],[30792,1],[30804,0],[30852,1],[30864,0],[30960,2],[30972,0],[31008,2],[31020,0],[31032,2],[31044,0],[31056,2],[31080,0],[31092,2],[31116,0],[31128,2],[31152,0],[31164,2],[31188,0],[31200,2],[31224,0],[31236,2],[31260,0],[31272,2],[31296,0],[31308,2],[31332,0],[31344,2],[31356,0],[31440,1],[31560,0],[31584,2],[31596,0],[31644,2],[31656,0],[31788,1],[31800,0],[31836,1],[31848,0],[31860,1],[31872,0],[31884,1],[31896,0],[31908,1],[31920,0],[31932,1],[31944,0],[31956,1],[31968,0],[31980,1],[32004,0],[32016,1],[32040,0],[32052,1],[32076,0],[32088,1],[32124,0],[32136,1],[32160,0],[32172,1],[32196,0],[32208,1],[32232,0],[32244,1],[32256,0],[32268,1],[32280,0],[32292,1],[32316,0],[32328,1],[32340,0],[32352,1],[32364,0],[32376,1],[32388,0],[32400,1],[32412,0],[32424,1],[32436,0],[32448,1],[32460,0],[32496,1],[32508,0],[32532,1],[32544,0],[32688,2],[32700,0],[32724,2],[32736,0],[32748,2],[32760,0],[32784,2],[32808,0],[32820,2],[32832,0],[32844,2],[32856,0],[32868,2],[32892,0],[32904,2],[32928,0],[32952,2],[32964,0],[32988,2],[33012,0],[33024,2],[33048,0],[33060,2],[33072,0],[33084,2],[33108,0],[33120,2],[33132,0],[33144,2],[33156,0],[33168,2],[33180,0],[33192,2],[33204,0],[33216,2],[33228,0],[33240,2],[33252,0],[33264,2],[33276,0],[33300,2],[33312,0],[33348,2],[33360,0],[33516,1],[33528,0],[33540,1],[33552,0],[33564,1],[33576,0],[33588,1],[33600,0],[33612,1],[33624,0],[33636,1],[33660,0],[33672,1],[33696,0],[33708,1],[33744,0],[33756,1],[33780,0],[33792,1],[33828,0],[33840,1],[33864,0],[33876,1],[33900,0],[33912,1],[33936,0],[33948,1],[33972,0],[33984,1],[34008,0],[34020,1],[34032,0],[34044,1],[34056,0],[34068,1],[34080,0],[34092,1],[34104,0],[34116,1],[34128,0],[34152,1],[34164,0],[34176,1],[34188,0],[34212,1],[34224,0],[34260,1],[34272,0],[34416,2],[34428,0],[34452,2],[34464,0],[34476,2],[34488,0],[34500,2],[34512,0],[34524,2],[34536,0],[34548,2],[34596,0],[34608,2],[34872,0],[34884,2],[34932,0],[34944,2],[34980,0],[34992,2],[35016,0],[35028,2],[35040,0],[35052,2],[35064,0],[35076,2],[35088,0],[35124,2],[35136,0],[35304,1],[35316,0],[35340,1],[35352,0],[35376,1],[35388,0],[35400,1],[35424,0],[35436,1],[35448,0],[35460,1],[35496,0],[35508,1],[35544,0],[35556,1],[35592,0],[35604,1],[35640,0],[35652,1],[35676,0],[35688,1],[35712,0],[35724,1],[35736,0],[35748,1],[35760,0],[35820,2],[35892,0],[35916,1],[35928,0],[35964,1],[35976,0],[36084,2],[36096,0],[36144,2],[36156,0],[36192,2],[36204,0],[36228,2],[36240,0],[36264,2],[36276,0],[36288,2],[36300,0],[36312,2],[36324,0],[36336,2],[36348,0],[36360,2],[36372,0],[36384,2],[36408,0],[36420,2],[36444,0],[36456,2],[36468,0],[36480,2],[36504,0],[36516,2],[36528,0],[36540,2],[36564,0],[36576,2],[36600,0],[36612,2],[36636,0],[36648,2],[36660,0],[36672,2],[36696,0],[36708,2],[36720,0],[36732,2],[36744,0],[36756,2],[36780,0],[36804,2],[36816,0],[36840,2],[36852,0],[36912,1],[36924,0],[36960,1],[36972,0],[36996,1],[37008,0],[37020,1],[37032,0],[37044,1],[37056,0],[37068,1],[37080,0],[37092,1],[37116,0],[37128,1],[37164,0],[37176,1],[37248,0],[37260,1],[37332,0],[37344,1],[37416,0],[37428,1],[37464,0],[37476,1],[37500,0],[37512,1],[37536,0],[37548,1],[37560,0],[37572,1],[37584,0],[37596,1],[37608,0],[37632,1],[37644,0],[37776,2],[37788,0],[37800,2],[37812,0],[37836,2],[37848,0],[37860,2],[37872,0],[37884,2],[37908,0],[37920,2],[37932,0],[37944,2],[37968,0],[37980,2],[37992,0],[38004,2],[38028,0],[38040,2],[38232,0],[38244,2],[38256,0],[38268,2],[38280,0],[38292,2],[38316,0],[38328,2],[38340,0],[38352,2],[38364,0],[38376,2],[38388,0],[38400,2],[38412,0],[38436,2],[38448,0],[38460,2],[38472,0],[38484,2],[38496,0],[38520,2],[38532,0],[38568,2],[38580,0],[38748,1],[38760,0],[38784,1],[38796,0],[38820,1],[38832,0],[38844,1],[38856,0],[38868,1],[38880,0],[38892,1],[38916,0],[38928,1],[38940,0],[38952,1],[38988,0],[39000,1],[39024,0],[39036,1],[39060,0],[39072,1],[39096,0],[39108,1],[39132,0],[39144,1],[39156,0],[39168,1],[39192,0],[39336,2],[39384,0],[39396,1],[39408,0],[39432,1],[39444,0],[39480,1],[39492,0],[39648,2],[39660,0],[39684,2],[39696,0],[39708,2],[39720,0],[39732,2],[39744,0],[39756,2],[39780,0],[39792,2],[39816,0],[39828,2],[39840,0],[39852,2],[39888,0],[39900,2],[39924,0],[39936,2],[39960,0],[39972,2],[39996,0],[40008,2],[40020,0],[40032,2],[40044,0],[40056,2],[40080,0],[40092,2],[40104,0],[40128,2],[40140,0],[40152,2],[40164,0],[40188,2],[40200,0],[40224,2],[40236,0],[40284,2],[40296,0],[40356,1],[40368,0],[40404,1],[40416,0],[40440,1],[40452,0],[40476,1],[40488,0],[40500,1],[40512,0],[40524,1],[40536,0],[40548,1],[40572,0],[40584,1],[40608,0],[40620,1],[40632,0],[40644,1],[40668,0],[40680,1],[40704,0],[40716,1],[40728,0],[40740,1],[40764,0],[40776,1],[40788,0],[40800,1],[40824,0],[40836,1],[40848,0],[40860,1],[40884,0],[40896,1],[40908,0],[40920,1],[40932,0],[40944,1],[40968,0],[40980,1],[40992,0],[41004,1],[41016,0],[41040,1],[41052,0],[41076,1],[41088,0],[41112,1],[41124,0],[41160,1],[41172,0],[41220,1],[41232,0],[41400,2],[41412,0],[41436,2],[41448,0],[41472,2],[41484,0],[41496,2],[41508,0],[41520,2],[41532,0],[41544,2],[41556,0],[41568,2],[41592,0],[41604,2],[41616,0],[41628,2],[41640,0],[41652,2],[41676,0],[41688,2],[41712,0],[41724,2],[41748,0],[41760,2],[41772,0],[41784,2],[41808,0],[41820,2],[41832,0],[41844,2],[41856,0],[41868,2],[41880,0],[41892,2],[41904,0],[41916,2],[41928,0],[41940,2],[41964,0],[41988,2],[42000,0],[42012,2],[42024,0],[42036,2],[42048,0],[42072,2],[42084,0],[42120,2],[42132,0],[42156,2],[42168,0],[42192,2],[42204,0],[42408,1],[42420,0],[42540,2],[42552,0],[42696,1],[42708,0],[42732,1],[42744,0],[42768,1],[42780,0],[42804,1],[42816,0],[42840,1],[42852,0],[42864,1],[42876,0],[42900,1],[42912,0],[42936,1],[42948,0],[42972,1],[42984,0],[43008,1],[43020,0],[43032,1],[43044,0],[43068,1],[43080,0],[43104,1],[43116,0],[43152,1],[43164,0],[43188,1],[43200,0],[43248,1],[43260,0],[43308,1],[43320,0],[43404,1],[43416,0],[43560,2],[43572,0],[43824,1],[43836,0]]}],[{"v":2,"trail":5,"skis":true,"kit":0,"keys":[[168,2],[180,0],[420,1],[432,0],[504,1],[516,0],[528,1],[540,0],[552,1],[564,0],[576,1],[600,0],[612,1],[636,0],[648,1],[684,0],[696,1],[720,0],[732,1],[768,0],[780,1],[804,0],[816,1],[828,0],[840,1],[852,0],[864,1],[876,0],[888,1],[900,0],[936,1],[948,2],[960,0],[984,1],[996,0],[1020,1],[1032,0],[1056,1],[1068,0],[1140,1],[1152,2],[1164,0],[1224,2],[1236,0],[1260,2],[1272,0],[1296,2],[1308,0],[1320,2],[1332,0],[1344,2],[1356,0],[1368,2],[1392,0],[1404,2],[1428,0],[1440,2],[1476,0],[1488,2],[1512,0],[1524,2],[1560,0],[1572,2],[1608,0],[1620,2],[1644,0],[1656,2],[1692,0],[1704,2],[1716,0],[1728,2],[1752,0],[1764,2],[1788,0],[1800,2],[1812,0],[1824,2],[1836,0],[1860,2],[1872,0],[1908,2],[1920,1],[1932,0],[2004,1],[2016,0],[2028,1],[2040,0],[2064,1],[2088,0],[2100,1],[2124,0],[2136,1],[2160,0],[2172,1],[2184,0],[2196,1],[2220,0],[2232,1],[2256,0],[2268,1],[2292,0],[2304,1],[2328,0],[2340,1],[2364,0],[2376,1],[2388,0],[2400,1],[2424,0],[2436,1],[2448,0],[2460,1],[2472,0],[2484,1],[2508,0],[2520,1],[2532,0],[2556,1],[2568,0],[2580,1],[2592,0],[2616,1],[2628,0],[2652,1],[2664,0],[2736,1],[2748,2],[2760,0],[2820,2],[2832,0],[2856,2],[2868,0],[2892,2],[2904,0],[2928,2],[2940,0],[2952,2],[2964,0],[2976,2],[2988,0],[3000,2],[3012,0],[3024,2],[3036,0],[3048,2],[3060,0],[3072,2],[3084,0],[3096,2],[3108,0],[3120,2],[3144,0],[3156,2],[3168,0],[3180,2],[3192,0],[3204,2],[3216,0],[3240,2],[3252,0],[3276,2],[3288,0],[3348,1],[3408,0],[3564,1],[3576,0],[3612,1],[3624,0],[3648,1],[3660,0],[3684,1],[3696,0],[3708,1],[3720,0],[3732,1],[3744,0],[3756,1],[3768,0],[3780,1],[3792,0],[3804,1],[3816,0],[3840,1],[3852,0],[3864,1],[3876,0],[3900,1],[3912,0],[3972,1],[3984,0],[4236,2],[4248,0],[4404,2],[4416,0],[4440,2],[4464,0],[4476,2],[4488,0],[4500,2],[4524,0],[4536,2],[4560,0],[4572,2],[4608,0],[4620,2],[4656,0],[4668,2],[4692,0],[4704,2],[4740,0],[4752,2],[4764,0],[4776,2],[4800,0],[4812,2],[4824,0],[4836,2],[4848,0],[4860,2],[4872,0],[4884,2],[4896,0],[4908,2],[4920,0],[4956,2],[4968,0],[5004,2],[5016,0],[5112,1],[5124,0],[5148,1],[5160,0],[5172,1],[5184,0],[5196,1],[5472,0],[5484,1],[5496,0],[5508,1],[5520,0],[5532,1],[5544,0],[5556,1],[5568,0],[5580,1],[5604,0],[5616,1],[5628,0],[5640,1],[5652,0],[5664,1],[5676,0],[5688,1],[5700,0],[5712,1],[5724,0],[5748,1],[5760,0],[5784,1],[5796,0],[5820,1],[5832,0],[5880,1],[5892,0],[6000,2],[6012,0],[6036,2],[6048,0],[6060,2],[6072,0],[6084,2],[6096,0],[6108,2],[6132,0],[6144,2],[6168,0],[6180,2],[6216,0],[6228,2],[6252,0],[6264,2],[6288,0],[6300,2],[6336,0],[6348,2],[6372,0],[6384,2],[6396,0],[6408,2],[6420,0],[6432,2],[6444,0],[6468,2],[6480,0],[6492,2],[6504,0],[6528,2],[6540,0],[6636,1],[6648,0],[6672,2],[6684,0],[6696,1],[6708,0],[6720,1],[6732,0],[6744,1],[6756,0],[6768,1],[6780,0],[6792,1],[6828,0],[6840,1],[6876,0],[6888,1],[6936,0],[6948,1],[6984,0],[6996,1],[7020,0],[7032,1],[7044,0],[7056,1],[7080,0],[7092,1],[7104,0],[7116,1],[7128,0],[7152,1],[7164,0],[7176,1],[7188,0],[7212,1],[7224,0],[7296,1],[7308,2],[7320,0],[7404,2],[7416,0],[7428,2],[7440,0],[7464,2],[7476,0],[7488,2],[7500,0],[7512,2],[7536,0],[7548,2],[7560,0],[7572,2],[7608,0],[7620,2],[7644,0],[7656,2],[7680,0],[7692,2],[7716,0],[7728,2],[7752,0],[7764,2],[7776,0],[7788,2],[7800,1],[7812,0],[7824,2],[7848,0],[7860,2],[7884,0],[7896,2],[7920,0],[7932,2],[7944,0],[7956,2],[7980,0],[7992,2],[8004,0],[8028,2],[8040,0],[8052,2],[8064,0],[8088,2],[8100,0],[8112,2],[8124,0],[8196,2],[8208,1],[8220,0],[8268,1],[8280,0],[8304,1],[8316,0],[8328,1],[8340,0],[8352,1],[8376,0],[8388,1],[8424,0],[8436,1],[8484,0],[8496,1],[8544,0],[8556,1],[8592,0],[8652,2],[8796,0],[8820,1],[8832,0],[8868,1],[8880,0],[8976,2],[8988,0],[9024,2],[9036,0],[9060,2],[9072,0],[9084,2],[9096,0],[9120,2],[9132,0],[9144,2],[9156,0],[9168,2],[9180,0],[9192,2],[9204,0],[9216,2],[9228,0],[9240,2],[9264,0],[9276,2],[9288,0],[9300,2],[9324,0],[9336,2],[9360,0],[9372,2],[9396,0],[9408,2],[9432,0],[9444,2],[9456,0],[9468,2],[9492,0],[9504,2],[9528,0],[9540,2],[9564,0],[9576,2],[9588,0],[9612,2],[9624,0],[9636,2],[9648,0],[9660,2],[9672,0],[9708,2],[9720,0],[9792,1],[9804,0],[9840,1],[9852,0],[9864,1],[9876,0],[9888,1],[9924,0],[9936,1],[10008,0],[10020,1],[10260,0],[10272,1],[10332,0],[10344,1],[10380,0],[10392,1],[10404,0],[10416,1],[10428,0],[10452,1],[10464,0],[10488,1],[10500,0],[10596,2],[10608,0],[10632,2],[10644,0],[10668,2],[10680,0],[10692,2],[10716,0],[10728,2],[10752,0],[10764,2],[10788,0],[10800,2],[10824,0],[10836,2],[10860,0],[10872,2],[10884,0],[10896,2],[10908,0],[10932,2],[10944,0],[10956,2],[10968,0],[11004,2],[11016,0],[11076,2],[11088,1],[11100,0],[11148,1],[11160,0],[11196,1],[11208,0],[11232,1],[11244,0],[11268,1],[11280,0],[11304,1],[11316,0],[11328,1],[11340,0],[11364,1],[11376,0],[11388,1],[11400,0],[11412,1],[11424,0],[11448,1],[11460,0],[11496,1],[11508,0],[11532,1],[11544,0],[11580,1],[11592,0],[11616,1],[11628,0],[11640,1],[11652,0],[11664,1],[11676,0],[11688,1],[11700,0],[11712,1],[11736,0],[11748,1],[11760,0],[11772,1],[11808,0],[11820,1],[11856,0],[11868,1],[11904,0],[11916,1],[11952,0],[11964,1],[11988,0],[12000,1],[12024,0],[12036,1],[12048,0],[12060,1],[12072,0],[12096,1],[12108,0],[12252,2],[12264,0],[12276,2],[12288,0],[12300,2],[12312,0],[12324,2],[12348,0],[12360,2],[12384,0],[12396,2],[12420,0],[12432,2],[12468,0],[12480,2],[12504,0],[12516,2],[12552,0],[12564,2],[12576,0],[12588,2],[12612,0],[12624,2],[12636,0],[12648,2],[12672,0],[12684,2],[12696,0],[12708,2],[12720,0],[12744,2],[12756,0],[12768,2],[12780,0],[12804,2],[12816,0],[12840,2],[12852,0],[12900,2],[12912,1],[12924,0],[12996,1],[13008,0],[13032,1],[13044,0],[13056,1],[13068,0],[13080,1],[13092,0],[13104,1],[13128,0],[13140,1],[13164,0],[13176,1],[13212,0],[13224,1],[13260,0],[13272,1],[13308,0],[13320,1],[13344,0],[13356,1],[13368,0],[13380,1],[13404,0],[13416,1],[13440,0],[13452,1],[13464,0],[13476,1],[13488,0],[13500,1],[13512,0],[13524,1],[13536,0],[13548,1],[13560,0],[13572,1],[13584,0],[13608,1],[13620,0],[13632,1],[13644,0],[13668,1],[13680,0],[13704,1],[13716,0],[13752,1],[13764,0],[13788,1],[13800,0],[13956,2],[13968,0],[13992,2],[14004,0],[14016,2],[14028,0],[14040,2],[14052,0],[14064,2],[14076,0],[14088,2],[14100,0],[14112,2],[14136,0],[14148,2],[14160,0],[14172,2],[14184,0],[14196,2],[14208,0],[14220,2],[14232,0],[14244,2],[14256,0],[14268,2],[14280,0],[14304,2],[14316,0],[14352,2],[14364,0],[14484,1],[14496,0],[14544,1],[14556,0],[14580,1],[14592,0],[14616,1],[14628,0],[14652,1],[14664,0],[14676,1],[14688,0],[14712,1],[14724,0],[14736,1],[14748,0],[14760,1],[14772,0],[14796,1],[14808,0],[14820,1],[14832,0],[14844,1],[14856,0],[14880,1],[14892,0],[14904,1],[14916,0],[14940,1],[14952,0],[14964,1],[14976,0],[15000,1],[15012,0],[15036,1],[15048,0],[15060,1],[15072,0],[15108,1],[15120,0],[15288,1],[15300,0],[15372,1],[15384,0],[15540,2],[15552,0],[15612,2],[15624,0],[15660,2],[15672,0],[15696,2],[15708,0],[15732,2],[15744,0],[15768,2],[15780,0],[15804,2],[15816,0],[15828,2],[15840,0],[15864,2],[15876,0],[15888,2],[15912,0],[15924,2],[15936,0],[15948,2],[15972,0],[15984,2],[16008,0],[16020,2],[16044,0],[16056,2],[16068,0],[16080,2],[16104,0],[16116,2],[16140,0],[16152,2],[16164,0],[16176,2],[16200,0],[16212,2],[16224,0],[16236,2],[16248,0],[16260,2],[16272,0],[16296,2],[16308,0],[16344,2],[16356,0],[16440,1],[16452,0],[16476,1],[16488,0],[16500,1],[16512,0],[16524,1],[16536,0],[16548,1],[16572,0],[16584,1],[16596,0],[16608,1],[16632,0],[16644,1],[16680,0],[16692,1],[16716,0],[16728,1],[16752,0],[16764,1],[16788,0],[16800,1],[16812,0],[16824,1],[16836,0],[16848,1],[16860,0],[16884,1],[16896,0],[16908,1],[16920,0],[16944,1],[16956,0],[16980,1],[16992,0],[17016,1],[17028,0],[17052,1],[17076,0],[17136,2],[17148,0],[17184,2],[17196,0],[17208,2],[17220,0],[17232,2],[17244,0],[17256,2],[17280,0],[17292,2],[17316,0],[17328,2],[17364,0],[17376,2],[17400,0],[17412,2],[17448,0],[17460,2],[17484,0],[17496,2],[17532,0],[17544,2],[17556,0],[17568,2],[17580,0],[17592,2],[17616,0],[17628,2],[17640,0],[17652,2],[17664,0],[17676,2],[17688,0],[17700,2],[17712,0],[17736,2],[17748,0],[17772,2],[17784,0],[17808,2],[17820,0],[17868,2],[17880,1],[17892,0],[17964,1],[17976,0],[18000,1],[18012,0],[18036,1],[18048,0],[18060,1],[18072,0],[18084,1],[18108,0],[18120,1],[18132,0],[18144,1],[18168,0],[18180,1],[18204,0],[18216,1],[18240,0],[18252,1],[18264,0],[18276,1],[18288,0],[18324,1],[18348,0],[18360,1],[18372,0],[18384,1],[18396,0],[18408,1],[18420,0],[18432,1],[18444,0],[18456,1],[18480,0],[18504,1],[18516,0],[18528,1],[18540,0],[18552,1],[18564,0],[18600,1],[18612,0],[18660,1],[18672,2],[18684,0],[18780,2],[18792,0],[18816,2],[18828,0],[18840,2],[18852,0],[18864,2],[18888,0],[18900,2],[18912,0],[18924,2],[18948,0],[18960,2],[18996,0],[19008,2],[19044,0],[19056,2],[19092,0],[19104,2],[19140,0],[19152,2],[19176,0],[19188,2],[19212,0],[19224,2],[19236,0],[19248,2],[19272,0],[19296,2],[19308,0],[19320,2],[19332,0],[19344,2],[19356,0],[19368,2],[19380,0],[19416,2],[19428,0],[19536,1],[19548,0],[19572,1],[19584,0],[19620,1],[19632,0],[19644,1],[19656,0],[19680,1],[19692,0],[19704,1],[19716,0],[19728,1],[19752,0],[19764,1],[19776,0],[19788,1],[19800,0],[19812,1],[19836,0],[19848,1],[19908,0],[19920,1],[19992,0],[20004,1],[20064,0],[20076,1],[20124,0],[20136,1],[20160,0],[20172,1],[20184,0],[20196,1],[20208,0],[20220,1],[20232,0],[20256,1],[20268,0],[20340,2],[20352,0],[20376,2],[20388,0],[20412,2],[20424,0],[20436,2],[20448,0],[20472,2],[20484,0],[20496,2],[20508,0],[20520,2],[20532,0],[20544,2],[20556,0],[20568,2],[20580,0],[20592,2],[20604,0],[20616,2],[20640,0],[20652,2],[20664,0],[20676,2],[20688,0],[20700,2],[20712,0],[20724,2],[20736,0],[20760,2],[20772,0],[20784,2],[20796,0],[20820,2],[20832,0],[20868,2],[20880,0],[20916,2],[20928,0],[21012,1],[21024,0],[21060,1],[21072,0],[21084,1],[21096,0],[21120,1],[21132,0],[21144,1],[21156,0],[21168,1],[21180,0],[21192,1],[21204,0],[21216,1],[21396,0],[21408,1],[21420,0],[21444,1],[21456,0],[21468,1],[21480,0],[21504,1],[21516,0],[21528,1],[21540,0],[21564,1],[21576,0],[21600,1],[21612,0],[21636,1],[21648,0],[21672,1],[21684,0],[21708,1],[21720,0],[21768,1],[21780,0],[21852,2],[21864,0],[21888,2],[21912,0],[21924,2],[21948,0],[21960,2],[22080,0],[22092,2],[22164,0],[22176,2],[22224,0],[22236,2],[22260,0],[22272,2],[22296,0],[22308,2],[22332,0],[22344,2],[22356,0],[22368,2],[22380,0],[22404,2],[22416,0],[22440,2],[22452,0],[22464,2],[22476,0],[22512,2],[22524,0],[22620,1],[22632,0],[22668,1],[22680,0],[22704,1],[22716,0],[22740,1],[22752,0],[22764,1],[22776,0],[22800,1],[22812,0],[22824,1],[22836,0],[22848,1],[22872,0],[22884,1],[22896,0],[22908,1],[22920,0],[22932,1],[22944,0],[22956,1],[22980,0],[22992,1],[23004,0],[23016,1],[23028,0],[23040,1],[23052,0],[23064,1],[23076,0],[23088,1],[23112,0],[23124,1],[23136,0],[23148,1],[23172,0],[23184,1],[23208,0],[23220,1],[23256,0],[23268,1],[23304,0],[23316,1],[23340,0],[23352,1],[23376,0],[23388,1],[23412,0],[23424,1],[23436,0],[23448,1],[23460,0],[23472,1],[23484,0],[23508,1],[23520,0],[23544,1],[23556,0],[23628,2],[23640,0],[23664,2],[23676,0],[23688,2],[23700,0],[23712,2],[23724,0],[23736,2],[23772,0],[23784,2],[23820,0],[23832,2],[23880,0],[23892,2],[23928,0],[23940,2],[23952,0],[23964,2],[23988,0],[24000,2],[24024,0],[24048,2],[24072,0],[24096,2],[24108,0],[24120,2],[24132,0],[24144,2],[24156,0],[24192,2],[24204,0],[24228,2],[24240,0],[24288,2],[24300,1],[24312,0],[24396,1],[24408,0],[24432,1],[24444,0],[24456,1],[24468,0],[24492,1],[24516,0],[24528,1],[24552,0],[24564,1],[24624,0],[24636,1],[24816,0],[24828,1],[24900,0],[24912,1],[24948,0],[24960,1],[24984,0],[24996,1],[25008,0],[25020,1],[25032,0],[25044,1],[25056,0],[25152,2],[25164,0],[25188,2],[25200,0],[25212,2],[25224,0],[25236,2],[25248,0],[25260,2],[25272,0],[25284,2],[25308,0],[25320,2],[25332,0],[25344,2],[25356,0],[25368,2],[25392,0],[25404,2],[25428,0],[25440,2],[25464,0],[25476,2],[25500,0],[25512,2],[25536,0],[25548,2],[25560,0],[25572,2],[25596,0],[25608,2],[25620,0],[25632,2],[25644,0],[25656,2],[25668,0],[25680,2],[25704,0],[25716,2],[25728,0],[25752,2],[25764,0],[25776,2],[25788,0],[25812,2],[25824,0],[25836,2],[25848,0],[25872,2],[25884,0],[25932,2],[25944,1],[25956,0],[26052,1],[26064,0],[26088,1],[26100,0],[26112,1],[26124,0],[26136,1],[26148,0],[26160,1],[26184,0],[26196,1],[26208,0],[26220,1],[26256,0],[26268,1],[26304,0],[26316,1],[26340,0],[26352,1],[26388,0],[26400,1],[26424,0],[26436,1],[26448,0],[26460,1],[26484,0],[26496,1],[26508,0],[26520,1],[26532,0],[26544,1],[26568,0],[26580,1],[26592,0],[26604,1],[26616,0],[26640,1],[26652,0],[26676,1],[26688,0],[26736,1],[26748,0],[26880,1],[26892,0],[27060,2],[27072,0],[27144,2],[27156,0],[27204,2],[27216,0],[27240,2],[27252,0],[27264,2],[27276,0],[27288,2],[27300,0],[27324,2],[27336,0],[27360,2],[27372,0],[27432,2],[27444,1],[27456,0],[27528,1],[27540,0],[27576,1],[27588,0],[27624,1],[27636,0],[27660,1],[27672,0],[27684,1],[27696,0],[27708,1],[27720,0],[27732,1],[27744,0],[27768,1],[27780,0],[27792,1],[27804,0],[27816,1],[27828,0],[27840,1],[27852,0],[27864,1],[27876,0],[27888,1],[27900,0],[27912,1],[27924,0],[27936,1],[27948,0],[27960,1],[27972,0],[27984,1],[27996,0],[28008,1],[28020,0],[28032,1],[28044,0],[28068,1],[28080,0],[28104,1],[28116,0],[28224,2],[28308,0],[28332,2],[28344,0],[28404,2],[28416,0],[28440,2],[28452,0],[28476,2],[28488,0],[28512,2],[28524,0],[28536,2],[28548,0],[28560,2],[28572,0],[28596,2],[28620,0],[28632,2],[28644,0],[28668,2],[28680,0],[28692,2],[28704,0],[28716,2],[28728,0],[28740,2],[28752,0],[28764,2],[28776,0],[28800,2],[28824,0],[28836,2],[28848,0],[28860,2],[28884,0],[28896,2],[28908,0],[28920,2],[28932,0],[28944,2],[28956,0],[28968,2],[28980,0],[28992,2],[29004,0],[29028,2],[29040,0],[29052,2],[29064,0],[29088,2],[29100,0],[29136,2],[29148,1],[29160,0],[29208,1],[29220,0],[29232,1],[29244,0],[29256,1],[29280,0],[29292,1],[29316,0],[29328,1],[29364,0],[29376,1],[29400,0],[29412,1],[29436,0],[29448,1],[29460,0],[29472,1],[29496,0],[29508,1],[29520,0],[29532,1],[29556,0],[29568,1],[29580,0],[29604,1],[29616,0],[29628,1],[29640,0],[29676,1],[29688,0],[29832,2],[29844,0],[29856,2],[29868,0],[29880,2],[29892,0],[29904,2],[29916,0],[29928,2],[29952,0],[29964,2],[30288,0],[30312,2],[30324,0],[30336,2],[30348,0],[30360,2],[30372,0],[30384,2],[30396,0],[30408,2],[30420,0],[30444,2],[30456,0],[30480,2],[30492,0],[30528,2],[30540,0],[30672,1],[30684,0],[30720,1],[30732,0],[30744,1],[30756,0],[30780,1],[30792,0],[30804,1],[30816,0],[30828,1],[30852,0],[30864,1],[30876,0],[30888,1],[30912,0],[30924,1],[30936,0],[30948,1],[30972,0],[30984,1],[31008,0],[31020,1],[31044,0],[31056,1],[31068,0],[31080,1],[31092,0],[31104,1],[31116,0],[31128,1],[31140,0],[31176,1],[31188,0],[31200,1],[31212,0],[31224,1],[31236,0],[31248,1],[31260,0],[31272,1],[31284,0],[31296,1],[31308,0],[31320,1],[31332,0],[31344,1],[31356,0],[31380,1],[31392,0],[31416,1],[31428,0],[31464,1],[31476,0],[31632,2],[31644,0],[31668,2],[31680,0],[31692,2],[31704,0],[31728,2],[31752,0],[31764,2],[31776,0],[31788,2],[31812,0],[31824,2],[31848,0],[31860,2],[31884,0],[31896,2],[31920,0],[31932,2],[31956,0],[31968,2],[31992,0],[32004,2],[32028,0],[32040,2],[32064,0],[32076,2],[32088,0],[32100,2],[32124,0],[32136,2],[32148,0],[32160,2],[32172,0],[32184,2],[32196,0],[32220,2],[32232,0],[32244,2],[32256,0],[32280,2],[32292,0],[32304,2],[32316,0],[32376,2],[32388,1],[32400,0],[32460,1],[32472,0],[32496,1],[32508,0],[32532,1],[32544,0],[32556,1],[32580,0],[32592,1],[32604,0],[32616,1],[32640,0],[32652,1],[32676,0],[32688,1],[32724,0],[32736,1],[32748,0],[32760,1],[32784,0],[32796,1],[32820,0],[32832,1],[32844,0],[32856,1],[32868,0],[32880,1],[32892,0],[32904,1],[32916,0],[32940,1],[32952,0],[32964,1],[32976,0],[32988,1],[33000,0],[33012,1],[33024,0],[33072,2],[33216,0],[33228,2],[33240,0],[33264,2],[33276,0],[33300,2],[33312,0],[33324,2],[33336,0],[33348,2],[33372,0],[33384,2],[33408,0],[33420,2],[33444,0],[33456,2],[33480,0],[33492,2],[33516,0],[33528,2],[33552,0],[33564,2],[33588,0],[33600,2],[33624,0],[33636,2],[33660,0],[33672,2],[33684,0],[33696,2],[33708,0],[33720,2],[33732,0],[33744,2],[33756,0],[33768,2],[33792,0],[33816,2],[33828,0],[33852,2],[33864,0],[33888,2],[33900,0],[33924,2],[33936,0],[34032,1],[34044,0],[34056,1],[34068,0],[34080,1],[34116,0],[34128,1],[34428,0],[34440,1],[34452,0],[34464,1],[34476,0],[34488,2],[34776,0],[34788,2],[34800,0],[34812,2],[34824,0],[34836,2],[34872,0],[34884,2],[34908,0],[34920,2],[34944,0],[34956,2],[34968,0],[34980,2],[35016,0],[35028,2],[35052,0],[35064,2],[35076,0],[35088,2],[35100,0],[35112,2],[35124,0],[35136,2],[35160,0],[35184,2],[35196,0],[35208,2],[35220,0],[35244,2],[35256,0],[35304,2],[35316,0],[35388,1],[35400,0],[35448,1],[35460,0],[35484,1],[35496,0],[35508,1],[35520,0],[35532,1],[35544,0],[35556,1],[35568,0],[35580,1],[35592,0],[35604,1],[35628,0],[35640,1],[35652,0],[35664,1],[35688,0],[35712,1],[35832,0],[35844,1],[35856,0],[35868,1],[35880,0],[35892,1],[35904,0],[35916,1],[35928,0],[35940,1],[35952,0],[35964,1],[35988,0],[36012,1],[36024,0],[36036,1],[36048,0],[36060,1],[36072,0],[36084,1],[36096,0],[36108,1],[36120,0],[36144,1],[36156,0],[36180,1],[36192,0],[36276,1],[36288,2],[36300,0],[36360,2],[36372,0],[36396,2],[36408,0],[36420,2],[36432,0],[36456,2],[36480,0],[36492,2],[36504,0],[36516,2],[36528,0],[36540,2],[36564,0],[36576,2],[36600,0],[36612,2],[36636,0],[36648,2],[36684,0],[36696,2],[36720,0],[36732,2],[36744,0],[36756,2],[36768,0],[36780,2],[36792,0],[36804,2],[36816,0],[36828,2],[36840,0],[36876,2],[36888,1],[36900,0],[37008,1],[37020,0],[37044,1],[37056,0],[37080,1],[37092,0],[37104,1],[37116,0],[37128,1],[37152,0],[37164,1],[37176,0],[37188,1],[37200,0],[37212,1],[37224,0],[37236,1],[37248,0],[37260,1],[37272,0],[37284,1],[37296,0],[37308,1],[37332,0],[37344,1],[37356,0],[37368,1],[37380,0],[37392,1],[37416,0],[37428,1],[37440,0],[37452,1],[37464,0],[37476,1],[37500,0],[37512,1],[37524,0],[37536,1],[37548,0],[37560,1],[37572,0],[37584,1],[37596,0],[37608,1],[37620,0],[37632,1],[37644,0],[37668,1],[37680,0],[37704,1],[37716,0],[37740,1],[37752,0],[37896,2],[37908,0],[37932,2],[37944,0],[37968,2],[37980,0],[37992,2],[38004,0],[38016,2],[38028,0],[38040,2],[38052,0],[38064,2],[38088,0],[38100,2],[38112,0],[38124,2],[38148,0],[38160,2],[38184,0],[38196,2],[38208,0],[38220,2],[38244,0],[38256,2],[38268,0],[38364,1],[38400,0],[38412,2],[38424,0],[38448,2],[38460,0],[38484,2],[38496,0],[38520,2],[38532,0],[38568,2],[38580,0],[38784,1],[38796,0],[38820,1],[38832,0],[38856,1],[38868,0],[38892,1],[38904,0],[38916,1],[38928,0],[38940,1],[38952,0],[38964,1],[38976,0],[39000,1],[39012,0],[39024,1],[39036,0],[39060,1],[39072,0],[39108,1],[39120,0],[39144,1],[39156,0],[39192,1],[39204,0],[39228,1],[39240,0],[39276,1],[39288,0],[39312,1],[39324,0],[39348,1],[39360,0],[39372,1],[39384,0],[39408,1],[39420,0],[39432,1],[39444,0],[39468,1],[39480,0],[39492,1],[39504,0],[39540,1],[39552,0],[39612,1],[39624,2],[39636,0],[39708,2],[39720,0],[39744,2],[39756,0],[39768,2],[39780,0],[39792,2],[39804,0],[39816,2],[39840,0],[39852,2],[39876,0],[39888,2],[39912,0],[39924,2],[39960,0],[39972,2],[40032,0],[40044,2],[40068,0],[40080,2],[40116,0],[40128,2],[40152,0],[40164,2],[40188,0],[40200,2],[40212,0],[40224,2],[40236,0],[40260,2],[40272,0],[40284,2],[40296,0],[40320,2],[40332,0],[40392,1],[40404,0],[40428,1],[40440,0],[40464,1],[40488,0],[40500,1],[40512,0],[40524,1],[40596,0],[40608,1],[40812,0],[40824,1],[40848,0],[40860,1],[40884,0],[40908,1],[40920,0],[40932,1],[40944,0],[40980,1],[40992,0],[41124,2],[41136,0],[41172,2],[41184,0],[41196,2],[41208,0],[41232,2],[41244,0],[41268,2],[41280,0],[41316,2],[41328,0],[41376,2],[41388,0],[41436,2],[41448,0],[41580,2],[41592,0],[41664,2],[41676,0],[41724,2],[41736,0],[41772,2],[41784,0],[41796,2],[41808,0],[41832,2],[41844,0],[41856,2],[41868,0],[41892,2],[41904,0],[41916,2],[41928,0],[41940,2],[41952,0],[41976,2],[41988,0],[42012,2],[42024,0],[42120,1],[42132,0],[42156,1],[42168,0],[42180,1],[42192,0],[42204,1],[42228,0],[42240,1],[42264,0],[42276,1],[42300,0],[42312,1],[42336,0],[42348,1],[42372,0],[42384,1],[42408,0],[42420,1],[42444,0],[42456,1],[42480,0],[42492,1],[42504,0],[42516,1],[42528,0],[42540,1],[42552,0],[42564,1],[42576,0],[42600,1],[42612,0],[42636,1],[42648,0],[42672,1],[42684,0],[42708,1],[42720,0],[42864,2],[42876,0],[42900,2],[42912,0],[42936,2],[42948,0],[42960,2],[42972,0],[42984,2],[42996,0],[43008,2],[43020,0],[43032,2],[43056,0],[43068,2],[43080,0],[43092,2],[43116,0],[43128,2],[43140,0],[43152,2],[43176,0],[43188,2],[43200,0],[43212,2],[43224,0],[43236,2],[43248,0],[43260,2],[43284,0],[43296,2],[43308,0],[43320,2],[43332,0],[43356,2],[43368,0],[43380,2],[43392,0],[43404,2],[43416,0],[43440,2],[43452,0],[43476,2],[43488,0],[43512,2],[43524,0],[43572,2],[43584,0],[43596,2],[43608,0],[43668,1],[43752,0],[43776,1],[43788,0],[44016,1],[44028,0],[44136,1],[44148,0],[44220,1],[44232,0],[44292,1],[44304,0],[44364,1],[44376,0],[44436,1],[44448,0],[44496,1],[44508,0],[44568,1],[44580,0],[44628,1],[44640,0],[44712,1],[44724,0],[44796,1],[44808,0],[44820,1],[44832,0],[45000,1],[45012,0],[45216,1],[45228,2],[45240,0],[45600,1],[45612,0]]},{"v":2,"trail":5,"skis":false,"kit":0,"keys":[[168,2],[180,0],[432,1],[444,0],[504,1],[516,0],[528,1],[540,0],[552,1],[564,0],[576,1],[600,0],[612,1],[660,0],[672,1],[708,0],[720,1],[756,0],[768,1],[804,0],[816,1],[828,0],[840,1],[852,0],[864,1],[876,0],[888,1],[900,0],[912,1],[924,2],[936,0],[984,1],[996,0],[1008,1],[1020,0],[1044,1],[1056,0],[1092,1],[1104,0],[1212,2],[1224,0],[1248,2],[1260,0],[1284,2],[1296,0],[1308,2],[1320,0],[1332,2],[1344,0],[1356,2],[1380,0],[1392,2],[1416,0],[1428,2],[1464,0],[1476,2],[1524,0],[1536,2],[1572,0],[1584,2],[1620,0],[1632,2],[1668,0],[1680,2],[1716,0],[1728,2],[1752,0],[1764,2],[1776,0],[1788,2],[1812,0],[1824,2],[1836,0],[1848,2],[1872,0],[1884,2],[1896,0],[1908,2],[1932,0],[1944,2],[1968,0],[1980,2],[1992,0],[2004,2],[2016,0],[2028,2],[2040,0],[2064,2],[2076,0],[2100,2],[2112,0],[2136,2],[2148,0],[2184,2],[2196,0],[2268,1],[2280,0],[2304,1],[2316,0],[2328,1],[2340,0],[2352,1],[2364,0],[2376,1],[2400,0],[2412,1],[2436,0],[2448,1],[2460,0],[2472,1],[2496,0],[2508,1],[2520,0],[2532,1],[2544,0],[2556,1],[2568,0],[2580,1],[2592,0],[2604,1],[2616,0],[2652,1],[2664,0],[2796,2],[2808,0],[2832,2],[2844,0],[2856,2],[2868,0],[2880,2],[2892,0],[2904,2],[3120,0],[3132,2],[3144,0],[3156,2],[3168,0],[3180,2],[3192,0],[3216,2],[3228,0],[3240,2],[3252,0],[3264,2],[3276,0],[3300,2],[3312,0],[3360,2],[3372,0],[3432,1],[3444,0],[3492,1],[3504,0],[3528,1],[3540,0],[3564,1],[3576,0],[3588,1],[3600,0],[3612,1],[3624,0],[3636,1],[3648,0],[3660,1],[3684,0],[3696,1],[3708,0],[3720,1],[3768,0],[3780,1],[3840,0],[3852,1],[3900,0],[3912,1],[3960,0],[3972,1],[4008,0],[4020,1],[4056,0],[4068,1],[4092,0],[4104,1],[4116,0],[4140,1],[4152,0],[4164,1],[4176,0],[4332,2],[4344,0],[4356,2],[4368,0],[4380,2],[4392,0],[4404,2],[4428,0],[4440,2],[4452,0],[4464,2],[4500,0],[4512,2],[4536,0],[4548,2],[4584,0],[4596,2],[4632,0],[4644,2],[4680,0],[4692,2],[4704,0],[4716,2],[4740,0],[4752,2],[4764,0],[4776,2],[4800,0],[4812,2],[4824,0],[4848,2],[4860,0],[4884,2],[4896,0],[4920,2],[4932,0],[4980,2],[4992,0],[5040,1],[5052,0],[5088,1],[5100,0],[5112,1],[5124,0],[5136,1],[5148,0],[5160,1],[5424,0],[5436,1],[5448,0],[5460,1],[5472,0],[5484,1],[5508,0],[5520,1],[5532,0],[5544,1],[5556,0],[5568,1],[5592,0],[5604,1],[5616,0],[5628,1],[5640,0],[5652,1],[5664,0],[5676,1],[5688,0],[5712,1],[5724,0],[5736,1],[5748,0],[5784,1],[5796,0],[5820,1],[5832,0],[5976,2],[5988,0],[6000,2],[6012,0],[6024,2],[6036,0],[6048,2],[6060,0],[6072,2],[6108,0],[6120,2],[6156,0],[6168,2],[6204,0],[6216,2],[6252,0],[6264,2],[6288,0],[6300,2],[6336,0],[6348,2],[6360,0],[6372,2],[6384,0],[6396,2],[6408,0],[6420,2],[6432,0],[6444,2],[6456,0],[6480,2],[6492,0],[6672,1],[6684,0],[6696,1],[6708,0],[6720,1],[6744,0],[6756,1],[6780,0],[6792,1],[6852,0],[6864,1],[6924,0],[6936,1],[6972,0],[6984,1],[7008,0],[7020,1],[7032,0],[7044,1],[7056,0],[7068,1],[7080,0],[7092,1],[7104,0],[7116,1],[7128,0],[7140,1],[7152,0],[7188,1],[7200,0],[7248,1],[7260,0],[7320,2],[7332,0],[7368,2],[7380,0],[7404,2],[7416,0],[7428,2],[7440,0],[7452,2],[7464,0],[7476,2],[7500,0],[7512,2],[7536,0],[7548,2],[7584,0],[7596,2],[7632,0],[7644,2],[7668,0],[7680,2],[7716,0],[7728,2],[7740,0],[7752,2],[7764,0],[7788,2],[7812,0],[7824,2],[7860,0],[7872,2],[7884,0],[7896,2],[7920,0],[7932,2],[7956,0],[7968,2],[7980,0],[8004,2],[8016,0],[8028,2],[8040,0],[8052,2],[8064,0],[8100,2],[8112,0],[8232,1],[8244,0],[8268,1],[8292,0],[8304,1],[8316,0],[8328,1],[8364,0],[8376,1],[8448,0],[8460,1],[8520,0],[8532,1],[8580,0],[8664,2],[8760,0],[8772,1],[8784,0],[8808,1],[8820,0],[8964,2],[8976,0],[9000,2],[9012,0],[9024,2],[9036,0],[9060,2],[9072,0],[9084,2],[9096,0],[9108,2],[9120,0],[9132,2],[9156,0],[9168,2],[9180,0],[9192,2],[9204,0],[9216,2],[9240,0],[9252,2],[9276,0],[9288,2],[9312,0],[9324,2],[9348,0],[9360,2],[9396,0],[9408,2],[9432,0],[9444,2],[9468,0],[9480,2],[9504,0],[9516,2],[9528,0],[9540,2],[9552,0],[9564,2],[9576,0],[9588,2],[9600,0],[9612,2],[9624,0],[9648,2],[9660,0],[9780,1],[9792,0],[9804,1],[9816,0],[9828,1],[9840,0],[9852,1],[9900,0],[9912,1],[10296,0],[10308,1],[10344,0],[10356,1],[10368,0],[10380,1],[10392,0],[10404,1],[10416,0],[10440,1],[10452,0],[10560,2],[10572,0],[10596,2],[10608,0],[10620,2],[10632,0],[10644,2],[10656,0],[10668,2],[10692,0],[10704,2],[10740,0],[10752,2],[10788,0],[10800,2],[10812,0],[10824,2],[10848,0],[10872,2],[10884,0],[10896,2],[10908,0],[10920,2],[10932,0],[10956,2],[10968,0],[11028,2],[11040,1],[11052,0],[11124,1],[11136,0],[11172,1],[11184,0],[11208,1],[11220,0],[11244,1],[11256,0],[11268,1],[11280,0],[11292,1],[11304,0],[11316,1],[11328,0],[11352,1],[11364,0],[11376,1],[11388,0],[11412,1],[11424,0],[11448,1],[11460,0],[11484,1],[11496,0],[11520,1],[11532,0],[11556,1],[11568,0],[11592,1],[11604,0],[11616,1],[11628,0],[11640,1],[11652,0],[11664,1],[11688,0],[11700,1],[11736,0],[11748,1],[11784,0],[11796,1],[11832,0],[11844,1],[11892,0],[11904,1],[11940,0],[11952,1],[11976,0],[11988,1],[12012,0],[12024,1],[12036,0],[12060,1],[12072,0],[12120,1],[12132,2],[12144,0],[12204,2],[12216,0],[12240,2],[12264,0],[12276,2],[12288,0],[12300,2],[12336,0],[12348,2],[12372,0],[12384,2],[12420,0],[12432,2],[12468,0],[12480,2],[12516,0],[12528,2],[12552,0],[12564,2],[12588,0],[12600,2],[12612,0],[12624,2],[12648,0],[12660,2],[12672,0],[12684,2],[12696,0],[12720,2],[12732,0],[12744,2],[12756,0],[12768,2],[12780,0],[12804,2],[12816,0],[12876,2],[12888,1],[12900,0],[12960,1],[12972,0],[12996,1],[13008,0],[13020,1],[13032,0],[13044,1],[13056,0],[13068,1],[13092,0],[13104,1],[13140,0],[13152,1],[13200,0],[13212,1],[13260,0],[13272,1],[13296,0],[13308,1],[13332,0],[13344,1],[13368,0],[13380,1],[13404,0],[13416,1],[13440,0],[13452,1],[13464,0],[13476,1],[13488,0],[13500,1],[13512,0],[13536,1],[13548,0],[13596,2],[13608,0],[13632,2],[13644,0],[13656,2],[13668,0],[13680,2],[13704,0],[13716,2],[13800,0],[13812,2],[13932,0],[13944,2],[14016,0],[14028,2],[14052,0],[14064,2],[14100,0],[14112,2],[14136,0],[14148,2],[14160,0],[14172,2],[14196,0],[14208,2],[14220,0],[14232,2],[14244,0],[14256,2],[14268,0],[14292,2],[14304,0],[14316,2],[14328,0],[14364,2],[14376,0],[14460,1],[14472,0],[14520,1],[14532,0],[14556,1],[14568,0],[14592,1],[14604,0],[14628,1],[14640,0],[14664,1],[14676,0],[14688,1],[14880,0],[14892,1],[14904,0],[14928,1],[14940,0],[14952,1],[14964,0],[14976,1],[14988,0],[15000,1],[15012,0],[15024,1],[15036,0],[15048,1],[15060,0],[15084,1],[15096,0],[15108,1],[15120,0],[15156,1],[15168,0],[15192,1],[15204,0],[15264,1],[15276,0],[15432,2],[15444,0],[15480,2],[15492,0],[15504,2],[15516,0],[15540,2],[15552,0],[15564,2],[15576,0],[15588,2],[15600,0],[15612,2],[15624,0],[15636,2],[15648,0],[15660,2],[15684,0],[15708,2],[15720,0],[15732,2],[15744,0],[15768,2],[15780,0],[15936,1],[15948,0],[15984,1],[15996,0],[16020,1],[16032,0],[16068,1],[16080,0],[16128,1],[16140,0],[16176,1],[16188,0],[16212,1],[16224,0],[16236,1],[16248,0],[16260,1],[16284,0],[16296,1],[16320,0],[16332,1],[16368,0],[16380,1],[16428,0],[16440,1],[16476,0],[16488,1],[16512,0],[16524,1],[16548,0],[16560,1],[16572,0],[16584,1],[16596,0],[16608,1],[16620,0],[16644,1],[16656,0],[16668,1],[16680,0],[16704,1],[16716,0],[16752,1],[16764,0],[16776,1],[16800,0],[16824,2],[16836,0],[16872,2],[16884,0],[16908,2],[16920,0],[16932,2],[16956,0],[16968,2],[16992,0],[17004,2],[17040,0],[17052,2],[17088,0],[17100,2],[17136,0],[17148,2],[17196,0],[17208,2],[17232,0],[17244,2],[17268,0],[17280,2],[17304,0],[17316,2],[17328,0],[17340,2],[17364,0],[17376,2],[17388,0],[17400,2],[17412,0],[17436,2],[17448,0],[17472,2],[17484,0],[17496,2],[17508,0],[17544,2],[17556,0],[17652,1],[17664,0],[17688,1],[17700,0],[17724,1],[17736,0],[17748,1],[17760,0],[17772,1],[17784,0],[17796,1],[17820,0],[17832,1],[17856,0],[17868,1],[17892,0],[17904,1],[17928,0],[17940,1],[17964,0],[17976,1],[17988,0],[18024,1],[18036,0],[18048,1],[18060,0],[18072,1],[18096,0],[18108,1],[18120,0],[18132,1],[18144,0],[18156,1],[18180,0],[18192,1],[18204,0],[18216,1],[18228,0],[18252,1],[18264,0],[18276,1],[18288,0],[18324,1],[18336,0],[18408,1],[18420,2],[18432,0],[18492,2],[18504,0],[18516,2],[18528,0],[18540,2],[18552,0],[18564,2],[18576,0],[18588,2],[18600,0],[18612,2],[18648,0],[18660,2],[18684,0],[18696,2],[18744,0],[18756,2],[18804,0],[18816,2],[18852,0],[18864,2],[18888,0],[18900,2],[18936,0],[18948,2],[18960,0],[18972,2],[18996,0],[19008,2],[19020,0],[19032,2],[19044,0],[19068,2],[19080,0],[19092,2],[19104,0],[19128,2],[19140,0],[19248,1],[19260,0],[19296,1],[19308,0],[19332,1],[19344,0],[19356,1],[19368,0],[19392,1],[19404,0],[19416,1],[19428,0],[19440,1],[19464,0],[19476,1],[19488,0],[19500,1],[19524,0],[19536,1],[19560,0],[19572,1],[19584,0],[19608,1],[19620,0],[19632,1],[19644,0],[19692,1],[19704,0],[19752,2],[19764,0],[19812,2],[19824,0],[19848,2],[19860,0],[19884,2],[19896,0],[19920,2],[19932,0],[19956,2],[19968,0],[19992,2],[20004,0],[20040,2],[20052,0],[20076,2],[20088,0],[20100,2],[20112,0],[20124,2],[20136,0],[20148,2],[20160,0],[20172,2],[20196,0],[20208,2],[20232,0],[20244,2],[20268,0],[20280,2],[20304,0],[20316,2],[20328,0],[20340,2],[20352,0],[20364,2],[20376,0],[20388,2],[20400,0],[20412,2],[20424,0],[20436,2],[20448,0],[20460,2],[20472,0],[20484,2],[20496,0],[20580,1],[20712,0],[20748,1],[20760,0],[20784,1],[20796,0],[20808,1],[20820,0],[20832,1],[20844,0],[20856,1],[20868,0],[20880,1],[20892,0],[20904,1],[20916,0],[20928,1],[20952,0],[20964,1],[20976,0],[20988,1],[21012,0],[21024,1],[21048,0],[21060,1],[21072,0],[21084,1],[21108,0],[21120,1],[21132,0],[21144,1],[21156,0],[21168,1],[21180,0],[21204,1],[21216,0],[21240,1],[21252,0],[21300,1],[21312,0],[21480,2],[21492,0],[21516,2],[21528,0],[21552,2],[21564,0],[21588,2],[21600,0],[21612,2],[21624,0],[21636,2],[21648,0],[21660,2],[21672,0],[21684,2],[21696,0],[21708,2],[21720,0],[21732,2],[21744,0],[21756,2],[21768,0],[21780,2],[21792,0],[21804,2],[21816,0],[21828,2],[21840,0],[21852,2],[21864,0],[21876,2],[21888,0],[21912,2],[21924,0],[22044,1],[22056,0],[22080,1],[22092,0],[22104,1],[22116,0],[22128,1],[22140,0],[22152,1],[22164,0],[22176,1],[22188,0],[22200,1],[22212,0],[22224,1],[22248,0],[22260,1],[22284,0],[22296,1],[22308,0],[22320,1],[22344,0],[22356,1],[22380,0],[22392,1],[22404,0],[22416,1],[22440,0],[22452,1],[22464,0],[22476,1],[22500,0],[22512,1],[22536,0],[22548,1],[22596,0],[22608,1],[22656,0],[22668,1],[22704,0],[22716,1],[22740,0],[22752,1],[22776,0],[22788,1],[22800,0],[22812,1],[22824,0],[22836,1],[22848,0],[22860,1],[22872,0],[22908,1],[22920,0],[22980,2],[22992,0],[23016,2],[23028,0],[23040,2],[23052,0],[23064,2],[23088,0],[23100,2],[23148,0],[23160,2],[23232,0],[23244,2],[23268,0],[23280,2],[23316,0],[23328,2],[23352,0],[23364,2],[23376,0],[23388,2],[23412,0],[23436,2],[23448,0],[23460,2],[23472,0],[23484,2],[23496,0],[23508,2],[23520,0],[23544,2],[23556,0],[23592,2],[23604,0],[23664,2],[23676,1],[23688,0],[23748,1],[23760,0],[23784,1],[23796,0],[23808,1],[23820,0],[23832,1],[23844,0],[23856,1],[23880,0],[23892,1],[23940,0],[23952,1],[24240,0],[24252,1],[24312,0],[24324,1],[24336,0],[24348,1],[24372,0],[24384,1],[24396,0],[24432,1],[24444,0],[24480,2],[24492,0],[24516,2],[24528,0],[24552,2],[24564,0],[24576,2],[24588,0],[24600,2],[24624,0],[24636,2],[24648,0],[24660,2],[24684,0],[24696,2],[24708,0],[24720,2],[24744,0],[24756,2],[24792,0],[24804,2],[24828,0],[24840,2],[24864,0],[24876,2],[24900,0],[24912,2],[24936,0],[24948,2],[24960,0],[24972,2],[24996,0],[25008,2],[25020,0],[25032,2],[25056,0],[25068,2],[25080,0],[25104,2],[25116,0],[25128,2],[25140,0],[25152,2],[25164,0],[25176,2],[25188,0],[25212,2],[25224,0],[25248,2],[25260,0],[25404,1],[25416,0],[25440,1],[25452,0],[25464,1],[25476,0],[25488,1],[25500,0],[25512,1],[25536,0],[25548,1],[25572,0],[25584,1],[25620,0],[25632,1],[25680,0],[25692,1],[25728,0],[25740,1],[25764,0],[25776,1],[25800,0],[25812,1],[25836,0],[25848,1],[25860,0],[25872,1],[25896,0],[25908,1],[25920,0],[25932,1],[25956,0],[25980,1],[25992,0],[26004,1],[26016,0],[26040,1],[26052,0],[26088,1],[26100,0],[26148,2],[26160,0],[26172,2],[26184,0],[26196,2],[26208,0],[26220,2],[26256,0],[26268,2],[26352,0],[26364,2],[26532,0],[26544,2],[26580,0],[26592,2],[26616,0],[26628,2],[26640,0],[26652,2],[26664,0],[26676,2],[26688,0],[26700,2],[26712,0],[26736,2],[26748,0],[26760,2],[26772,0],[26796,2],[26808,0],[26844,2],[26856,0],[26916,1],[26928,0],[26976,1],[26988,0],[27012,1],[27024,0],[27036,1],[27048,0],[27060,1],[27072,0],[27096,1],[27108,0],[27120,1],[27144,0],[27156,1],[27168,0],[27180,1],[27204,0],[27216,1],[27228,0],[27240,1],[27324,0],[27384,1],[27396,0],[27408,1],[27420,0],[27444,1],[27456,0],[27468,1],[27480,0],[27504,1],[27516,0],[27540,1],[27552,0],[27576,1],[27588,0],[27636,1],[27648,0],[27756,2],[27768,0],[27804,2],[27816,0],[27828,2],[27840,0],[27852,2],[27864,0],[27876,2],[27900,0],[27912,2],[27936,0],[27948,2],[27960,0],[27972,2],[27996,0],[28008,2],[28020,0],[28032,2],[28056,0],[28068,2],[28080,0],[28092,2],[28104,0],[28128,2],[28140,0],[28200,1],[28212,0],[28236,1],[28248,0],[28260,1],[28272,0],[28284,1],[28296,0],[28308,1],[28320,0],[28332,1],[28356,0],[28368,1],[28404,0],[28416,1],[28476,0],[28488,1],[28524,0],[28536,1],[28572,0],[28584,1],[28620,0],[28632,1],[28668,0],[28680,1],[28704,0],[28716,1],[28740,0],[28752,1],[28776,0],[28788,1],[28800,0],[28812,1],[28824,0],[28836,1],[28848,0],[28860,1],[28872,0],[28896,1],[28908,0],[28932,1],[28944,0],[29052,2],[29064,0],[29088,2],[29100,0],[29112,2],[29124,0],[29136,2],[29148,0],[29160,2],[29184,0],[29196,2],[29532,0],[29556,2],[29580,0],[29592,2],[29604,0],[29628,2],[29640,0],[29652,2],[29664,0],[29676,2],[29688,0],[29712,2],[29724,0],[29748,2],[29760,0],[29808,2],[29820,0],[29880,1],[29892,0],[29928,1],[29940,0],[29964,1],[29976,0],[30000,1],[30012,0],[30024,1],[30048,0],[30060,1],[30072,0],[30084,1],[30096,0],[30108,1],[30132,0],[30144,1],[30168,0],[30180,1],[30204,0],[30216,1],[30240,0],[30252,1],[30276,0],[30288,1],[30312,0],[30324,1],[30336,0],[30348,1],[30360,0],[30372,1],[30384,0],[30420,1],[30432,0],[30444,1],[30468,0],[30480,1],[30492,0],[30504,1],[30516,0],[30528,1],[30540,0],[30552,1],[30564,0],[30576,1],[30588,0],[30612,1],[30624,0],[30636,1],[30648,0],[30684,1],[30696,0],[30732,1],[30744,0],[30864,2],[30876,0],[30900,2],[30912,0],[30936,2],[30948,0],[30960,2],[30984,0],[30996,2],[31008,0],[31020,2],[31044,0],[31056,2],[31080,0],[31092,2],[31128,0],[31140,2],[31164,0],[31176,2],[31212,0],[31224,2],[31248,0],[31260,2],[31284,0],[31296,2],[31320,0],[31332,2],[31344,0],[31356,2],[31380,0],[31392,2],[31404,0],[31416,2],[31428,0],[31440,2],[31452,0],[31464,2],[31476,0],[31488,2],[31500,0],[31524,2],[31536,0],[31548,2],[31560,0],[31596,2],[31608,0],[31692,1],[31704,0],[31728,1],[31740,0],[31752,1],[31764,0],[31788,1],[31812,0],[31824,1],[31836,0],[31848,1],[31872,0],[31884,1],[31920,0],[31932,1],[31968,0],[31980,1],[32004,0],[32016,1],[32040,0],[32052,1],[32064,0],[32076,1],[32100,0],[32112,1],[32124,0],[32136,1],[32148,0],[32160,1],[32172,0],[32184,1],[32196,0],[32220,1],[32232,0],[32244,1],[32256,0],[32268,1],[32304,0],[32340,2],[32448,0],[32460,2],[32472,0],[32496,2],[32508,0],[32532,2],[32544,0],[32556,2],[32568,0],[32580,2],[32604,0],[32616,2],[32652,0],[32664,2],[32688,0],[32700,2],[32736,0],[32748,2],[32772,0],[32784,2],[32808,0],[32820,2],[32856,0],[32868,2],[32892,0],[32904,2],[32916,0],[32928,2],[32952,0],[32964,2],[32976,0],[32988,2],[33000,0],[33012,2],[33036,0],[33060,2],[33072,0],[33084,2],[33096,0],[33120,2],[33132,0],[33156,2],[33168,0],[33216,2],[33228,1],[33240,0],[33276,1],[33288,0],[33300,1],[33312,0],[33324,1],[33360,0],[33372,1],[33708,0],[33744,2],[34068,0],[34080,2],[34092,0],[34104,2],[34128,0],[34140,2],[34176,0],[34188,2],[34212,0],[34224,2],[34248,0],[34260,2],[34296,0],[34308,2],[34320,0],[34332,2],[34356,0],[34368,2],[34380,0],[34392,2],[34404,0],[34416,2],[34428,0],[34440,2],[34452,0],[34464,2],[34476,0],[34500,2],[34512,0],[34560,2],[34572,0],[34644,1],[34656,0],[34704,1],[34716,0],[34740,1],[34752,0],[34764,1],[34776,0],[34788,1],[34800,0],[34812,1],[34824,0],[34836,1],[34860,0],[34872,1],[34896,0],[34908,1],[34920,0],[34932,1],[35124,0],[35136,1],[35148,0],[35160,1],[35172,0],[35184,1],[35196,0],[35208,1],[35220,0],[35232,1],[35244,0],[35256,1],[35268,0],[35280,1],[35292,0],[35304,1],[35328,0],[35352,1],[35364,0],[35376,1],[35388,0],[35412,1],[35424,0],[35448,1],[35460,0],[35520,1],[35532,0],[35592,2],[35604,0],[35640,2],[35652,0],[35664,2],[35676,0],[35688,2],[35700,0],[35712,2],[35724,0],[35736,2],[35748,0],[35760,2],[35784,0],[35796,2],[35808,0],[35820,2],[35856,0],[35868,2],[35892,0],[35904,2],[35940,0],[35952,2],[35976,0],[35988,2],[36036,0],[36048,2],[36108,0],[36120,2],[36168,0],[36180,2],[36228,0],[36240,2],[36276,0],[36288,2],[36312,0],[36324,2],[36336,0],[36348,2],[36360,0],[36372,2],[36384,0],[36396,2],[36408,0],[36420,2],[36432,0],[36480,2],[36492,0],[36516,1],[36528,0],[36552,1],[36564,0],[36588,1],[36600,0],[36612,1],[36636,0],[36648,1],[36660,0],[36672,1],[36684,0],[36696,1],[36708,0],[36720,1],[36744,0],[36756,1],[36768,0],[36780,1],[36804,0],[36816,1],[36828,0],[36840,1],[36852,0],[36864,1],[36876,0],[36888,1],[36900,0],[36912,1],[36924,0],[36936,1],[36948,0],[36972,1],[36984,0],[36996,1],[37008,0],[37032,1],[37044,0],[37092,1],[37104,0],[37200,2],[37476,0],[37488,2],[37500,0],[37512,2],[37524,0],[37536,2],[37560,0],[37572,2],[37596,0],[37608,2],[37620,0],[37632,2],[37656,0],[37668,2],[37680,0],[37692,2],[37704,0],[37716,2],[37728,0],[37740,2],[37752,0],[37764,2],[37776,0],[37800,2],[37812,0],[37836,2],[37848,0],[37872,2],[37884,0],[38028,1],[38040,0],[38076,1],[38088,0],[38100,1],[38112,0],[38124,1],[38136,0],[38148,1],[38160,0],[38172,1],[38196,0],[38208,1],[38304,0],[38316,1],[38424,0],[38436,1],[38496,0],[38508,1],[38556,0],[38568,1],[38592,0],[38604,1],[38628,0],[38640,1],[38664,0],[38676,1],[38700,0],[38712,1],[38724,0],[38736,1],[38748,0],[38772,1],[38784,0],[38808,1],[38820,0],[38868,1],[38880,0],[39024,2],[39036,0],[39060,2],[39072,0],[39084,2],[39096,0],[39108,2],[39120,0],[39132,2],[39144,0],[39156,2],[39180,0],[39192,2],[39216,0],[39228,2],[39264,0],[39276,2],[39324,0],[39336,2],[39384,0],[39396,2],[39432,0],[39444,2],[39480,0],[39492,2],[39516,0],[39528,2],[39540,0],[39552,2],[39564,0],[39576,2],[39588,0],[39600,2],[39612,0],[39624,2],[39636,0],[39672,2],[39684,0],[39744,1],[39756,0],[39780,1],[39792,0],[39804,1],[39816,0],[39828,1],[39852,0],[39864,1],[39924,0],[39936,1],[40212,0],[40224,1],[40236,0],[40248,1],[40260,0],[40272,1],[40284,0],[40320,1],[40332,0],[40380,1],[40392,0],[40428,2],[40440,0],[40488,2],[40500,0],[40536,2],[40548,0],[40560,2],[40572,0],[40596,2],[40608,0],[40632,2],[40644,0],[40680,2],[40692,0],[40728,2],[40740,0],[40788,2],[40800,0],[40920,2],[40932,0],[41016,2],[41028,0],[41076,2],[41088,0],[41112,2],[41124,0],[41148,2],[41160,0],[41184,2],[41196,0],[41208,2],[41220,0],[41232,2],[41244,0],[41256,2],[41268,0],[41280,2],[41292,0],[41304,2],[41316,0],[41340,2],[41352,0],[41388,2],[41400,0],[41472,1],[41484,0],[41508,1],[41520,0],[41532,1],[41544,0],[41556,1],[41580,0],[41592,1],[41616,0],[41628,1],[41664,0],[41676,1],[41700,0],[41712,1],[41748,0],[41760,1],[41784,0],[41796,1],[41820,0],[41832,1],[41856,0],[41868,1],[41880,0],[41892,1],[41904,0],[41916,1],[41928,0],[41940,1],[41952,0],[41976,1],[41988,0],[42012,1],[42024,0],[42036,1],[42048,0],[42084,1],[42096,0],[42216,2],[42228,0],[42264,2],[42276,0],[42288,2],[42300,0],[42312,2],[42324,0],[42336,2],[42348,0],[42360,2],[42372,0],[42384,2],[42396,0],[42408,2],[42432,0],[42444,2],[42468,0],[42480,2],[42504,0],[42516,2],[42540,0],[42552,2],[42564,0],[42576,2],[42588,0],[42600,2],[42624,0],[42636,2],[42648,0],[42660,2],[42672,0],[42684,2],[42696,0],[42708,2],[42720,0],[42732,2],[42744,0],[42756,2],[42768,0],[42792,2],[42804,0],[42816,2],[42828,0],[42852,2],[42864,0],[42900,2],[42912,0],[42936,2],[42948,0],[42960,2],[42972,0],[43020,1],[43128,0],[43356,1],[43368,0],[43464,1],[43476,0],[43548,1],[43560,0],[43632,1],[43644,0],[43692,1],[43704,0],[43764,1],[43776,0],[43824,1],[43836,0],[43884,1],[43896,0],[43956,1],[43968,0],[44016,1],[44028,0],[44088,1],[44100,0],[44160,1],[44172,0],[44196,1],[44208,0],[44388,1],[44400,0],[44604,1],[44616,0],[44724,2],[44736,0],[44928,1],[44940,0]]}],[{"v":2,"trail":6,"skis":true,"kit":0,"keys":[[168,2],[180,0],[420,1],[432,0],[552,2],[564,0],[576,2],[588,0],[612,2],[636,0],[648,2],[660,0],[672,2],[696,0],[708,2],[744,0],[756,2],[792,0],[804,2],[852,0],[864,2],[900,0],[912,2],[936,0],[948,2],[972,0],[984,2],[996,0],[1008,2],[1032,0],[1044,2],[1056,0],[1080,2],[1092,0],[1116,2],[1128,0],[1200,1],[1212,0],[1236,1],[1248,0],[1260,1],[1284,0],[1296,1],[1368,0],[1380,1],[1488,0],[1500,1],[1548,0],[1560,1],[1596,0],[1608,1],[1620,0],[1632,1],[1644,0],[1656,1],[1668,0],[1680,1],[1692,0],[1704,1],[1716,0],[1752,1],[1764,0],[1836,2],[1848,0],[1872,2],[1884,0],[1896,2],[1908,0],[1920,2],[1932,0],[1944,2],[1956,0],[1968,2],[1992,0],[2004,2],[2028,0],[2040,2],[2076,0],[2088,2],[2136,0],[2148,2],[2184,0],[2196,2],[2220,0],[2232,2],[2256,0],[2268,2],[2292,0],[2304,2],[2316,0],[2328,2],[2340,0],[2352,2],[2364,0],[2376,2],[2388,0],[2412,2],[2424,0],[2448,2],[2460,0],[2568,1],[2580,0],[2616,1],[2628,0],[2640,1],[2652,0],[2676,1],[2688,0],[2700,1],[2712,0],[2724,1],[2736,0],[2748,1],[2772,0],[2784,1],[2808,0],[2820,1],[2832,0],[2844,1],[2892,0],[2904,1],[2952,0],[2964,1],[3048,0],[3060,1],[3132,0],[3144,1],[3180,0],[3192,1],[3216,0],[3228,1],[3252,0],[3264,1],[3276,0],[3288,1],[3300,0],[3312,1],[3324,0],[3336,1],[3348,0],[3504,2],[3516,0],[3552,2],[3564,0],[3576,2],[3588,0],[3612,2],[3624,0],[3636,2],[3648,0],[3660,2],[3672,0],[3684,2],[3696,0],[3708,2],[3732,0],[3744,2],[3768,0],[3780,2],[3792,0],[3804,2],[3816,0],[3828,2],[3840,0],[3852,2],[3864,0],[3876,2],[3888,0],[3900,2],[3912,0],[3924,2],[3936,0],[3948,2],[3960,0],[3996,2],[4008,0],[4080,1],[4092,0],[4128,1],[4140,0],[4152,1],[4164,0],[4176,1],[4188,0],[4200,1],[4212,0],[4224,1],[4236,0],[4248,1],[4404,0],[4416,1],[4428,0],[4440,1],[4452,0],[4464,1],[4476,0],[4488,1],[4500,0],[4512,1],[4524,0],[4548,1],[4560,0],[4584,1],[4596,0],[4644,1],[4656,0],[4764,2],[4776,0],[4800,2],[4812,0],[4824,2],[4848,0],[4860,2],[4896,0],[4908,2],[4956,0],[4968,2],[5064,0],[5076,2],[5124,0],[5136,2],[5172,0],[5184,2],[5208,0],[5220,2],[5244,0],[5256,2],[5268,0],[5280,2],[5292,0],[5304,2],[5316,0],[5328,2],[5340,0],[5352,2],[5364,0],[5388,2],[5400,0],[5436,2],[5448,0],[5484,2],[5496,0],[5652,1],[5664,0],[5688,1],[5700,0],[5712,1],[5724,0],[5736,1],[5748,0],[5760,1],[5772,0],[5784,1],[5808,0],[5820,1],[5832,0],[5844,1],[5880,0],[5892,1],[5916,0],[5928,1],[5964,0],[5976,1],[6012,0],[6024,1],[6048,0],[6060,1],[6072,0],[6084,1],[6096,0],[6240,2],[6288,0],[6300,1],[6312,0],[6336,1],[6348,0],[6372,1],[6384,0],[6420,1],[6432,0],[6576,2],[6588,0],[6612,2],[6624,0],[6648,2],[6660,0],[6672,2],[6696,0],[6708,2],[6732,0],[6756,2],[6948,0],[6960,2],[6972,0],[6984,2],[6996,0],[7008,2],[7020,0],[7032,2],[7044,0],[7056,2],[7068,0],[7080,2],[7092,0],[7104,2],[7116,0],[7128,2],[7140,0],[7164,2],[7176,0],[7188,2],[7200,0],[7224,2],[7236,0],[7260,2],[7272,0],[7296,2],[7308,0],[7332,2],[7344,0],[7500,1],[7512,0],[7524,1],[7536,0],[7560,1],[7584,0],[7596,1],[7608,0],[7620,1],[7644,0],[7656,1],[7704,0],[7716,1],[7788,0],[7800,1],[7872,0],[7884,1],[7932,0],[7944,1],[7968,0],[7980,1],[8004,0],[8016,1],[8028,0],[8052,1],[8064,0],[8076,1],[8088,0],[8124,1],[8136,2],[8148,0],[8208,2],[8220,0],[8232,2],[8244,0],[8256,2],[8268,0],[8280,2],[8304,0],[8316,2],[8340,0],[8352,2],[8376,0],[8388,2],[8424,0],[8436,2],[8448,0],[8460,2],[8484,0],[8508,2],[8520,0],[8544,2],[8556,0],[8580,2],[8592,0],[8628,2],[8640,1],[8652,0],[8868,1],[8880,0],[8904,1],[8916,0],[8940,1],[8952,0],[8964,1],[8976,0],[8988,1],[9012,0],[9024,1],[9036,0],[9048,1],[9072,0],[9084,1],[9120,0],[9132,1],[9168,0],[9180,1],[9228,0],[9240,1],[9276,0],[9288,1],[9336,0],[9348,1],[9384,0],[9396,1],[9432,0],[9444,1],[9468,0],[9480,1],[9504,0],[9516,1],[9528,0],[9540,1],[9552,0],[9564,1],[9576,0],[9588,1],[9600,0],[9624,1],[9636,0],[9732,2],[9744,0],[9780,2],[9792,0],[9816,2],[9828,0],[9840,2],[9852,0],[9864,2],[9876,0],[9888,2],[9900,0],[9912,2],[9936,0],[9948,2],[9972,0],[9984,2],[10008,0],[10020,2],[10032,0],[10044,2],[10068,0],[10080,2],[10092,0],[10104,2],[10116,0],[10140,2],[10152,0],[10176,2],[10188,0],[10212,2],[10224,0],[10320,1],[10332,0],[10368,1],[10380,0],[10404,1],[10416,0],[10428,1],[10440,0],[10452,1],[10464,0],[10476,1],[10488,0],[10500,1],[10524,0],[10536,1],[10548,0],[10560,1],[10572,0],[10584,1],[10596,0],[10608,1],[10620,0],[10632,1],[10644,0],[10656,1],[10668,0],[10680,1],[10704,0],[10716,1],[10728,0],[10740,1],[10752,0],[10764,1],[10776,0],[10788,1],[10800,0],[10812,1],[10836,0],[10848,1],[10860,0],[10872,1],[10884,0],[10896,1],[10920,0],[10932,1],[10944,0],[10956,1],[10980,0],[10992,1],[11004,0],[11016,1],[11040,0],[11052,1],[11064,0],[11076,1],[11088,0],[11112,1],[11124,0],[11160,1],[11172,0],[11280,2],[11292,0],[11304,2],[11316,0],[11328,2],[11340,0],[11352,2],[11364,0],[11376,2],[11400,0],[11412,2],[11448,0],[11460,2],[11484,0],[11496,2],[11532,0],[11544,2],[11580,0],[11592,2],[11628,0],[11640,2],[11664,0],[11676,2],[11700,0],[11712,2],[11724,0],[11736,2],[11748,0],[11760,2],[11772,0],[11784,2],[11796,0],[11808,2],[11820,0],[11832,2],[11844,0],[11880,2],[11892,0],[12000,1],[12012,0],[12036,1],[12048,0],[12060,1],[12072,0],[12084,1],[12108,0],[12120,1],[12132,0],[12144,1],[12180,0],[12192,1],[12216,0],[12228,1],[12264,0],[12276,1],[12312,0],[12324,1],[12348,0],[12360,1],[12384,0],[12396,1],[12408,0],[12420,1],[12444,0],[12456,1],[12468,0],[12480,1],[12504,0],[12516,1],[12528,0],[12540,1],[12552,0],[12564,1],[12576,0],[12588,1],[12600,0],[12612,1],[12636,0],[12648,1],[12660,0],[12672,1],[12684,0],[12696,1],[12708,0],[12720,1],[12732,0],[12744,1],[12756,0],[12780,1],[12792,0],[12828,1],[12840,0],[12972,2],[12984,0],[13008,2],[13020,0],[13032,2],[13044,0],[13056,2],[13080,0],[13092,2],[13104,0],[13116,2],[13128,0],[13140,2],[13164,0],[13176,2],[13188,0],[13212,2],[13224,0],[13236,2],[13248,0],[13260,2],[13272,0],[13284,2],[13296,0],[13308,2],[13320,0],[13332,2],[13344,0],[13380,2],[13392,0],[13452,2],[13464,1],[13476,0],[13560,1],[13572,0],[13620,1],[13632,0],[13656,1],[13668,0],[13680,1],[13692,0],[13704,1],[13716,0],[13728,1],[13740,0],[13752,1],[13764,0],[13776,1],[13788,0],[13800,1],[13812,0],[13824,1],[13836,0],[13848,1],[13860,0],[13872,1],[13896,0],[13908,1],[13920,0],[13932,1],[13956,0],[13968,1],[13980,0],[13992,1],[14016,0],[14028,1],[14040,0],[14052,1],[14064,0],[14076,1],[14088,0],[14100,1],[14112,0],[14184,2],[14268,0],[14304,1],[14316,0],[14340,1],[14352,0],[14376,1],[14388,0],[14424,1],[14436,0],[14496,1],[14508,0],[14628,2],[14640,0],[14676,2],[14688,0],[14712,2],[14724,0],[14736,2],[14748,0],[14760,2],[14772,0],[14784,2],[14796,0],[14808,2],[14820,0],[14832,2],[14856,0],[14868,2],[14892,0],[14904,2],[14916,0],[14928,2],[14964,0],[14976,2],[15012,0],[15024,2],[15072,0],[15084,2],[15108,0],[15120,2],[15144,0],[15156,2],[15192,0],[15204,2],[15216,0],[15228,2],[15252,0],[15264,2],[15276,0],[15288,2],[15300,0],[15312,2],[15336,0],[15348,2],[15360,0],[15384,2],[15396,0],[15408,2],[15420,0],[15444,2],[15456,0],[15588,1],[15600,0],[15612,1],[15624,0],[15636,1],[15648,0],[15660,1],[15672,0],[15684,1],[15708,0],[15720,1],[15744,0],[15756,1],[15780,0],[15792,1],[15828,0],[15840,1],[15876,0],[15888,1],[15912,0],[15924,1],[15936,0],[15948,1],[15960,0],[15972,1],[15984,0],[15996,1],[16008,0],[16020,1],[16032,0],[16056,1],[16068,0],[16236,2],[16248,0],[16260,2],[16272,0],[16284,2],[16308,0],[16320,2],[16344,0],[16356,2],[16392,0],[16404,2],[16428,0],[16440,2],[16476,0],[16488,2],[16500,0],[16512,2],[16536,0],[16548,2],[16572,0],[16584,2],[16596,0],[16608,2],[16620,0],[16644,2],[16656,0],[16668,2],[16680,0],[16704,2],[16716,0],[16740,2],[16752,0],[16860,1],[16872,0],[16896,1],[16908,0],[16932,1],[16944,0],[16956,1],[16980,0],[16992,1],[17004,0],[17016,1],[17040,0],[17052,1],[17076,0],[17088,1],[17112,0],[17124,1],[17148,0],[17160,1],[17184,0],[17196,1],[17220,0],[17232,1],[17244,0],[17256,1],[17268,0],[17280,1],[17292,0],[17304,1],[17316,0],[17340,1],[17352,0],[17364,1],[17376,0],[17400,1],[17412,0],[17496,2],[17760,0],[17784,2],[17796,0],[17808,2],[17820,0],[17832,2],[17844,0],[17856,2],[17880,0],[17892,2],[17904,0],[17916,2],[17940,0],[17952,2],[17964,0],[17976,2],[17988,0],[18000,2],[18012,0],[18024,2],[18048,0],[18060,2],[18072,0],[18096,2],[18108,0],[18120,2],[18132,0],[18144,2],[18156,0],[18180,2],[18192,0],[18204,2],[18216,0],[18252,2],[18264,0],[18324,2],[18336,1],[18348,0],[18456,1],[18468,0],[18492,1],[18504,0],[18528,1],[18540,0],[18552,1],[18564,0],[18576,1],[18588,0],[18600,1],[18612,0],[18624,1],[18636,0],[18648,1],[18660,0],[18672,1],[18696,0],[18708,1],[18720,0],[18732,1],[18756,0],[18768,1],[18792,0],[18804,1],[18828,0],[18840,1],[18852,0],[18864,1],[18876,0],[18888,1],[18900,0],[18924,1],[18936,0],[18948,1],[18960,0],[18972,1],[18984,0],[18996,1],[19008,0],[19032,1],[19044,0],[19056,1],[19068,0],[19092,1],[19104,0],[19128,1],[19140,0],[19200,1],[19212,2],[19224,0],[19428,2],[19440,0],[19488,2],[19500,0],[19548,2],[19560,0],[19596,2],[19608,0],[19632,2],[19644,0],[19668,2],[19680,0],[19692,2],[19704,0],[19716,2],[19728,0],[19752,2],[19764,0],[19776,2],[19788,0],[19824,2],[19836,0],[19980,1],[19992,0],[20016,1],[20028,0],[20052,1],[20064,0],[20088,1],[20100,0],[20112,1],[20124,0],[20148,1],[20160,0],[20172,1],[20184,0],[20208,1],[20220,0],[20232,1],[20244,0],[20256,1],[20268,0],[20292,1],[20304,0],[20328,1],[20340,0],[20352,1],[20364,0],[20400,1],[20412,0],[20448,1],[20460,0],[20508,1],[20520,0],[20724,2],[20736,0],[20772,2],[20928,0],[20952,2],[20964,0],[20988,2],[21000,0],[21024,2],[21036,0],[21048,2],[21060,0],[21084,2],[21096,0],[21108,2],[21120,0],[21132,2],[21144,0],[21168,2],[21180,0],[21192,2],[21204,0],[21228,2],[21240,0],[21264,2],[21276,0],[21288,2],[21300,0],[21324,2],[21336,0],[21360,2],[21372,0],[21396,2],[21408,0],[21420,2],[21432,0],[21456,2],[21468,0],[21492,2],[21504,0],[21528,2],[21540,0],[21564,2],[21576,0],[21600,2],[21612,0],[21660,2],[21672,0],[21756,1],[21768,0],[21816,1],[21828,0],[21852,1],[21864,0],[21876,1],[21888,0],[21900,1],[21924,0],[21936,1],[21948,0],[21960,1],[21984,0],[21996,1],[22008,0],[22020,1],[22032,0],[22044,1],[22056,0],[22068,1],[22080,0],[22092,1],[22104,0],[22116,1],[22128,0],[22140,1],[22152,0],[22164,1],[22176,0],[22200,1],[22212,0],[22224,1],[22236,0],[22260,1],[22272,0],[22320,1],[22332,2],[22344,0],[22464,2],[22476,0],[22488,2],[22500,0],[22512,2],[22524,0],[22536,2],[22560,0],[22572,2],[22584,0],[22596,2],[22608,0],[22620,2],[22632,0],[22644,2],[22656,0],[22668,2],[22704,0],[22716,2],[22740,0],[22752,2],[22776,0],[22788,2],[22812,0],[22824,2],[22836,0],[22848,2],[22872,0],[22884,2],[22896,0],[22908,2],[22920,0],[22932,2],[22944,0],[22956,2],[22968,0],[22992,2],[23004,0],[23016,2],[23028,0],[23052,2],[23064,0],[23124,2],[23136,1],[23148,0],[23244,1],[23256,0],[23280,1],[23292,0],[23304,1],[23316,0],[23328,1],[23340,0],[23352,1],[23364,0],[23376,1],[23388,0],[23400,1],[23412,0],[23424,1],[23448,0],[23460,1],[23484,0],[23496,1],[23520,0],[23532,1],[23544,0],[23568,1],[23580,0],[23592,1],[23604,0],[23616,1],[23628,0],[23640,1],[23664,0],[23688,1],[23700,0],[23712,1],[23724,0],[23748,1],[23760,0],[23772,1],[23784,0],[23808,1],[23820,0],[23856,1],[23868,0],[23988,2],[24000,0],[24024,2],[24036,0],[24060,2],[24072,0],[24084,2],[24096,0],[24108,2],[24132,0],[24144,2],[24156,0],[24168,2],[24192,0],[24204,2],[24240,0],[24252,2],[24276,0],[24288,2],[24300,0],[24312,2],[24336,0],[24348,2],[24384,0],[24396,2],[24420,0],[24432,2],[24444,0],[24456,2],[24468,0],[24480,2],[24504,0],[24516,2],[24528,0],[24540,2],[24552,0],[24576,2],[24588,0],[24624,2],[24636,0],[24720,1],[24732,0],[24756,1],[24768,0],[24780,1],[24804,0],[24816,1],[24840,0],[24852,1],[24912,0],[24924,1],[25020,0],[25032,1],[25080,0],[25092,1],[25128,0],[25140,1],[25176,0],[25188,1],[25224,0],[25236,1],[25260,0],[25272,1],[25296,0],[25308,1],[25332,0],[25344,1],[25356,0],[25368,1],[25380,0],[25392,1],[25404,0],[25428,1],[25440,0],[25548,2],[25560,0],[25584,2],[25608,0],[25620,2],[25632,0],[25644,2],[25668,0],[25680,2],[25704,0],[25716,2],[25752,0],[25764,2],[25812,0],[25824,2],[25860,0],[25872,2],[25920,0],[25932,2],[25956,0],[25968,2],[25992,0],[26004,2],[26016,0],[26028,2],[26040,0],[26052,2],[26064,0],[26076,2],[26088,0],[26136,2],[26148,1],[26160,0],[26196,1],[26208,0],[26220,1],[26232,0],[26244,1],[26280,0],[26292,1],[26748,0],[26760,1],[26772,0],[26784,1],[26796,0],[26820,1],[26832,0],[26880,1],[26892,0],[27036,2],[27048,0],[27096,2],[27108,0],[27144,2],[27156,0],[27192,2],[27204,0],[27228,2],[27240,0],[27276,2],[27288,0],[27348,2],[27360,0],[27432,2],[27444,0],[27528,2],[27540,0],[27612,2],[27624,0],[27684,2],[27696,0],[27744,2],[27756,0],[27876,1],[27888,0],[27912,1],[27924,0],[27936,1],[27948,0],[27960,1],[27972,0],[27984,1],[28008,0],[28020,1],[28068,0],[28080,1],[28152,0],[28164,1],[28272,0],[28284,1],[28332,0],[28344,1],[28368,0],[28380,1],[28392,0],[28404,1],[28416,0],[28428,1],[28440,0],[28464,1],[28476,0],[28596,2],[28608,0],[28632,2],[28644,0],[28656,2],[28668,0],[28680,2],[28704,0],[28716,2],[28740,0],[28752,2],[28776,0],[28788,2],[28812,0],[28824,2],[28848,0],[28860,2],[28884,0],[28896,2],[28920,0],[28932,2],[28944,0],[28956,2],[28980,0],[28992,2],[29004,0],[29016,2],[29028,0],[29040,2],[29052,0],[29076,2],[29088,0],[29100,2],[29112,0],[29136,2],[29148,0],[29196,2],[29208,1],[29220,0],[29268,1],[29280,0],[29304,1],[29316,0],[29340,1],[29352,0],[29364,1],[29376,0],[29388,1],[29400,0],[29412,1],[29436,0],[29448,1],[29472,0],[29484,1],[29508,0],[29520,1],[29544,0],[29556,1],[29568,0],[29580,1],[29604,0],[29616,1],[29628,0],[29640,1],[29664,0],[29676,1],[29688,0],[29700,1],[29724,0],[29736,1],[29760,0],[29772,1],[29784,0],[29796,1],[29820,0],[29832,1],[29844,0],[29856,1],[29868,0],[29892,1],[29904,0],[29916,1],[29928,0],[29964,1],[29976,0],[30000,1],[30012,0],[30168,2],[30180,0],[30192,2],[30204,0],[30216,2],[30228,0],[30240,2],[30264,0],[30276,2],[30300,0],[30312,2],[30360,0],[30372,2],[30408,0],[30420,2],[30456,0],[30468,2],[30504,0],[30516,2],[30540,0],[30552,2],[30564,0],[30576,2],[30600,0],[30612,2],[30624,0],[30636,2],[30648,0],[30660,2],[30672,0],[30696,2],[30708,0],[30744,2],[30756,1],[30768,0],[30804,1],[30816,0],[30828,1],[30840,0],[30852,1],[30876,0],[30888,1],[30948,0],[30960,1],[31068,0],[31080,1],[31140,0],[31152,1],[31176,0],[31188,1],[31212,0],[31224,1],[31236,0],[31248,1],[31260,0],[31272,1],[31284,0],[31296,1],[31308,0],[31320,1],[31332,0],[31356,1],[31368,0],[31392,1],[31404,0],[31464,1],[31476,2],[31488,0],[31548,2],[31560,0],[31596,2],[31608,0],[31620,2],[31632,0],[31644,2],[31656,0],[31668,2],[31680,0],[31692,2],[31704,0],[31716,2],[31728,0],[31740,2],[31752,0],[31764,2],[31776,0],[31788,2],[31812,0],[31824,2],[31836,0],[31848,2],[31860,0],[31872,2],[31884,0],[31896,2],[31908,0],[31920,2],[31932,0],[31944,2],[31956,0],[31968,2],[31980,0],[32004,2],[32016,0],[32052,2],[32064,0],[32112,2],[32124,0],[32172,1],[32280,0],[32304,1],[32316,0],[32340,1],[32352,0],[32364,1],[32376,0],[32388,1],[32400,0],[32412,1],[32424,0],[32436,1],[32448,0],[32460,1],[32472,0],[32484,1],[32496,0],[32508,1],[32520,0],[32532,1],[32544,0],[32556,1],[32580,0],[32592,1],[32604,0],[32616,1],[32628,0],[32640,1],[32652,0],[32664,1],[32676,0],[32688,1],[32700,0],[32712,1],[32724,0],[32736,1],[32748,0],[32844,2],[32856,0],[32868,2],[32880,0],[32892,2],[32904,0],[32916,2],[32940,0],[32952,2],[33036,0],[33048,2],[33144,0],[33156,2],[33204,0],[33216,2],[33252,0],[33264,2],[33288,0],[33300,2],[33312,0],[33324,2],[33348,0],[33360,2],[33384,0],[33396,2],[33408,0],[33420,2],[33432,0],[33444,2],[33456,0],[33468,2],[33480,0],[33492,2],[33504,0],[33528,2],[33540,0],[33564,2],[33576,0],[33600,2],[33612,0],[33744,1],[33756,0],[33792,1],[33804,0],[33816,1],[33828,0],[33852,1],[33864,0],[33876,1],[34176,0],[34200,1],[34224,0],[34248,1],[34272,0],[34296,1],[34308,0],[34320,1],[34332,0],[34344,1],[34356,0],[34368,1],[34380,0],[34392,1],[34404,0],[34416,1],[34428,0],[34440,1],[34452,0],[34488,1],[34500,2],[34512,0],[34524,2],[34536,0],[34584,1],[34596,0],[34692,2],[34704,0],[34740,2],[34752,0],[34776,2],[34788,0],[34800,2],[34812,0],[34824,2],[34836,0],[34848,2],[34860,0],[34872,2],[34896,0],[34908,2],[34920,0],[34932,2],[34968,0],[34980,2],[35004,0],[35016,2],[35040,0],[35052,2],[35076,0],[35088,2],[35100,0],[35112,2],[35124,0],[35136,2],[35148,0],[35160,2],[35184,0],[35208,2],[35220,0],[35232,2],[35244,0],[35268,2],[35280,0],[35304,2],[35316,0],[35352,2],[35364,0],[35484,1],[35496,0],[35520,1],[35532,0],[35544,1],[35556,0],[35568,1],[35592,0],[35604,1],[35652,0],[35664,1],[35820,0],[35832,1],[35904,0],[35916,1],[35940,0],[35952,1],[35964,0],[35976,1],[36000,0],[36024,1],[36036,0],[36048,1],[36060,0],[36072,1],[36084,0],[36108,1],[36120,0],[36144,1],[36156,0],[36300,2],[36312,0],[36336,2],[36348,0],[36360,2],[36372,0],[36396,2],[36408,0],[36420,2],[36444,0],[36456,2],[36468,0],[36480,2],[36504,0],[36516,2],[36528,0],[36540,2],[36564,0],[36576,2],[36588,0],[36600,2],[36624,0],[36636,2],[36648,0],[36660,2],[36684,0],[36696,2],[36708,0],[36720,2],[36732,0],[36744,2],[36756,0],[36768,2],[36792,0],[36804,2],[36816,0],[36840,2],[36852,0],[36864,2],[36876,0],[36888,2],[36900,0],[36936,2],[36948,0],[36996,1],[37008,0],[37044,1],[37056,0],[37068,1],[37080,0],[37092,1],[37104,0],[37116,1],[37128,0],[37140,1],[37188,0],[37200,1],[37656,0],[37668,1],[37692,0],[37716,1],[37728,0],[37848,2],[37860,0],[37872,2],[37884,0],[37896,2],[37908,0],[37920,2],[37944,0],[37956,2],[37992,0],[38004,2],[38028,0],[38040,2],[38076,0],[38088,2],[38124,0],[38136,2],[38148,0],[38160,2],[38184,0],[38196,2],[38208,0],[38220,2],[38232,0],[38256,2],[38268,0],[38292,2],[38304,0],[38340,2],[38352,0],[38652,1],[38664,0],[38736,1],[38748,0],[38784,1],[38796,0],[38820,1],[38832,0],[38844,1],[38856,0],[38868,1],[38880,0],[38892,1],[38904,0],[38916,1],[38940,0],[38952,1],[38976,0],[38988,1],[39012,0],[39024,1],[39048,0],[39060,1],[39084,0],[39096,1],[39108,0],[39120,1],[39132,0],[39156,1],[39168,0],[39180,1],[39192,0],[39204,1],[39216,0],[39240,1],[39252,0],[39288,1],[39300,0],[39372,2],[39384,0],[39420,2],[39432,0],[39456,2],[39468,0],[39480,2],[39492,0],[39504,2],[39516,0],[39528,2],[39540,0],[39552,2],[39576,0],[39588,2],[39600,0],[39612,2],[39648,0],[39660,2],[39672,0],[39684,2],[39708,0],[39720,2],[39732,0],[39744,2],[39768,0],[39780,2],[39792,0],[39804,2],[39816,0],[39828,2],[39840,0],[39852,2],[39864,0],[39876,2],[39888,0],[39912,2],[39924,0],[39936,2],[39948,0],[39984,2],[39996,0],[40152,1],[40164,0],[40188,1],[40200,0],[40212,1],[40224,0],[40236,1],[40248,0],[40260,1],[40272,0],[40284,1],[40296,0],[40308,1],[40332,0],[40344,1],[40368,0],[40380,1],[40404,0],[40416,1],[40440,0],[40452,1],[40476,0],[40488,1],[40512,0],[40524,1],[40536,0],[40548,1],[40560,0],[40584,1],[40596,0],[40608,1],[40632,0],[40644,1],[40656,0],[40668,1],[40680,0],[40692,1],[40704,0],[40716,1],[40728,0],[40740,1],[40752,0],[40776,1],[40788,0],[40812,1],[40824,0],[40860,1],[40872,0],[40980,2],[40992,0],[41016,2],[41028,0],[41052,2],[41064,0],[41076,2],[41088,0],[41100,2],[41124,0],[41136,2],[41148,0],[41160,2],[41172,0],[41184,2],[41196,0],[41208,2],[41220,0],[41232,2],[41244,0],[41256,2],[41268,0],[41280,2],[41292,0],[41304,2],[41316,0],[41352,2],[41364,0],[41388,2],[41400,0],[41448,2],[41460,0],[41520,1],[41532,0],[41592,1],[41604,0],[41628,1],[41640,0],[41676,1],[41688,0],[41712,1],[41724,0],[41748,1],[41760,0],[41784,1],[41796,0],[41808,1],[41820,0],[41844,1],[41856,0],[41868,1],[41880,0],[41904,1],[41916,0],[41928,1],[41940,0],[41964,1],[41976,0],[41988,1],[42000,0],[42024,1],[42036,0],[42060,1],[42072,0],[42108,1],[42120,0],[42216,2],[42288,0],[42348,1],[42360,0],[42480,1],[42492,2],[42504,0],[42576,2],[42588,0],[42624,2],[42636,0],[42660,2],[42672,0],[42684,2],[42696,0],[42720,2],[42732,0],[42744,2],[42768,0],[42780,2],[42804,0],[42816,2],[42852,0],[42864,2],[42912,0],[42924,2],[42960,0],[42972,2],[42996,0],[43008,2],[43032,0],[43044,2],[43068,0],[43080,2],[43092,0],[43104,2],[43116,0],[43140,2],[43152,0],[43176,2],[43188,0],[43260,1],[43272,0],[43284,1],[43296,0],[43308,1],[43332,0],[43344,1],[43392,0],[43404,1],[43452,0],[43464,1],[43488,0],[43500,1],[43536,0],[43548,1],[43572,0],[43584,1],[43596,0],[43608,1],[43632,0],[43656,1],[43668,0],[43680,1],[43692,0],[43728,1],[43740,0],[43788,1],[43800,0],[43836,2],[44028,0],[44040,2],[44052,0],[44064,2],[44076,0],[44088,2],[44112,0],[44124,2],[44148,0],[44160,2],[44184,0],[44196,2],[44220,0],[44232,2],[44256,0],[44268,2],[44280,0],[44292,2],[44304,0],[44316,2],[44340,0],[44352,2],[44364,0],[44376,2],[44388,0],[44412,2],[44424,0],[44448,2],[44460,0],[44484,2],[44496,0],[44544,2],[44556,0],[44580,1],[44880,0],[44892,1],[44904,0],[44916,1],[44928,0],[44940,1],[44952,0],[44964,1],[44976,0],[44988,1],[45000,0],[45012,1],[45024,0],[45036,1],[45048,0],[45060,1],[45072,0],[45084,1],[45108,0],[45120,1],[45132,0],[45144,1],[45168,0],[45180,1],[45204,0],[45216,1],[45228,0],[45240,1],[45264,0],[45276,1],[45288,0],[45300,1],[45312,0],[45324,1],[45336,0],[45348,1],[45360,0],[45372,1],[45384,0],[45408,1],[45420,0],[45432,1],[45444,0],[45456,1],[45468,0],[45492,1],[45504,0],[45528,1],[45540,0],[45588,1],[45600,0],[45720,2],[45732,0],[45768,2],[45780,0],[45804,2],[45816,0],[45840,2],[45852,0],[45864,2],[45876,0],[45888,2],[45900,0],[45912,2],[45924,0],[45936,2],[45960,0],[45972,2],[45996,0],[46008,2],[46020,0],[46032,2],[46056,0],[46068,2],[46080,0],[46092,2],[46104,0],[46116,2],[46140,0],[46152,2],[46164,0],[46176,2],[46200,0],[46212,2],[46224,0],[46236,2],[46248,0],[46272,2],[46284,0],[46296,2],[46308,0],[46320,2],[46332,0],[46356,2],[46368,0],[46392,2],[46404,0],[46452,2],[46464,0],[46560,1],[46572,0],[46608,1],[46620,0],[46644,1],[46656,0],[46668,1],[46680,0],[46692,1],[46716,0],[46728,1],[46740,0],[46752,1],[46932,0],[46944,1],[46956,0],[46968,1],[46980,0],[46992,1],[47004,0],[47016,1],[47028,0],[47040,1],[47052,0],[47064,1],[47076,0],[47088,1],[47100,0],[47112,1],[47136,0],[47148,1],[47160,0],[47172,1],[47184,0],[47208,1],[47220,0],[47232,1],[47244,0],[47256,1],[47268,0],[47304,1],[47316,0],[47340,1],[47352,0],[47556,2],[47568,0],[47628,2],[47640,0],[47688,2],[47700,0],[47736,2],[47748,0],[47772,2],[47784,0],[47820,2],[47832,0],[47856,2],[47868,0],[47904,2],[47916,0],[47940,2],[47952,0],[47976,2],[47988,0],[48000,2],[48012,0],[48036,2],[48048,0],[48060,2],[48072,0],[48096,2],[48108,0],[48120,2],[48132,0],[48156,2],[48168,0],[48180,2],[48204,0],[48372,2],[48384,0],[48432,2],[48444,0],[48480,2],[48492,0],[48540,2],[48552,0],[48600,2],[48612,0],[48708,2],[48720,1],[48732,0],[49008,1],[49020,0]]},{"v":2,"trail":6,"skis":false,"kit":0,"keys":[[168,2],[180,0],[432,1],[444,0],[552,2],[564,0],[576,2],[588,0],[600,2],[612,0],[624,2],[636,0],[648,2],[684,0],[696,2],[720,0],[732,2],[780,0],[792,2],[852,0],[864,2],[900,0],[912,2],[948,0],[960,2],[984,0],[996,2],[1020,0],[1032,2],[1044,0],[1056,2],[1068,0],[1080,2],[1092,0],[1140,2],[1152,0],[1188,1],[1200,0],[1224,1],[1236,0],[1248,1],[1260,0],[1272,1],[1308,0],[1320,1],[1404,0],[1416,1],[1548,0],[1560,1],[1596,0],[1608,1],[1632,0],[1644,1],[1656,0],[1668,1],[1680,0],[1692,1],[1704,0],[1728,1],[1740,0],[1788,1],[1800,0],[1812,2],[1824,0],[1860,2],[1872,0],[1896,2],[1908,0],[1920,2],[1932,0],[1944,2],[1968,0],[1980,2],[2004,0],[2016,2],[2052,0],[2064,2],[2112,0],[2124,2],[2184,0],[2196,2],[2220,0],[2232,2],[2268,0],[2280,2],[2304,0],[2316,2],[2328,0],[2340,2],[2352,0],[2364,2],[2376,0],[2388,2],[2400,0],[2412,2],[2424,0],[2448,2],[2460,0],[2604,1],[2616,0],[2628,1],[2640,0],[2664,1],[2676,0],[2688,1],[2700,0],[2712,1],[2724,0],[2736,1],[2748,0],[2760,1],[2784,0],[2796,1],[2820,0],[2832,1],[2856,0],[2868,1],[2880,0],[2892,1],[2904,0],[2916,1],[2928,0],[2952,1],[2964,0],[2988,1],[3000,0],[3060,1],[3072,0],[3240,2],[3252,0],[3420,2],[3432,0],[3468,2],[3480,0],[3492,2],[3504,0],[3516,2],[3528,0],[3540,2],[3564,0],[3576,2],[3600,0],[3612,2],[3636,0],[3648,2],[3672,0],[3684,2],[3708,0],[3720,2],[3744,0],[3756,2],[3768,0],[3780,2],[3804,0],[3816,2],[3828,0],[3840,2],[3852,0],[3864,2],[3876,0],[3948,1],[4068,0],[4092,1],[4104,0],[4116,1],[4128,0],[4140,1],[4152,0],[4164,1],[4176,0],[4188,1],[4212,0],[4224,1],[4248,0],[4260,1],[4272,0],[4284,1],[4308,0],[4320,1],[4344,0],[4356,1],[4368,0],[4380,1],[4404,0],[4416,1],[4428,0],[4440,1],[4452,0],[4476,1],[4488,0],[4512,1],[4524,0],[4680,2],[4692,0],[4740,2],[4752,0],[4788,2],[4800,0],[4824,2],[4836,0],[4860,2],[4872,0],[4884,2],[4896,0],[4920,2],[4932,0],[4944,2],[4956,0],[4980,2],[4992,0],[5004,2],[5016,0],[5028,2],[5040,0],[5052,2],[5064,0],[5076,2],[5088,0],[5112,2],[5124,0],[5136,2],[5148,0],[5172,2],[5184,0],[5232,2],[5244,0],[5280,1],[5292,0],[5340,1],[5352,0],[5376,1],[5400,0],[5412,1],[5424,0],[5436,1],[5460,0],[5472,1],[5496,0],[5508,1],[5556,0],[5568,1],[5616,0],[5628,1],[5676,0],[5688,1],[5724,0],[5736,1],[5748,0],[5760,1],[5820,0],[5880,2],[5952,0],[5964,1],[5976,0],[6000,1],[6012,0],[6036,1],[6048,0],[6084,1],[6096,0],[6216,2],[6228,0],[6264,2],[6276,0],[6288,2],[6300,0],[6312,2],[6324,0],[6336,2],[6372,0],[6384,2],[6636,0],[6660,2],[6672,0],[6684,2],[6696,0],[6708,2],[6720,0],[6732,2],[6744,0],[6756,2],[6768,0],[6780,2],[6792,0],[6804,2],[6816,0],[6828,2],[6840,0],[6864,2],[6876,0],[6888,2],[6900,0],[6924,2],[6936,0],[6960,2],[6972,0],[7008,2],[7020,0],[7152,1],[7164,0],[7188,1],[7200,0],[7212,1],[7224,0],[7236,1],[7260,0],[7272,1],[7296,0],[7308,1],[7356,0],[7368,1],[7464,0],[7476,1],[7572,0],[7584,1],[7620,0],[7632,1],[7656,0],[7668,1],[7692,0],[7704,1],[7716,0],[7740,1],[7752,0],[7776,1],[7788,0],[7860,2],[7872,0],[7896,2],[7908,0],[7920,2],[7944,0],[7956,2],[7980,0],[7992,2],[8016,0],[8028,2],[8076,0],[8088,2],[8112,0],[8124,2],[8136,0],[8148,2],[8160,0],[8172,2],[8184,0],[8208,2],[8220,0],[8232,2],[8244,0],[8280,2],[8292,0],[8532,1],[8544,0],[8568,1],[8580,0],[8604,1],[8616,0],[8628,1],[8652,0],[8664,1],[8676,0],[8688,1],[8712,0],[8724,1],[8748,0],[8760,1],[8808,0],[8820,1],[8868,0],[8880,1],[8940,0],[8952,1],[9012,0],[9024,1],[9072,0],[9084,1],[9120,0],[9132,1],[9168,0],[9180,1],[9192,0],[9204,1],[9228,0],[9240,1],[9252,0],[9276,1],[9288,0],[9324,1],[9336,0],[9384,2],[9396,0],[9444,2],[9456,0],[9480,2],[9492,0],[9504,2],[9516,0],[9528,2],[9540,0],[9552,2],[9576,0],[9588,2],[9612,0],[9624,2],[9648,0],[9660,2],[9684,0],[9696,2],[9720,0],[9732,2],[9756,0],[9768,2],[9780,0],[9804,2],[9816,0],[9828,2],[9840,0],[9864,2],[9876,0],[9924,2],[9936,0],[9948,1],[9960,0],[10020,1],[10032,0],[10056,1],[10068,0],[10092,1],[10104,0],[10116,1],[10140,0],[10152,1],[10164,0],[10176,1],[10200,0],[10212,1],[10236,0],[10248,1],[10260,0],[10272,1],[10284,0],[10296,1],[10308,0],[10320,1],[10332,0],[10344,1],[10368,0],[10380,1],[10392,0],[10404,1],[10416,0],[10428,1],[10452,0],[10464,1],[10476,0],[10488,1],[10512,0],[10524,1],[10536,0],[10548,1],[10572,0],[10584,1],[10596,0],[10608,1],[10632,0],[10644,1],[10668,0],[10680,1],[10692,0],[10704,1],[10728,0],[10740,1],[10752,0],[10764,1],[10776,0],[10800,1],[10812,0],[10836,1],[10848,0],[10956,2],[10968,0],[10980,2],[10992,0],[11004,2],[11016,0],[11028,2],[11052,0],[11064,2],[11088,0],[11100,2],[11136,0],[11148,2],[11184,0],[11196,2],[11244,0],[11256,2],[11304,0],[11316,2],[11340,0],[11352,2],[11376,0],[11388,2],[11412,0],[11424,2],[11436,0],[11448,2],[11460,0],[11472,2],[11484,0],[11496,2],[11508,0],[11520,2],[11532,0],[11568,2],[11580,0],[11676,1],[11688,0],[11712,1],[11724,0],[11736,1],[11748,0],[11760,1],[11784,0],[11796,1],[11820,0],[11832,1],[11856,0],[11868,1],[11916,0],[11928,1],[11976,0],[11988,1],[12012,0],[12024,1],[12048,0],[12060,1],[12084,0],[12096,1],[12120,0],[12132,1],[12156,0],[12168,1],[12180,0],[12192,1],[12204,0],[12228,1],[12240,0],[12336,2],[12348,0],[12372,2],[12396,0],[12408,2],[12432,0],[12444,2],[12504,0],[12516,2],[12576,0],[12588,2],[12648,0],[12660,2],[12708,0],[12720,2],[12744,0],[12756,2],[12780,0],[12792,2],[12816,0],[12828,2],[12840,0],[12852,2],[12876,0],[12888,2],[12912,0],[12924,2],[12936,0],[12948,2],[12960,0],[12972,2],[12984,0],[13008,2],[13020,0],[13032,2],[13044,0],[13080,2],[13092,0],[13128,2],[13140,0],[13176,1],[13188,0],[13236,1],[13248,0],[13272,1],[13284,0],[13296,1],[13308,0],[13320,1],[13332,0],[13344,1],[13356,0],[13368,1],[13584,0],[13596,1],[13620,0],[13632,1],[13644,0],[13656,1],[13668,0],[13680,1],[13692,0],[13704,1],[13716,0],[13728,1],[13752,0],[13764,1],[13776,0],[13788,1],[13812,0],[13824,1],[13836,0],[13848,1],[13860,0],[13872,1],[13884,0],[13896,1],[13908,0],[13920,1],[13932,0],[13956,1],[13968,0],[13992,1],[14004,0],[14052,1],[14064,0],[14172,2],[14184,0],[14208,2],[14220,0],[14232,2],[14244,0],[14256,2],[14280,0],[14292,2],[14328,0],[14340,2],[14388,0],[14400,2],[14448,0],[14460,2],[14484,0],[14496,2],[14508,0],[14520,2],[14532,0],[14544,2],[14556,0],[14580,2],[14592,0],[14616,2],[14628,0],[14700,2],[14712,1],[14724,0],[14784,1],[14796,0],[14832,1],[14844,0],[14868,1],[14880,0],[14904,1],[14916,0],[14928,1],[14940,0],[14952,1],[14964,0],[14976,1],[14988,0],[15000,1],[15024,0],[15036,1],[15060,0],[15072,1],[15132,0],[15144,1],[15192,0],[15204,1],[15240,0],[15252,1],[15264,0],[15276,1],[15300,0],[15312,1],[15324,0],[15336,1],[15348,0],[15372,1],[15384,0],[15420,1],[15432,0],[15456,2],[15468,0],[15564,2],[15576,0],[15588,2],[15624,0],[15636,2],[15660,0],[15672,2],[15720,0],[15732,2],[15768,0],[15780,2],[15816,0],[15828,2],[15840,0],[15852,2],[15876,0],[15888,2],[15912,0],[15924,2],[15936,0],[15948,2],[15960,0],[15984,2],[15996,0],[16008,2],[16020,0],[16044,2],[16056,0],[16188,1],[16200,0],[16224,1],[16236,0],[16248,1],[16260,0],[16272,1],[16284,0],[16296,1],[16320,0],[16332,1],[16356,0],[16368,1],[16404,0],[16416,1],[16440,0],[16452,1],[16488,0],[16500,1],[16524,0],[16536,1],[16560,0],[16572,1],[16584,0],[16596,1],[16608,0],[16620,1],[16632,0],[16656,1],[16668,0],[16680,1],[16692,0],[16716,1],[16728,0],[16764,1],[16776,0],[16788,2],[17136,0],[17148,2],[17160,0],[17172,2],[17184,0],[17196,2],[17208,0],[17220,2],[17232,0],[17244,2],[17268,0],[17280,2],[17292,0],[17304,2],[17328,0],[17340,2],[17352,0],[17364,2],[17376,0],[17388,2],[17400,0],[17412,2],[17424,0],[17436,2],[17448,0],[17460,2],[17472,0],[17496,2],[17508,0],[17520,2],[17532,0],[17556,2],[17568,0],[17592,2],[17604,0],[17676,2],[17688,1],[17700,0],[17784,1],[17796,0],[17832,1],[17844,0],[17856,1],[17868,0],[17880,1],[17892,0],[17904,1],[17916,0],[17928,1],[17940,0],[17952,1],[17964,0],[17976,1],[18000,0],[18012,1],[18024,0],[18036,1],[18060,0],[18072,1],[18096,0],[18108,1],[18132,0],[18144,1],[18168,0],[18180,1],[18204,0],[18228,1],[18252,0],[18276,1],[18288,0],[18300,1],[18312,0],[18324,1],[18336,0],[18348,1],[18360,0],[18372,1],[18384,0],[18408,1],[18420,0],[18444,1],[18456,0],[18480,1],[18492,0],[18564,1],[18576,2],[18588,0],[18636,2],[18648,0],[18660,2],[18672,0],[18684,2],[18720,0],[18732,2],[18804,0],[18816,2],[18924,0],[18936,2],[18984,0],[18996,2],[19032,0],[19044,2],[19056,0],[19068,2],[19092,0],[19104,2],[19116,0],[19140,2],[19152,0],[19164,2],[19176,0],[19200,2],[19212,0],[19260,2],[19272,0],[19308,1],[19320,0],[19380,1],[19392,0],[19428,1],[19440,0],[19476,1],[19488,0],[19512,1],[19524,0],[19548,1],[19560,0],[19572,1],[19584,0],[19608,1],[19620,0],[19632,1],[19644,0],[19656,1],[19668,0],[19692,1],[19704,0],[19716,1],[19728,0],[19740,1],[19752,0],[19764,1],[19776,0],[19884,2],[19920,0],[19968,1],[19980,0],[20136,2],[20148,0],[20184,2],[20196,0],[20220,2],[20232,0],[20244,2],[20256,0],[20280,2],[20292,0],[20304,2],[20316,0],[20328,2],[20340,0],[20352,2],[20364,0],[20376,2],[20400,0],[20412,2],[20424,0],[20436,2],[20460,0],[20472,2],[20484,0],[20496,2],[20508,0],[20520,2],[20532,0],[20544,2],[20556,0],[20568,2],[20580,0],[20592,2],[20604,0],[20616,2],[20628,0],[20652,2],[20664,0],[20712,2],[20724,1],[20736,0],[20784,1],[20796,0],[20808,1],[20820,0],[20832,1],[20844,0],[20856,1],[20868,0],[20880,1],[20892,0],[20904,1],[20940,0],[20952,1],[20988,0],[21000,1],[21024,0],[21036,1],[21072,0],[21084,1],[21120,0],[21132,1],[21156,0],[21168,1],[21180,0],[21192,1],[21216,0],[21228,1],[21240,0],[21252,1],[21264,0],[21276,1],[21288,0],[21300,1],[21312,0],[21324,1],[21336,0],[21348,1],[21372,0],[21396,1],[21408,0],[21420,1],[21432,0],[21444,1],[21456,0],[21468,1],[21480,0],[21504,1],[21516,0],[21552,1],[21564,0],[21720,2],[21732,0],[21744,2],[21756,0],[21768,2],[21780,0],[21792,2],[21816,0],[21828,2],[21852,0],[21864,2],[21876,0],[21888,2],[21900,0],[21912,2],[21936,0],[21948,2],[21996,0],[22008,2],[22032,0],[22044,2],[22068,0],[22080,2],[22104,0],[22116,2],[22128,0],[22140,2],[22164,0],[22176,2],[22188,0],[22200,2],[22212,0],[22236,2],[22248,0],[22260,2],[22272,0],[22284,2],[22296,0],[22320,2],[22332,0],[22380,2],[22392,1],[22404,0],[22500,1],[22512,0],[22536,1],[22548,0],[22572,1],[22596,0],[22608,1],[22620,0],[22632,1],[22644,0],[22656,1],[22680,0],[22692,1],[22716,0],[22728,1],[22752,0],[22764,1],[22788,0],[22800,1],[22812,0],[22836,1],[22848,0],[22860,1],[22884,0],[22896,1],[22908,0],[22920,1],[22932,0],[22944,1],[22956,0],[22968,1],[22980,0],[23004,1],[23016,0],[23028,1],[23040,0],[23064,1],[23076,0],[23100,1],[23112,0],[23160,1],[23172,0],[23220,2],[23232,0],[23268,2],[23280,0],[23304,2],[23316,0],[23328,2],[23340,0],[23352,2],[23364,0],[23376,2],[23388,0],[23400,2],[23424,0],[23436,2],[23472,0],[23484,2],[23520,0],[23532,2],[23556,0],[23568,2],[23592,0],[23604,2],[23640,0],[23652,2],[23676,0],[23688,2],[23712,0],[23724,2],[23736,0],[23748,2],[23772,0],[23784,2],[23796,0],[23808,2],[23820,0],[23844,2],[23856,0],[23880,2],[23892,0],[24000,1],[24012,0],[24036,1],[24060,0],[24072,1],[24096,0],[24108,1],[24204,0],[24216,1],[24348,0],[24360,1],[24396,0],[24408,1],[24456,0],[24468,1],[24504,0],[24516,1],[24552,0],[24564,1],[24588,0],[24600,1],[24612,0],[24624,1],[24648,0],[24660,1],[24672,0],[24696,1],[24708,0],[24756,1],[24768,0],[24792,2],[24804,0],[24828,2],[24840,0],[24852,2],[24864,0],[24876,2],[24888,0],[24900,2],[24924,0],[24936,2],[24960,0],[24972,2],[25020,0],[25032,2],[25092,0],[25104,2],[25152,0],[25164,2],[25212,0],[25224,2],[25248,0],[25260,2],[25284,0],[25296,2],[25308,0],[25320,2],[25332,0],[25344,2],[25356,0],[25380,2],[25392,0],[25464,1],[25476,0],[25488,1],[25500,0],[25512,1],[25548,0],[25560,1],[26088,0],[26136,1],[26148,0],[26352,2],[26364,0],[26400,2],[26412,0],[26448,2],[26460,0],[26484,2],[26496,0],[26532,2],[26544,0],[26568,2],[26580,0],[26640,2],[26652,0],[26724,2],[26736,0],[26820,2],[26832,0],[26904,2],[26916,0],[26976,2],[26988,0],[27024,2],[27036,0],[27168,1],[27180,0],[27204,1],[27216,0],[27228,1],[27252,0],[27264,1],[27288,0],[27300,1],[27360,0],[27372,1],[27552,0],[27564,1],[27624,0],[27636,1],[27672,0],[27684,1],[27696,0],[27708,1],[27720,0],[27744,1],[27756,0],[27876,2],[27888,0],[27912,2],[27924,0],[27936,2],[27948,0],[27960,2],[27984,0],[27996,2],[28020,0],[28032,2],[28056,0],[28068,2],[28104,0],[28116,2],[28152,0],[28164,2],[28188,0],[28200,2],[28212,0],[28224,2],[28248,0],[28260,2],[28284,0],[28296,2],[28308,0],[28320,2],[28332,0],[28344,2],[28356,0],[28380,2],[28392,0],[28404,2],[28416,0],[28440,2],[28452,0],[28560,1],[28572,0],[28596,1],[28608,0],[28620,1],[28632,0],[28644,1],[28656,0],[28668,1],[28680,0],[28692,1],[28716,0],[28728,1],[28752,0],[28764,1],[28788,0],[28800,1],[28836,0],[28848,1],[28860,0],[28872,1],[28896,0],[28908,1],[28932,0],[28944,1],[28968,0],[28980,1],[29004,0],[29016,1],[29028,0],[29040,1],[29064,0],[29076,1],[29100,0],[29112,1],[29124,0],[29136,1],[29148,0],[29160,1],[29172,0],[29184,1],[29196,0],[29208,1],[29220,0],[29256,1],[29268,0],[29292,1],[29304,0],[29364,1],[29376,0],[29400,2],[29412,0],[29460,2],[29472,0],[29484,2],[29496,0],[29508,2],[29520,0],[29532,2],[29556,0],[29568,2],[29616,0],[29628,2],[29688,0],[29700,2],[29748,0],[29760,2],[29796,0],[29808,2],[29832,0],[29844,2],[29868,0],[29880,2],[29904,0],[29916,2],[29928,0],[29940,2],[29952,0],[29976,2],[29988,0],[30000,2],[30012,0],[30024,2],[30036,0],[30060,2],[30072,0],[30084,2],[30096,0],[30120,2],[30132,0],[30168,2],[30180,0],[30228,2],[30240,0],[30396,1],[30408,0],[30432,1],[30444,0],[30456,1],[30468,0],[30480,1],[30504,0],[30516,1],[30528,0],[30540,1],[30552,0],[30564,1],[30576,0],[30588,1],[30600,0],[30612,1],[30624,0],[30636,1],[30648,0],[30684,1],[30696,0],[30804,2],[30816,0],[30840,2],[30852,0],[30876,2],[30888,0],[30900,2],[30912,0],[30924,2],[30948,0],[30960,2],[30972,0],[30984,2],[31008,0],[31020,2],[31032,0],[31044,2],[31128,0],[31164,2],[31176,0],[31188,2],[31200,0],[31212,2],[31224,0],[31236,2],[31248,0],[31272,2],[31284,0],[31296,2],[31308,0],[31344,2],[31356,0],[31464,1],[31476,0],[31500,1],[31512,0],[31524,1],[31536,0],[31548,1],[31560,0],[31572,1],[31596,0],[31608,1],[31644,0],[31656,1],[31692,0],[31704,1],[31728,0],[31740,1],[31764,0],[31776,1],[31800,0],[31812,1],[31824,0],[31836,1],[31848,0],[31860,1],[31872,0],[31884,1],[31896,0],[31908,1],[31920,0],[31932,1],[31944,0],[31968,1],[31980,0],[31992,1],[32004,0],[32028,1],[32040,0],[32064,1],[32076,0],[32148,2],[32160,0],[32184,2],[32196,0],[32208,2],[32232,0],[32244,2],[32280,0],[32292,2],[32352,0],[32364,2],[32400,0],[32412,2],[32448,0],[32460,2],[32484,0],[32496,2],[32508,0],[32520,2],[32532,0],[32544,2],[32556,0],[32568,2],[32580,0],[32592,2],[32604,0],[32628,2],[32640,0],[32676,2],[32688,0],[32748,1],[32760,0],[32808,1],[32820,0],[32832,1],[32844,0],[32868,1],[32880,0],[32892,1],[32904,0],[32916,1],[33240,0],[33252,1],[33264,0],[33276,1],[33288,0],[33300,1],[33312,0],[33324,1],[33336,0],[33348,1],[33360,0],[33372,1],[33384,0],[33396,1],[33408,0],[33420,1],[33432,0],[33444,1],[33456,0],[33468,1],[33480,0],[33516,1],[33528,2],[33540,0],[33564,2],[33720,0],[33768,2],[33780,0],[33816,2],[33828,0],[33852,2],[33864,0],[33876,2],[33888,0],[33900,2],[33912,0],[33924,2],[33936,0],[33948,2],[33960,0],[33972,2],[33996,0],[34008,2],[34032,0],[34044,2],[34080,0],[34092,2],[34116,0],[34128,2],[34140,0],[34152,2],[34176,0],[34188,2],[34200,0],[34212,2],[34236,0],[34248,2],[34260,0],[34272,2],[34284,0],[34308,2],[34320,0],[34332,2],[34344,0],[34356,2],[34368,0],[34392,2],[34404,0],[34440,2],[34452,0],[34488,2],[34500,0],[34548,1],[34560,0],[34596,1],[34608,0],[34632,1],[34644,0],[34656,1],[34680,0],[34692,1],[34728,0],[34740,1],[34968,0],[34980,1],[35040,0],[35052,1],[35076,0],[35088,1],[35100,0],[35112,1],[35124,0],[35136,1],[35148,0],[35160,1],[35172,0],[35184,1],[35196,0],[35220,1],[35232,0],[35256,1],[35268,0],[35316,1],[35328,0],[35352,2],[35364,0],[35412,2],[35424,0],[35448,2],[35460,0],[35484,2],[35496,0],[35508,2],[35520,0],[35532,2],[35556,0],[35568,2],[35580,0],[35592,2],[35616,0],[35628,2],[35652,0],[35664,2],[35688,0],[35700,2],[35712,0],[35724,2],[35748,0],[35760,2],[35772,0],[35784,2],[35808,0],[35820,2],[35832,0],[35844,2],[35868,0],[35880,2],[35892,0],[35904,2],[35916,0],[35928,2],[35952,0],[35976,2],[35988,0],[36000,2],[36012,0],[36024,2],[36036,0],[36144,1],[36156,0],[36180,1],[36192,0],[36204,1],[36216,0],[36228,1],[36252,0],[36264,1],[36312,0],[36324,1],[36852,0],[36960,2],[36972,0],[36996,2],[37020,0],[37032,2],[37056,0],[37068,2],[37104,0],[37116,2],[37152,0],[37164,2],[37200,0],[37212,2],[37248,0],[37260,2],[37284,0],[37296,2],[37320,0],[37332,2],[37344,0],[37368,2],[37380,0],[37392,2],[37404,0],[37428,2],[37440,0],[37488,2],[37500,0],[37728,1],[37740,0],[37812,1],[37824,0],[37884,1],[37896,0],[37920,1],[37932,0],[37956,1],[37968,0],[37980,1],[37992,0],[38004,1],[38028,0],[38040,1],[38064,0],[38076,1],[38100,0],[38112,1],[38148,0],[38160,1],[38184,0],[38196,1],[38208,0],[38220,1],[38232,0],[38244,1],[38268,0],[38292,1],[38304,0],[38316,1],[38328,0],[38340,1],[38352,0],[38376,1],[38388,0],[38424,1],[38436,0],[38508,2],[38520,0],[38556,2],[38568,0],[38592,2],[38604,0],[38616,2],[38628,0],[38640,2],[38664,0],[38676,2],[38688,0],[38700,2],[38736,0],[38748,2],[38772,0],[38784,2],[38808,0],[38820,2],[38844,0],[38856,2],[38868,0],[38880,2],[38904,0],[38916,2],[38940,0],[38952,2],[38964,0],[38988,2],[39000,0],[39012,2],[39024,0],[39036,2],[39048,0],[39060,2],[39072,0],[39096,2],[39108,0],[39168,2],[39180,1],[39192,0],[39288,1],[39300,0],[39324,1],[39336,0],[39348,1],[39360,0],[39372,1],[39384,0],[39396,1],[39420,0],[39432,1],[39444,0],[39456,1],[39492,0],[39504,1],[39528,0],[39540,1],[39576,0],[39588,1],[39612,0],[39624,1],[39648,0],[39660,1],[39672,0],[39684,1],[39696,0],[39708,1],[39720,0],[39756,1],[39768,0],[39876,2],[39888,0],[39900,2],[39912,0],[39924,2],[39936,0],[39948,2],[39960,0],[39972,2],[39996,0],[40008,2],[40044,0],[40056,2],[40092,0],[40104,2],[40128,0],[40140,2],[40164,0],[40176,2],[40200,0],[40212,2],[40224,0],[40236,2],[40248,0],[40260,2],[40284,0],[40296,2],[40308,0],[40320,2],[40332,0],[40344,2],[40356,0],[40368,2],[40380,0],[40392,2],[40404,0],[40416,2],[40428,0],[40452,2],[40464,0],[40476,2],[40488,0],[40512,2],[40524,0],[40560,2],[40572,0],[40668,1],[40680,0],[40752,1],[40764,0],[40800,1],[40812,0],[40836,1],[40848,0],[40908,1],[41016,0],[41028,1],[41040,0],[41064,1],[41076,0],[41100,1],[41112,0],[41124,1],[41136,0],[41160,1],[41172,0],[41184,1],[41196,0],[41208,1],[41220,0],[41244,1],[41256,0],[41268,1],[41280,0],[41304,1],[41316,0],[41352,1],[41364,0],[41388,1],[41400,0],[41460,1],[41472,0],[41508,2],[41520,0],[41604,2],[41616,0],[41628,2],[41640,0],[41652,2],[41664,0],[41676,2],[41688,0],[41700,2],[41724,0],[41748,2],[41760,0],[41772,2],[41784,0],[41796,2],[41808,0],[41832,2],[41844,0],[41880,2],[41892,0],[41964,1],[41976,0],[42048,1],[42060,0],[42096,1],[42108,0],[42156,1],[42168,0],[42192,1],[42228,0],[42240,1],[42348,0],[42360,1],[42408,0],[42420,1],[42456,0],[42468,1],[42480,0],[42492,1],[42516,0],[42528,1],[42540,0],[42564,1],[42576,0],[42600,1],[42612,0],[42660,1],[42672,0],[42684,1],[42696,0],[42708,2],[42720,0],[42744,2],[42756,0],[42768,2],[42792,0],[42804,2],[42816,0],[42828,2],[42864,0],[42876,2],[42924,0],[42936,2],[42972,0],[42984,2],[43020,0],[43032,2],[43068,0],[43080,2],[43104,0],[43116,2],[43140,0],[43152,2],[43164,0],[43176,2],[43188,0],[43200,2],[43212,0],[43224,2],[43236,0],[43260,2],[43272,0],[43296,2],[43308,0],[43344,2],[43356,0],[43392,1],[43728,0],[43740,1],[43752,0],[43764,1],[43776,0],[43788,1],[43800,0],[43812,1],[43824,0],[43836,1],[43848,0],[43860,1],[43884,0],[43896,1],[43920,0],[43932,1],[43944,0],[43956,1],[43980,0],[43992,1],[44016,0],[44028,1],[44052,0],[44064,1],[44076,0],[44088,1],[44112,0],[44124,1],[44136,0],[44160,1],[44172,0],[44184,1],[44196,0],[44208,1],[44220,0],[44232,1],[44244,0],[44256,1],[44268,0],[44292,1],[44304,0],[44328,1],[44340,0],[44388,1],[44400,0],[44508,2],[44520,0],[44556,2],[44568,0],[44592,2],[44604,0],[44628,2],[44640,0],[44652,2],[44664,0],[44676,2],[44688,0],[44700,2],[44724,0],[44736,2],[44760,0],[44772,2],[44796,0],[44808,2],[44832,0],[44844,2],[44856,0],[44868,2],[44892,0],[44904,2],[44916,0],[44928,2],[44952,0],[44964,2],[44988,0],[45000,2],[45012,0],[45024,2],[45036,0],[45048,2],[45060,0],[45072,2],[45084,0],[45108,2],[45120,0],[45132,2],[45144,0],[45168,2],[45180,0],[45204,2],[45216,0],[45264,2],[45276,0],[45348,1],[45360,0],[45396,1],[45408,0],[45432,1],[45444,0],[45456,1],[45468,0],[45480,1],[45504,0],[45516,1],[45756,0],[45768,1],[45780,0],[45792,1],[45804,0],[45816,1],[45828,0],[45840,1],[45852,0],[45864,1],[45876,0],[45888,1],[45900,0],[45912,1],[45936,0],[45948,1],[45960,0],[45972,1],[45984,0],[45996,1],[46008,0],[46020,1],[46032,0],[46056,1],[46068,0],[46080,1],[46092,0],[46128,1],[46140,0],[46176,1],[46188,0],[46344,2],[46356,0],[46416,2],[46428,0],[46464,2],[46476,0],[46512,2],[46524,0],[46560,2],[46572,0],[46596,2],[46608,0],[46644,2],[46656,0],[46680,2],[46692,0],[46716,2],[46728,0],[46752,2],[46764,0],[46788,2],[46800,0],[46812,2],[46824,0],[46836,2],[46848,0],[46872,2],[46884,0],[46896,2],[46908,0],[46932,2],[46944,0],[46956,2],[46968,0],[46980,2],[46992,0],[47004,2],[47112,0],[47172,2],[47184,0],[47208,2],[47220,0],[47268,2],[47280,0],[47316,2],[47328,0],[47376,2],[47388,0],[47436,2],[47448,0],[47820,1],[47832,0]]}],[{"v":2,"trail":7,"skis":true,"kit":0,"keys":[[72,2],[84,1],[96,2],[108,0],[120,6],[132,4],[156,0],[180,4],[204,0],[228,2],[240,4],[264,2],[276,1],[288,6],[300,4],[312,2],[324,0],[336,4],[348,6],[360,1],[372,2],[384,0],[396,2],[408,4],[420,6],[432,4],[444,0],[456,2],[468,0],[480,4],[492,6],[504,4],[516,0],[528,2],[540,0],[552,4],[564,6],[576,0],[600,4],[612,2],[624,1],[636,2],[648,4],[672,0],[696,2],[708,5],[720,4],[732,0],[768,4],[792,1],[804,2],[816,1],[828,5],[840,4],[852,0],[864,1],[876,0],[888,5],[900,0],[912,1],[924,5],[936,4],[948,1],[960,0],[972,1],[984,0],[996,5],[1020,0],[1032,1],[1044,0],[1056,1],[1068,5],[1080,4],[1092,1],[1104,2],[1116,5],[1128,4],[1140,1],[1152,0],[1164,4],[1176,5],[1188,4],[1200,0],[1224,4],[1260,0],[1284,6],[1296,4],[1320,2],[1332,0],[1344,6],[1356,4],[1368,2],[1380,4],[1392,2],[1404,4],[1416,6],[1428,0],[1440,2],[1464,6],[1476,4],[1488,2],[1500,0],[1512,2],[1524,0],[1536,6],[1560,0],[1572,2],[1584,0],[1596,2],[1608,4],[1620,2],[1632,0],[1644,2],[1656,1],[1668,2],[1680,0],[1728,4],[1752,1],[1764,2],[1776,1],[1788,5],[1800,4],[1812,0],[1824,1],[1836,0],[1848,5],[1872,1],[1884,0],[1896,1],[1908,4],[1920,1],[1932,5],[1944,0],[1956,1],[1968,5],[1980,4],[1992,1],[2004,0],[2016,5],[2028,4],[2040,5],[2052,0],[2088,5],[2100,6],[2112,4],[2124,0],[2148,4],[2172,1],[2184,2],[2196,1],[2208,4],[2220,5],[2232,4],[2244,0],[2256,1],[2268,0],[2280,5],[2304,2],[2316,1],[2328,0],[2340,5],[2364,0],[2388,5],[2412,2],[2424,1],[2436,0],[2460,1],[2472,5],[2484,6],[2496,1],[2508,2],[2520,1],[2532,6],[2544,5],[2556,2],[2568,1],[2580,2],[2592,4],[2604,0],[2616,2],[2628,4],[2640,2],[2652,0],[2664,4],[2676,6],[2688,0],[2700,2],[2712,0],[2724,6],[2748,4],[2760,0],[2772,2],[2796,0],[2808,6],[2844,0],[2856,2],[2868,0],[2880,2],[2892,6],[2904,4],[2916,6],[2928,0],[2952,2],[2964,4],[2988,0],[3012,4],[3036,1],[3048,0],[3072,5],[3096,0],[3120,1],[3132,4],[3144,5],[3156,0],[3180,1],[3192,4],[3204,0],[3216,1],[3228,6],[3240,5],[3252,0],[3276,1],[3288,2],[3300,5],[3312,4],[3324,0],[3372,5],[3384,6],[3396,1],[3408,2],[3420,1],[3432,2],[3444,5],[3456,6],[3468,1],[3480,0],[3516,4],[3540,0],[3564,1],[3576,2],[3588,5],[3600,6],[3612,1],[3624,2],[3636,1],[3648,0],[3660,4],[3684,0],[3696,1],[3708,2],[3720,1],[3732,4],[3756,0],[3768,1],[3780,2],[3792,1],[3804,4],[3816,1],[3828,2],[3840,5],[3852,0],[3876,1],[3888,6],[3900,5],[3912,0],[3948,1],[3960,6],[3972,5],[3984,0],[4020,1],[4032,6],[4044,5],[4056,0],[4092,5],[4104,4],[4116,0],[4140,1],[4152,2],[4164,5],[4176,4],[4188,0],[4212,4],[4224,0],[4236,1],[4248,6],[4260,5],[4272,2],[4284,1],[4296,2],[4308,5],[4320,6],[4332,1],[4344,2],[4356,1],[4368,2],[4380,5],[4392,6],[4404,0],[4440,4],[4452,0],[4476,4],[4488,6],[4500,1],[4512,2],[4524,1],[4536,2],[4548,4],[4572,2],[4584,1],[4596,2],[4608,4],[4632,2],[4644,1],[4656,2],[4668,4],[4680,6],[4692,1],[4704,2],[4716,0],[4728,4],[4740,6],[4752,1],[4764,2],[4776,0],[4788,6],[4800,5],[4812,2],[4824,0],[4848,4],[4860,6],[4872,4],[4884,0],[4920,6],[4932,4],[4944,0],[4956,2],[4968,4],[4980,6],[4992,0],[5016,2],[5028,4],[5040,6],[5052,0],[5064,2],[5076,0],[5088,2],[5100,4],[5124,2],[5136,1],[5148,2],[5160,1],[5172,4],[5184,0],[5220,5],[5232,0],[5256,1],[5268,0],[5280,1],[5304,4],[5316,5],[5328,0],[5340,1],[5364,0],[5376,5],[5388,1],[5400,0],[5412,1],[5424,0],[5436,5],[5448,4],[5460,0],[5472,1],[5484,2],[5496,1],[5508,2],[5520,1],[5532,6],[5544,0],[5580,4],[5592,2],[5604,0],[5616,4],[5628,2],[5640,0],[5652,2],[5664,0],[5676,6],[5688,2],[5700,0],[5712,2],[5724,6],[5748,0],[5760,2],[5772,0],[5784,2],[5808,6],[5832,1],[5844,2],[5856,0],[5868,2],[5892,6],[5904,4],[5916,0],[5928,2],[5940,0],[5964,6],[5976,4],[5988,0],[6012,4],[6024,0],[6048,5],[6060,4],[6072,0],[6084,1],[6096,0],[6108,1],[6120,4],[6132,5],[6144,0],[6156,1],[6168,0],[6180,1],[6216,4],[6228,1],[6252,4],[6264,1],[6276,0],[6288,1],[6300,0],[6312,1],[6336,4],[6348,0],[6360,2],[6372,1],[6396,0],[6420,5],[6432,2],[6444,0],[6468,4],[6480,0],[6504,6],[6516,0],[6528,2],[6540,0],[6552,6],[6564,0],[6576,2],[6588,0],[6600,6],[6612,2],[6624,0],[6636,2],[6648,0],[6660,2],[6672,6],[6684,4],[6696,0],[6708,2],[6720,0],[6732,2],[6744,0],[6756,4],[6768,6],[6780,1],[6792,0],[6804,2],[6816,5],[6828,4],[6840,0],[6876,4],[6888,5],[6900,0],[6924,1],[6936,4],[6948,5],[6960,0],[6972,1],[6984,0],[6996,5],[7008,4],[7020,1],[7032,0],[7044,1],[7068,4],[7080,5],[7092,1],[7104,0],[7116,1],[7128,0],[7140,5],[7152,1],[7164,0],[7176,5],[7188,0],[7200,1],[7212,4],[7224,1],[7236,0],[7248,5],[7260,0],[7284,1],[7296,6],[7308,5],[7320,2],[7332,0],[7356,4],[7380,0],[7416,4],[7440,0],[7476,6],[7488,5],[7500,0],[7512,2],[7524,1],[7536,6],[7548,5],[7560,2],[7572,1],[7584,2],[7596,4],[7620,0],[7656,4],[7668,6],[7680,1],[7692,2],[7704,1],[7716,6],[7728,0],[7752,4],[7764,0],[7788,4],[7800,2],[7812,1],[7824,2],[7836,4],[7860,0],[7908,6],[7920,1],[7932,2],[7944,5],[7956,2],[7968,1],[7980,2],[7992,4],[8016,0],[8052,2],[8064,1],[8076,6],[8088,0],[8124,4],[8136,0],[8172,4],[8184,0],[8220,4],[8232,0],[8280,4],[8292,0],[8328,1],[8340,6],[8352,0],[8364,1],[8376,2],[8388,5],[8400,6],[8412,1],[8424,2],[8436,1],[8448,0],[8472,4],[8496,1],[8508,2],[8520,1],[8532,2],[8544,1],[8556,4],[8580,1],[8592,2],[8604,1],[8616,0],[8640,4],[8652,1],[8664,2],[8676,5],[8688,0],[8724,5],[8736,6],[8748,0],[8784,1],[8796,6],[8808,5],[8820,2],[8832,1],[8844,2],[8856,5],[8868,0],[8904,6],[8916,5],[8928,2],[8940,0],[8964,2],[8976,0],[8988,6],[9000,0],[9024,2],[9036,0],[9048,2],[9060,4],[9072,2],[9084,0],[9096,2],[9108,0],[9120,2],[9132,4],[9144,2],[9156,0],[9168,2],[9180,0],[9192,2],[9216,4],[9228,0],[9240,2],[9252,0],[9264,6],[9276,0],[9288,2],[9300,0],[9312,6],[9324,0],[9336,2],[9348,0],[9360,6],[9372,0],[9384,2],[9396,0],[9408,6],[9420,4],[9432,2],[9444,1],[9456,2],[9468,0],[9480,6],[9492,4],[9504,0],[9540,2],[9552,5],[9564,4],[9576,0],[9612,4],[9624,5],[9636,0],[9672,5],[9684,4],[9708,1],[9720,0],[9744,1],[9756,4],[9768,1],[9780,0],[9792,4],[9804,1],[9816,0],[9828,1],[9840,4],[9864,1],[9876,0],[9900,1],[9912,0],[9924,1],[9936,4],[9948,5],[9960,2],[9972,1],[9984,2],[9996,1],[10008,0],[10020,1],[10032,4],[10044,0],[10068,1],[10080,0],[10092,4],[10116,0],[10152,1],[10164,2],[10176,1],[10188,6],[10200,1],[10212,2],[10224,1],[10236,6],[10248,0],[10284,4],[10308,2],[10320,1],[10332,2],[10344,0],[10380,4],[10392,2],[10404,1],[10416,2],[10428,0],[10440,4],[10452,2],[10464,0],[10500,6],[10512,0],[10536,2],[10548,0],[10572,2],[10584,4],[10596,0],[10620,2],[10632,0],[10644,4],[10656,2],[10668,0],[10692,2],[10704,0],[10728,6],[10740,0],[10776,2],[10788,5],[10800,2],[10812,0],[10860,2],[10872,0],[10920,2],[10932,0],[11016,2],[11028,1],[11040,0],[11100,1],[11112,0],[11160,1],[11172,0],[11208,1],[11220,0],[11256,1025],[11268,1024],[11292,1025],[11304,1024],[11316,0],[11340,1],[11352,0],[11388,1],[11400,2],[11412,1],[11424,2],[11436,0],[11580,2],[11592,0],[11640,2],[11652,0],[11700,2],[11712,0],[11748,2],[11760,0],[11784,2],[11796,0],[11820,2],[11832,0],[11856,2],[11868,0],[11892,2],[11904,0],[11928,2],[11940,0],[11964,2],[11976,0],[12000,2],[12012,0],[12048,2],[12060,0],[12096,2],[12108,0],[12144,2],[12156,0],[12192,2],[12204,0],[12252,4],[12264,0],[12360,4],[12372,0],[12444,1],[12456,4],[12468,0],[12516,1],[12528,0],[12552,4],[12564,1],[12576,0],[12600,1],[12612,0],[12636,1],[12648,4],[12660,0],[12672,1],[12684,0],[12708,1],[12720,0],[12732,1],[12744,0],[12768,1],[12780,0],[12792,5],[12804,0],[12816,1],[12828,0],[12852,1],[12864,0],[12876,1],[12888,0],[12900,1],[12912,0],[12936,1],[12948,0],[12972,1],[12984,0],[13008,1],[13020,0],[13044,1],[13056,0],[13080,1],[13092,0],[13140,1],[13152,0],[13212,1],[13224,2],[13236,1],[13248,6],[13260,0],[13296,1],[13308,2],[13320,0],[13440,2],[13452,0],[13488,2],[13500,0],[13536,2],[13548,0],[13572,2],[13584,0],[13596,2],[13608,0],[13632,2],[13644,0],[13668,2],[13680,0],[13704,2],[13716,0],[13740,2],[13752,0],[13776,2],[13788,0],[13812,2],[13824,0],[13836,2],[13848,0],[13872,2],[13884,0],[13908,2],[13920,0],[13944,2],[13956,0],[14004,2],[14016,0],[14064,2],[14076,0],[14148,2],[14160,0],[14280,1],[14292,0],[14376,1],[14388,0],[14448,1],[14460,0],[14508,1],[14520,0],[14544,1],[14556,0],[14580,1],[14592,0],[14604,4],[14616,0],[14628,1],[14640,0],[14664,1],[14676,4],[14688,0],[14700,1],[14712,0],[14736,5],[14748,0],[14772,1],[14784,0],[14796,4],[14808,1],[14820,0],[14844,1],[14856,4],[14868,0],[14880,1],[14892,0],[14904,4],[14916,1],[14928,0],[14952,5],[14964,0],[15000,1],[15012,4],[15024,0],[15060,5],[15072,0],[15108,1],[15120,4],[15132,0],[15168,4],[15180,0],[15228,5],[15240,0],[15288,4],[15300,0],[15348,4],[15360,0],[15384,2],[15396,0],[15420,4],[15432,0],[15468,2],[15480,0],[15504,4],[15516,2],[15528,0],[15552,2],[15564,0],[15588,2],[15600,0],[15612,2],[15624,4],[15636,0],[15648,2],[15660,0],[15684,2],[15696,0],[15708,2],[15720,0],[15744,2],[15756,0],[15768,2],[15780,0],[15792,2],[15804,0],[15828,2],[15840,0],[15864,2],[15876,0],[15900,2],[15912,0],[15936,2],[15948,0],[15984,2],[15996,0],[16020,2],[16032,0],[16068,2],[16080,0],[16140,2],[16152,1],[16164,0],[16320,1],[16332,0],[16368,1],[16380,0],[16404,1],[16416,0],[16428,1],[16440,0],[16452,1],[16464,0],[16488,1],[16500,0],[16512,1],[16536,0],[16548,1],[16560,0],[16572,1],[16584,0],[16596,1],[16608,0],[16620,1],[16644,0],[16656,1],[16668,0],[16680,1],[16704,0],[16716,5],[16728,0],[16740,1],[16752,0],[16764,1],[16776,0],[16788,1],[16800,0],[16812,1],[16824,0],[16836,1],[16848,0],[16860,5],[16872,1],[16884,0],[16896,1],[16908,0],[16920,1],[16932,0],[16944,1],[16956,4],[16968,0],[16980,1],[16992,0],[17004,1],[17016,0],[17028,4],[17040,1],[17052,0],[17064,1],[17076,0],[17088,5],[17100,0],[17112,1],[17124,0],[17136,1],[17148,4],[17160,5],[17172,0],[17184,1],[17196,0],[17208,1],[17220,0],[17232,1],[17244,0],[17256,5],[17268,0],[17292,1],[17304,4],[17316,1],[17328,0],[17352,1],[17364,4],[17388,0],[17424,1],[17436,2],[17448,0],[17460,4],[17472,0],[17508,4],[17520,0],[17532,2],[17544,0],[17568,2],[17580,4],[17592,2],[17604,0],[17628,2],[17640,4],[17652,2],[17664,0],[17688,2],[17700,4],[17712,0],[17724,2],[17736,0],[17748,2],[17760,4],[17772,0],[17796,2],[17808,0],[17820,4],[17832,2],[17844,0],[17892,4],[17904,0],[17976,4],[17988,0],[18012,1],[18024,0],[18108,1],[18120,4],[18132,0],[18180,1],[18192,0],[18240,1],[18252,0],[18300,1],[18312,0],[18348,1],[18360,0],[18408,1],[18420,0],[18456,1],[18468,0],[18516,1],[18528,0],[18576,1],[18588,0],[18636,1],[18648,0],[18720,1],[18732,0],[18816,1],[18828,2],[18840,1],[18852,1024],[18864,0],[18876,1024],[18888,0],[18924,1024],[18936,0],[18948,1024],[18960,0],[18996,1024],[19008,0],[19044,1024],[19056,2],[19068,0],[19080,1024],[19104,2],[19116,0],[19140,1026],[19152,0],[19164,1024],[19176,2],[19188,1024],[19200,1026],[19212,0],[19224,1024],[19236,1026],[19248,0],[19260,1026],[19272,0],[19284,1026],[19296,1024],[19308,0],[19320,1026],[19332,0],[19344,1026],[19356,1024],[19380,2],[19392,0],[19404,1026],[19416,1024],[19428,2],[19440,1024],[19452,1026],[19464,1024],[19476,1026],[19488,1024],[19500,2],[19512,1024],[19524,1026],[19536,0],[19548,1024],[19560,1026],[19572,0],[19584,1026],[19596,1024],[19608,0],[19620,1026],[19632,1024],[19644,0],[19656,2],[19668,1024],[19680,1026],[19692,0],[19704,1024],[19716,2],[19728,1024],[19740,2],[19752,1024],[19776,0],[19788,2],[19800,0],[19836,2],[19848,0],[19872,2],[19884,0],[19908,2],[19920,0],[19944,2],[19956,0],[19968,2],[19980,1024],[19992,0],[20004,2],[20016,0],[20040,2],[20052,0],[20076,2],[20088,0],[20124,2],[20136,0],[20184,2],[20196,1],[20208,2],[20220,1],[20232,2],[20244,0],[20400,1],[20412,0],[20436,1],[20448,0],[20472,1],[20484,0],[20508,1],[20520,0],[20544,1],[20556,0],[20568,1],[20580,0],[20604,1],[20616,0],[20628,1],[20640,0],[20664,1025],[20676,0],[20700,1],[20712,1024],[20724,0],[20736,1],[20748,0],[20760,1024],[20772,1],[20784,0],[20808,1],[20820,0],[20856,1],[20868,1024],[20880,0],[20904,1],[20916,0],[20940,1024],[20952,0],[20964,1],[20976,2],[20988,1],[21000,2],[21012,1],[21024,2],[21036,1],[21048,2],[21060,1],[21072,0],[21240,2],[21252,1],[21264,2],[21276,0],[21324,2],[21336,0],[21360,2],[21372,0],[21396,2],[21408,0],[21432,2],[21444,0],[21468,2],[21480,0],[21504,2],[21516,0],[21540,2],[21552,0],[21576,2],[21588,1024],[21600,0],[21612,2],[21624,0],[21636,1026],[21648,0],[21672,1026],[21684,0],[21696,2],[21708,1024],[21720,1026],[21732,0],[21756,2],[21768,0],[21780,1024],[21792,2],[21804,0],[21828,1026],[21840,0],[21876,2],[21888,1024],[21900,0],[21912,2],[21924,1024],[21936,0],[21960,1026],[21972,0],[22008,2],[22020,1],[22032,2],[22044,1],[22056,2],[22068,1],[22080,2],[22092,1],[22104,0],[22236,1],[22248,2],[22260,1],[22272,0],[22332,1],[22344,0],[22404,1],[22416,0],[22476,1],[22488,0],[22524,1],[22536,0],[22584,1],[22596,0],[22632,1],[22644,0],[22668,1],[22680,0],[22716,1],[22728,0],[22764,1],[22776,0],[22800,1],[22812,0],[22848,1],[22860,0],[22896,1],[22908,0],[22932,1],[22944,0],[22980,1],[22992,0],[23040,1],[23052,0],[23088,1],[23100,0],[23160,1],[23172,0],[23268,1],[23280,2],[23292,1],[23304,2],[23316,1],[23328,0],[23496,2],[23508,1],[23520,2],[23532,0],[23628,2],[23640,1],[23652,2],[23664,0],[23712,2],[23724,0],[23760,2],[23772,0],[23808,2],[23820,0],[23844,2],[23856,0],[23880,2],[23892,0],[23928,2],[23940,0],[23976,2],[23988,0],[24036,2],[24048,1],[24060,2],[24072,0],[24132,2],[24144,0],[24204,2],[24216,1],[24228,2],[24240,0],[24456,1],[24468,0],[24516,1],[24528,0],[24564,1],[24576,0],[24600,1],[24612,0],[24624,1],[24636,0],[24660,1],[24672,0],[24684,1],[24696,0],[24720,1],[24732,0],[24744,1],[24756,0],[24768,1],[24780,0],[24792,1],[24804,0],[24828,1],[24840,0],[24852,1],[24864,0],[24876,1],[24888,0],[24900,1],[24912,0],[24924,1],[24936,0],[24960,1],[24972,0],[24984,1],[24996,0],[25008,1],[25020,0],[25032,1],[25044,0],[25056,1],[25068,0],[25080,1],[25092,0],[25104,1],[25116,0],[25128,1],[25140,0],[25164,1],[25176,0],[25188,1],[25200,0],[25224,1],[25236,0],[25272,1],[25284,0],[25320,1],[25332,0],[25428,1],[25440,2],[25452,4],[25464,0],[25524,2],[25536,0],[25560,2],[25572,0],[25596,6],[25608,0],[25620,2],[25632,0],[25644,2],[25656,0],[25668,2],[25680,0],[25692,2],[25704,0],[25716,2],[25740,0],[25752,2],[25764,0],[25776,2],[25788,0],[25800,2],[25812,0],[25824,2],[25848,0],[25860,2],[25872,0],[25884,2],[25896,0],[25908,2],[25932,0],[25956,2],[25968,0],[25980,2],[25992,0],[26004,2],[26016,0],[26040,2],[26052,0],[26076,2],[26088,0],[26112,6],[26124,0],[26208,4],[26220,0],[26232,1],[26244,0],[26280,4],[26292,0],[26364,5],[26376,0],[26448,1],[26460,0],[26472,4],[26484,0],[26544,1],[26556,0],[26604,1],[26616,4],[26628,0],[26688,1],[26700,0],[26760,1],[26772,2],[26784,1],[26796,0],[26868,1],[26880,0],[27048,1],[27060,2],[27072,0],[27216,2],[27228,0],[27276,2],[27288,0],[27312,2],[27324,0],[27360,2],[27372,0],[27396,2],[27408,0],[27432,2],[27444,0],[27468,2],[27480,0],[27492,2],[27504,0],[27528,2],[27540,0],[27564,2],[27576,0],[27588,2],[27600,0],[27624,2],[27636,0],[27660,2],[27672,0],[27696,2],[27708,0],[27720,2],[27732,0],[27756,2],[27768,0],[27792,2],[27804,0],[27840,2],[27852,0],[27948,1],[27960,0],[27996,1],[28008,0],[28020,1],[28032,0],[28044,1],[28056,0],[28068,1],[28080,0],[28092,1],[28104,0],[28116,5],[28128,1],[28140,0],[28152,1],[28176,0],[28188,1],[28200,0],[28212,1],[28236,0],[28248,1],[28272,0],[28284,1],[28296,0],[28308,1],[28332,0],[28344,1],[28356,0],[28368,1],[28380,0],[28404,1],[28416,0],[28428,1],[28440,0],[28452,1],[28464,0],[28488,1],[28500,0],[28512,1],[28524,0],[28536,1],[28548,0],[28572,1],[28584,0],[28596,1],[28608,0],[28620,1],[28632,0],[28656,1],[28668,0],[28692,1],[28704,0],[28728,1],[28740,0],[28752,1],[28764,0],[28788,1],[28800,0],[28824,1],[28836,1024],[28860,1],[28872,1024],[28896,1],[28908,0],[28920,1024],[28932,0],[28944,1],[28956,1024],[28980,0],[28992,1],[29004,1024],[29028,0],[29064,1],[29076,1026],[29088,1],[29100,1026],[29112,1],[29124,1024],[29136,0],[29160,1024],[29172,0],[29184,1024],[29196,0],[29220,1026],[29232,0],[29244,1024],[29256,0],[29280,1024],[29292,0],[29316,2],[29328,1024],[29352,0],[29364,2],[29376,0],[29388,1024],[29400,0],[29412,1026],[29424,0],[29448,1026],[29460,1024],[29472,0],[29484,2],[29496,1024],[29520,2],[29532,0],[29544,2],[29556,1024],[29568,1026],[29580,1024],[29592,2],[29604,1024],[29616,1026],[29628,1024],[29640,2],[29652,1024],[29664,1026],[29676,0],[29688,1026],[29700,1024],[29712,0],[29724,1026],[29736,1024],[29748,2],[29760,1024],[29772,0],[29784,1026],[29796,1024],[29808,1026],[29820,0],[29832,1026],[29844,1024],[29856,1026],[29868,1024],[29880,0],[29892,2],[29904,1024],[29928,2],[29940,0],[29952,1024],[29964,0],[29976,1024],[29988,2],[30000,0],[30012,1024],[30036,2],[30048,0],[30060,1024],[30072,0],[30096,1024],[30108,0],[30120,2],[30132,1025],[30144,2],[30156,1025],[30168,0],[30192,1024],[30204,0],[30276,1024],[30288,0],[30300,1],[30312,1024],[30324,0],[30336,1024],[30348,0],[30372,1025],[30384,0],[30408,1024],[30420,0],[30432,1],[30444,1024],[30456,0],[30468,1024],[30480,1],[30492,0],[30504,1024],[30528,1],[30540,0],[30564,1025],[30576,1024],[30588,0],[30612,1],[30624,1024],[30636,0],[30648,1025],[30660,1024],[30672,0],[30696,1025],[30708,0],[30720,1024],[30732,1],[30744,1024],[30768,0],[30780,1],[30792,1024],[30816,1],[30828,0],[30852,1024],[30864,1],[30876,1024],[30900,1],[30912,0],[30936,1024],[30948,1],[30960,1024],[30972,0],[30984,1024],[30996,1],[31008,1024],[31032,1],[31044,0],[31080,1],[31092,1024],[31104,0],[31116,1024],[31128,1],[31140,0],[31164,1025],[31176,0],[31212,1],[31224,0],[31236,1024],[31248,0],[31380,2],[31392,0],[31428,2],[31440,0],[31464,2],[31476,0],[31488,2],[31500,0],[31524,2],[31536,0],[31548,2],[31560,0],[31572,2],[31584,0],[31596,2],[31608,0],[31620,2],[31632,0],[31656,2],[31668,0],[31680,2],[31692,1024],[31704,2],[31716,0],[31740,2],[31752,0],[31776,2],[31788,0],[31824,2],[31836,0],[31884,2],[31896,0],[31944,2],[31956,0],[31992,2],[32004,0],[32052,2],[32064,0],[32100,2],[32112,0],[32184,2],[32196,0],[32292,2],[32304,1],[32316,2],[32328,0],[32628,1],[32640,0],[32688,1],[32700,0],[32736,1],[32748,0],[32772,1],[32784,0],[32820,1],[32832,0],[32856,1],[32868,0],[32892,1],[32904,0],[32928,1],[32940,0],[32964,1],[32976,0],[33000,1025],[33012,0],[33036,1],[33048,0],[33060,1],[33072,1024],[33084,0],[33096,1],[33108,0],[33120,1],[33132,1024],[33144,0],[33156,1],[33168,1024],[33180,1],[33192,1024],[33204,0],[33216,1],[33228,0],[33240,1024],[33252,1],[33264,0],[33276,1024],[33288,1],[33300,0],[33324,1],[33336,1024],[33348,0],[33372,1],[33384,0],[33432,1],[33444,1026],[33456,1],[33468,0],[33600,1],[33612,2],[33624,0],[33720,2],[33732,0],[33768,2],[33780,0],[33792,2],[33804,0],[33828,2],[33840,0],[33852,2],[33864,0],[33876,2],[33888,0],[33900,2],[33912,0],[33924,1026],[33936,0],[33948,2],[33960,0],[33972,1026],[33984,0],[33996,1026],[34008,0],[34020,1026],[34032,2],[34044,1024],[34056,1026],[34068,1024],[34080,2],[34104,1024],[34116,1026],[34128,0],[34140,1026],[34152,1024],[34164,2],[34176,1024],[34188,1026],[34200,0],[34212,1026],[34224,1024],[34236,2],[34248,1024],[34260,1026],[34272,1024],[34284,2],[34296,0],[34308,1024],[34320,2],[34332,1024],[34356,2],[34368,0],[34392,2],[34404,0],[34416,1024],[34428,0],[34440,2],[34452,1024],[34464,0],[34488,1024],[34500,0],[34596,1],[34608,0],[34668,1],[34680,0],[34740,1],[34752,0],[34812,1],[34824,0],[34860,1],[34872,0],[34908,1],[34920,0],[34956,1],[34968,0],[35004,1],[35016,0],[35052,1],[35064,0],[35100,1],[35112,0],[35136,1],[35148,0],[35184,1],[35196,0],[35232,1],[35244,0],[35292,1],[35304,0],[35352,1],[35364,2],[35376,1],[35388,0],[35448,1],[35460,2],[35472,1],[35484,2],[35496,0],[35508,1],[35520,2],[35532,0],[35568,1],[35580,2],[35592,0],[35700,2],[35712,0],[35760,2],[35772,0],[35808,2],[35820,0],[35844,2],[35856,0],[35880,6],[35892,0],[35904,2],[35916,0],[35940,2],[35952,0],[35964,2],[35976,0],[36000,2],[36012,0],[36024,2],[36036,0],[36060,2],[36072,0],[36096,2],[36108,0],[36132,2],[36144,0],[36168,2],[36180,0],[36216,2],[36228,0],[36252,2],[36264,0],[36312,2],[36324,4],[36336,0],[36420,2],[36432,1],[36444,0],[36480,4],[36492,0],[36588,1],[36600,0],[36648,1],[36660,0],[36672,4],[36684,0],[36708,1],[36720,0],[36756,1],[36768,0],[36792,1],[36804,0],[36828,1],[36840,0],[36864,1],[36876,0],[36900,1],[36912,0],[36936,1],[36948,0],[36972,1],[36984,0],[37008,1],[37020,0],[37032,1],[37044,0],[37068,1],[37080,0],[37104,1],[37116,0],[37140,1],[37152,0],[37176,1],[37188,0],[37212,1],[37224,0],[37260,1],[37272,0],[37320,1],[37332,0],[37416,1],[37428,2],[37440,0],[37476,1],[37488,2],[37500,0],[37608,2],[37620,0],[37656,2],[37668,0],[37692,2],[37704,0],[37728,2],[37740,0],[37752,2],[37764,0],[37788,2],[37800,0],[37812,2],[37824,0],[37836,2],[37848,0],[37860,2],[37872,0],[37884,2],[37896,0],[37908,2],[37920,0],[37932,2],[37944,0],[37956,2],[37968,0],[37980,2],[37992,0],[38004,2],[38016,0],[38040,2],[38052,0],[38064,2],[38076,0],[38088,2],[38100,0],[38124,2],[38136,0],[38148,2],[38160,0],[38184,2],[38196,0],[38232,2],[38244,0],[38292,2],[38304,0],[38448,1],[38460,0],[38472,4],[38484,0],[38520,1],[38532,0],[38556,4],[38568,1],[38580,0],[38604,1],[38616,0],[38640,5],[38652,0],[38664,1],[38676,0],[38700,1],[38712,4],[38724,1],[38736,0],[38748,1],[38760,0],[38772,1],[38784,0],[38796,5],[38808,0],[38820,1],[38844,0],[38856,1],[38868,5],[38880,1],[38892,0],[38904,1],[38964,0],[38976,5],[38988,1],[39036,0],[39048,1],[39096,4],[39108,1],[39132,0],[39144,1],[39168,0],[39180,5],[39192,1],[39204,0],[39216,1],[39228,0],[39240,1],[39252,0],[39264,5],[39276,0],[39288,1],[39300,0],[39324,5],[39336,0],[39372,1],[39384,4],[39396,0],[39432,4],[39444,0],[39456,1],[39468,0],[39480,4],[39492,0],[39528,4],[39540,0],[39576,6],[39588,0],[39624,4],[39636,0],[39672,6],[39684,0],[39732,2],[39744,4],[39756,0],[39792,2],[39804,4],[39816,0],[39840,2],[39852,0],[39876,6],[39888,0],[39912,2],[39924,0],[39948,2],[39960,4],[39972,0],[39996,2],[40008,0],[40032,6],[40044,0],[40080,2],[40092,4],[40104,0],[40152,2],[40164,4],[40176,0],[40212,2],[40224,0],[40236,4],[40248,0],[40296,4],[40308,2],[40320,0],[40368,4],[40380,0],[40428,5],[40440,0],[40476,1],[40488,0],[40500,4],[40512,0],[40524,1],[40536,0],[40572,5],[40584,0],[40608,1],[40620,0],[40632,1],[40644,0],[40656,4],[40668,1],[40680,0],[40704,1],[40716,0],[40740,1],[40752,0],[40776,1],[40788,0],[40812,1],[40824,0],[40848,1],[40860,0],[40884,1],[40896,0],[40920,1],[40932,0],[40956,1],[40968,0],[41004,1],[41016,2],[41028,0],[41100,6],[41112,0],[41124,2],[41136,0],[41148,2],[41160,0],[41184,2],[41196,0],[41208,2],[41220,0],[41232,2],[41244,0],[41256,2],[41280,0],[41292,2],[41304,0],[41328,2],[41340,0],[41352,6],[41364,2],[41376,0],[41388,2],[41400,0],[41412,2],[41424,0],[41436,2],[41448,4],[41460,2],[41472,0],[41484,2],[41496,0],[41508,2],[41520,6],[41532,2],[41544,0],[41556,2],[41592,0],[41604,2],[41616,6],[41628,2],[41652,0],[41664,2],[41736,0],[41748,6],[41760,2],[41784,0],[41796,2],[41832,0],[41844,2],[41868,6],[41880,0],[41892,2],[41904,0],[41916,2],[41928,0],[41940,2],[41952,4],[41964,2],[41976,0],[42012,6],[42024,1],[42036,0],[42060,6],[42072,4],[42084,5],[42096,4],[42216,1024],[42228,1025],[42240,1026],[42252,5],[42264,4],[42276,1024],[42300,4],[42324,1024],[42336,1025],[42348,1026],[42360,5],[42372,4],[42396,1024],[42432,5],[42444,6],[42456,1025],[42468,1026],[42480,1025],[42492,4],[42504,1024],[42516,5],[42528,1026],[42540,1025],[42552,4],[42564,1024],[42588,5],[42600,4],[42612,1024],[42636,1025],[42648,6],[42660,5],[42672,1026],[42684,1025],[42696,1024],[42720,5],[42732,4],[42744,1024],[42768,5],[42780,1024],[42816,1025],[42828,5],[42840,6],[42852,1025],[42864,1026],[42876,1025],[42888,4],[42900,5],[42912,1026],[42924,1025],[42936,1024],[42948,4],[42960,1025],[42972,1024],[42984,4],[42996,1025],[43008,1024],[43020,1025],[43032,4],[43056,1025],[43068,1026],[43080,1025],[43092,4],[43104,5],[43116,1024],[43140,1025],[43152,4],[43164,5],[43176,1024],[43200,1025],[43212,4],[43224,5],[43236,1024],[43260,1025],[43272,4],[43284,5],[43296,1026],[43308,1025],[43320,1024],[43332,5],[43344,4],[43356,1024],[43368,1025],[43380,1024],[43392,5],[43404,6],[43416,1025],[43428,1024],[43452,5],[43464,4],[43476,1024],[43488,1025],[43500,1024],[43512,5],[43524,6],[43536,1025],[43548,1024],[43560,4],[43572,1025],[43584,1024],[43608,1025],[43620,1024],[43632,1025],[43644,1024],[43668,1025],[43680,0],[43704,1],[43716,0],[43740,4],[43764,1],[43776,0],[43824,4],[43848,0],[43872,2],[43884,0],[43896,4],[43908,2],[43920,0],[43932,4],[43944,2],[43956,0],[43968,2],[43980,4],[43992,6],[44004,0],[44016,2],[44028,0],[44040,2],[44064,4],[44076,6],[44088,2],[44100,0],[44112,2],[44136,0],[44148,6],[44160,2],[44184,0],[44196,6],[44220,0],[44232,2],[44256,0],[44268,2],[44280,6],[44292,4],[44304,2],[44328,0],[44340,2],[44364,4],[44376,2],[44400,0],[44412,6],[44424,0],[44436,2],[44448,0],[44460,6],[44472,0],[44484,2],[44496,0],[44508,6],[44520,0],[44532,2],[44544,0],[44556,4],[44568,2],[44580,0],[44604,6],[44616,0],[44664,4],[44688,0],[44748,4],[44760,1],[44772,0],[44796,4],[44808,0],[44820,1],[44832,0],[44856,4],[44868,0],[44880,1],[44892,0],[44916,1],[44928,0],[44952,4],[44964,1],[44976,0],[45000,1],[45012,0],[45048,1],[45060,0],[45084,1],[45096,0],[45132,1],[45144,0],[45168,1],[45180,0],[45216,1],[45228,0],[45252,1],[45264,0],[45300,1],[45312,0],[45348,1],[45360,0],[45396,1],[45408,0],[45444,1],[45456,0],[45504,1],[45516,0],[45600,1],[45612,0],[45780,2],[45792,0],[45852,2],[45864,0],[45888,2],[45900,0],[45924,2],[45936,0],[45960,2],[45972,0],[45996,2],[46008,0],[46020,2],[46032,0],[46056,2],[46068,0],[46080,2],[46092,0],[46116,2],[46128,0],[46140,2],[46152,0],[46176,2],[46188,0],[46200,2],[46212,1024],[46224,0],[46236,2],[46248,1024],[46260,0],[46272,2],[46284,1024],[46296,0],[46308,2],[46320,1024],[46332,0],[46344,2],[46356,0],[46392,2],[46404,0],[46440,2],[46452,0],[46500,2],[46512,0],[46632,4],[46644,1],[46656,0],[46680,4],[46692,1],[46704,0],[46728,5],[46740,4],[46752,0],[46764,1],[46776,0],[46800,1],[46812,0],[46824,5],[46836,0],[46848,1],[46860,0],[46872,5],[46884,1],[46896,0],[46908,1],[46932,4],[46944,1],[46968,0],[46980,1],[46992,5],[47004,0],[47016,1],[47028,0],[47040,1],[47052,5],[47064,0],[47076,1],[47100,0],[47112,1],[47124,5],[47136,0],[47148,1],[47160,0],[47172,1],[47184,5],[47196,0],[47208,1],[47220,0],[47232,1],[47244,0],[47256,5],[47268,1],[47280,0],[47304,1],[47316,0],[47328,5],[47340,0],[47352,1],[47364,0],[47388,1],[47400,0],[47412,4],[47424,1],[47436,0],[47460,1],[47472,0],[47508,4],[47520,1],[47532,0],[47592,1],[47604,2],[47616,4],[47628,0],[47652,1],[47664,2],[47676,0],[47748,4],[47760,0],[47784,2],[47796,0],[47844,2],[47856,0],[47892,2],[47904,4],[47916,0],[47940,2],[47952,0],[47976,2],[47988,0],[48012,2],[48024,0],[48060,2],[48072,0],[48108,6],[48120,0],[48144,2],[48156,0],[48192,2],[48204,0],[48228,2],[48240,0],[48252,4],[48264,2],[48276,0],[48300,2],[48312,0],[48348,4],[48360,2],[48372,0],[48408,4],[48420,0],[48456,6],[48468,0],[48516,4],[48540,0],[48612,4],[48636,0],[48660,2],[48672,0],[48708,4],[48732,0],[48744,2],[48756,0],[48792,4],[48804,0],[48840,6],[48852,4],[48864,0],[48936,4],[48960,0],[48972,1],[48984,0],[49032,4],[49056,0],[49116,4]]},{"v":2,"trail":7,"skis":false,"kit":0,"keys":[[60,2],[72,1],[84,2],[96,0],[108,2],[120,4],[156,0],[168,2],[180,5],[192,6],[204,5],[216,2],[228,1],[240,2],[252,0],[264,6],[276,4],[288,0],[300,2],[312,1],[324,6],[348,5],[360,2],[372,0],[384,2],[396,0],[408,6],[420,4],[432,6],[444,1],[456,2],[468,4],[480,6],[492,1],[504,2],[516,4],[528,6],[540,0],[564,6],[576,4],[588,0],[600,2],[612,1],[624,6],[636,4],[648,0],[660,2],[672,1],[684,2],[696,4],[720,0],[732,2],[744,1],[756,6],[768,5],[780,0],[816,5],[828,6],[840,1],[852,0],[864,1],[876,4],[888,5],[900,0],[912,1],[924,2],[936,1],[948,5],[972,0],[984,1],[996,0],[1008,5],[1020,1],[1032,0],[1044,5],[1056,1],[1068,2],[1080,5],[1104,0],[1116,1],[1128,0],[1140,5],[1164,6],[1176,1],[1188,2],[1200,1],[1212,4],[1224,5],[1236,6],[1248,1],[1260,2],[1272,5],[1284,6],[1296,5],[1308,2],[1320,0],[1332,4],[1344,6],[1356,4],[1368,2],[1380,1],[1392,6],[1428,1],[1440,2],[1452,6],[1476,1],[1488,2],[1512,6],[1524,4],[1536,2],[1548,0],[1560,2],[1584,4],[1596,6],[1608,0],[1620,2],[1632,0],[1644,2],[1656,4],[1668,2],[1680,1],[1692,2],[1716,1],[1728,6],[1740,5],[1752,0],[1788,5],[1800,4],[1812,1],[1824,2],[1836,1],[1848,5],[1872,0],[1884,1],[1896,0],[1908,5],[1920,1],[1932,4],[1944,1],[1968,0],[1980,5],[2016,2],[2028,1],[2040,0],[2052,5],[2076,6],[2088,1],[2100,2],[2112,5],[2124,6],[2136,5],[2148,2],[2160,0],[2184,4],[2208,5],[2220,2],[2232,1],[2244,0],[2256,5],[2268,6],[2280,1],[2304,6],[2316,5],[2328,1],[2340,2],[2352,1],[2364,5],[2388,2],[2400,1],[2412,4],[2424,1],[2436,4],[2448,1],[2460,0],[2472,1],[2484,4],[2496,5],[2508,2],[2520,1],[2532,0],[2544,1],[2556,6],[2568,5],[2580,2],[2592,1],[2604,6],[2616,1],[2628,2],[2640,1],[2652,6],[2664,4],[2676,2],[2688,1],[2700,2],[2724,5],[2736,6],[2760,1],[2772,2],[2796,4],[2808,6],[2820,2],[2832,1],[2844,2],[2856,6],[2880,2],[2892,1],[2904,6],[2928,0],[2940,2],[2964,4],[2976,6],[3000,1],[3012,2],[3024,0],[3036,6],[3060,1],[3072,2],[3084,0],[3096,6],[3120,1],[3132,2],[3144,0],[3156,6],[3168,4],[3180,2],[3192,1],[3204,2],[3216,6],[3240,0],[3252,2],[3264,0],[3276,2],[3288,6],[3312,0],[3324,2],[3348,0],[3360,6],[3384,0],[3396,2],[3408,0],[3420,2],[3432,4],[3444,2],[3456,1],[3468,6],[3480,0],[3492,2],[3504,5],[3516,0],[3540,4],[3552,0],[3576,4],[3588,1],[3600,2],[3612,5],[3624,2],[3636,1],[3648,4],[3660,0],[3684,1],[3696,6],[3708,5],[3720,2],[3732,1],[3744,2],[3756,1],[3768,0],[3780,4],[3792,5],[3804,2],[3816,1],[3828,2],[3840,1],[3852,4],[3864,1],[3876,2],[3888,5],[3900,0],[3912,1],[3924,6],[3936,1],[3948,0],[3960,5],[3972,2],[3984,1],[3996,4],[4020,1],[4032,2],[4044,1],[4056,4],[4080,1],[4092,2],[4104,1],[4116,6],[4128,5],[4140,0],[4152,1],[4164,2],[4176,5],[4188,4],[4200,0],[4212,1],[4224,6],[4236,5],[4248,0],[4272,1],[4284,6],[4296,5],[4308,4],[4320,0],[4344,1],[4356,2],[4368,5],[4380,6],[4392,5],[4404,2],[4416,1],[4428,2],[4440,1],[4452,6],[4464,5],[4476,2],[4488,1],[4500,6],[4512,1],[4524,2],[4536,5],[4548,6],[4560,1],[4572,2],[4584,0],[4596,4],[4620,0],[4632,2],[4644,1],[4656,6],[4668,4],[4680,0],[4704,6],[4716,5],[4728,2],[4740,0],[4752,2],[4764,5],[4776,6],[4788,4],[4800,0],[4812,2],[4824,1],[4836,6],[4848,4],[4860,6],[4872,1],[4884,2],[4896,0],[4908,6],[4920,5],[4932,6],[4944,0],[4968,2],[4980,5],[4992,6],[5004,0],[5028,4],[5052,0],[5076,5],[5088,6],[5100,1],[5112,0],[5124,1],[5136,4],[5148,5],[5160,0],[5172,1],[5184,0],[5196,5],[5208,1],[5220,0],[5232,5],[5244,1],[5280,5],[5292,0],[5304,1],[5352,5],[5364,1],[5412,5],[5424,0],[5436,1],[5460,0],[5472,5],[5484,1],[5496,0],[5508,1],[5520,5],[5532,2],[5544,1],[5556,0],[5568,1],[5580,2],[5592,5],[5604,6],[5616,1],[5628,2],[5640,1],[5652,2],[5664,1],[5676,0],[5688,6],[5700,1],[5712,2],[5724,1],[5736,6],[5760,1],[5772,2],[5784,0],[5796,2],[5808,0],[5820,2],[5832,6],[5856,0],[5868,2],[5892,4],[5904,2],[5916,6],[5928,2],[5940,0],[5952,6],[5964,2],[5976,1],[5988,2],[6036,0],[6048,6],[6060,4],[6072,2],[6084,1],[6096,2],[6108,4],[6120,6],[6132,1],[6144,0],[6168,4],[6192,0],[6204,1],[6216,2],[6228,5],[6252,0],[6264,1],[6276,0],[6288,1],[6300,5],[6312,0],[6324,1],[6336,5],[6348,0],[6360,1],[6384,4],[6396,5],[6408,0],[6420,1],[6432,0],[6444,1],[6456,0],[6468,1],[6492,2],[6504,1],[6528,0],[6540,1],[6552,2],[6564,5],[6576,4],[6588,0],[6660,6],[6672,4],[6684,0],[6696,2],[6708,0],[6720,2],[6732,0],[6744,6],[6756,2],[6768,0],[6780,2],[6804,6],[6816,0],[6828,2],[6840,0],[6852,6],[6876,1],[6888,2],[6900,0],[6912,2],[6924,4],[6936,0],[6948,2],[6960,5],[6972,6],[6984,1],[6996,0],[7020,4],[7044,0],[7068,1],[7080,6],[7092,4],[7104,0],[7140,6],[7152,5],[7164,2],[7176,1],[7188,2],[7200,4],[7212,6],[7224,1],[7236,2],[7248,0],[7260,2],[7272,5],[7284,6],[7296,0],[7320,2],[7332,1],[7344,6],[7368,0],[7392,2],[7404,1],[7416,6],[7428,4],[7440,2],[7452,0],[7476,6],[7488,4],[7500,0],[7512,2],[7524,1],[7536,2],[7548,4],[7572,6],[7584,1],[7596,2],[7608,0],[7632,6],[7644,5],[7656,2],[7668,1],[7680,2],[7692,4],[7704,6],[7716,1],[7728,2],[7740,0],[7764,6],[7776,5],[7788,2],[7800,1],[7812,2],[7824,0],[7836,4],[7848,6],[7860,1],[7872,2],[7884,1],[7896,6],[7908,4],[7920,0],[7932,2],[7944,5],[7956,6],[7968,1],[7980,2],[7992,1],[8004,6],[8016,4],[8028,0],[8040,2],[8052,1],[8064,6],[8076,5],[8088,6],[8100,0],[8148,6],[8160,5],[8172,2],[8184,1],[8196,2],[8208,5],[8220,6],[8232,0],[8268,6],[8280,1],[8292,2],[8304,5],[8316,2],[8328,1],[8340,6],[8352,0],[8388,4],[8412,0],[8424,2],[8436,1],[8448,2],[8460,5],[8472,0],[8496,4],[8508,0],[8544,4],[8568,0],[8592,1],[8604,6],[8616,5],[8628,2],[8640,1],[8652,2],[8664,1],[8676,4],[8700,0],[8724,1],[8736,6],[8748,5],[8760,2],[8772,1],[8784,2],[8796,1],[8808,4],[8832,0],[8844,1],[8856,2],[8868,5],[8880,4],[8892,0],[8928,1],[8940,6],[8952,4],[8976,0],[9012,4],[9036,0],[9072,4],[9096,0],[9144,5],[9156,6],[9168,1],[9180,0],[9204,1],[9216,0],[9228,1],[9240,6],[9252,5],[9264,0],[9288,1],[9300,2],[9312,1],[9324,0],[9348,1],[9360,6],[9372,0],[9384,1],[9396,2],[9408,1],[9420,6],[9432,4],[9444,0],[9468,2],[9480,1],[9492,2],[9504,6],[9516,0],[9528,2],[9540,1],[9552,6],[9564,2],[9576,0],[9588,2],[9600,6],[9612,0],[9624,2],[9636,0],[9648,6],[9660,4],[9672,2],[9684,1],[9696,2],[9720,5],[9732,6],[9744,1],[9756,2],[9768,0],[9792,6],[9804,5],[9816,0],[9852,4],[9876,1],[9888,2],[9900,1],[9912,4],[9924,5],[9936,0],[9960,5],[9972,2],[9984,1],[9996,5],[10008,6],[10020,1],[10032,0],[10044,1],[10056,0],[10068,1],[10080,6],[10092,5],[10104,1],[10116,2],[10128,1],[10140,0],[10152,1],[10164,4],[10176,5],[10188,0],[10212,1],[10224,0],[10236,1],[10248,2],[10260,5],[10272,0],[10284,1],[10296,2],[10308,5],[10320,0],[10332,1],[10344,2],[10356,1],[10368,6],[10380,1],[10392,2],[10404,1],[10416,6],[10428,1],[10440,2],[10452,1],[10464,4],[10476,0],[10512,4],[10524,0],[10548,2],[10560,5],[10572,6],[10584,1],[10596,2],[10608,0],[10656,4],[10668,2],[10680,1],[10692,2],[10704,4],[10716,0],[10728,2],[10740,1],[10752,2],[10764,0],[10776,6],[10788,1],[10800,2],[10812,0],[10824,2],[10836,1],[10848,6],[10860,2],[10872,1],[10884,2],[10896,0],[10908,2],[10920,5],[10932,2],[10944,0],[10968,2],[10980,0],[10992,4],[11004,2],[11016,1],[11028,2],[11040,0],[11052,2],[11064,5],[11076,2],[11088,1],[11100,2],[11124,0],[11160,2],[11172,0],[11220,2],[11232,0],[11376,1],[11388,0],[11424,1],[11436,0],[11472,1],[11484,0],[11508,1],[11520,0],[11544,1024],[11556,1025],[11568,1024],[11592,1025],[11604,0],[11628,1],[11640,0],[11676,1],[11688,0],[11784,2],[11796,0],[11868,2],[11880,0],[11916,6],[11928,0],[11976,2],[11988,0],[12024,2],[12036,0],[12060,2],[12072,0],[12096,2],[12108,0],[12132,2],[12144,0],[12156,2],[12168,0],[12192,2],[12204,0],[12228,2],[12240,0],[12264,2],[12276,0],[12300,2],[12312,0],[12336,2],[12348,0],[12384,2],[12396,0],[12420,4],[12432,2],[12444,0],[12480,2],[12492,0],[12552,2],[12564,0],[12576,4],[12588,0],[12672,4],[12684,0],[12720,1],[12732,0],[12756,4],[12768,0],[12804,1],[12816,0],[12828,4],[12840,0],[12864,1],[12876,0],[12900,1],[12912,4],[12924,0],[12936,1],[12948,0],[12972,1],[12984,0],[13008,5],[13020,0],[13032,1],[13044,0],[13068,1],[13080,0],[13092,1],[13104,0],[13116,4],[13128,1],[13140,0],[13152,1],[13164,0],[13176,1],[13188,0],[13200,1],[13212,0],[13236,1],[13248,0],[13260,1],[13272,0],[13284,1],[13296,4],[13308,0],[13320,1],[13332,0],[13356,1],[13368,0],[13392,1],[13404,0],[13440,1],[13452,0],[13476,1],[13488,0],[13536,5],[13548,0],[13632,1],[13644,0],[13788,6],[13800,0],[13860,2],[13872,0],[13896,2],[13908,0],[13944,2],[13956,0],[13968,2],[13980,0],[14004,2],[14016,0],[14040,2],[14052,0],[14076,2],[14088,0],[14100,2],[14112,0],[14136,2],[14148,0],[14172,2],[14184,0],[14208,2],[14220,0],[14232,2],[14244,0],[14268,2],[14280,0],[14292,2],[14304,0],[14328,2],[14340,0],[14364,1026],[14376,0],[14412,2],[14424,0],[14472,1024],[14484,2],[14496,0],[14544,2],[14556,0],[14736,1],[14748,0],[14808,1],[14820,0],[14868,1],[14880,0],[14928,1],[14940,0],[14952,4],[14964,1],[14976,0],[15000,1],[15012,0],[15024,4],[15036,0],[15048,1],[15060,0],[15084,1],[15096,4],[15108,0],[15120,1],[15132,0],[15144,1],[15156,4],[15168,0],[15192,1],[15204,4],[15216,1],[15228,0],[15252,1],[15264,4],[15276,0],[15288,1],[15300,0],[15312,4],[15324,1],[15336,0],[15360,5],[15372,0],[15396,1],[15408,4],[15432,0],[15456,1],[15468,0],[15492,1],[15504,4],[15516,0],[15552,4],[15564,5],[15576,0],[15624,1],[15636,0],[15648,4],[15672,0],[15744,4],[15756,0],[15792,4],[15804,0],[15852,4],[15864,0],[15912,4],[15924,2],[15936,0],[15972,2],[15984,4],[15996,0],[16020,2],[16032,0],[16044,2],[16056,0],[16080,6],[16092,0],[16116,2],[16128,0],[16140,2],[16152,0],[16176,2],[16188,4],[16200,0],[16212,2],[16224,0],[16236,2],[16248,0],[16260,2],[16272,0],[16296,2],[16308,0],[16320,2],[16332,0],[16344,2],[16356,0],[16380,2],[16392,0],[16416,2],[16428,0],[16452,2],[16464,0],[16500,2],[16512,0],[16536,2],[16548,0],[16572,2],[16584,0],[16620,2],[16632,0],[16836,1],[16848,0],[16884,1],[16896,0],[16920,1],[16932,0],[16956,5],[16968,0],[16980,1],[16992,0],[17004,1],[17016,0],[17028,1],[17040,0],[17052,1],[17064,0],[17076,1],[17088,0],[17100,1],[17124,0],[17136,1],[17148,0],[17160,1],[17184,0],[17196,1],[17208,4],[17220,1],[17232,0],[17244,1],[17268,0],[17280,1],[17292,0],[17304,1],[17316,0],[17328,1],[17352,4],[17364,0],[17376,1],[17400,0],[17412,1],[17424,0],[17436,1],[17448,4],[17460,1],[17472,0],[17484,1],[17496,0],[17508,1],[17520,4],[17532,1],[17544,0],[17556,1],[17568,0],[17580,4],[17592,1],[17604,0],[17628,1],[17640,4],[17652,0],[17688,4],[17700,0],[17736,6],[17748,4],[17760,2],[17772,0],[17784,2],[17796,0],[17808,2],[17820,0],[17832,6],[17856,0],[17868,2],[17904,0],[17916,2],[17928,6],[17940,2],[17952,0],[17964,2],[17976,6],[17988,2],[18024,4],[18036,2],[18084,6],[18096,0],[18108,2],[18144,0],[18156,6],[18180,0],[18192,2],[18204,0],[18216,2],[18240,0],[18252,6],[18264,4],[18276,2],[18288,0],[18300,2],[18312,0],[18324,2],[18336,0],[18360,2],[18372,4],[18384,2],[18396,0],[18420,2],[18432,4],[18444,0],[18468,2],[18480,0],[18504,4],[18516,0],[18552,2],[18564,4],[18576,0],[18624,4],[18636,0],[18660,1],[18672,4],[18684,0],[18756,4],[18768,0],[18780,1],[18792,0],[18852,4],[18864,1],[18876,0],[18924,1],[18936,0],[18948,4],[18960,0],[18984,1],[18996,0],[19044,5],[19056,0],[19092,1],[19104,0],[19164,1],[19176,0],[19224,1],[19236,0],[19308,1],[19320,0],[19416,4],[19428,0],[19680,2],[19692,0],[19716,2],[19728,0],[19752,2],[19764,0],[19788,2],[19800,0],[19824,2],[19836,0],[19848,2],[19860,0],[19884,2],[19896,0],[19908,2],[19920,0],[19932,2],[19944,0],[19956,2],[19968,0],[19980,2],[19992,0],[20004,2],[20028,0],[20040,2],[20052,0],[20076,2],[20088,0],[20100,2],[20112,0],[20124,2],[20136,0],[20148,2],[20160,0],[20172,2],[20184,0],[20196,2],[20208,1024],[20220,1026],[20232,2],[20244,0],[20268,2],[20280,0],[20292,2],[20304,0],[20328,2],[20340,0],[20352,2],[20364,0],[20388,2],[20400,0],[20412,1024],[20424,2],[20436,1024],[20448,0],[20472,2],[20484,0],[20496,1024],[20508,0],[20532,1],[20544,0],[20580,1],[20592,0],[20616,1],[20628,0],[20640,1],[20652,0],[20664,1],[20676,0],[20688,1],[20700,0],[20712,1],[20724,0],[20736,1],[20760,1024],[20772,1],[20784,0],[20796,1],[20808,0],[20820,1],[20844,1024],[20856,1],[20868,0],[20880,1],[20892,1024],[20904,1],[20916,0],[20928,1],[20940,1024],[20952,1],[20964,1024],[20976,1],[20988,1024],[21000,1],[21012,0],[21024,1025],[21036,0],[21060,1],[21072,1024],[21084,0],[21096,1],[21108,0],[21120,1],[21132,0],[21156,1],[21168,1024],[21180,1],[21192,0],[21216,1],[21228,1024],[21240,1],[21252,0],[21276,1025],[21288,0],[21300,1],[21312,1024],[21324,1],[21336,0],[21348,1024],[21360,1],[21372,0],[21396,1],[21408,1024],[21420,0],[21432,1],[21444,0],[21468,1],[21480,0],[21492,1024],[21504,0],[21516,1],[21528,0],[21576,1],[21588,0],[21600,1024],[21612,0],[21672,1],[21684,0],[21888,2],[21900,0],[21948,2],[21960,0],[21984,2],[21996,0],[22020,2],[22032,0],[22044,2],[22056,0],[22080,2],[22092,0],[22104,2],[22116,0],[22140,2],[22152,0],[22176,2],[22188,0],[22200,2],[22212,0],[22224,1024],[22236,2],[22248,0],[22260,2],[22272,1024],[22284,0],[22296,2],[22308,0],[22320,1026],[22332,1024],[22344,2],[22356,0],[22368,2],[22380,1024],[22392,2],[22404,0],[22428,1026],[22440,0],[22452,1024],[22464,2],[22476,0],[22512,2],[22524,0],[22536,1024],[22548,2],[22560,0],[22572,1024],[22584,0],[22596,2],[22608,0],[22644,2],[22656,0],[22680,1024],[22692,0],[22800,1],[22812,0],[22908,1],[22920,0],[22980,1],[22992,0],[23040,1],[23052,0],[23100,1],[23112,0],[23148,1],[23160,0],[23196,1],[23208,0],[23244,1],[23256,0],[23280,1],[23292,0],[23316,1],[23328,0],[23364,1],[23376,0],[23400,1],[23412,0],[23436,1],[23448,0],[23484,1],[23496,0],[23520,1],[23532,0],[23556,1],[23568,0],[23604,1],[23616,0],[23652,1],[23664,0],[23712,1],[23724,0],[23772,1],[23784,0],[23856,1],[23868,0],[24192,2],[24204,0],[24276,2],[24288,0],[24336,2],[24348,0],[24384,2],[24396,0],[24420,2],[24432,0],[24456,2],[24468,0],[24492,2],[24504,0],[24540,2],[24552,0],[24576,2],[24588,0],[24624,2],[24636,0],[24696,2],[24708,0],[24768,2],[24780,0],[24840,2],[24852,0],[25092,1],[25104,0],[25140,1],[25152,0],[25176,1],[25188,0],[25212,1],[25224,0],[25236,1],[25248,0],[25260,1],[25272,0],[25296,1],[25308,0],[25320,1],[25332,0],[25344,1],[25356,0],[25368,1],[25380,0],[25392,1],[25404,0],[25416,1],[25428,0],[25440,1],[25452,0],[25464,1],[25476,0],[25488,1],[25500,0],[25512,1],[25524,0],[25536,1],[25548,0],[25560,1],[25572,0],[25584,1],[25596,0],[25608,1],[25620,0],[25632,1],[25644,0],[25656,1],[25668,0],[25680,1],[25692,0],[25704,1],[25716,0],[25728,1],[25740,0],[25752,1],[25764,0],[25776,1],[25788,0],[25800,1],[25812,0],[25836,1],[25848,0],[25872,1],[25884,4],[25896,0],[25932,1],[25944,0],[26004,1],[26016,0],[26040,4],[26052,0],[26136,4],[26148,2],[26160,0],[26184,2],[26196,0],[26220,2],[26232,0],[26256,6],[26268,2],[26280,0],[26292,2],[26304,0],[26316,2],[26328,0],[26340,2],[26352,0],[26364,2],[26388,0],[26400,2],[26412,0],[26424,2],[26448,0],[26460,2],[26472,0],[26484,2],[26508,0],[26520,2],[26544,0],[26556,2],[26568,0],[26580,2],[26592,0],[26604,2],[26616,4],[26628,2],[26640,0],[26664,2],[26676,0],[26688,2],[26700,0],[26724,2],[26736,0],[26748,2],[26760,0],[26784,4],[26796,0],[26820,2],[26832,0],[26868,4],[26880,0],[26892,1],[26904,0],[26928,4],[26940,0],[26952,1],[26964,0],[27012,4],[27024,0],[27072,4],[27084,1],[27096,0],[27156,1],[27168,4],[27180,0],[27240,1],[27252,0],[27264,4],[27276,0],[27312,1],[27324,0],[27384,1],[27396,0],[27444,4],[27456,1],[27468,0],[27552,1],[27564,0],[27648,1],[27660,0],[27948,2],[27960,0],[28008,2],[28020,0],[28044,2],[28056,0],[28080,2],[28092,0],[28116,2],[28128,0],[28152,2],[28164,0],[28188,2],[28200,0],[28212,2],[28224,0],[28248,2],[28260,0],[28284,2],[28296,0],[28308,2],[28320,0],[28344,2],[28356,0],[28368,2],[28380,0],[28404,2],[28416,0],[28428,2],[28440,0],[28464,2],[28476,0],[28488,2],[28500,0],[28524,2],[28536,0],[28560,2],[28572,0],[28584,2],[28596,0],[28608,2],[28620,0],[28632,2],[28644,0],[28656,2],[28668,0],[28680,2],[28692,0],[28704,2],[28716,0],[28728,2],[28752,0],[28764,2],[28776,0],[28788,2],[28800,0],[28812,6],[28824,0],[28836,2],[28848,0],[28860,2],[28872,0],[28884,2],[28896,0],[28920,2],[28932,0],[28956,2],[28968,4],[28980,0],[29004,2],[29016,0],[29112,4],[29124,0],[29160,1],[29172,0],[29196,1],[29208,0],[29232,1],[29244,0],[29256,1],[29268,0],[29292,1],[29304,0],[29316,1],[29328,0],[29352,1],[29364,0],[29376,1],[29388,0],[29412,1],[29424,0],[29436,1],[29448,0],[29472,1],[29484,0],[29496,1],[29508,0],[29532,1],[29544,0],[29556,1],[29568,0],[29604,1],[29616,0],[29640,1],[29652,0],[29688,1],[29700,0],[29712,1024],[29724,0],[29736,1],[29748,0],[29772,1],[29784,0],[29832,1],[29844,0],[29904,1],[29916,0],[30120,2],[30132,0],[30156,2],[30168,0],[30192,2],[30204,0],[30216,2],[30228,0],[30240,2],[30252,0],[30264,2],[30276,0],[30300,2],[30324,0],[30336,2],[30348,0],[30372,2],[30384,0],[30396,2],[30408,0],[30420,2],[30432,0],[30444,1026],[30456,0],[30468,1026],[30480,1024],[30492,2],[30504,0],[30516,1026],[30528,1024],[30540,2],[30552,1024],[30564,2],[30576,1024],[30588,2],[30600,0],[30612,2],[30624,0],[30636,1024],[30648,2],[30660,0],[30672,2],[30684,0],[30708,2],[30720,0],[30744,2],[30756,0],[30768,1024],[30780,2],[30792,0],[30828,2],[30840,0],[30852,1024],[30864,0],[30984,1],[30996,0],[31056,1],[31068,0],[31128,1],[31140,0],[31188,1],[31200,0],[31236,1],[31248,0],[31284,1],[31296,0],[31320,1],[31332,0],[31368,1],[31380,0],[31404,1],[31416,0],[31440,1],[31452,0],[31476,1],[31488,0],[31500,1],[31512,0],[31536,1],[31548,0],[31560,1],[31572,0],[31596,1],[31608,0],[31632,1],[31644,0],[31656,1],[31668,0],[31704,1],[31716,1024],[31728,0],[31740,1],[31752,0],[31776,1],[31788,0],[31824,1],[31836,0],[31848,1024],[31860,0],[31872,1],[31884,0],[31944,1024],[31956,1],[31968,0],[32040,1],[32052,0],[32088,1],[32100,0],[32124,1],[32136,0],[32148,1024],[32160,1],[32172,0],[32196,1],[32208,0],[32220,1],[32232,0],[32256,1],[32268,0],[32292,1],[32304,0],[32316,1],[32328,0],[32352,1],[32364,0],[32388,1],[32400,0],[32424,1],[32436,0],[32484,1],[32496,0],[32640,2],[32652,0],[32688,2],[32700,0],[32736,2],[32748,0],[32784,2],[32796,0],[32832,2],[32844,0],[32880,2],[32892,0],[32964,2],[32976,0],[33060,2],[33072,0],[33372,1],[33384,0],[33432,1],[33444,0],[33480,1],[33492,0],[33516,1],[33528,0],[33552,1],[33564,0],[33588,1],[33600,0],[33612,1],[33624,0],[33648,1],[33660,0],[33684,1],[33696,0],[33720,1],[33732,0],[33744,1],[33756,0],[33768,1024],[33780,1],[33792,0],[33804,1],[33816,0],[33840,1025],[33852,0],[33864,1],[33876,0],[33888,1],[33900,1024],[33912,1],[33924,1024],[33936,0],[33948,1],[33960,1024],[33972,1],[33984,0],[33996,1024],[34008,1],[34020,0],[34044,1025],[34056,0],[34080,1],[34092,1024],[34104,0],[34128,1],[34140,0],[34188,1],[34200,0],[34212,1024],[34224,0],[34284,1],[34296,0],[34428,2],[34440,0],[34488,2],[34500,0],[34524,2],[34536,0],[34548,2],[34560,0],[34572,2],[34584,0],[34596,2],[34608,0],[34620,2],[34632,0],[34644,2],[34656,1024],[34668,2],[34692,0],[34704,2],[34716,1024],[34728,2],[34740,0],[34752,1026],[34764,2],[34776,1024],[34788,1026],[34800,2],[34812,1024],[34824,1026],[34836,2],[34848,1024],[34860,1026],[34872,0],[34884,2],[34896,1026],[34908,1024],[34920,1026],[34932,0],[34944,1026],[34956,1024],[34968,2],[34980,1024],[34992,1026],[35004,2],[35016,1024],[35040,2],[35052,0],[35064,1026],[35076,1024],[35088,0],[35100,2],[35112,1024],[35124,0],[35136,2],[35148,1024],[35160,0],[35172,2],[35184,1024],[35196,0],[35208,1024],[35220,0],[35352,1],[35364,0],[35400,1],[35412,0],[35460,1],[35472,0],[35532,1],[35544,0],[35580,1],[35592,0],[35628,1],[35640,0],[35676,1],[35688,0],[35724,1],[35736,0],[35760,1],[35772,0],[35796,1],[35808,0],[35844,1],[35856,0],[35880,1],[35892,0],[35928,1],[35940,0],[35976,1],[35988,0],[36024,1],[36036,0],[36072,1],[36084,0],[36144,1],[36156,0],[36252,1],[36264,0],[36372,4],[36384,0],[36396,2],[36408,0],[36468,2],[36480,0],[36516,2],[36528,0],[36540,4],[36552,0],[36564,2],[36576,0],[36600,2],[36612,0],[36636,2],[36648,0],[36672,2],[36684,0],[36696,2],[36708,0],[36732,2],[36744,0],[36756,2],[36768,0],[36780,2],[36792,0],[36816,2],[36828,0],[36840,6],[36852,0],[36876,2],[36888,0],[36912,2],[36924,0],[36948,2],[36960,0],[36984,2],[36996,0],[37020,2],[37032,0],[37068,6],[37080,0],[37140,2],[37152,0],[37188,4],[37200,0],[37308,4],[37320,0],[37404,1],[37416,0],[37452,4],[37464,1],[37476,0],[37524,1],[37536,0],[37560,1],[37572,0],[37596,1],[37608,0],[37632,1],[37644,0],[37668,1],[37680,0],[37704,1],[37716,0],[37740,1],[37752,0],[37776,1],[37788,0],[37800,1],[37812,0],[37836,1],[37848,0],[37860,1],[37872,0],[37896,1],[37908,0],[37920,1],[37932,0],[37956,1],[37968,0],[37992,1],[38004,0],[38028,1],[38040,0],[38064,1],[38076,0],[38112,1],[38124,0],[38172,1],[38184,0],[38460,2],[38472,0],[38496,2],[38508,0],[38532,2],[38544,0],[38556,2],[38568,0],[38592,2],[38604,0],[38616,2],[38628,0],[38640,2],[38652,0],[38664,2],[38676,0],[38688,2],[38712,0],[38724,2],[38736,0],[38748,2],[38760,0],[38772,2],[38784,0],[38796,2],[38808,0],[38820,2],[38832,0],[38844,2],[38856,0],[38868,2],[38880,0],[38892,2],[38904,0],[38916,2],[38928,0],[38940,2],[38952,0],[38964,2],[38976,0],[39000,2],[39012,0],[39036,2],[39048,0],[39072,2],[39084,0],[39132,2],[39144,0],[39204,4],[39216,0],[39288,1],[39300,4],[39312,0],[39348,1],[39360,0],[39372,4],[39384,0],[39408,1],[39420,0],[39444,5],[39456,0],[39480,1],[39492,0],[39504,1],[39516,4],[39528,0],[39540,1],[39552,0],[39576,5],[39588,0],[39600,1],[39612,0],[39636,1],[39648,4],[39660,0],[39684,1],[39696,0],[39708,4],[39720,0],[39756,4],[39768,0],[39816,4],[39828,0],[39864,4],[39876,2],[39888,0],[39924,4],[39936,0],[39948,2],[39960,0],[39984,4],[39996,0],[40008,2],[40020,0],[40032,4],[40044,0],[40092,4],[40116,0],[40128,2],[40140,0],[40176,1],[40188,4],[40212,0],[40260,1],[40272,0],[40284,4],[40308,0],[40368,4],[40392,0],[40440,4],[40464,0],[40488,2],[40500,0],[40524,4],[40548,0],[40572,2],[40584,0],[40620,6],[40632,4],[40644,0],[40668,2],[40680,0],[40704,2],[40716,4],[40740,2],[40752,0],[40776,2],[40788,4],[40800,0],[40812,2],[40824,0],[40836,4],[40848,6],[40860,0],[40884,2],[40896,0],[40920,6],[40932,0],[40956,2],[40968,4],[40980,0],[40992,2],[41004,0],[41016,4],[41028,2],[41040,0],[41064,6],[41076,0],[41100,2],[41112,4],[41124,0],[41136,2],[41148,0],[41160,4],[41184,0],[41208,2],[41220,0],[41244,4],[41268,0],[41328,4],[41340,0],[41376,5],[41388,4],[41400,0],[41436,1],[41448,0],[41460,4],[41484,1],[41496,0],[41520,1],[41532,4],[41556,1],[41568,0],[41592,1],[41604,0],[41616,1],[41628,4],[41652,1],[41664,0],[41688,1],[41700,0],[41712,1],[41724,0],[41736,1],[41748,4],[41760,0],[41772,1],[41784,0],[41796,1],[41808,0],[41832,1],[41844,4],[41856,1],[41868,0],[41892,1],[41904,0],[41928,1],[41940,0],[41964,1],[41976,0],[42000,1],[42012,0],[42036,1],[42048,0],[42072,1],[42084,0],[42096,1],[42108,0],[42120,1],[42144,0],[42156,1],[42168,0],[42180,1],[42192,0],[42204,1],[42228,0],[42240,1],[42252,0],[42264,1],[42276,0],[42288,1],[42312,0],[42336,1],[42348,4],[42360,1],[42372,0],[42396,1],[42408,0],[42444,6],[42456,0],[42480,2],[42504,4],[42516,2],[42528,0],[42540,2],[42564,6],[42576,0],[42588,2],[42624,0],[42636,2],[42648,6],[42660,2],[42696,0],[42708,2],[42720,6],[42732,2],[42768,0],[42780,2],[42816,6],[42828,2],[42852,0],[42864,2],[42900,0],[42912,6],[42924,2],[42948,0],[42960,2],[42984,0],[42996,6],[43008,0],[43020,2],[43032,0],[43044,2],[43056,4],[43068,0],[43092,2],[43104,4],[43116,0],[43164,4],[43260,5],[43272,6],[43284,4],[43308,1025],[43320,1026],[43332,1025],[43344,6],[43356,5],[43368,4],[43380,1024],[43416,5],[43428,6],[43440,1025],[43452,1026],[43464,5],[43476,4],[43488,1024],[43512,4],[43524,5],[43536,1026],[43548,1025],[43560,1026],[43572,5],[43584,6],[43596,1025],[43608,1024],[43632,1025],[43644,6],[43656,5],[43668,1024],[43692,1025],[43704,6],[43716,5],[43728,1024],[43752,1025],[43764,6],[43776,5],[43788,1026],[43800,1024],[43812,1025],[43824,6],[43836,1025],[43848,1024],[43860,5],[43872,6],[43884,1025],[43896,1026],[43908,1025],[43920,1024],[43932,5],[43944,4],[43956,1024],[43968,1025],[43980,1026],[43992,1025],[44004,4],[44016,5],[44028,1026],[44040,1025],[44052,4],[44064,1025],[44076,1026],[44088,1025],[44100,4],[44124,1025],[44136,1026],[44148,1025],[44160,1024],[44172,5],[44184,4],[44196,1025],[44208,1026],[44220,1025],[44232,4],[44244,5],[44256,1026],[44268,1025],[44292,6],[44304,5],[44316,1024],[44328,1025],[44340,1024],[44352,5],[44364,6],[44376,1025],[44388,1024],[44400,1025],[44412,4],[44424,5],[44436,1026],[44448,1025],[44460,1024],[44472,5],[44484,4],[44496,1024],[44508,1025],[44520,1024],[44532,5],[44544,6],[44556,1025],[44568,1024],[44580,1025],[44592,4],[44604,5],[44616,1026],[44628,1025],[44640,1024],[44652,5],[44664,6],[44676,1025],[44688,1024],[44700,5],[44712,1026],[44724,5],[44736,1024],[44748,1025],[44760,1024],[44784,1025],[44796,1024],[44808,1025],[44820,1024],[44832,1025],[44844,0],[44868,1],[44880,0],[44892,4],[44916,0],[44952,1],[44964,0],[44976,4],[45000,0],[45024,2],[45036,0],[45048,4],[45072,2],[45084,0],[45108,2],[45120,4],[45132,6],[45144,0],[45156,2],[45168,0],[45180,2],[45192,0],[45204,6],[45228,0],[45240,2],[45264,0],[45276,2],[45288,6],[45312,0],[45324,2],[45336,0],[45348,2],[45372,6],[45384,4],[45396,2],[45420,0],[45432,2],[45444,6],[45456,0],[45468,2],[45492,6],[45504,4],[45516,2],[45528,0],[45540,2],[45564,0],[45576,6],[45600,0],[45612,2],[45624,0],[45636,2],[45660,4],[45672,2],[45684,0],[45696,2],[45708,4],[45720,6],[45732,0],[45756,2],[45768,0],[45792,2],[45804,4],[45828,2],[45840,0],[45900,4],[45924,0],[45984,4],[46008,0],[46020,1],[46032,0],[46068,5],[46080,4],[46092,0],[46128,1],[46140,0],[46164,1],[46176,0],[46200,4],[46212,1],[46224,0],[46248,1],[46260,0],[46284,1],[46296,0],[46332,1],[46344,0],[46368,1],[46380,0],[46404,1],[46416,0],[46452,1],[46464,0],[46488,1],[46500,0],[46524,1],[46536,0],[46572,1],[46584,0],[46620,1],[46632,0],[46656,1],[46668,0],[46704,1],[46716,0],[46764,1],[46776,0],[46848,1],[46860,0],[47076,2],[47088,0],[47136,2],[47148,0],[47172,2],[47184,0],[47208,2],[47220,0],[47232,2],[47244,0],[47256,2],[47268,0],[47292,2],[47304,0],[47316,2],[47328,0],[47340,2],[47352,0],[47376,2],[47388,0],[47400,2],[47412,0],[47424,2],[47436,0],[47460,2],[47472,0],[47484,1026],[47496,0],[47508,1024],[47520,2],[47532,0],[47544,2],[47556,1024],[47568,0],[47580,2],[47592,1024],[47604,2],[47616,0],[47628,1024],[47640,0],[47652,2],[47664,0],[47688,2],[47700,0],[47736,2],[47748,0],[47820,2],[47832,0],[47856,4],[47868,0],[47880,1],[47892,0],[47916,4],[47940,0],[47952,1],[47964,0],[48000,5],[48012,4],[48024,0],[48036,1],[48048,0],[48072,1],[48084,4],[48096,1],[48108,0],[48120,1],[48132,4],[48144,1],[48156,0],[48168,1],[48180,5],[48192,0],[48204,1],[48228,4],[48240,1],[48252,0],[48264,1],[48288,5],[48300,0],[48312,1],[48324,0],[48336,1],[48348,5],[48360,0],[48372,1],[48396,0],[48408,5],[48420,1],[48432,0],[48444,1],[48456,5],[48468,0],[48480,1],[48504,0],[48516,5],[48528,0],[48540,1],[48564,0],[48576,5],[48588,0],[48600,1],[48612,0],[48624,1],[48636,4],[48648,1],[48660,0],[48684,1],[48696,0],[48708,5],[48720,0],[48744,1],[48756,0],[48780,5],[48792,0],[48828,1],[48840,0],[48852,4],[48864,0],[48888,1],[48900,0],[48948,4],[48960,0],[49020,1],[49032,4],[49044,0],[49068,2],[49080,0],[49140,2],[49152,4],[49164,0],[49200,2],[49212,0],[49248,2],[49260,0],[49284,6],[49296,0],[49332,2],[49344,0],[49368,2],[49380,0],[49404,2],[49416,0],[49440,4],[49452,2],[49464,0],[49488,2],[49500,0],[49536,2],[49548,0],[49560,4],[49572,2],[49584,0],[49608,2],[49620,0],[49644,2],[49656,0],[49668,4],[49680,2],[49692,0],[49716,2],[49728,0],[49752,4],[49776,0],[49800,2],[49812,0],[49848,4],[49860,0],[49896,4],[49920,0],[49980,4],[49992,0],[50028,4],[50052,2],[50064,0],[50112,4],[50124,2],[50136,0],[50160,4],[50184,0],[50196,2],[50208,0],[50244,4],[50256,0],[50280,4],[50292,0],[50328,4],[50340,0],[50376,4],[50400,0],[50460,4],[50472,0],[50508,4],[50520,0],[50556,4]]}]][trailNo][i]}]))
const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(53,1,.044,520)
const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'})
const cvs=renderer.domElement
const gl=renderer.getContext(),dbg=gl.getExtension('WEBGL_debug_renderer_info')
const soft=dbg&&/swiftshader|llvmpipe/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
document.body.prepend(cvs)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
scene.background=new T.Color(0xffe1bc);scene.fog=new T.FogExp2(0xe6e1ef,.0084)
const sun=new T.DirectionalLight(0xffd69d,4.47)
sun.castShadow=true;sun.shadow.mapSize.setScalar(soft?1024:3072)
Object.assign(sun.shadow.camera,{left:-27,right:27,bottom:-27,top:27,near:2,far:110})
sun.shadow.normalBias=.019;sun.shadow.bias=-.00009
scene.add(sun,sun.target,new T.HemisphereLight(0xaccbff,0xb7acaa,1.44))
let seed=723
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
function makeTex(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h
 paint(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 return t
}
const loader=new T.TextureLoader()
function photo(url){let t=SnowBoot.texture(url);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const panorama=photo('snow.4c2abd4a849e.webp'),timber=photo('snow.32e796a4f8f7.webp')
const sky=new T.Mesh(new T.CylinderGeometry(226,226,510,128,1,true,-PI,PI*2),new T.MeshBasicMaterial({map:panorama,side:T.BackSide,fog:false}))
sky.geometry.rotateY(PI)
const suv=sky.geometry.attributes.uv
panorama.wrapS=T.MirroredRepeatWrapping
for(let i=0;i<suv.count;i++)suv.setXY(i,(.5-suv.getX(i))*2.16+.5,(suv.getY(i)-.5)*2.17+.5)
scene.add(sky)
const snowTex=makeTex(1024,1024,(ctx,w,h)=>{
 const data=ctx.createImageData(w,h)
 for(let i=0;i<w;i++){
  let rib=rand()*8
  for(let j=0;j<h;j++){
   const a=(j*w+i)*4,m=202+rib+rand()*38+sin(i*1.56)*4+cos(i*.14+sin(j*.018))**5*5+sin(j*.032+sin(i*.017)*6)*3
   data.data.set([m-4,m,m+6,255],a)
  }
 }
 ctx.putImageData(data,0,0)
 for(let i=0;i<190;i++){
    ctx.beginPath();let a=rand()*w;ctx.moveTo(a,-5);ctx.quadraticCurveTo(a+rand()*720-360,h*.5,a,h+6)
    ctx.strokeStyle=i%2?'#6c84aa25':'#ffffff55';ctx.lineWidth=rand()*4;ctx.stroke()
 }
})
snowTex.wrapS=snowTex.wrapT=T.RepeatWrapping
const snowMat=new T.MeshStandardMaterial({map:snowTex,bumpMap:snowTex,bumpScale:.056,roughness:.65,vertexColors:true})
const facade=new T.MeshLambertMaterial({map:timber,emissiveMap:timber,emissive:0x8a6133})
const paint=new T.MeshLambertMaterial({vertexColors:true})
const lit=new T.MeshBasicMaterial({vertexColors:true})
const orange=new T.MeshStandardMaterial({color:0xff6a16,roughness:.29,metalness:.42})
const cache=new Map(),cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,20,14),tube=new T.CylinderGeometry(1,1,1,12)
const mat=c=>{if(c.isMaterial)return c;if(!cache.has(c))cache.set(c,new T.MeshStandardMaterial({color:c}));return cache.get(c)}
function group(parent,x=0,y=0,z=0){let o=new T.Group();o.position.set(x,y,z);parent.add(o);return o}
function mesh(parent,g,c,x=0,y=0,z=0){
 let m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m
}
function box(p,c,x,y,z,w,h,d){let m=mesh(p,cube,c,x,y,z);m.scale.set(w,h,d);return m}
function ball(p,c,x,y,z,w,h,d){let m=mesh(p,orb,c,x,y,z);m.scale.set(w,h,d);return m}
function cyl(p,c,x,y,z,r,h,r2=r,n=12){
 let m=mesh(p,r===r2?tube:new T.CylinderGeometry(r,r2,h,n),c,x,y,z)
 if(r===r2)m.scale.set(r,h,r);return m
}
const up=V(0,1,0)
function connect(m,a,b){
 m.position.lerpVectors(a,b,.5);m.scale.y=a.distanceTo(b)
 m.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());return m
}
function bar(p,c,a,b,r){return connect(cyl(p,c,0,0,0,r,1),a,b)}
// Batch fixed geometry by street section and surface, preserving world-space normals and UVs.
const chunks=[]
function bake(g){
 g.updateWorldMatrix(true,true)
 const packs=new Map()
 g.traverse(o=>{
   if(!o.isMesh)return
   const m=o.material, type=m.map||m===orange?m:m.isMeshBasicMaterial?lit:paint
   if(!packs.has(type))packs.set(type,{p:[],n:[],uv:[],c:[],i:[]})
   const a=packs.get(type),geom=o.geometry,at=geom.attributes,k=a.p.length/3
   const normal=new T.Matrix3().getNormalMatrix(o.matrixWorld),v=V()
   for(let j=0;j<at.position.count;j++){
      v.fromBufferAttribute(at.position,j).applyMatrix4(o.matrixWorld);a.p.push(v.x,v.y,v.z)
      v.fromBufferAttribute(at.normal,j).applyNormalMatrix(normal);a.n.push(v.x,v.y,v.z)
      a.c.push(m.color.r,m.color.g,m.color.b)
      if(at.uv)a.uv.push(at.uv.getX(j),at.uv.getY(j))
      if(!geom.index)a.i.push(k+j)
   }
   if(geom.index)for(let j of geom.index.array)a.i.push(j+k)
 })
 g.removeFromParent()
 const result=group(scene)
 for(let [material,a] of packs){
   const bg=new T.BufferGeometry()
   for(let [name,arr,d] of [['position',a.p,3],['normal',a.n,3],['color',a.c,3],['uv',a.uv,2]])bg.setAttribute(name,new T.Float32BufferAttribute(arr,d))
   if(material===snowMat)bakeSpire(bg,a);bg.setIndex(a.i);mesh(result,bg,material)
 }
 return result
}
const snowWhite=0xf6faff,iron=0x29303d,wood=0x693624,gold=0xe59c45
const bulb=new T.MeshBasicMaterial({color:0xffe3a4})
function chalet(p,side,s,w,d,floors,edge=10.1,yaw=0){
 const h=floors*3.05,frame=group(p,road(s)+side*(edge+d*.5+rand()*2.6),base(s)-1.85,-s)
 frame.rotation.y=-side*PI/2+yaw
 const wood2=[0x573120,0x793426,0x364740,0x482925][Math.floor(rand()*4)]
 const front=d/2
 box(frame,facade,0,h/2,0,w,h,d)
 box(frame,0x605450,0,.54,0,w+.27,2,d+.24)
 for(let i=0;i<=floors;i++){
    let y=i*h/floors
    box(frame,wood2,0,y,0,w+.25,.26,d+.23)
    if(i>0&&i<floors&&rand()>.24){
       box(frame,wood,0,y,front+.61,w+.4,.18,1.37)
       box(frame,wood2,0,y+.85,front+1.19,w+.4,.13,.17)
       box(frame,snowWhite,0,y+.96,front+1.19,w+.4,.115,.2)
       for(let j=-w/2;j<=w/2;j+=.34)box(frame,wood2,j,y+.4,front+1.19,.2,.84,.095)
    }
 }
 for(let k of [-1,1]){
    box(frame,wood2,k*w*.49,h/2,front,.26,h,.29)
    const roof=group(frame,k*w*.255,h+.85,0)
    roof.rotation.z=-k*.39
    box(roof,wood2,0,0,0,w*.64,.36,d+2.1);box(roof,snowWhite,0,.36,0,w*.65,.42,d+2.18)
    for(let j=0;j<8;j++)cyl(roof,0xe0ecff,(rand()-.5)*w*.59,-.29,front+.97,.055,.2+rand()*.54,.006,5)
 }
 for(let i=0;i<8;i++)box(frame,i===5?gold:wood2,0,h+i*.26,0,w*(1-i/8),.27,d)
 for(let i=-w*.48;i<w*.49;i+=.64){
    box(frame,wood2,i,h+1.93-.41*abs(i),front+.49,.17,.21,1.12)
    if(i<0&&rand()>.31)ball(frame,bulb,i,h+1.7-.41*abs(i),front+.72,.063,.084,.063)
 }
 box(frame,0x895748,w*.27,h+1.52,.5,.86,3.45,.87);box(frame,snowWhite,w*.27,h+3.34,.5,1.13,.27,1.1)
 if(rand()<.65){
    let awning=group(frame,0,5.56,front+.83);awning.rotation.x=.28
    for(let i=0;i<14;i++)box(awning,i%2?0x9c2522:0xffe0aa,(i-6.5)*w/15,0,0,w/15,.19,1.76)
    for(let i=-3;i<=3;i++)box(frame,bulb,i*w/7,5.16,front+1.63,.095,.13,.1)
 }
}
// Staggered radial boughs cast a broken silhouette against the sky.
function fir(p,x,s,h){
 const g=group(p,x,snow(s,x)-.55,-s)
 cyl(g,wood,0,h*.36,0,.14,h*.77,.25)
 const needles=[],caps=[]
 for(let j=0;j<10;j++){
    const y=h*(.155+j*.087),r=h*(.23-.019*j),count=13-j%3
    for(let i=0;i<count;i++){
       let a=i*2*PI/count+j*1.65,reach=r*(.75+rand()*.43),dy=h*(.04+rand()*.062)
       function point(t,d,v){return [reach*t*cos(a+d),y+v-dy*t,reach*t*sin(a+d)]}
       for(let [pack,offset,depth] of [[needles,0,1.02],[caps,h*.024,.91]]){
          const top=point(.06,0,h*.129+offset),mid=point(.67,0,h*.062+offset)
          const left=point(.68,.31,offset),right=point(.73,-.32,offset),tip=point(depth,0,offset)
          pack.push(...top,...left,...mid,...top,...mid,...right,...mid,...left,...tip,...mid,...tip,...right)
       }
    }
 }
 for(let array of [needles,caps]){
   let geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(array,3));geom.computeVertexNormals()
   mesh(g,geom,array===caps?0xeff8ff:0x193f42)
 }
}
function lamp(p,x,s){
 let y=snow(s,x)-.3
 lanterns.push(V(x,y+4.17,-s))
 cyl(p,iron,x,y+2,-s,.059,4,.11);cyl(p,iron,x,y+.5,-s,.16,1.2)
 cyl(p,iron,x,y+3.87,-s,.28,.15,.11)
 cyl(p,bulb,x,y+4.17,-s,.224,.5,.163)
 cyl(p,iron,x,y+4.58,-s,.06,.34,.39)
 cyl(p,snowWhite,x,y+4.65,-s,.03,.32,.355)
 for(let a=0;a<4;a++)box(p,iron,x+.167*cos(a*PI/2),y+4.16,-s+.167*sin(a*PI/2),.035,.5,.035)
}
function sign(txt,c='#106670'){
 const map=makeTex(1024,160,g=>{
   g.fillStyle=c;g.fillRect(0,0,1024,160)
   g.strokeStyle='#fff6d3';g.lineWidth=3;g.strokeRect(9,9,1006,142)
   g.fillStyle='#fffbea';g.textAlign='center';g.font='italic 900 95px Arial';g.fillText(txt,512,113)
 })
 return new T.MeshLambertMaterial({map,emissiveMap:map,emissive:0x706660})
}

const low=soft||matchMedia('(pointer:coarse)').matches
const smoothMetal=new T.MeshStandardMaterial({color:0xc0d5e2,roughness:.2,metalness:.67})

function skiPair(feet,spin){
 const legs={}
 for(const k of [-1,1]){
    const ski=group(feet),pole=group(spin)
    legs[k]={ski,pole}
    // Laminated sidecut, raised tips and tails, steel edges, toe and heel pieces.
    for(let i=-14;i<14;i++){
       const z=(i+.5)*.073,w=.112+.036*z*z
       const rise=t=>.033+(t<0?2.9:1.19)*Math.max(0,abs(t)-.79)**2
       const a=rise(z-.0365),b=rise(z+.0365)
       let blade=group(ski,0,(a+b)*.5,z);blade.rotation.x=-atan2(b-a,.073)
       const d=hypot(.073,b-a)+.002
       box(blade,iron,0,-.011,0,w,.022,d)
       box(blade,abs(i)%7===4?cream:abs(i)>11?brass:0xe02450,0,.009,0,w-.005,.022,d)
    }
    box(ski,rubber,0,.079,0,.155,.067,.393)
    ball(ski,0x283043,0,.146,-.021,.089,.085,.19)
    cyl(ski,cream,0,.207,.04,.099,.17,.086)
    for(let y of [.172,.242])box(ski,0xe43256,0,y,-.029,.166,.04,.07)
    for(let z of [-.19,.19])box(ski,brass,0,.108,z,.139,.086,.065)
    cyl(pole,smoothMetal,0,-.573,0,.014,1.22)
    cyl(pole,iron,0,-1.093,0,.063,.018)
    cyl(pole,leather,0,.01,0,.024,.218)
    cyl(pole,brass,0,.11,0,.031,.025)
 }
 return {
   place(p,tilt,air){
     for(let k of [-1,1]){
       let ski=legs[k].ski,split=.175+.14*p.brake+.045*abs(p.lean)+p.cross*.093
       ski.position.set(k*split,.047*abs(tilt)+air*(.08+k*.056),-k*.14*p.lean*(1-p.cross))
       ski.rotation.set(air*(.18+k*.09+p.grab*.18),k*(p.brake*.27+air*.105),tilt*(1-p.cross))
       if(p.poseId>=3){
          const a=p.poseLevel
          ski.rotation.y+=k*a*(p.poseId===5?.46:p.poseId===6?-.46:.12)
          ski.rotation.x+=a*(p.poseId===4?-.39:k*.12)
          ski.position.z+=a*k*(p.poseId===3?.26:.08)
       }
       ski.updateMatrix()
     }
   },
   ankle:k=>V(0,.244,.04).applyMatrix4(legs[k].ski.matrix),
   plant(k,w,p,air){
     let m=legs[k].pole
     m.position.copy(w)
     const h=clamp(w.y/1.184,.24,.97)*(1-.65*air)*(1-.49*p.cross)
     m.quaternion.setFromUnitVectors(up,V(-k*.23,h,-sqrt(Math.max(.01,.947-h*h))).normalize())
   }
 }
}

const mountainCanvas=()=>document.createElement("canvas")
// A single, alpha-tested spruce mesh per terrain section. Recycle the material
// across sections, dispose the geometry when the section leaves the stream.
function naturalTrees({T,snow,center,start,end,edge,fixed,seed=917,canvas,low=false}){
 const {cos,sin,PI,min,max}=Math
 function sequence(n){
   return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
 }
 function winterSprays(){
   const rand=sequence(28117)
   const image=canvas()
   image.width=image.height=1024
   const ctx=image.getContext('2d')
   ctx.lineCap='round'
   function stroke(x,y,a,b,width,tint){
     ctx.strokeStyle=tint;ctx.lineWidth=width;ctx.beginPath()
     ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()
   }
   // Three needle/snow coverages. Branch space goes from stem at the left
   // to the new leader at the right. Colour variation follows the shoot.
   const needles=['#1c3731','#365242','#48685a','#668073','#82927b']
   for(let tile=0;tile<3;tile++){
     const top=tile*288,axis=top+144
     ctx.save();ctx.beginPath();ctx.rect(3,top+5,1018,278);ctx.clip()
     stroke(8,axis,934,axis,13,'#382f27')
     const sprays=[]
     for(let k of [-1,1])for(let j=0;j<31;j++){
       const t=(j+rand())/31
       const x=8+t*889,y=axis+4*sin(t*9)
       const a=min(988,x+(62+rand()*137)*(1-.34*t))
       const b=y+k*(49+rand()*67)*(1-.61*t)
       stroke(x,y,a,b,4+rand()*5,'#454536')
       for(let n=0;n<9;n++){
         const f=(n+.3)*.11,u=x+(a-x)*f,v=y+(b-y)*f
         const w=.55+.65*rand(),dx=(a-x)*.3+28*w,dy=(b-y)*.22+((n&1)?1:-1)*38*w
         const age=min(3,Math.floor(f*1.6+rand()*1.75))
         stroke(u,v,u+dx,v+dy,7*w,needles[age])
         // Cluster the fine needles by age rather than uniform white speckle.
         ctx.lineWidth=1.2+w;ctx.strokeStyle=needles[age+1];ctx.beginPath()
         for(let i=0;i<32;i++){
           const z=rand(),X=u+z*dx,Y=v+z*dy,d=(i&1?1:-1)*(.11+rand()*.17)*w
           ctx.moveTo(X,Y)
           ctx.lineTo(X+.22*dx-d*dy,Y+.22*dy+d*dx)
         }
         ctx.stroke()
       }
       if(rand()<[.14,.49,.84][tile])sprays.push([x,y,a,b])
     }
     for(const [x,y,a,b] of sprays){
       const radius=7+rand()*14
       for(let i=0;i<6;i++){
         const f=.16+i*.141,u=x+(a-x)*f,v=y+(b-y)*f
         const size=radius*(.75+.47*rand())*(1.1-.38*f)
         const tint=ctx.createLinearGradient(u,v-size,u,v+size)
         tint.addColorStop(0,'#f0f5ff');tint.addColorStop(.57,'#cbd8df');tint.addColorStop(1,'#718597')
         ctx.fillStyle=tint;ctx.beginPath();ctx.arc(u,v,size,0,PI*2);ctx.fill()
       }
     }
     ctx.restore()
   }
   ctx.fillStyle='#5d4941';ctx.fillRect(0,864,1024,128)
   const colors=['#271d19aa','#301f1a88','#827064aa','#bdab9799','#4d443caa']
   for(let i=0;i<4400;i++){
     const u=rand()*1024,v=868+rand()*109
     stroke(u,v,u+rand()*63,v+rand()*2,rand()*3+.5,colors[i%5])
   }
   ctx.fillStyle='#fff';ctx.fillRect(0,992,1024,32)
   const map=new T.CanvasTexture(image)
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   const foliage=new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true,alphaTest:.34,alphaToCoverage:true})
   // Cut only the branches between the chase camera and the rider.
   const rider=foliage.userData.rider={value:new T.Vector4()}
   foliage.onBeforeCompile=shader=>{
     shader.uniforms.subject=rider
     shader.vertexShader='varying vec3 branchWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbranchWorld=(modelMatrix*vec4(position,1.)).xyz;')
     shader.fragmentShader='uniform vec4 subject; varying vec3 branchWorld;\n'+shader.fragmentShader
     shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',`
        #include <alphatest_fragment>
        float gap=gl_FragCoord.z/gl_FragCoord.w;
        float keep=smoothstep(1.2,3.25,gap);
        if(subject.w>.5){
           vec3 aim=subject.xyz-cameraPosition;
           vec3 point=branchWorld-cameraPosition;
           float u=dot(aim,point)/max(.01,dot(aim,aim));
           if(u>.0&&u<1.)keep*=smoothstep(.39+u*.72,1.22+u*.81,length(point-aim*u));
        }
        if(keep<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
     `)
   }
   return foliage
 }
 const group=new T.Group()
 group.userData.treeCount=0
 if(fixed&&!fixed.length)return group
 const cache=naturalTrees.materials||(naturalTrees.materials=new WeakMap())
 if(!cache.has(T))cache.set(T,winterSprays())
 // Reuse staging arrays while the track streams. Otherwise repeated Array.push
 // creates several megabytes of garbage whenever a large stand enters view.
 const capacity=fixed?fixed.length:4*(Math.ceil((end-start)/4.4)+2)
 const limit=max(1,capacity)*(low?430:2820)
 let pool=naturalTrees.staging
 if(!pool||pool.n<limit){
   const n=max(limit,16384)
   naturalTrees.staging=pool={n,points:new Float32Array(3*n),uv:new Float32Array(2*n),
     colors:new Float32Array(3*n),indices:new Uint32Array(3*n)}
 }
 const {points,uv,colors,indices}=pool
 let countVertices=0,countIndices=0
 function vertex(x,y,z,u,v,r,g,b){
   const j=countVertices++,i=j*3
   points[i]=x;points[i+1]=y;points[i+2]=z
   uv[2*j]=u/1024;uv[2*j+1]=1-v/1024
   colors[i]=r;colors[i+1]=g;colors[i+2]=b
 }
 function quad(n,stride){
   const j=countIndices
   indices[j]=n;indices[j+1]=n+1;indices[j+2]=n+stride
   indices[j+3]=n+1;indices[j+4]=n+stride+1;indices[j+5]=n+stride
   countIndices+=6
 }
 function spruce(x,y,z,h,near,R,solid=false){
   const thick=solid?.25+R()*.073:(.012+R()*.006)*h,lean=(R()-.5)*(solid?.029:.066)
   const mature=solid&&h>13
   const skirt=mature?3.6+R()*2.4:h*(.12+.18*R()),spread=.239+.093*R()
   const frosted=R(),sag=.14+R()*.27,twist=R()*6.28
   const rings=near?8:6
   let first=countVertices
   for(let i=0;i<=rings;i++){
     const a=2*PI*i/rings,dx=cos(a)*thick,dz=sin(a)*thick
     vertex(x+dx,y-.66,z+dz,10,868+110*i/rings,.79,.78,.71)
     vertex(x+lean*h+dx*.08,y+h,z+dz*.08,1012,868+110*i/rings,.28,.33,.37)
     if(i)quad(first+2*(i-1),2)
   }
   // Asymmetric whorls around the trunk. Each spray has a convex spine
   // and two drooping shoulders. The outer tip curls up under fresh growth.
   const tiers=near?min(20,Math.ceil(8+h*1.02)):low?8:13
   for(let j=0;j<tiers;j++){
     const count=near?5:4,age=j/tiers
     const reach=min(mature?6.6:4.75,spread*h)*(.29+.71*min(1,.74+3*age))*Math.pow(1-age,.49)
     for(let k=0;k<count;k++){
       const a=twist+2*PI*k/count+j*2.4+.39*R()
       const dx=cos(a),dz=sin(a),length=reach*(.64+.49*R())
       const t=(j+R()*.74)/tiers
       const root=skirt+(h-skirt)*t+(mature?1.35*(1-t):0)
       const X=x+lean*root,Y=y+root
       const bend=sag+.25*R()-.52*t*t
       const tile=min(2,Math.floor(1.25*R()+frosted+.47*age))
       const half=length*(.32+.18*R()),shear=(R()-.5)*.19
       const lum=(.76+.58*t)*(.71+.42*R())
       const slices=near?3:2
       first=countVertices
       for(let i=0;i<=slices;i++){
         const f=i/slices
         const radial=f*length
         const w=half*(i===0?.29:i===slices?.47:1)
         const drop=length*(f*bend+.139*sin(f*PI))
         for(let m=-1;m<=1;m++){
           const d=w*m+shear*radial
           const off=m===0?0:(.71+.41*R())*w
           const light=lum*(.33+.68*f)*(m===0?1:.71)
           vertex(X+dx*radial-dz*d,Y-drop-off,z+dz*radial+dx*d,
              5+1013*f,tile*288+144+m*137,light*.89,light,light*.99)
         }
         if(i){const n=first+(i-1)*3;quad(n,3);quad(n+1,3)}
       }
       // Fill the core of the crown with shorter, rising leaders. They remain
       // visible in profile when the outer sprays are seen edge-on.
       const face=countVertices
       for(let f of [.03,.68])for(let m of [-1,1]){
         const u=length*f,d=half*m*.18
         const hue=lum*(f<.1?.46:.88)
         const rise=length*(m*.24+f*(.27-bend)-.04)
         vertex(X+dx*u-dz*d,Y+rise,z+dz*u+dx*d,
            f<.1?5:1018,tile*288+144-m*136,hue*.81,hue,hue*.99)
       }
       quad(face,2)
       // Rounded snow cornices sit on individual boughs, with a cool underside.
       if(near&&tile&&length>.62&&R()<.16+.18*frosted){
         const f0=.22+.24*R(),f1=.62+.26*R()
         const depth=min(.18,half*.39),radius=half*(.42+.34*R())
         first=countVertices
         for(let i=0;i<4;i++){
           const f=f0+(f1-f0)*i/3,radial=length*f
           const yCap=Y-length*(f*bend+.139*sin(f*PI))
           const amount=i===0||i===3?.21:.77+R()*.29
           for(let m=-1;m<=1;m++){
             const d=radius*amount*m+shear*radial
             const albedo=(m===0?.96:.67)*(.72+.26*t)
             vertex(X+dx*radial-dz*d,yCap+depth*amount*(m===0?.98:-.68),z+dz*radial+dx*d,
                 512,1007,.85*albedo,.93*albedo,albedo)
           }
           if(i){const n=first+(i-1)*3;quad(n,3);quad(n+1,3)}
         }
       }
     }
   }
   group.userData.treeCount++
 }
 // A global lattice keeps overlaps identical when switching 24/48m windows.
 if(fixed){
   for(const tree of fixed){
     const {x,s,h}=tree
     if(!Number.isFinite(x)||!Number.isFinite(s)||!(h>0))continue
     const y=snow(s,x)
     if(!Number.isFinite(y))continue
     const R=sequence(Math.imul(Math.round(x*128),13086691)^Math.imul(seed+Math.round(s*128),0x5bd1e995))
     const near=tree.near??(!center||Math.abs(center(s)-x)<16)
     spruce(x,y,-s,h,!low&&near,R,tree.solid)
   }
 }else for(let side of [-1,1])for(let layer=0;layer<(low?1:2);layer++){
   const spacing=layer?4.4:5.15
   for(let i=Math.floor(start/spacing);i<Math.ceil(end/spacing);i++){
     const R=sequence(Math.imul(i+4413,13086691)^Math.imul(seed+side*71+layer*433,0x5bd1e995))
     const s=(i+.16+.68*R())*spacing
     if(s<start||s>=end)continue
     const opening=sin(s*.055+side*1.63)+.45*cos(s*.138-1.71*side)
     if(opening>(layer?.78:1.08))continue
     const border=edge?edge(s,side):center(s)+side*4.7
     const x=border+side*(layer?6.6+R()*10:1.44+R()*3.22),y=snow(s,x)
     if(!Number.isFinite(y)||!Number.isFinite(x))continue
     const h=R()<.18?2.1+R()*3.1:(layer?8:7)+R()*10
     spruce(x,y,-s,h,!low&&!layer,R)
   }
 }
 if(countVertices){
   const geometry=new T.BufferGeometry()
   geometry.setAttribute('position',new T.BufferAttribute(points.slice(0,countVertices*3),3))
   geometry.setAttribute('uv',new T.BufferAttribute(uv.slice(0,countVertices*2),2))
   geometry.setAttribute('color',new T.BufferAttribute(colors.slice(0,countVertices*3),3))
   const Index=countVertices<65536?Uint16Array:Uint32Array
   geometry.setIndex(new T.BufferAttribute(new Index(indices.subarray(0,countIndices)),1))
   geometry.computeVertexNormals()
   const trees=new T.Mesh(geometry,cache.get(T))
   trees.castShadow=trees.receiveShadow=true
   group.add(trees)
 }
 return group
}

// Apply once when a rider is assembled. A shared panorama can supply specular
// reflections across the whole field. The scene owns the panorama's lifetime.
function naturalRider(root,T,environment=null){
 if(!root||root.userData.naturalRider)return root
 root.userData.naturalRider=true
 const materials=new Set()
 root.traverse(mesh=>{
   if(!mesh.isMesh||!mesh.material)return
   if(mesh.material.isMeshStandardMaterial)mesh.receiveShadow=true
   if(materials.has(mesh.material))return
   const m=mesh.material
   materials.add(m)
   if(m.isShaderMaterial&&m.uniforms.alps&&m.uniforms.hot){
     // Reflect in world space so the mountain horizon stays fixed as the head
     // turns. Keep the visor's existing amber/cyan optical coating.
     m.fragmentShader=m.fragmentShader.replace('vec3 reflection=texture2D(alps,q).rgb;',`
       vec3 worldRay=normalize((vec4(r,0.)*viewMatrix).xyz);
       float longitude=atan(worldRay.x,-worldRay.z)*.159155;
       vec2 visorUV=vec2(.5+longitude*2.16,.49+.19*worldRay.y+.23*(glass.y-.5));
       vec3 reflection=texture2D(alps,visorUV).rgb;
       float lowSnow=1.-smoothstep(-.18,.03,worldRay.y);
       reflection=mix(reflection,vec3(.31,.43,.59),lowSnow*.38);
     `).replace('gl_FragColor=vec4(color,1.);',`
       vec3 coating=mix(vec3(.13,.5,.81),vec3(.86,.22,.075),hot);
       color=mix(color*.63,reflection*(.36+coating*1.18),.54+.22*edge);
       color+=.23*pow(1.-abs(glass.y-.51),36.)*reflection;
       gl_FragColor=vec4(color,1.);
     `)
     m.needsUpdate=true
     return
   }
   if(!m.isMeshStandardMaterial)return
   if(environment)m.envMap=environment
   m.needsUpdate=true
   if(mesh.isSkinnedMesh&&mesh.geometry.attributes.skinWeight){
     mesh.receiveShadow=true
     m.envMapIntensity=.28
     if(m.map)m.map.anisotropy=Math.max(m.map.anisotropy,4)
     finishCoat(mesh,m)
   }else{
     const shape=mesh.geometry.type
     const strip=shape==='BufferGeometry'&&mesh.geometry.attributes.position.count
     const deck=strip===147||strip===98||strip===26
     if(deck){
       // Pressed base, thin steel edges and clear-coated graphics.
       m.roughness=strip===98?.27:.44
       m.metalness=strip===98?.63:.13
       m.envMapIntensity=.51
     }else if(m.metalness>.1){
       m.roughness=.26
       m.envMapIntensity=.67
     }else{
       m.envMapIntensity=.24
       m.roughness=Math.max(m.roughness,.54)
     }
   }
 })
 return root

 function finishCoat(mesh,material){
   const bones=mesh.skeleton.bones
   const g=mesh.geometry,ids=g.attributes.skinIndex,weights=g.attributes.skinWeight
   // Use bone weights to preserve the boundary between fur and fabric across
   // both UV seams and suit recolouring. The masks move with the animation.
   const masks=new Uint8Array(ids.count*2)
   for(let i=0;i<ids.count;i++){
     let fur=0,cloth=0
     for(let j=4*i;j<4*i+4;j++){
       const name=bones[ids.array[j]].name
       if(/Tail|Head|Ear/.test(name))fur+=weights.array[j]
       else if(!/Hand|Foot/.test(name))cloth+=weights.array[j]
     }
     masks[i*2]=Math.round(255*fur)
     masks[i*2+1]=Math.round(255*cloth)
   }
   g.setAttribute('surfaceKind',new T.BufferAttribute(masks,2,true))
   // A narrow fringe of tapered tufts breaks the hard edge of the fox tail.
   // Each root inherits its source vertex's UV, skin and morph data.
   if(bones.some(b=>b.name==='TailTip'))tailFringe(g,bones)
   const old=material.onBeforeCompile,cache=material.customProgramCacheKey()
   material.customProgramCacheKey=()=>cache+'-winter-fibre-v1'
   material.onBeforeCompile=function(shader,renderer){
     old.call(this,shader,renderer)
     const vary='varying vec3 coatRest; varying vec2 coatKind;\n'
     shader.vertexShader=vary+'attribute vec2 surfaceKind;\n'+shader.vertexShader.replace(
       '#include <begin_vertex>','#include <begin_vertex>\ncoatRest=position;coatKind=surfaceKind;')
     shader.fragmentShader=vary+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
       #include <normal_fragment_maps>
       float pile=coatKind.x;
       float shell=coatKind.y;
       // Filter subpixel threads before shading to avoid shimmer at speed.
       vec2 weave=vec2(coatRest.x+.34*coatRest.z,coatRest.y-.52*coatRest.z);
       float coverage=1.-smoothstep(.0011,.0055,max(length(dFdx(weave)),length(dFdy(weave))));
       float thread=sin(weave.x*1320.)*sin(weave.y*1430.)*coverage;
       float rib=sin(weave.y*144.+2.8*sin(weave.x*27.)+1.8*cos(weave.y*58.));
       float fold=sin(weave.x*53.+sin(weave.y*75.));
       float nap=sin(coatRest.x*530.+coatRest.y*146.+coatRest.z*165.+fold*5.)*coverage;
       float finish=shell*(rib*.053+fold*.028+thread*.065)+pile*nap*.098;
       diffuseColor.rgb*=1.+finish;
       roughnessFactor=clamp(.48+.19*shell+.33*pile+.14*finish,.39,.95);
       vec3 feltDx=dFdx(-vViewPosition),feltDy=dFdy(-vViewPosition);
       vec3 feltA=cross(feltDy,normal),feltB=cross(normal,feltDx);
       float feltArea=dot(feltDx,feltA);
       float relief=shell*(rib*.00078+fold*.00094+thread*.00012)+pile*nap*.00031;
       vec3 ridgeN=(feltA*dFdx(relief)+feltB*dFdy(relief))/max(1.e-9,abs(feltArea));
       normal=normalize(normal-sign(feltArea)*ridgeN);
     `).replace('#include <opaque_fragment>',`
       // Grazing highlights pick up the actual lighting on the suit and tail.
       float grazing=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);
       vec3 fibres=(.28*diffuseColor.rgb+.025)*reflectedLight.indirectDiffuse;
       outgoingLight+=fibres*grazing*grazing*(.26*shell+2.5*pile);
       #include <opaque_fragment>
     `)
   }
 }

 function tailFringe(g,bones){
   const a=g.attributes,src=[],offsets=[],extra=[]
   const n=new T.Vector3(),flow=new T.Vector3(),cross=new T.Vector3()
   let seed=9242
   const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
   const count=a.position.count
   for(let i=0;i<count;i++){
     if(!/^Tail/.test(bones[a.skinIndex.getX(i)].name)||rand()<.28)continue
     n.fromBufferAttribute(a.normal,i).normalize()
     flow.set(.56+.12*rand(),-.72,-.12+rand()*.19)
     cross.crossVectors(n,flow).normalize()
     const tuft=.011+.021*rand(),width=.0021+.0037*rand()
     flow.addScaledVector(n,-flow.dot(n)).normalize().multiplyScalar(tuft)
     flow.addScaledVector(n,tuft*(.36+.37*rand())).addScaledVector(cross,width*(rand()-.5))
     const idx=count+src.length
     for(const sign of [-1,1,0]){
       src.push(i)
       if(sign===0)offsets.push(flow.x,flow.y,flow.z)
       else offsets.push(cross.x*sign*width-n.x*.001,cross.y*sign*width-n.y*.001,cross.z*sign*width-n.z*.001)
     }
     extra.push(idx,idx+1,idx+2,idx+2,idx+1,idx)
   }
   function extend(attr,move){
     const size=attr.itemSize,out=new attr.array.constructor((count+src.length)*size)
     out.set(attr.array)
     for(let j=0;j<src.length;j++)for(let k=0;k<size;k++){
       out[(count+j)*size+k]=attr.array[src[j]*size+k]+(move?offsets[j*3+k]:0)
     }
     return new T.BufferAttribute(out,size,attr.normalized)
   }
   for(const key in a)g.setAttribute(key,extend(a[key],key==='position'))
   for(const key in g.morphAttributes){
     g.morphAttributes[key]=g.morphAttributes[key].map(v=>extend(v,key==='position'&&!g.morphTargetsRelative))
   }
   g.setIndex(Array.from(g.index.array).concat(extra))
 }
}

// Reproject world points from depth. A short shutter follows the actual
// camera travel; close branches streak more than the distant skyline.
function mountainLens(){
 const basic=()=>renderer.render(scene,camera)
 if(soft||!renderer.capabilities.isWebGL2||!gl.getExtension('EXT_color_buffer_float'))return basic
 const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:Math.min(low?2:4,renderer.capabilities.maxSamples)})
 target.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 const post=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const old=new T.Matrix4(),world=new T.Matrix4(),previous=new T.Vector3()
 const params={
   frame:{value:target.texture},zBuffer:{value:target.depthTexture},previousFrame:{value:new T.Matrix4()},
   size:{value:new T.Vector2()},shutter:{value:0},focus:{value:new T.Vector3()},
   sunDepth:{value:null},lightProject:{value:new T.Matrix4()},beam:{value:0},
 }
 const material=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:params,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 #include <packing>
 varying vec2 v;uniform sampler2D frame,zBuffer,sunDepth;
 uniform mat4 previousFrame,lightProject;
 uniform vec2 size;uniform vec3 focus;uniform float shutter,beam;
 float eyeDist(float z){return .044/(1.-.99991538*z);}
 void main(){
    float z=texture2D(zBuffer,v).x,d=eyeDist(z);
    vec4 clip=vec4(v*2.-1.,2.*z-1.,1.);
    vec4 prior=previousFrame*clip;
    vec2 shift=shutter*(v-.5-.5*prior.xy/max(.04,prior.w));
    vec2 rel=(v-focus.xy)*vec2(size.x/size.y,1.);
    float protect=1.-smoothstep(.155,.355,length(rel));
    shift*=1.-protect*(1.-smoothstep(1.,2.5,abs(d-focus.z)));
    shift/=max(1.,length(shift)*15.);
    vec3 color=texture2D(frame,v).rgb;
    float weight=1.;
    if(dot(shift,shift)>.00000035){
       for(int i=0;i<${low?5:8};i++){
          vec2 uv=v+shift*((float(i)+.5)/${low?5:8}.-.5);
          float w=1.-smoothstep(.35,1.+.19*d,abs(eyeDist(texture2D(zBuffer,uv).x)-d));
          color+=texture2D(frame,uv).rgb*w;weight+=w;
       }
    }
    color/=weight;
    if(d<${low?0:32}.){
       vec2 dir=vec2(1.,0.);
       float ao=0.;
       for(int i=0;i<10;i++){
         float radius=(float(i)+1.)*.015;
         vec2 stepUV=dir*radius*vec2(size.y/size.x,1.)/max(1.,d);
         float gap=d-eyeDist(texture2D(zBuffer,v+stepUV).x);
         ao+=smoothstep(.012+radius*.74,.045+radius,gap)*(1.-smoothstep(.14,.52,gap));
         dir=mat2(-.737,.676,-.676,-.737)*dir;
       }
       color*=1.-.052*ao;
    }
    if(${low?"false":"beam>.001"}){
       // Volumetric sunlight through the current shadow map, in light space.
       vec4 endRay=lightProject*clip;
       vec4 origin=lightProject*vec4(0.,0.,1.,0.);
       vec3 eye=origin.xyz/origin.w;
       vec3 ray=endRay.xyz/endRay.w-eye;
       float spanZ=min(d,31.);
       vec3 inc=ray*(spanZ/(d*10.));
       float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
       vec3 pos=eye+inc*jitter;
       float sunlit=0.;
       for(int i=0;i<10;i++){
         vec2 bound=abs(pos.xy-.5);
         float fade=1.-smoothstep(.39,.495,max(bound.x,bound.y));
         float depth=unpackRGBAToDepth(texture2D(sunDepth,pos.xy));
         sunlit+=fade*step(pos.z,depth);
         pos+=inc;
       }
       color+=vec3(1.,.94,.83)*beam*spanZ*.00067*sunlit;
    }
    color*=1.-.39*smoothstep(.24,.79,length(v-.5));
    color+=vec3(.001,.002,.004);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 }`
 })
 post.add(new T.Mesh(new T.PlaneGeometry(2,2),material))
 let fresh=true,slowFrames=0,lightweight=false
 return (speed,h,reset)=>{
    // Avoid persistent missed frames on slow GPUs. Use the normal scene
    // after sustained pressure, ignoring pauses, loads and replay cuts.
    if(low&&!lightweight&&speed>.2&&!reset&&h>.001){
       slowFrames=Math.max(0,slowFrames+(h>.042?1:-.5))
       if(slowFrames>36){lightweight=true;target.dispose()}
    }
    if(lightweight)return basic()
    renderer.getDrawingBufferSize(params.size.value)
    target.setSize(params.size.value.x,params.size.value.y)
    renderer.setRenderTarget(target);renderer.render(scene,camera)
    world.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse)
    params.previousFrame.value.multiplyMatrices(old,world)
    old.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    const focus=params.focus.value.set(p.x,p.y+.9,-p.s).applyMatrix4(camera.matrixWorldInverse)
    const distance=-focus.z
    focus.applyMatrix4(camera.projectionMatrix).multiplyScalar(.5).addScalar(.5)
    focus.z=distance
    params.shutter.value=(fresh||reset||!h||camera.position.distanceTo(previous)>2.8)?0:Math.min(.96,.015/h)*Math.min(1,speed*3)
    previous.copy(camera.position);fresh=false
    if(sun.shadow.map){
       params.sunDepth.value=sun.shadow.map.texture
       params.lightProject.value.multiplyMatrices(sun.shadow.matrix,world)
       params.beam.value=(sun.intensity/5.5)*(.18+.82*smooth(-.18,.85,camera.getWorldDirection(V()).dot(lightZ)))
    }
    renderer.setRenderTarget(null);renderer.render(post,flat)
 }
}

// Shared renderer for the summit and small-screen builds. All four sources
// ship with the game. Asset creation is separate from per-chunk geometry.
const mountainMaps=[
 photo('snow.501fade48a47.webp'),photo('snow.a461c7a21d3f.webp'),
 photo('snow.58553aa0f7e9.webp'),photo('snow.434bc58930b1.webp')
]
const mountainsLite=low||!renderer.capabilities.isWebGL2
for(const [i,m] of mountainMaps.entries()){
 m.wrapS=m.wrapT=T.RepeatWrapping
 m.anisotropy=mountainsLite?2:8
 if(i%2)m.colorSpace=T.NoColorSpace
}
function naturalSurface(){
 const [powderColor,powderHeight,stoneColor,stoneHeight]=mountainMaps
 const baseShader=snowMat.onBeforeCompile
 snowMat.map=powderColor
 snowMat.bumpMap=powderHeight
 snowMat.bumpScale=.002
 snowMat.roughness=.77
 snowMat.onBeforeCompile=shader=>{
   baseShader(shader)
   Object.assign(shader.uniforms,{crust:{value:powderHeight},rockD:{value:stoneColor},rockH:{value:stoneHeight}})
   shader.vertexShader='attribute float exposure; varying vec4 snowXYZ; varying vec3 ridgeN;\n'+shader.vertexShader
     .replace('#include <begin_vertex>','#include <begin_vertex>\nsnowXYZ=vec4(position,exposure);ridgeN=normal;')
   shader.fragmentShader='uniform sampler2D crust,rockD,rockH;varying vec4 snowXYZ;varying vec3 ridgeN;\n'+shader.fragmentShader
     .replace('#include <map_fragment>',`
       vec3 loc=snowXYZ.xyz;
       vec2 slope=loc.xz;
       vec2 windUV=mat2(.87,.49,-.49,.87)*slope*vec2(.034,.065);
       float drift=texture2D(crust,windUV).r;
       vec2 iceUV=slope*vec2(.206,.172)+vec2(.09,.031)*drift;
       float powder=texture2D(crust,iceUV).r;
       vec3 crystals=texture2D(map,iceUV).rgb;
       float grainSnow=${mountainsLite?'powder':'texture2D(crust,windUV*15.31).r'};
       float bed=powder*.46+drift*.31+grainSnow*.23;
       // Faint wind-scoured ripples and fine groomer lines. Filter the pitch
       // at grazing angles so the grooves do not crawl across the image.
       float ripple=loc.x*96.+drift*4.3+sin(loc.z*.85)*.2;
       float visible=1.-smoothstep(.34,2.4,fwidth(ripple));
       float cord=cos(ripple)*visible*smoothstep(.27,.68,drift);
       bed+=cord*.034;
       float gust=texture2D(crust,windUV*vec2(.53,1.41)+.32*powder).r;
       float fleecy=texture2D(crust,iceUV*vec2(3.6,.96)+.044*drift).r;
       bed+=(gust-.5)*.24+(fleecy-.5)*.215;
       float sheen=smoothstep(.18,.79,bed);
       vec3 softColor=mix(vec3(.35,.527,.78),vec3(.99,.998,1.025),sheen);
       diffuseColor.rgb*=softColor*mix(vec3(1.),crystals,.42);
       vec3 faceRock=normalize(ridgeN);
       float rockMask=0.;
       float roughRock=0.;
       if(snowXYZ.w>.001){
         // Interpolate samples, never UVs. Interpolating position across two
         // projections smears a distant cliff into concentric rings.
         float across=smoothstep(.37,.81,abs(faceRock.x));
         float seam=loc.y+.19*loc.x-.17*loc.z;
         vec2 along=vec2(loc.z+.17*loc.y,seam)*vec2(.138,.161);
         vec2 wall=vec2(loc.x-.17*loc.y,seam)*vec2(.138,.161);
         float ledge=mix(texture2D(rockH,wall).r,texture2D(rockH,along).r,across);
         vec3 slate=mix(texture2D(rockD,wall).rgb,texture2D(rockD,along).rgb,across);
         float layer=${mountainsLite?'ledge':'texture2D(rockH,vec2(.33*(loc.z+loc.x),seam*.42)+.13*ledge).r'};
         roughRock=.79*ledge+.21*layer;
         rockMask=smoothstep(.28,.71,snowXYZ.w+.78*(roughRock-.5)+.38*(drift-.5)+.33*(powder-.5));
         float grayRock=dot(slate,vec3(.3,.57,.13));
         vec3 stoneTint=mix(slate,grayRock*vec3(.72,.78,.9),.61);
         diffuseColor.rgb=mix(diffuseColor.rgb,stoneTint*(.51+.75*roughRock),rockMask);
       }
     `).replace('#include <normal_fragment_maps>',`
       #include <normal_fragment_maps>
       float reliefHeight=mix(.082*powder+.158*drift+.009*grainSnow+.0014*cord+.013*fleecy+.052*gust,.38*roughRock-.034,rockMask);
       vec2 reliefSlope=vec2(dFdx(reliefHeight),dFdy(reliefHeight));
       normal=perturbNormalArb(-vViewPosition,normal,reliefSlope,faceDirection);
       roughnessFactor=mix(.39+.39*sheen,.9,rockMask);
     `).replace('#include <opaque_fragment>',`
       // Light from isolated grains, fixed in the snow and faded before
       // a glint becomes smaller than a pixel.
       float coverage=1.-smoothstep(.42,1.35,length(fwidth(slope*47.)));
       if(coverage>0. && rockMask<.5){
         vec2 facet=slope*47.;
         float id=fract(sin(dot(floor(facet),vec2(13.79,43.17)))*15827.082);
         float fleck=(1.-smoothstep(.1,.4,length(fract(facet)-.5)))*smoothstep(.98,.999,id);
         float sunlit=smoothstep(.6,1.6,outgoingLight.r);
         outgoingLight+=vec3(.76,.85,1.)*coverage*fleck*sunlit;
       }
       #include <opaque_fragment>
     `)
 }
 snowMat.needsUpdate=true
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=.89
 // Grazing autumn sun casts lengthwise tree shadows across the piste.
 sunOffset.set(35,18,-29)
 lightZ.copy(sunOffset).normalize()
 lightX.copy(up).cross(lightZ).normalize()
 lightY.copy(lightZ).cross(lightX)
 const ambient=scene.children.find(o=>o.isHemisphereLight)
 ambient.color.setHex(0xb3d0ff)
 ambient.groundColor.setHex(0x98accc)
 for(const fill of scene.children)if(fill.isDirectionalLight&&fill!==sun)fill.intensity*=.36
 sun.shadow.normalBias=.012
}
function distantAir(){
 const original=sky.material.onBeforeCompile
 sky.material.onBeforeCompile=shader=>{
   original(shader)
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      outgoingLight=mix(outgoingLight,vec3(.37,.49,.71),.065*(1.-evening)*(1.-blizzard));
      #include <opaque_fragment>
   `)
 }
 sky.material.needsUpdate=true
}
const highSun=new T.Color(0xffedd7),mountainAir=new T.Color(0x84a8d2)
function daylight(ambient,p,z,late){
 const amount=(1-smooth(.22,.82,z))*(1-late)*(polar?.17:1)
 scene.fog.density+=amount*(northFace?.00035:france||wyoming||italy?.0012:!trailNo?.0032:.0039)
 scene.fog.color.lerp(mountainAir,amount*.69)
 sun.color.lerp(highSun,amount*(italy?.21:.68))
 const shade=canada?.68:temple&&season8?.28+.63*cedarRun(p.s):temple?.38:!trailNo?span(p.s,455,577,1120,1260):0
 sun.intensity*=1+.51*amount
 ambient.intensity*=1-(.50+.12*shade)*amount
 scene.fog.density-=.0017*amount*shade
}
// Keep sidewalls outside both possible racing lines, even at a fork.
// Adjacent chunks sample an identical extra row for shared vertex normals.
function flank(g,start){
 if(polar||northFace||france||wyoming||italy||start<0||start>=end-360)return
 const rows=mountainsLite?16:32,cols=mountainsLite?13:22
 for(const side of [-1,1]){
   const pos=[],col=[],uv=[],exp=[],idx=[]
   const bell=(s,c,w)=>Math.exp(-(((s-c)/w)**2))
   let high=0
   for(let i=-1;i<=rows+1;i++){
     const s=start+24*i/rows,sectionData=section(s)
     const edge=side>0?sectionData.r:sectionData.l
     const forestCut=!trailNo?(1-smooth(1090,1200,s))*(.76+.29*sin(s*.033+side*1.82)):0
     const cut=Math.max(side>0?sectionData.right:sectionData.mount,forestCut)
     const opening=1-smooth(.04,.74,Math.max(lake(s),town(s),plain(s)))
     const first=!trailNo?(side<0?bell(s,40,24)+bell(s,151,38):bell(s,95,28)+bell(s,219,43)):0
     const mass=Math.min(1,cut*.91+first*.67)*opening*smooth(0,24,s)*(1-smooth(end-470,end-360,s))
     high=Math.max(high,mass)
     const dy=snow(s,edge,sectionData)
     const foot=3.1+3.4*(1+sin(s*.051+side*1.9))+.72*sin(s*.51)
     for(let j=0;j<=cols;j++){
       const t=j/cols,r=t*20+t*t*22,f=smooth(0,.18,t)
       const crag=ribs(s+side*8,r+side*19)
       const x=edge+side*(foot+r+f*crag*.95)
       const pitch=.15*smooth(0,.22,t)+.6*smooth(.15,.39,t)+.25*smooth(.3,.69,t)
       const cap=.75+.22*sin(s*.12+side*5)+.22*noise2(s/13,r/9)
       const altitude=mass*59*pitch*cap*(1-smooth(.59,1,t))
       const y=dy-2.1+altitude+f*mass*(crag*5+1.9*cos(r*1.4+s*.14))-(1-mass)*24-smooth(.67,1,t)*48
       const v=pos.length/3
       pos.push(x,y,-s);uv.push(x/7,-s/7)
       col.push(.9,.94,.99);exp.push(0)
       if(j&&i>=0){
         const a=v-cols-2
         if(side>0)idx.push(a,a+1,v,a,v,v-1)
         else idx.push(a,v,a+1,a,v-1,v)
       }
     }
   }
   if(high<.12)continue
   const geo=new T.BufferGeometry()
   for(const [name,arr,n] of [['position',pos,3],['color',col,3],['uv',uv,2],['exposure',exp,1]])geo.setAttribute(name,new T.Float32BufferAttribute(arr,n))
   geo.setIndex(idx);geo.computeVertexNormals()
   const norm=geo.attributes.normal
   for(let i=0;i<norm.count;i++)geo.attributes.exposure.setX(i,1.1*(1-smooth(.28,.81,norm.getY(i))))
   geo.setDrawRange(cols*6,cols*6*rows)
   const m=mesh(g,geo,snowMat)
   m.castShadow=!mountainsLite
 }
}
// Nearby trees screen the diffuse sky even where there is no moving shadow.
// Apply in world space, including trees in the adjacent chunks, so that the
// visible snow colour is continuous at the streaming boundaries.
function forestFloor(a,b,grid,step,rows,rgb){
 for(const tree of forest){
   const r=5.7
   if(tree.s<a-r||tree.s>b+r)continue
   const first=Math.max(0,Math.ceil((tree.s-r-a)/step))
   const last=Math.min(rows.length-2,Math.floor((tree.s+r-a)/step))
   for(let j=first;j<=last;j++){
     const dz=a+j*step-tree.s,xx=tree.x-rows[j].c
     for(let i=0;i<grid.length;i++){
       const dx=grid[i]-xx
       if(Math.abs(dx)>r)continue
       const d=dx*dx+dz*dz
       if(d>=r*r)continue
       const shadow=.47*Math.exp(-d*1.85)+.34*(1-smooth(.04,r*r,d))
       const k=(j*grid.length+i)*3
       rgb[k]*=1-shadow;rgb[k+1]*=1-.91*shadow;rgb[k+2]*=1-.75*shadow
     }
   }
 }
}
function mountainForest(g,a,trees){
 // Clusters of spruce hug the bank. Place only outside the collision
 // corridor. Skip the ice basins, cliff panoramas, lifts and finish villages.
 const woods=canada||(!trailNo&&a>=24&&a<1176)||temple&&(a>550&&a<1050||season8&&cedarRun(a+12)>.12)
 if(woods&&a<end-480){
   let state=Math.imul(a+7381,13477613)>>>0
   const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
   for(const k of [-1,1])for(let j=0;j<(mountainsLite?6:11);j++){
     const t=a+24*rand(),edge=banks(t)[k>0?3:0]
     const opening=sin(t*.069+k*1.05)+.53*cos(t*.131-k)
     if(opening>1.06&&!temple||(!trailNo&&k>0&&t>130&&t<314))continue
     const dx=j<5?.85+rand()*2.45:3+rand()*9
     const x=edge+k*dx
     if(trees.some(q=>Math.abs(q.s-t)<2.4&&Math.abs(q.x-x)<1.65))continue
     const h=(rand()<.17?3.4+rand()*4:12.5+rand()*11)*(1-.22*opening)
     trees.push({x,s:t,h,near:j<3})
   }
 }
 if(temple&&season8&&cedarRun(a+12)>.1){
   for(const tree of trees){
     const c=cedarRun(tree.s)
     tree.h*=1+c*(.17+.13*sin(tree.s*.27))
     if(Math.abs(tree.x-road(tree.s))<12)tree.near=true
   }
 }
 if(trees.length){
   const spruce=naturalTrees({T,snow,center:road,seed:4381+trailNo,low:mountainsLite,fixed:trees,canvas:mountainCanvas})
   g.add(spruce)
 }
 flank(g,a)
}

// Round the snow cap where it settles on the high ledges. The outcrop is
// transformed by the same ground slope as its original collision volume.
// Bake once with the rest of this section to reuse the terrain shader.
function granite(g,o){
 const shape=new T.IcosahedronGeometry(1,mountainsLite?3:7)
 const point=shape.attributes.position
 for(let j=0;j<point.count;j++){
    const x=point.getX(j),y=point.getY(j),z=point.getZ(j)
    const slab=t=>Math.sign(t)*Math.pow(Math.abs(t),.72)
    const vein=noise2(x*2.3+o.s,y*4.8-z*1.8+o.x)
    const ledge=noise2(z*3.1-o.s,x*3.1+.8*y)
    const scale=.98+.11*vein+.08*ledge
    const cap=smooth(.48,.85,y)
    point.setXYZ(j,slab(x)*scale*o.w*.526,o.h*(.27+.725*slab(y)*scale+.068*cap+.075*x),slab(z)*o.d*.54*scale)
 }
 shape.computeVertexNormals()
 mesh(g,shape,snowMat)
}

// Each flurry uses its world position in the same shadow map as the snow.
// A broad translucent fan carries the fine grains, with a few dense flecks.
function snowPlume(sprite,index){
 const m=sprite.material
 m.rotation=index*2.4
 const lightMap={value:null}
 sprite.onBeforeRender=()=>{lightMap.value=sun.shadow.map?.texture}
 m.onBeforeCompile=shader=>{
    shader.uniforms.shadeMap=lightMap
    shader.uniforms.toLight={value:sun.shadow.matrix}
    shader.vertexShader='varying vec3 litCoord;uniform mat4 toLight;\n'+shader.vertexShader
      .replace('#include <uv_vertex>','#include <uv_vertex>\nlitCoord=(toLight*modelMatrix[3]).xyz;')
    shader.fragmentShader='#include <packing>\nvarying vec3 litCoord;uniform sampler2D shadeMap;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        float shade=unpackRGBAToDepth(texture2D(shadeMap,litCoord.xy));
        float key=step(litCoord.z-.0006,shade);
        outgoingLight*=mix(vec3(.166,.226,.34),vec3(1.05,1.05,1.07),key);
        vec2 drift=vMapUv-.5;
        float clumps=sin(39.*drift.x+sin(drift.y*31.))*cos(27.*drift.y+sin(47.*drift.x));
        diffuseColor.a*=.41+.18*clumps;
        #include <opaque_fragment>`)
 }
}

// Low stone ribs, scree and knee-high sprays. These belong to the streamed
// bank, not to the collision or input simulation. Reuse the terrain program
// and the resident spruce atlas, with at most two draws per section.
function pisteMargins(result,a){
 if(a<0||a>=end-480||polar||france||northFace||plain(a+12)>.3||lake(a+12)>.1||town(a+12)>.1)return
 let seed=Math.imul(a+971,13086691)^Math.imul(trailNo+172,1597334677)
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const foliage=!mountainsLite&&naturalTrees.materials?.get(T)
 const pack=()=>({pos:[],uv:[],col:[],idx:[],rock:[]})
 const slab=pack(),brush=pack()
 function emit(buf,material){
   if(!buf.pos.length)return
   const geo=new T.BufferGeometry()
   for(const [key,array,n] of [['position',buf.pos,3],['color',buf.col,3],['uv',buf.uv,2],['exposure',buf.rock,1]]){
     if(array.length)geo.setAttribute(key,new T.Float32BufferAttribute(array,n))
   }
   geo.setIndex(buf.idx);geo.computeVertexNormals()
   const item=mesh(result,geo,material)
   item.castShadow=!mountainsLite
 }
 // Bound an entire outcrop against the outer bank, even on the bow of a
 // switchback. A small headroom covers the spaces between samples.
 function outside(s,k,r,d){
   let edge=-Infinity
   const n=Math.ceil(2.8*r)
   for(let i=-n;i<=n;i++)edge=Math.max(edge,k*banks(s+i*.5)[k<0?0:3])
   return k*(edge+1.4*r+.56+d)
 }
 function block(x,s,r,h,yaw){
   const n=mountainsLite||r<.45?6:11
   const y=snow(s,x),cs=cos(yaw),sn=sin(yaw),depth=.55+.36*rnd()
   const frost=.51+.23*rnd(),shear=(rnd()-.5)*.32,lean=(rnd()-.5)*.31
   const foot=slab.pos.length/3
   const rings=[[-1.65,.84,1.2,.41],[.02,1,1.19,.69],[frost-.13,.95,1.11,.77],
     [frost,.98,.47,.83],[frost+.11,.91,0,.97],[.94,.61,0,1]]
   const perimeter=[]
   for(let j=0;j<n;j++){
     const t=2*PI*(j+.36*rnd())/n
     const cut=v=>Math.sign(v)*Math.pow(abs(v),.68)
     const u=cut(cos(t))*(.78+.25*rnd()),v=cut(sin(t))*depth*(.84+.19*rnd())
     perimeter.push([cs*u-sn*v,sn*u+cs*v,(rnd()-.5)*.23])
   }
   function vert(dx,dz,vertical,rock,c){
     const X=x+dx*r,Z=-s+dz*r
     // Sink the skirt below the descending face, including where the
     // coarse outer terrain grid interpolates a narrow, steep gully.
     const skirt=vertical< -1?.42+1.3*r:0
     slab.pos.push(X,y+vertical*h+lean*r*dx+.14*r*dz-skirt,Z)
     slab.uv.push(X/7,Z/7);slab.rock.push(rock)
     slab.col.push(.90*c,.95*c,c)
   }
   for(let i=0;i<rings.length;i++){
     const [level,scale,rock,c]=rings[i]
     for(let j=0;j<n;j++){
       const [u,v,cut]=perimeter[j],f=scale+(rnd()-.5)*.064
       vert(u*f+shear*level,v*f,level+cut*(i===5?.35:1),rock,c)
       if(i){
         const left=foot+(i-1)*n+j,right=foot+(i-1)*n+(j+1)%n
         slab.idx.push(left,left+n,right,right,left+n,right+n)
       }
     }
   }
   const cap=slab.pos.length/3
   vert(shear,0,1.03,0,1)
   for(let j=0;j<n;j++)slab.idx.push(cap-n+j,cap,cap-n+(j+1)%n)
 }
 // Stems grow out of a buried centre, arch outward then turn up at the
 // tip. Vary the snow loads of adjacent shoots independently.
 function tuft(x,s,r){
   const y=snow(s,x),turn=rnd()*2*PI
   for(let j=0;j<12;j++){
     const t=turn+2.4*j,dx=cos(t),dz=sin(t),len=r*(.35+.6*rnd())
     const h=r*(.42+rnd()*.74),tile=Math.floor(rnd()*2.7)
     for(let step=0;step<=2;step++){
       const f=step*.5,w=step===1?.34:.13,b=brush.pos.length/3
       for(let side=-1;side<=1;side++){
         const d=w*r*side,c=(.42+.53*f)*(side?.77:1)
         brush.pos.push(x+f*len*dx-d*dz,y-r*.23+h*(step===1?.82:f)-abs(d)*.52,-s+f*len*dz+d*dx)
         brush.uv.push((5+1013*f)/1024,1-(tile*288+144+side*138)/1024)
         brush.col.push(.78*c,.92*c,.91*c)
       }
       if(step)for(const k of [b,b+1])brush.idx.push(k-3,k-2,k,k-2,k+1,k)
     }
   }
 }
 for(const k of [-1,1]){
   const s=a+6+12*rnd(),row=section(s),rise=k<0?row.mount:row.right
   if(s<20||(!trailNo&&k>0&&s>120&&s<315)||rnd()>.34+.64*rise)continue
   const yaw=.65*sin(s*.029)+k*.65,r=1.04+rnd()*.96
   const count=mountainsLite?3:7
   for(let j=0;j<count;j++){
     const size=j===0?r:r*(.12+.7*rnd()**2)
     const z=s+(j?(j%2?1:-1)*(j*.93+rnd()):0)
     const x=outside(z,k,size,rnd()*(j?2:.5))
     block(x,z,size,size*(.71+.65*rnd()),yaw+.36*rnd())
     if(!mountainsLite&&j%2===1&&ice(z)<.35){
       const q=z+.58*size
       tuft(outside(q,k,.56,rnd()),q,.49+.34*rnd())
     }
   }
 }
 // Wide bowls also have isolated solid trunks inside the outer banks.
 // Confine undergrowth to their bases and keep open snow unobstructed.
 if(foliage)for(const tree of forest){
   if(tree.s<a||tree.s>=a+24||rnd()<.19)continue
   tuft(tree.x,tree.s,.54+.15*rnd())
 }
 emit(slab,snowMat)
 if(foliage)emit(brush,foliage)
}

// In metres in the same coordinate frame as the live slope. Only the shot
// retains camera inertia. Seeking, replaying or recording never edits a run.
function lineView(q,shot,aspect){
 const {s,x,t,y,v,vx}=q
 const side=shot.side<0?-1:1,portrait=clamp((1.25-aspect)/.7,0,1)
 const phase=clamp((t-shot.start)/Math.max(dt,shot.until-shot.start),0,1)
 const u=t-(shot.at??(shot.start+shot.until)*.5)
 const speed=smooth(3,23,hypot(v,vx)),air=clamp(y-snow(s,x),0,12)
 const crush=clamp(q.knee||0,-.1,1),edge=clamp(q.lean,-1,1)
 const state=shot.rig||(shot.rig={})
 const h=t-state.t
 state.t=t
 const ease=(key,value,k)=>state[key]=h>=0&&h<.28&&state[key]!=null?damp(state[key],value,k,h):value
 const slope=clamp((base(s-6)-base(s+14))/20,-.05,1.42)
 const steep=smooth(.4,.9,slope)
 const grade=ease('grade',slope,7)
 const yaw=ease('yaw',Math.atan(.62*vx/Math.max(v,6)+.38*tangent(s+4)),6.4)
 const heading=sin(yaw)
 if(shot.line==='pov'){
   // Gaze anticipates a runout, not the board's rotation or the lip normal.
   const cx=x+.24*heading+.14*edge
   const eye=y+1.61-.23*q.crouch-.18*crush
   const ahead=12+speed*5
   const glance=ease('glance',.67*yaw+.33*Math.atan(tangent(s+ahead)),8)
   const plunge=ease('plunge',Math.atan(grade*cos(glance))+.092+.035*steep+.045*air,9)
   camera.position.set(cx,Math.max(eye,snow(s+.24,cx)+.5),-s-.24)
   camera.lookAt(cx+sin(glance),camera.position.y-Math.tan(Math.min(1.28,plunge+.034*crush)),-s-.24-cos(glance))
   return [edge*.114-.043*q.roll+.04*glance,67+10*speed+5*portrait]
 }
 let across,back,rise,fov,tilt,rollAngle
 const glide=smooth(0,1,phase),tall=[1,2,5].includes(Math.floor((q.style||0)/6))
 let subject=(tall?.97:.84)-.09*crush
 const tight=1+.47*portrait
 let bearing=yaw
 switch(shot.line){
 case 'summit':
   // Follow from the uphill shoulder. Keep the rider in the lower third
   // until lift-off, then let the jump climb through the landscape.
   bearing=.42*Math.atan(tangent(s-15))
   across=side*(13-10*glide)
   back=30+5*glide
   rise=3.1+3.6*(1-glide)
   fov=51+5*portrait-3*glide
   tilt=.172-.11*steep
   rollAngle=.012*side*(1-2*phase)
   subject-=Math.min(.82*air,7)
   break
 case 'vista':
   bearing=.66*Math.atan(tangent(s-7))
   across=side*(8-10*glide)
   back=11+5*glide
   rise=6.8+5.6*glide
   fov=49+5*portrait
   tilt=.106
   rollAngle=.036*side*(1-glide)
   subject-=Math.min(.43*air,3)
   break
 case 'passby':{
   // Sweep the outside of the jump. A restrained vertical pan reveals
   // how far the athlete actually rises against the distant ridge.
   const z=Math.tanh(.91*u)
   bearing=.26*yaw
   across=side*(6.45+1.6*z*z)*tight
   back=11.8*z
   rise=1.4+.66*z*z
   fov=42+7*(1-z*z)+7*portrait
   tilt=.055
   rollAngle=side*.033*z
   subject-=Math.min(.16*air,.84)
   break
 }
 case 'skim':
   across=side*(3.3+1.28*(1-glide)+.5*steep)*tight
   back=(3.1-4.12*glide)*tight
   rise=.66+.42*(1-glide)
   fov=44+6*glide+6*portrait
   tilt=.044
   rollAngle=side*(.028-.054*glide)
   break
 default:
   across=side*(1.56-1.13*glide)*tight
   back=(4.07-.56*speed+.66*steep)*tight
   rise=1.68-.38*speed-.1*crush
   fov=53+6*speed+6*portrait
   tilt=.114
   rollAngle=.066*edge+.04*yaw
   subject-=Math.min(.09*air,.47)
 }
 const wide=shot.line==='vista'||shot.line==='summit'
 let dz=back*cos(bearing)+across*sin(bearing)
 let dx=across*cos(bearing)-back*sin(bearing)
 const [,a,b]=banks(s),lane=x<(a+b)*.5?-1:1
 const offset=x-road(s)
 // A lateral orbit outside the narrow arête would cross the rock face.
 // Follow its centreline instead, preserving separation along the slope.
 const ridge=northFace?1-smooth(530,685,s):0
 if(ridge){
   const arc=shot.line==='passby'?5.4:shot.line==='skim'?3.45:4.1
   dz=mix(dz,wide?(shot.line==='summit'?8.5:6.5):arc*tight,ridge)
   dx=mix(dx,road(s-dz)+offset-x+side*(wide?.48:.78),ridge)
   rise+=ridge*(wide?2.65:.91)
 }
 const limits=(k)=>{
   let [l,i,o,r]=banks(s-dz*k)
   if(o-i>.01&&b-a>.01){
     if(lane<0)r=i
     else l=o
   }
   const spare=Math.min((r-l)*.29,ridge?.84:wide?5.1:1.95)*k
   return [(l+spare-x)/k,(r-spare-x)/k]
 }
 let [lo,hi]=limits(1)
 if(wide||ridge){
   // Work in the interval of admissible camera end points. A tree halfway
   // along the line of sight needs twice its radius at the camera.
   for(let n=1;n<6;n++){
     const [l,r]=limits(n/6)
     lo=clamp(l,lo,hi)
     hi=clamp(r,lo,hi)
   }
   let aimX=clamp(dx,lo,hi)
   for(const tree of forest){
     const distance=s-tree.s
     if(distance<=0||distance>dz+8.5)continue
     const k=Math.min(1,distance/dz)
     const lateral=tree.x-(road(tree.s)+offset)
     const dir=clamp(lateral,-1,1)
     const reach=5.85*(1-smooth(dz,dz+8.5,distance))
     const padding=reach*(.46+.54*smooth(0,.37,k))
     const gap=(tree.x-x-aimX*k)*dir
     const steer=clamp((padding-gap)/Math.max(.33,k),0,10)
     const amount=smooth(0,3.8,distance)*(1-smooth(dz+1,dz+8.5,distance))
     aimX=clamp(aimX-dir*steer*amount,lo,hi)
   }
   dx=ease('dolly',aimX,10)
 }
 dx=clamp(dx,lo,hi)
 // Trade the missing shoulder room for fore/aft distance before a close
 // pass. Never let a shrinking side offset take us through the rider.
 if(!wide){
   const span=shot.line==='passby'?5.65:3.1
   const escape=1-smooth(span,span+1.1,hypot(dx,dz))
   if(escape>0){
     dz=mix(dz,Math.max(dz,span+.2),escape)
     if(hypot(dx,dz)<span*.88)dz=span
     const [l,r]=limits(1)
     dx=clamp(dx,l,r)
   }
 }
 const cs=s-dz
 // Let the head clear a lip before the tilt follows the feet down a step.
 const gaze=ridge?ridge*(.4+.68*clamp(ease('look',y,17)-y,-.35,1.4)):0
 const aim=y+subject+gaze,d=hypot(dx,dz)
 // Decouple the dolly from small terrain ripples and from the rider's
 // ballistic arc. Constrain both camera and sight line over convex rolls.
 const nominal=base(cs)+ease('offset',y-air-base(s),3)+rise
 const airborne=shot.line==='summit'?0:shot.line==='vista'?.21:shot.line==='passby'?.29:.75
 let cy=ease('alt',nominal+air*airborne,13)
 for(let i=1;i<=10;i++){
   const k=i/10
   cy=Math.max(cy,aim+(snow(s-dz*k,x+dx*k)+.14+.34*k*k-aim)/k)
 }
 const ceiling=.72-fov*PI/360-abs(rollAngle)*Math.min(2,aspect)
 camera.position.set(x+dx,Math.max(cy,aim-d*Math.tan(ceiling-tilt)),-cs)
 camera.lookAt(x,aim,-s)
 camera.rotateX(tilt)
 return [rollAngle*(1-.46*portrait),fov]
}

// The distant massif stays on the horizon. Cloud tops below it use a
// separate parallax scale. The ridge itself and its shadows are real meshes.
function ridgeSky(){
 if(polar)return
 const layer={value:0},travel={value:new T.Vector2()}
 const wide=!trailNo||wyoming||italy||france||northFace
 const light=new T.Vector3(.48,.248,-1).normalize()
 const original=sky.material.onBeforeCompile
 // Avoid stretching the last row of the panoramic photo over the zenith.
 const pos=sky.geometry.attributes.position
 for(let j=0;j<pos.count;j++)if(pos.getY(j)>0)pos.setY(j,352)
 pos.needsUpdate=true
 const density=256,bytes=new Uint8Array(density*density)
 let rand=701
 for(let i=0;i<bytes.length;i++)bytes[i]=(rand=Math.imul(rand,1664525)+1013904223>>>0)>>>24
 const noiseMap=new T.DataTexture(bytes,density,density,T.RedFormat)
 noiseMap.wrapS=noiseMap.wrapT=T.RepeatWrapping
 noiseMap.magFilter=T.LinearFilter
 noiseMap.generateMipmaps=true
 noiseMap.minFilter=T.LinearMipmapLinearFilter
 noiseMap.needsUpdate=true
 sky.material.onBeforeCompile=shader=>{
   original(shader)
   Object.assign(shader.uniforms,{cloudLayer:layer,driftXY:travel,haloDir:{value:light},vapor:{value:noiseMap}})
   shader.vertexShader='varying vec3 airRay;\n'+shader.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\nairRay=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;')
   shader.fragmentShader=`
     varying vec3 airRay;
     uniform vec3 haloDir;
     uniform float cloudLayer;
     uniform vec2 driftXY;
     uniform sampler2D vapor;
     float veilNoise(vec2 p){
       vec2 q=floor(p),f=fract(p);
       return texture2D(vapor,(q+f*f*(3.-2.*f)+.5)/256.).r;
     }
     float vaporField(vec2 p){
       mat2 rot=mat2(1.74,-1.13,1.13,1.74);
       float f=.51*veilNoise(p);p=rot*p;
       f+=.264*veilNoise(p);p=rot*p;
       f+=.133*veilNoise(p);p=rot*p;
       f+=.064*veilNoise(p);p=rot*p;
       return f+.029*veilNoise(p);
     }
   `+shader.fragmentShader.replace('#include <map_fragment>',`
       vec3 ray=normalize(airRay);
       float h=ray.y/max(.01,length(ray.xz));
       float du=vMapUv.x-.5;
       float u=.5+du*mix(.846,1./1.08,smoothstep(.75,1.08,abs(du)));
       float v=.638+atan(h)*.816;
       vec3 skySample=texture2D(map,vec2(u,clamp(v,.008,.996))).rgb;
       float dawn=clamp(.45+.55*dot(ray.xz,haloDir.xz),0.,1.);
       vec3 zenith=mix(vec3(.124,.31,.55),vec3(.025,.105,.302),smoothstep(.26,.86,h));
       skySample=mix(skySample,zenith,smoothstep(.836,.993,v));
       diffuseColor.rgb*=skySample;
     `).replace('#include <opaque_fragment>',`
       float clarity=(1.-blizzard)*(1.-.87*evening);
       vec3 lit=vec3(1.,.79,.54);
       float solar=length(ray-haloDir);
       float haze=exp(-4.9*solar);
       vec2 flow=vec2(7.*ray.x,4.*ray.z+h*16.)+driftXY;
       float rolls=vaporField(flow);
       vec2 highAir=ray.xz/max(ray.y,.14)*vec2(.81,2.4)+driftXY*.21;
       float cirrus=vaporField(highAir+.6*rolls);
       outgoingLight+=vec3(.47,.55,.69)*smoothstep(.45,.85,cirrus)*smoothstep(.15,.44,h)*clarity*.24;
       float crest=h+.067-.19*(rolls-.48);
       float cloud=1.-smoothstep(-.24,.035,crest);
       float under=1.-smoothstep(-.42,-.26,h);
       float fold=vaporField(flow*2.1+.79*rolls);
       vec3 highMist=mix(vec3(.29,.425,.651),vec3(1.18,1.11,1.04),smoothstep(.29,.72,rolls*.68+fold*.32));
       highMist+=haze*lit*1.55;
       outgoingLight=mix(outgoingLight,highMist,cloud*cloudLayer*clarity*(1.-.33*under));
       outgoingLight+=lit*clarity*(.32*haze+.87*exp(-15.*solar)+
         2.4*exp(-solar*78.)+vec3(6.)*(1.-smoothstep(.010,.014,solar)));
       #include <opaque_fragment>
     `)
 }
 sky.material.needsUpdate=true
 return q=>{
   const s=q.s,altitude=wide?(!trailNo?Math.max(span(s,1120,1500,1750,1825),span(s,3310,3440,3830,3990)):northFace?.71:1-smooth(800,4700,s)):.19
   layer.value=.19+.79*altitude
   travel.value.set(q.x*.002+.007*q.t,s*.0017)
 }
}

// A soft veil of snow and cloud below the cliff. Sample in world space so the
// wisps stay attached to the mountainside when the camera changes direction.
function lowClouds(geo){
 const mat=new T.MeshBasicMaterial({vertexColors:true})
 mat.onBeforeCompile=shader=>{
   shader.uniforms.rollingMist={value:mountainMaps[1]}
   shader.vertexShader='varying vec3 cloudPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\ncloudPoint=position;')
   shader.fragmentShader='uniform sampler2D rollingMist; varying vec3 cloudPoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 q=cloudPoint.xz*.012;
      float bulge=texture2D(rollingMist,q).r;
      float curl=texture2D(rollingMist,vec2(q.y,-q.x)*2.7+.35*bulge).r;
      float fine=texture2D(rollingMist,q*9.9+.25*curl+.51*bulge).r;
      float bank=smoothstep(.23,.76,bulge*.46+curl*.36+fine*.18);
      vec3 fogBank=mix(vec3(.32,.455,.66),vec3(1.13,1.09,1.05),bank);
      outgoingLight=fogBank*.87+outgoingLight*.18;
      #include <opaque_fragment>
   `)
 }
 const sea=mesh(scene,geo,mat,0,0,-end*.5)
 sea.castShadow=sea.receiveShadow=false
}

// Lofted stitched surfaces. Ring = height, half width, depth, fore/aft offset.
function loft(rings,n=24,fold=0){
 const points=[],uv=[],idx=[]
 for(let j=0;j<rings.length;j++){
   let [y,w,d,z=0]=rings[j]
   for(let i=0;i<=n;i++){
      let a=i/n*2*PI,t=1+fold*(sin(a*5+j*1.25)+sin(3*a-j)*.65)
      points.push(cos(a)*w*t,y+fold*.13*sin(a*3+j*.76),sin(a)*d*t+z)
      uv.push(i/n,j/(rings.length-1))
      let k=points.length/3-1
      if(i&&j)idx.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
   }
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}
const rubber=0x191f2e,leather=0x7b3920,brass=0xffad16,cream=0xffeed7,blue=0x017d9a,teal=0x004661
const cloth=makeTex(256,256,(g,w,h)=>{
 for(let i=0;i<w;i++)for(let j=0;j<h;j++){let c=210+rand()*44;g.fillStyle='rgb('+c+','+c+','+c+')';g.fillRect(i,j,1,1)}
})
cloth.wrapS=cloth.wrapT=T.RepeatWrapping;cloth.repeat.set(4,3)
function fabric(color){return new T.MeshPhysicalMaterial({color,map:cloth,bumpMap:cloth,bumpScale:.003,roughness:.79,sheen:.36,sheenRoughness:.64,sheenColor:0xb7c9ed})}
const visor=new T.MeshStandardMaterial({color:0x308ad8,roughness:.084,metalness:.85,emissive:0x082243})
const coat=fabric(0x008aac),trousers=fabric(0x37374a),fur=fabric(0x292335),bag=fabric(0xae5926)
function board(root){
 // Cross sections along the running edge keep the centre flat between the kick tips.
 const coords=[],col=[],faces=[]
 const N=100
 for(let i=0;i<=N;i++){
    let z=(2*i/N-1)*.942,a=abs(z),w=(.142+.026*a*a)*sqrt(Math.max(.0001,1-sat((a-.784)/.158)**2))
    let y=.004+1.86*Math.max(0,a-.678)**2
    for(let j=0;j<4;j++){
        coords.push(j===0||j===3?-w:w,j<2?y:y+.041,z)
        const t=abs(z+.046*(j===0||j===3?-1:1))
        let rgb=new T.Color((t>.60&&t<.633||t>.68&&t<.733||t>.78&&t<.81)?(t<.633?cream:brass):j<2?0x053859:0x03a7c9)
        col.push(rgb.r,rgb.g,rgb.b)
        if(i){
           let k=i*4+j,l=i*4+(j+1)%4
           faces.push(k-4,l-4,k,k,l-4,l)
        }
    }
 }
 let deck=new T.BufferGeometry()
 deck.setAttribute('position',new T.Float32BufferAttribute(coords,3));deck.setAttribute('color',new T.Float32BufferAttribute(col,3))
 deck.setIndex(faces);deck.computeVertexNormals()
 mesh(root,deck,new T.MeshStandardMaterial({vertexColors:true,roughness:.32}))
 for(let k of [-1,1]){
   let boot=group(root,0,.048,k*.318);boot.rotation.y=-PI*.5+k*.29
   box(boot,rubber,0,.025,0,.185,.055,.337)
   ball(boot,rubber,0,.084,-.021,.099,.081,.166)
   cyl(boot,0x252734,0,.158,.043,.096,.19,.087)
   box(boot,rubber,0,.13,.139,.16,.21,.031).rotation.x=.14
   for(let i of [-1,1])box(boot,brass,i*.079,.129,.142,.012,.193,.031).rotation.x=.14
   box(boot,brass,0,.187,.169,.102,.016,.011)
   box(boot,iron,0,.057,.164,.164,.025,.022)
   for(let z of [-.11,.004]){
      ball(boot,0x505161,0,.12,z,.113,.049,.037)
      for(let side of [-1,1])box(boot,brass,side*.096,.13,z,.027,.03,.063)
   }
 }
}

const dog=(()=>{
const athletes=SnowBoot.riders;
// Snowboard: +X towards the nose, +Z across the toe edge, sole at -1.06.
// Load from the fixed-step trajectory. Keep the rear hand free until the
// shoulder is within reach of the actual snow at the trailing edge.
function boardCarve(p,stance,ground,body){
 const speed=smooth(4,12,Math.hypot(p.v,p.vx))
 const press=(p.hipAngle??(-.72*p.lean))*stance
 const edge=(p.edgeAngle??press*stance)*stance
 const intent=-p.lean*stance
 const rail=p.rail||p.stun
 const drive=(rail?0:ground)*speed*(1-.68*(p.boardBrake??p.brake??0))
 const reaction=clamp(p.boardLean == null ? .82*press/.86+.18*intent : p.boardLean*stance,-1,1)
 // Rise through neutral, keeping flex in reserve for the new edge.
 const quick=(p.boardTempo||0)*drive
 const sweep=(p.boardSweep||0)*drive*stance
 const reach=(p.boardReach||0)*stance
 const rise=drive*(1-smooth(.09,.79,abs(reaction)))*(p.boardRelease||0)
 const side=clamp(.78*edge/.88+.22*intent,-1,1)
 const weight=drive*(1-.31*quick)*smooth(.16,.88,abs(reaction))
 const heel=weight*smooth(0,.42,reaction),toe=weight*smooth(0,.42,-reaction)
 const roll=-drive*(side*.13+.9*reaction)
 const chest=p.boardChest==null?reaction:p.boardChest*stance
 const follow=drive*(1-.37*quick)*smooth(.09,.86,abs(chest))
 const touch=smooth(.48,.95,weight)
 const point=V(),world=V()
 function floor(x,z){
   // Solve the intersection along the rider's local up axis. The root
   // already includes the real pitch, bank and local surface clearance.
   let y=-1.06
   for(let i=0;i<2;i++){
     world.copy(point.set(x,y,z)).applyMatrix4(body.matrixWorld)
     y+=(snow(-world.z,world.x)-world.y)/Math.max(.34,body.matrixWorld.elements[5])
   }
   return clamp(y,-1.22,-.9)
 }
 return {drive,quick,sweep,reach,rise,chest,follow,heel,toe,weight,roll,touch,floor,reaction}
}

// Tailor the rest mesh before binding. Keep the soles and cuff positions,
// shorten both links together and give the snow pants room around the knee.
function compactFoxLegs(g,rig){
 const {bones,joints,weights}=rig,pos=g.attributes.position
 const hip=bones[0].pivot[1],ankle=bones.find(b=>b.name==='RightFoot').pivot[1]
 const drop=rig.seatDrop=(hip-ankle)*.24
 const leg=bones.map(b=>/Leg$|Foot$/.test(b.name)?1:0)
 const unit=v=>Math.max(0,Math.min(1,v))
 const targets=[pos,...g.morphAttributes.position]
 for(let i=0;i<pos.count;i++){
   let w=0,coat=0,sleeve=0
   for(let k=i*4;k<i*4+4;k++){
     const j=joints[k],name=bones[j].name
     w+=weights[k]*leg[j]
     if(name==='Spine'||name==='Hips')coat+=weights[k]
     if(name.endsWith('Arm'))sleeve+=weights[k]
   }
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),t=unit((hip-y)/(hip-ankle))
   const smooth=T.MathUtils.smoothstep,s=Math.sign(x)
   // Wide pant legs from seat to cuff, narrowing over the boot.
   const cuff=smooth(t,.84,1)
   const puff=w*(1.52-1.05*cuff)*smooth(t,-.06,.24)
   const axis=s*(.104+.072*t)
   const jacket=coat*(1-smooth(y,.33,.51))
   const arm=sleeve*smooth(y,-.02,.13)*(1-smooth(y,.36,.51))
   const dx=puff*(x-axis)+jacket*x*.54+arm*(x-s*(.52-.73*y))*.73
   const dz=puff*(z-(.14-.04*smooth(t,.34,.67)))*(1-.8*cuff)
     +jacket*(z-.16)*.79+arm*(z-(.22-.32*y))*.86
   const hem=.075*jacket*(1-smooth(y,.05,.31))
   for(const a of targets)a.setXYZ(i,a.getX(i)+dx,a.getY(i)-drop*(1-w*t)-hem,a.getZ(i)+dz)
 }
 for(const b of bones){
   b.pivot[1]-=drop*(1-(/Leg$|Foot$/.test(b.name)?unit((hip-b.pivot[1])/(hip-ankle)):0))
   b.offset=b.pivot.map((v,i)=>b.parent<0?v:v-bones[b.parent].pivot[i])
 }
 g.computeVertexNormals()
}

// The hare and reindeer share the same narrow leg geometry. Keep the
// upper collar and the gloves untouched so the separate deer head fits.
function fitSnowPants(g,rig,key){
 const hare=key==='hare',pos=g.attributes.position
 const targets=[pos,...g.morphAttributes.position]
 const hip=rig.bones[0].pivot[1],ankle=rig.bones.find(b=>b.name==='RightFoot').pivot[1]
 const smooth=T.MathUtils.smoothstep
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   if(y>.44)continue
   let leg=0,jacket=0
   for(let k=i*4;k<i*4+4;k++){
     const name=rig.bones[rig.joints[k]].name
     if(name.endsWith('Leg'))leg+=rig.weights[k]
     if(name==='Hips'||name==='Spine')jacket+=rig.weights[k]
   }
   const t=(hip-y)/(hip-ankle)
   const fill=(hare?.65:.36)*leg*smooth(t,0,.24)*(1-smooth(t,.78,1))
   const center=Math.sign(x)*(hare?.11+.069*t:.14+.08*t)
   const coat=(hare?.39:.15)*jacket*(1-smooth(y,.19,.44))
   const dx=(x-center)*fill+x*coat
   const dz=(z-(hare?-.01:.15))*fill+(z-(hare?.02:.14))*coat
   for(const a of targets){a.setX(i,a.getX(i)+dx);a.setZ(i,a.getZ(i)+dz)}
 }
 g.computeVertexNormals()
}

// Rest coordinates are relative to sole-to-ear height. The model faces +Z.
// All ties and smoothing use geometric positions to avoid splitting UV seams.
function snowRig(key,position,index,ride=false){
 const table={
 // hip,knee,ankle,neck,shoulder,shoulder width/2,armpit X,elbow Y,elbow X,hip X,ankle X,face angle
 fox:  [.512,.30,.085,.81,.728,.091,.078,.595,.169,.052,.088,-.14],
 hare: [.442,.25,.082,.755,.68,.088,.074,.553,.167,.055,.092,.13],
 dog:  [.47,.264,.092,.765,.69,.119,.104,.577,.2,.068,.111,.09],
 panda:[.342,.199,.081,.8,.682,.196,.189,.548,.327,.122,.141,-.11],
 bear: [.413,.234,.091,.783,.7,.174,.159,.549,.312,.108,.131,.056],
 deer: [.479,.265,.081,.776,.678,.08,.065,.55,.15,.053,.095,-.076]
 }
 const [hip,knee,ankle,neck,sh,sx,ax,ey,ex,hx,fx,tilt]=table[key]
 // The glove sits outside the torso and below the waist in the A pose.
 // Interpolate the empty sleeve-to-coat gap, then stop the seam at the cuff.
 const [waist,slope,cap]={
   fox:[.14,.475,.143],hare:[.151,.65,.169],dog:[.174,.46,.185],
   bear:[.25,.47,.269],panda:[.263,.5,.297],deer:[.15,.6,.18]
 }[key]
 const smooth=(lo,hi,x)=>{const t=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));return t*t*(3-2*t)}
 const bones=[]
 function joint(name,parent,x,y,z){
   const pivot=[x*2,y*2-1,z*2]
   bones.push({name,parent,pivot,offset:pivot.map((v,i)=>parent<0?v:v-bones[parent].pivot[i])})
   return bones.length-1
 }
 const core=joint('Hips',-1,0,hip,0),chest=joint('Spine',core,0,hip+.049,0),head=joint('Head',chest,0,neck,.002)
 const limb=[-1,1].map(s=>{
   const side=s===1?'Left':'Right'
   const arm=joint(side+'Arm',chest,s*sx,sh,.007)
   const fore=joint(side+'ForeArm',arm,s*ex,ey,.012)
   const thigh=joint(side+'UpLeg',core,s*hx,hip,0)
   const shin=joint(side+'Leg',thigh,s*(.45*fx+.55*hx),knee,.006)
   const boot=joint(side+'Foot',shin,s*fx,ankle,0)
   return {arm,fore,thigh,shin,boot}
 })
 const tail=key==='fox'?joint('Tail',core,.028,.515,-.054):core
 const tailMid=ride&&tail!==core?joint('TailMid',tail,.149,.46,-.07):null
 const tailTip=tailMid!==null?joint('TailTip',tailMid,.231,.352,-.059):null
 const ears=ride&&key==='hare'?[-1,1].map(s=>joint(s<0?'RightEar':'LeftEar',head,s*.058,.895,0)):null
 // Wrist centre, finger direction, distance to the grip and curl radius,
 // in the viewer's normalised coordinates. Preserve exported GLB indices.
 const glove=ride?{
   fox:  [.446,-.024,.187,.41,-.90,.14,.063,.033],
   hare: [.454,-.015,.078,.42,-.89,.18,.076,.043],
   dog:  [.539,-.006,.229,.47,-.87,.13,.084,.046],
   bear: [.770,-.098,.408,.22,-.95,.23,.102,.057],
   panda:[.768,-.047,.104,.43,-.88,.18,.095,.052]
 }[key]:null
 if(glove)limb.forEach((l,i)=>{
   l.hand=joint((i?'Left':'Right')+'Hand',l.fore,(i-.5)*glove[0],(glove[1]+1)*.5,glove[2]*.5)
 })
 const cnt=position.length/3,ns=bones.length
 const unique=new Map(),link=[],ids=[],init=[],tailSeeds=[],tailArea=[],tailDistance=[]
 for(let i=0;i<cnt;i++){
   const x=position[i*3]/2,y=(position[i*3+1]+1)/2,z=position[i*3+2]/2
   const hash=[x,y,z].map(v=>Math.round(v*100000)).join('|')
   if(unique.has(hash)){ids.push(unique.get(hash));continue}
   ids.push(init.length);unique.set(hash,init.length);link.push(new Set())
   const {arm,fore,thigh,shin,boot,hand}=limb[Number(x>=0)]
   const u=Math.abs(x),w=new Float32Array(ns)
   if(key==='fox'){
     if(ride)tailDistance.push(Math.hypot(x-.028,y-.515))
     tailArea.push(y<.474&&x>-.016&&(y<.405||z<.032)||ride&&y<.577&&z<.028&&x>.058)
     if(y<.38&&x>.165)tailSeeds.push(init.length)
   }
   const isTail=key==='fox'&&x>-.005&&y<.555&&z<-.07
   const shortTail=key==='dog'&&y>.385&&y<.56&&z<-.105&&x<-.078
   const cut=ride?Math.min(cap,Math.max(ax,waist+(.5-y)*slope)):ax+Math.max(0,sh-y-.038)*.72
   const aw=smooth(cut-.022,cut+.018,u)*(1-smooth(sh-.013,sh+.056,y))*(ride?smooth(ey-.29,ey-.225,y):smooth(ey-.233,ey-.165,y))
   const lower=1-smooth(hip-.064,hip+.055,y)
   const hw=smooth(neck-.031,neck+.03,y)
   const elbow=1-smooth(ey-.057,ey+.057,y)
   const toe=1-smooth(ankle-.035,ankle+.045,y)
   const heel=1-smooth(knee-.063,knee+.069,y)
   const spine=smooth(hip+.007,hip+.137,y)
   if(ride&&key==='bear'&&z<.004&&y>.425&&y<.908)w[chest]=1
   else if(ride&&key==='dog'&&x<-.118&&z<-.098&&y<.512)w[core]=1
   else if(ride&&key==='dog'&&z<-.041&&y<.7) {
     const bag=smooth(.449,.513,y)
     w[core]=1-bag;w[chest]=bag
   }
   else if(isTail){w[tail]=1-smooth(.46,.54,y);w[core]=1-w[tail]}
   else if(shortTail)w[core]=1
   else{
     w[head]=hw
     w[arm]=(1-hw)*aw*(1-elbow);w[fore]=(1-hw)*aw*elbow
     if(glove&&w[fore]){
       const [wx,wy,wz,dx,dy,dz,r]=glove
       const along=(2*u-wx)*dx+(2*y-1-wy)*dy+(2*z-wz)*dz
       w[hand]=w[fore]*smooth(-r*.73,r*.5,along)
       w[fore]-=w[hand]
     }
     const trunk=(1-hw)*(1-aw),legs=lower*trunk
     w[thigh]=legs*(1-heel);w[shin]=legs*heel*(1-toe);w[boot]=legs*heel*toe
     w[core]=(trunk-legs)*(1-spine);w[chest]=(trunk-legs)*spine
   }
   if(ears&&y>.812&&u>.056){
     const tip=smooth(.059,.159,u)*smooth(.812,.853,y)
     w[ears[Number(x>0)]]=w[head]*tip
     w[head]*=1-tip
   }
   init.push(w)
 }
 for(let i=0;i<index.length;i+=3)for(let j=0;j<3;j++){
   const a=ids[index[i+j]],b=ids[index[i+(j+1)%3]]
   link[a].add(b);link[b].add(a)
 }
 // Grow along the tail surface from its white tip. A rectangular cutoff
 // catches the forward curve of the tail in the knee's influence.
 if(tail!==core){
   const reached=new Set(tailSeeds)
   for(const i of reached){
     init[i].fill(0);init[i][tail]=1
     if(ride){
       const bend=smooth(.045,.19,tailDistance[i]),tip=smooth(.189,.315,tailDistance[i])
       init[i][tail]=1-bend
       init[i][tailMid]=bend*(1-tip)
       init[i][tailTip]=bend*tip
     }
     for(const adjacent of link[i])if(tailArea[adjacent])reached.add(adjacent)
   }
 }
 let values=init
 for(let pass=0;pass<(cnt>20000?7:cnt>9500?4:2)+(ride?3:0);pass++)values=values.map((w,id)=>{
   const out=w.slice(),L=link[id]
   if(!L.size)return w
   for(const other of L)for(let j=0;j<ns;j++)out[j]+=.93*values[other][j]/L.size
   for(let j=0;j<ns;j++)out[j]/=1.93
   return out
 })
 const joints=new Uint16Array(cnt*4),weights=new Float32Array(cnt*4)
 ids.forEach((id,i)=>{
   const w=values[id],order=bones.map((_,j)=>j).sort((a,b)=>w[b]-w[a]).slice(0,4)
   const total=order.reduce((s,j)=>s+w[j],0)
   order.forEach((j,k)=>{weights[4*i+k]=w[j]/total;joints[4*i+k]=weights[4*i+k]?j:0})
 })
 // Foot planted on the ground through a flexion cycle in the sagittal plane.
 function pose(t){
   const root=bones[0].offset.slice(),angles=bones.map(()=>[0,0,0])
   const wave=Math.sin(t),bend=.45+.095*Math.cos(2*t)
   const upper=hip-knee,lower=knee-ankle,shin=.28+.065*Math.cos(2*t)
   root[1]-=2*(upper*(1-Math.cos(bend))+lower*(1-Math.cos(shin))+.006*(Math.sin(bend)+Math.sin(shin)))
   root[2]-=2*(upper*Math.sin(bend)-lower*Math.sin(shin)+.006*(Math.cos(bend)-Math.cos(shin)))
   angles[chest]=[.315+.055*Math.cos(t*2),-.135*wave,.18*wave]
   angles[head]=[-.24-.045*Math.cos(t*2)+(key==='panda'?.12:0),.28*wave,tilt-.1*wave]
   for(const [i,l] of limb.entries()){
     const s=2*i-1
     angles[l.thigh]=[-bend,0,0];angles[l.shin]=[bend+shin,0,0];angles[l.boot]=[-shin,0,0]
     angles[l.arm]=[-.28+.16*s*wave,0,s*(.26+.22*s*wave)]
     angles[l.fore]=[-.53,-s*.1,-s*.24]
   }
   if(tail!==core)angles[tail]=[.18,.16*wave,-.09*wave]
   return {root,angles}
 }
 return {bones,joints,weights,pose,glove}
}


// Accessories are attached in rest space so each species keeps its own fit.
// y of lens, half-width, height, apex depth, temple depth, rear depth, accent.
const fittings={
 fox:  [.804,.184,.101,.307,.147,-.018,0x17b7c3],
 hare: [.681,.166,.103,.179,.047,-.134,0xef5461],
 dog:  [.823,.189,.115,.358,.169,-.093,0x26c4ce],
 bear: [.871,.219,.109,.512,.283,-.051,0xf79d22],
 panda:[.885,.226,.109,.291,.077,-.305,0xe85fa6]
}
function gearPart(parent,geometry,color,x=0,y=0,z=0){
 const mat=color.isMaterial?color:new T.MeshStandardMaterial({color,roughness:.52})
 const part=new T.Mesh(geometry,mat)
 part.position.set(x,y,z);parent.add(part);return part
}
function gearBox(parent,color,x,y,z,w,h,d){
 return gearPart(parent,new T.BoxGeometry(w,h,d),color,x,y,z)
}
function gridShape(nx,ny,point){
 const pos=[],uv=[],ids=[]
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const s=i/nx,t=j/ny,n=j*(nx+1)+i
   pos.push(...point(s,t));uv.push(s,t)
   if(i<nx&&j<ny)ids.push(n,n+1,n+nx+1,n+1,n+nx+2,n+nx+1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ids);g.computeVertexNormals()
 return g
}
function gearDispose(root){
 if(!root)return
 root.removeFromParent()
 const materials=new Set()
 root.traverse(p=>{if(p.isMesh){materials.add(p.material);p.geometry.dispose()}})
 for(const mat of materials)mat.dispose()
}
// Tuck the long forelock into the gasket while the goggles are on.
// Retain the original vertex positions for the bare face and comparison.
function fitRiderGear(g,key,rig){
 const [y,w,h,front,side]=fittings[key]
 const attr=g.attributes.position.clone(),race=attr.clone()
 const grip=attr.clone()
 const [wx,wy,wz,dx,dy,dz,knuckle,curlRadius]=rig.glove
 const forward=new T.Vector3(dx,dy,dz).normalize()
 const back=new T.Vector3(-dy,dx,0).normalize(),relative=new T.Vector3()
 const hands=rig.bones.map(b=>b.name.endsWith('Hand'))
 const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
 // Shape a race expression in rest space. Localised jaw closure and brow
 // rotation leave the eyes, whiskers and goggles in their original sockets.
 const [mouth,rise,radius,depth,eye,spread]={
   fox:[.691,.036,.083,.18,.79,.057],
   hare:[.579,.017,.057,.081,.676,.055],
   bear:[.727,.009,.086,.38,.842,.071],
   dog:[.697,.038,.081,.249,.799,.066],
   panda:[.771,.023,.097,.17,.86,.085]
 }[key]
 for(let i=0;i<attr.count;i++){
   const x=attr.getX(i),ay=attr.getY(i),z=attr.getZ(i),v=Math.abs(ay-y),u=Math.abs(x)
   // Fold the four fingers around the shaft. Keep the thumb and cuff in
   // place. Use the same curl, partially relaxed, for a free hand.
   if(hands[rig.joints[4*i]]){
     relative.set(u-wx,ay-wy,z-wz)
     const length=relative.dot(forward)-knuckle,outer=relative.dot(back)
     if(length>0){
       const angle=Math.min(2.78,length/curlRadius)
       const radius=Math.max(curlRadius*.49,outer+curlRadius*.53)
       const amount=smooth(-curlRadius*1.17,-curlRadius*.32,outer)
       relative.copy(forward).multiplyScalar((radius*Math.sin(angle)-length)*amount)
       relative.addScaledVector(back,radius*(Math.cos(angle)-1)*amount)
       grip.setXYZ(i,x+Math.sign(x)*relative.x,ay+relative.y,z+relative.z)
     }
   }
   const open=key==='dog'||key==='panda'
   const lip=mouth+rise*smooth(0,radius,u)
   const muzzle=smooth(depth-.036,depth+.038,z)*(1-smooth(1.02*radius,radius*1.64,u))
   let dy=-rise*smooth(.004,radius,u)*(1-smooth(.013,.067,Math.abs(ay-lip)))
   if(key==='dog')dy=0
   if(key==='panda'){
     const closed=.757-.005*smooth(0,radius,u)
     const jaw=(1-smooth(.757,.787,ay))*smooth(.555,.653,ay)
     dy=(closed-ay)*jaw*.993
     race.setZ(i,z+.009*jaw*muzzle)
   }
   const brow=(1-smooth(.009,.033,Math.abs(ay-eye-.027)))*(1-smooth(spread,spread*1.82,u))
   race.setY(i,ay+muzzle*dy+(open?.006:.017)*brow*(smooth(.004,spread*1.4,u)-.68)*smooth(depth-.105,depth,z))
   if(key!=='fox'||x>-.045||x<-.235||v>h*.88)continue
   const a=Math.min(1,Math.abs(x/w)*Math.sin(1.26))
   const limit=front-(front-side)*(1-Math.sqrt(1-a*a))/(1-Math.cos(1.26))-.034
   const fade=1-T.MathUtils.smoothstep(v,.49*h,.88*h)
   attr.setZ(i,z-Math.max(0,z-limit)*fade)
 }
 g.morphAttributes.position=[attr,race,grip]
}
function mountGoggles(parent,rig,key,sky){
 const [height,w,h,front,side,rear,accent]=fittings[key]
 const mask=new T.Group()
 parent.add(mask)
 const neck=rig.bones[2].pivot
 mask.position.set(0,height-neck[1],-neck[2])
 const rubber=new T.MeshStandardMaterial({color:0x101a29,roughness:.68,side:T.DoubleSide})
 const trim=new T.MeshStandardMaterial({color:accent,metalness:.32,roughness:.36,side:T.DoubleSide})
 const lens=new T.ShaderMaterial({
   uniforms:{alps:{value:sky},hot:{value:key==='fox'||key==='bear'||key==='panda'?1:0}},
   vertexShader:`
   varying vec2 glass; varying vec3 N; varying vec3 V;
   void main(){
    glass=uv; N=normalize(normalMatrix*normal);
    vec4 p=modelViewMatrix*vec4(position,1.);
    V=-p.xyz;
    gl_Position=projectionMatrix*p;
   }`,
   fragmentShader:`
   varying vec2 glass; varying vec3 N; varying vec3 V;
   uniform sampler2D alps; uniform float hot;
   void main(){
     vec3 n=normalize(N); vec3 eye=normalize(V);
     vec3 r=reflect(-eye,n);
     float y=clamp(glass.y+.19*r.y-.14,0.,1.);
     vec3 top=mix(vec3(.025,.019,.20),vec3(.29,.015,.19),hot);
     vec3 mid=mix(vec3(.0,.33,.83),vec3(1.,.135,.012),hot);
     vec3 low=mix(vec3(.06,.95,1.),vec3(1.,.77,.11),hot);
     vec3 film=mix(low,mid,smoothstep(.01,.57,y));
     film=mix(film,top,smoothstep(.55,.99,y));
     vec2 q=vec2(.51+.21*r.x,.5+.18*r.y+.21*(glass.y-.45));
     vec3 reflection=texture2D(alps,q).rgb;
     float streak=(glass.y-.84+.08*r.y+.09*r.x)/.034;
     float gleam=exp(-.5*streak*streak);
     float edge=pow(1.-max(0.,dot(n,eye)),2.);
     vec3 color=film*(.49+.79*reflection.r)+reflection*.18+edge*vec3(.52,.38,.84);
     color+=.52*gleam*smoothstep(.05,.7,-r.x+.19)+.74*pow(max(0.,dot(r,normalize(vec3(.45,.66,.55)))),50.);
     gl_FragColor=vec4(color,1.);
     #include <colorspace_fragment>
   }`
 })
 const sample=(s,t)=>{
   const a=2*s-1,r=a*1.26,c=Math.cos(r),u=Math.sin(r)/Math.sin(1.26)
   const end=Math.pow(Math.abs(a),8)
   const nose=.35*Math.exp(-u*u*25)
   const lo=-.57+nose+.105*u*u+.15*end,hi=.5-.07*u*u-.13*end
   return [u*w,h*(lo+t*(hi-lo)),front-(front-side)*(1-c)/(1-Math.cos(1.26))-.012*(2*t-1)**2]
 }
 gearPart(mask,gridShape(32,8,sample),lens)
 const rim=[]
 for(let i=0;i<32;i++)rim.push(sample(i/32,0))
 for(let i=0;i<7;i++)rim.push(sample(1,i/7))
 for(let i=32;i>0;i--)rim.push(sample(i/32,1))
 for(let i=7;i>0;i--)rim.push(sample(0,i/7))
 const rail=(material,rad,z)=>gearPart(mask,new T.TubeGeometry(new T.CatmullRomCurve3(rim.map(p=>new T.Vector3(p[0],p[1],p[2]+z)),true),78,rad,6,true),material)
 rail(rubber,.016,-.008);rail(trim,.004, .007)
 // A flexible dark gasket closes the gap to the brow when seen in profile.
 gearPart(mask,gridShape(rim.length,1,(s,t)=>{
   const [x,y,z]=rim[Math.round(s*rim.length)%rim.length]
   return [x*(1-.21*t),y*(1-.14*t),z-.003-.088*t]
 }),rubber)
 const strap=(s,t)=>{
   const a=s*Math.PI
   return [1.03*w*Math.cos(a),h*(t-.5)*.6+.012*Math.sin(a),side+.015-(side-rear+.015)*Math.sin(a)]
 }
 gearPart(mask,gridShape(36,2,strap),rubber)
 gearPart(mask,gridShape(36,1,(s,t)=>{const [x,y,z]=strap(s,.23+t*.14);return [x*1.01,y,z-.001]}),trim)
 for(const sign of [-1,1]){
   gearBox(mask,rubber,sign*w,0,side,.031,.087,.042)
   gearBox(mask,trim,sign*(w+.016),0,side,.005,.044,.023)
 }
 // The dog and grizzly have goggles sculpted into the forehead. A fitted
 // half-shell over that part keeps a single visible visor when worn.
 if(key==='dog'||key==='bear'){
   const dog=key==='dog',z=dog?.102:.209,rx=dog?.219:.256,rz=dog?.246:.294
   const ry=dog?.185:.15,base=dog?.036:.035
   const dome=(s,t)=>{
     const a=Math.PI*2*s,phi=t*1.571,front=Math.cos(a)
     return [rx*Math.sin(a)*Math.cos(phi),base+ry*Math.sin(phi)-.074*(1-front)*(1-t),z+rz*front*Math.cos(phi)]
   }
   gearPart(mask,gridShape(44,12,dome),new T.MeshStandardMaterial({color:dog?0x124663:0x202836,roughness:.43,side:T.DoubleSide}))
   gearPart(mask,gridShape(44,1,(s,t)=>{const [x,y,b]=dome(s,.024+t*.049);return [x*1.009,y,z+(b-z)*1.009]}),trim)
   for(const sign of [-1,1])for(const dx of [.38,.73]){
     gearPart(mask,gridShape(3,7,(s,t)=>{
       const [x,y,b]=dome(sign*(dx+.21*(s-.5))/(2*Math.PI),.3+t*.35)
       return [x*1.012,y+.001,z+(b-z)*1.012]
     }),rubber)
   }
 }
 if(key==='dog'){
   const buff=new T.Group()
   mask.add(buff);mask.userData.buff=buff
   const textile=new T.MeshStandardMaterial({color:0x102d43,roughness:.89,side:T.DoubleSide})
   const seam=new T.MeshStandardMaterial({color:0x306177,roughness:.63,side:T.DoubleSide})
   function cut(s,t,d=0){
     const a=(s-.5)*3.58,u=Math.cos(a),x=Math.sin(a)
     const r=.174+.014*t+.012*Math.sin(Math.PI*t)
     const y=.482+.071*x*x+t*(.258-.019*x*x)
     const pleat=.006*Math.cos(26*t+3*x*x+1.9*x)*(1-t)
     return [(r+d+pleat)*x,y-height,.179+(.172+t*.059+.024*Math.sin(Math.PI*t)+pleat+d)*u]
   }
   gearPart(buff,gridShape(40,18,cut),textile)
   gearPart(buff,gridShape(40,1,(s,t)=>cut(s,.963+.037*t,.002)),seam)
   for(const side of [-1,1]){
     gearPart(buff,gridShape(12,1,(s,t)=>cut(.5+side*(.135+.23*s),.47+.28*s+.034*t,.003)),trim)
     gearPart(buff,gridShape(12,1,(s,t)=>cut(.5+side*(.135+.23*s),.41+.28*s+.015*t,.003)),seam)
   }
   for(let row=0;row<3;row++)for(let i=-2;i<=2;i++){
     const [x,y,z]=cut(.5+i*.027,.72-row*.071,.003)
     gearPart(buff,new T.SphereGeometry(.0055,6,4),rubber,x,y,z)
   }
 }
 return mask
}
function createPlanks(key,mono,widen=0){
 const root=new T.Group(),col=fittings[key][6]
 const [fx,z,wide]=({
  fox:[.179,.179,.147],hare:[.189,.069,.158],dog:[.228,.257,.205],bear:[.264,.28,.285],panda:[.279,.12,.294]
 })[key]
 const dark=new T.MeshStandardMaterial({color:0x10253c,roughness:.64,side:T.DoubleSide})
 const bright=new T.MeshStandardMaterial({color:col,roughness:.61,side:T.DoubleSide})
 const ice=new T.MeshStandardMaterial({color:0xf0f5fc,roughness:.35,side:T.DoubleSide})
 const w=mono?wide*1.48+.149:wide*.74
 for(const sign of mono?[0]:[-1,1]){
   const plank=new T.Group()
   root.add(plank);plank.position.set(sign*fx,0,z)
   if(mono)plank.rotation.y=Math.PI/2
   const length=mono?1.95:2.14
   const surface=(s,t,y=0)=>{
     const n=(.5-t)*2,r=Math.abs(n),a=s*2-1
     const width=w*(.82+.26*r*r)*Math.sqrt(Math.max(.004,1-Math.pow(Math.max(0,(r-.86)/.14),2)))
     return [width*a*.5,y+.123*Math.pow(Math.max(0,(r-.74)/.26),2)*(mono||n>0?1:.49),n*length*.5]
   }
   gearPart(plank,gridShape(2,48,(s,t)=>surface(s,t)),dark)
   gearPart(plank,gridShape(2,48,(s,t)=>surface(s,t,-.03)),bright)
   for(const side of [0,1])gearPart(plank,gridShape(48,1,(s,t)=>surface(side,s,-.03*t)),ice)
   for(const end of [0,1]){
     const band=(a,b,c)=>gearPart(plank,gridShape(1,12,(s,t)=>surface(s,Math.abs(end-(a+(b-a)*t)),.002)),c)
     band(0,.117,bright);band(.13,.147,ice);band(.16,.17,bright)
   }
   for(const shoe of mono?[-1,1]:[sign]){
     const cz=mono?shoe*(fx+widen):0
     gearBox(plank,dark,0,.015,cz,mono?w*.74:wide*.94,.035,mono?wide*.87:wide*1.81)
     for(const end of [-1,1])gearBox(plank,bright,mono?end*w*.32:0,.045,cz+(mono?0:end*wide*.85),
       mono?.039:wide*.83,.059,mono?wide*.68:.054)
   }
 }
 const poles=[]
 if(!mono)for(const side of [-1,1]){
   const shaft=new T.Group()
   poles.push(shaft);root.add(shaft)
   const rod=(radius,len,cy,mat)=>gearPart(shaft,new T.CylinderGeometry(radius,radius*.93,len,9),mat,0,cy,0)
   rod(.011,1.18,-.59,dark);rod(.013,.29,-.49,bright)
   rod(.014,.047,-.3,ice);rod(.014,.068,-.978,bright)
   rod(.045,.014,-1.098,dark)
   // Only the narrow cap and heel of a grip should extend past the glove.
   const size=key==='fox'?1:key==='hare'||key==='dog'?1.21:1.58
   rod(.021*size,.135*size,-.005*size,dark)
   rod(.023*size,.009,.052*size,bright);rod(.024*size,.012,.062*size,dark)
 }
 return {root,fx,z,w,poles,widen}
}

const easeRide=x=>x<0?0:x>1?1:x*x*(3-2*x)
function alignRider(rig,key){
 const [hip,knee,ankle,chest,neck,shoulder,elbow]={
   fox:[.111,.135,.128,.117,.124,.12,.147],
   hare:[-.017,-.009,.01,-.02,-.042,-.014,.028],
   dog:[.13,.165,.18,.123,.119,.123,.165],
   bear:[.23,.207,.18,.202,.222,.181,.285],
   panda:[-.021,.025,.055,-.018,-.044,-.008,.081]
 }[key]
 for(const j of rig.bones){
   const name=j.name.replace(/^(Left|Right)/,'')
   const depth={Hips:hip,Spine:chest,Head:neck,Arm:shoulder,ForeArm:elbow,UpLeg:hip,Leg:knee,Foot:ankle}[name]
   if(depth!=null)j.pivot[2]=depth
   j.offset=j.pivot.map((v,i)=>j.parent<0?v:v-rig.bones[j.parent].pivot[i])
 }
 return rig
}
// Keep the binding placements identical in the pose and its imprints.
function skiStance(key,state){
 const leanRatio=(.64*state.hipLead+.36*state.lean)/.84
 const load=leanRatio*leanRatio
 const drive=key==='panda'||key==='bear'?.62:key==='fox'?1:.93
 return {leanRatio,load,drive,spread:(.012+.058*load)*drive,stagger:.082*leanRatio*drive+.054*state.tuck}
}
function animateRider(rider,state,board){
 const {joints,rig,planks}=rider,{bones}=rig
 const {carving,lean,hipLead,hands,shoulders,heading,look,air,flight,twist,tuck,gather,pop,impact,flex,wave,roll}=state
 const V=(...p)=>new T.Vector3(...p),Q=()=>new T.Quaternion()
 const orient=(x,y,z,order='YXZ')=>Q().setFromEuler(new T.Euler(x,y,z,order))
 const at=k=>V(...bones[k].pivot),offset=k=>V(...bones[k].offset)
 const index=name=>bones.findIndex(b=>b.name===name)
 const local=(j,parent,q)=>joints[j].quaternion.copy(parent).invert().multiply(q)
 const softMin=(a,b)=>.5*(a+b-Math.hypot(a-b,.021))
 // Inverse kinematics in board coordinates. The pole vector specifies where
 // the elbow or knee aims, so a moving hand never swings the shoulder rigidly.
 function solve(i,j,base,goal,pole,parent,second=offset(j+1)){
   const first=offset(j),ray=goal.clone().sub(base),a=first.length(),b=second.length()
   const dist=ray.length(),span=a+b
   // Decelerate the hands before full extension. Hard-clipping here makes
   // the elbow suddenly lock and snap back on a loaded edge.
   const d=bones[i].name.endsWith('Arm')?
     Math.max(Math.abs(a-b)+.001,span*(.94-Math.log1p(Math.exp(13*(.94-dist/span)))/13)):
     Math.min(span-.00001,Math.max(Math.abs(a-b)+.0001,dist))
   ray.normalize()
   const u=.5*(d+(a*a-b*b)/d),h=Math.sqrt(Math.max(0,a*a-u*u))
   const bend=pole.addScaledVector(ray,-ray.dot(pole)).normalize().multiplyScalar(h)
   const up=ray.clone().multiplyScalar(u).add(bend),down=ray.multiplyScalar(d-u).sub(bend)
   const q=Q().setFromUnitVectors(first.normalize(),up.normalize())
   const r=Q().setFromUnitVectors(second.normalize(),down.normalize())
   local(i,parent,q);local(j,q,r)
   return r
 }
 const sides=[-1,1].map(s=>{
   const k=s<0?'Right':'Left'
   const leg=index(k+'UpLeg'),arm=index(k+'Arm')
   return {s,arm,hand:index(k+'Hand'),leg,boot:leg+2,shoulder:offset(arm),hip:offset(leg)}
 })
 const length=offset(sides[0].leg+1).length()+offset(sides[0].boot).length()
 const h=at(0)
 // Lower leg and ski tip advance on the inside of a turn. Give the boards a
 // separate roll axis at the running edge, independent of the pelvis.
 const fox=rider.key==='fox'
 const stocky=rider.key==='panda'||rider.key==='bear'
 const race=state.race
 const {leanRatio,load,drive,spread,stagger}=skiStance(rider.key,state)
 const edge=race?Math.max(-1,Math.min(1,lean/.86)):0
 const cross=race?race.release:0,stop=race?race.brake:0
 const rail=race?race.rail:0
 const drag=race?race.drag:0
 const foldLeg=race?Math.min(1,Math.abs(drag)+.46*carving):0
 const tuckRun=(1-load)*(1-gather)*(1-pop)*(1-tuck)*(1-flight)*(1-impact)
 const cut=race?.carve
 const deep=cut?.weight||0,heel=cut?.heel||0,toe=cut?.toe||0
 const tilt=cut?cut.roll*(rider.key==="panda"?.78:rider.key==="bear"?.93:1):roll
 const glider=board?orient(tilt,0,0):orient(0,0,roll)
 const pivot=V(0,-1.06,planks.z)
 const deckRise=planks.w*.416*(Math.sqrt(Math.sin(tilt)**2+.0004)-.02)
 for(const l of sides){
   const plank=planks.root.children[board?0:l.s<0?0:1]
   const home=pivot.clone();home.x=board?0:l.s*planks.fx
   // Stagger and widen progressively as the inside leg shortens.
   const contact=home.clone().add(V(board?0:l.s*spread,deckRise,board?0:l.s*(stagger+(race?.062*edge*drive:0))))
   plank.position.copy(V(0,.03,0).applyQuaternion(glider).add(contact)).sub(planks.root.position)
   plank.quaternion.copy(glider)
   if(board)plank.rotateY(Math.PI/2)
   l.ankle=at(l.boot).sub(home).applyQuaternion(glider).add(contact)
   if(board&&planks.widen)l.ankle.x+=l.s*planks.widen
 }
 const bodyTurn=board?.255+.092*shoulders+.11*twist:-.19*heading-.235*leanRatio
 const pelvis=orient(.16+.1*impact,bodyTurn+(race?(board?.14*edge:-.105*edge):0),
   board?-.079+.072*lean:(race?-.29*edge*drive:-.39*leanRatio*drive))
 if(deep)pelvis.slerp(orient(.13,.2,-.24),heel).slerp(orient(.52,.32,-.15),toe)
 joints[0].quaternion.copy(pelvis)
 const sway=length*((stocky?.565:.795)*leanRatio)
 const seat=length*(.16+.032*load+.115*gather+.1*impact+.16*tuck-.098*pop)
 h.x+=board?length*(.039+.026*hipLead-.098*tuck+.06*pop):sway
 h.z-=board?seat+.68*sway:seat
 if(race){
   // The support polygon moves under the pelvis. Set the outside leg
   // near extension, with clearance to flex the inside hip and knee.
   if(board){
     h.x+=length*(.11*(1-stop)-.155*stop-.17*rail)
     h.z+=length*(.052*edge-.13*stop)
   }else{
     h.x=length*drive*(.64*edge+.077*hipLead-.085*rail)
     h.z+=length*(.098*race.fore-.091*stop-.055*foldLeg)
   }
 }
 if(cut){
   // Project the board forward under braking pressure. The rear leg
   // folds beneath the seat while the leading leg supports the nose.
   const size=fox?1:length/.655
   h.x=h.x*(1-cut.rise)*(1-deep)-size*((rider.key==="panda"?.125:.21)*heel+.062*toe)
   h.z=h.z*(1-cut.drive)+cut.drive*(.065+(fox?0:planks.z-.179)+((rider.key==="panda"?.145:0)*toe)-size*(.53*cut.reaction+.06*cut.reaction**2))
 }
 let ceiling=1
 for(const l of sides){
   l.hip.applyQuaternion(pelvis)
   const reach=(h.x+l.hip.x-l.ankle.x)**2+(h.z+l.hip.z-l.ankle.z)**2
   ceiling=softMin(ceiling,l.ankle.y-l.hip.y+Math.sqrt(Math.max(.001,(length*.986)**2-reach)))
 }
 // Short-legged riders can still pressure the toes without overextending.
 const sink=board?(.072+.05*carving)*(1-.6*tuck):.059*tuckRun-.027*load
 const limit=ceiling-(board?.038:.018)*length
 const compression=race?flex+(board?.078:.045)*load+.054*foldLeg+.046*stop: flex+.134*load+sink
 const compress=h.y-length*compression+deckRise
 h.y=.5*(limit+compress-Math.hypot(limit-compress,.1*length))
 if(cut){
   // Long carves extend through neutral. In linked short turns let the
   // board pass under bent legs while the head stays comparatively level.
   const unweighted=h.y+(limit-h.y)*cut.rise*.96-.135*cut.quick*cut.rise
   const lower=rider.key==='hare'?.065:rider.key==='dog'?.015:rider.key==='panda'?.06:0
   const pressureHeight=unweighted*(1-deep)-(.843+lower)*heel-(.74+lower*.65)*toe
   h.y=rider.key==='panda'?softMin(limit,pressureHeight):Math.min(limit,pressureHeight)
 }
 joints[0].position.copy(h)
 for(const l of sides){
   const pole=board?V(l.s*(race?.41:.27)+.14,.05,1):V(.42*lean+.045*l.s,0,1)
   if(race&&!board)pole.x=.48*edge+.14*hipLead+.07*l.s
   if(cut){
     const v=h.clone().add(l.hip).sub(l.ankle)
     const knee=V(l.s*.47+.21,Math.max(-.16,-v.z*.68),Math.max(.38,v.y))
     pole.lerp(knee,cut.drive)
   }
   const shin=solve(l.leg,l.leg+1,h.clone().add(l.hip),l.ankle,pole,pelvis)
   local(l.boot,shin,glider)
 }
 const spine=h.clone().add(offset(1).applyQuaternion(pelvis))
 const fold=(stocky?.59:.72)+.17*tuckRun+.25*gather-.27*pop+.21*tuck+.24*impact+.018*Math.sin(5*wave)
 // Look down the fall line. Lean the ribcage into a ski turn. On a board
 // move it across the toes or heels and over the front binding.
 const chest=board?orient(fold-.43*hipLead,.53+.11*shoulders+twist,-.24+.085*shoulders):
   orient(fold,-.69*heading-.18*shoulders-.24*tuck,-.36*shoulders,'ZXY')
 if(race){
   const angle=(stocky?.31:.405)+.17*race.speed+.34*gather+.18*race.knee+.29*tuck-.17*pop-.155*cross+.09*stop
   // Countersteer with the shoulders. Keep the gaze downhill while
   // the legs and the board change edges underneath the upper body.
   if(board)chest.copy(orient(angle-.37*edge+.085*foldLeg,.56-.19*heading+.19*edge+.67*twist,-.22-.17*rail+.11*race.rate))
   else chest.copy(orient(angle+.095*carving+.18*race.fore+.07*race.support,-.68*heading-.25*race.torso+.16*race.rate+.58*twist,-.24*race.torso+.22*rail,'ZXY'))
 }
 if(cut?.rise)chest.slerp(orient(.09+.34*cut.quick,.86-.43*cut.sweep,-.055-.21*cut.sweep),cut.rise)
 if(cut){
   // Let the board cross under the torso before the shoulders follow.
   const turn=cut.chest>0?orient(rider.key==='panda'?-.74:-.58,1.04,rider.key==='panda'?.61:.48,'ZXY'):orient(.99,.64,-.48,'ZXY')
   chest.slerp(turn,cut.follow)
   chest.multiply(orient(0,-.16*cut.sweep*(1-deep),.14*cut.sweep*(1-deep)))
 }
 local(1,pelvis,chest)
 const sight=race?(board?1.24-.41*heading+.18*twist:-.74*heading-.14*edge):board?1.18-.15*heading+.51*(look-heading)+twist:.65*(look-heading)-.18*heading-.24*tuck
 const face=orient(.185+.086*tuckRun+.092*gather+.11*impact+.108*tuck+(rider.key==='panda'?.1:0),
    sight,-.19*shoulders,'ZXY')
 // Let the neck sink into the collar in the tuck. World space keeps the
 // chin above the zip instead of pulling the chin towards the snow.
 joints[2].position.copy(offset(2)).add(
    V(0,fox?-.065-.014*tuckRun:-.015,fox?.061:.024).applyQuaternion(chest.clone().invert()))
 if(race)face.copy(orient(.09+.065*race.speed+.08*gather+.108*tuck+.08*race.knee,sight,-.075*edge,'ZXY'))
 if(deep)face.slerp(orient(.135,1.16-.24*heading,-.1*edge,'ZXY'),deep)
 local(2,chest,face)
 const [,,,dx,dy,dz,knuckle,radius]=rig.glove
 function palmFrame(fingers,thumb){
   const x=V().crossVectors(thumb,fingers).normalize()
   return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,V().crossVectors(fingers,x),fingers))
 }
 for(const {s,arm,hand,shoulder,ankle} of sides){
   const origin=spine.clone().add(shoulder.applyQuaternion(chest))
   const fore=offset(hand)
   const upper=offset(arm+1).length(),span=fore.length()+upper
   // Short forearms need a lower, slightly wider target to avoid folding
   // the glove back over the cuff when the elbow flexes.
   const shortForearm=Math.max(0,upper/span-.57)
   const inner=s*hands
   const trail=.05*Math.sin(7*wave+s*.95)
   const plunge=race?easeRide((s*race.rate+.14)/.98):easeRide((s*(hipLead-hands)+.02)/.36)
   const outside=easeRide((-s*shoulders-.11)/.72)
   // Aim the wrist instead of dragging the whole forearm with a pole.
   // The outside arm stays clear of the jacket, the inside elbow softens.
   const wrist=board?
    V(s*(.65+.13*carving+.18*flight)-.18*hands,
      -.44+.19*carving+.25*flight+.32*s*hands-.19*gather+trail*.64,
      .1-.43*s-.31*hands-.27*gather+.1*pop):
    V(s*(.29+.087*load+.195*outside+.25*flight-.075*tuckRun+.67*shortForearm)+.04*hands,
      -.407-.105*inner+.14*flight-.066*gather-.034*plunge+.045*tuckRun+trail*.36-1.36*shortForearm,
      .558-.045*inner-.16*gather+.073*pop-.155*tuck-.085*impact+.122*plunge)
   if(board)wrist.applyAxisAngle(V(0,1,0),twist*.8+.1*(state.lag-heading))
   const target=origin.clone().add(wrist.multiplyScalar(span))
   if(race){
     const reach=V()
     if(board){
       // Leading arm points down the board, trailing arm counterbalances.
       const inside=s*edge
       reach.set(s*(.49+.21*carving+.18*flight)+.1*race.rate,
         -.62+.24*carving+.36*flight+.29*inside-.14*gather-.11*s*rail,
         .16-.39*s-.29*hands+.14*race.rate-.24*gather)
     }else{
       const swing=s*(.58*hands+.31*race.rate)
       reach.set(s*(.29+.25*carving+.18*stop+.27*flight-.09*gather),
          -.49-.22*s*hands+.13*outside+.26*flight-.09*gather+.105*cross-.14*s*rail,
          .54+.24*swing+.18*plunge+.11*outside-.42*gather-.08*impact)
     }
     target.copy(origin).addScaledVector(reach,span)
     if(board&&drag*s>0){
       target.lerp(V(s*.55,-.98,planks.z+.68*Math.sign(drag)),Math.min(.8,Math.abs(drag)*.83))
     }
     const m=race.move,k=race.styleMix
     if(k){
       const wide=m===1||m===10||m===13
       const aim=wide?V(s*1.12,m===13?.42:.08,m===10?-.36:0):
         m===12?V(s*.59,s*.8,-s*.35):m===14?V(s*.33,.86,.38):
         m===7?V(s*.28,-.37,.36):m===8?V(s*.38,.54,-.61):
         m===3?V(s*.37,-.1,-.85):V(s*.78,s*.54,.25)
       target.lerp(origin.clone().addScaledVector(aim,span),k)
     }
     const hold=Math.max(race.grab,[2,4,6,11].includes(m)?k:0)
     if(s===(m===11?-1:1)&&hold>0)target.lerp(board?
        V(m===11?-.61:.16,-.95,planks.z+.13):ankle,hold)
   }else{
   const dig=easeRide(((board?-s*lean:s*lean)-.1)/.76)
   if(board){
     target.lerp(V(s*.58,-.96,planks.z+s*.91),dig*.84)
   }
   if(board&&s<0)target.lerp(pivot.clone().add(V(-.18,.07,.17)),tuck*.91)
   }
   const pole=board?V(race?-s*.56:-s*.13,-.72,-.86):V(s*.245,-.74,-.93)
   let brush=0
   if(cut?.rise){
     const reach=s>0?V(.55,.015+.26*cut.sweep,.13-.27*cut.reach):
       V(-.34,-.29-.23*cut.sweep,.14+.27*cut.reach)
     target.lerp(origin.clone().add(reach),cut.rise)
   }
   if(deep){
     const lead=s>0
     const dragHand=(lead?toe:heel)*(.32+.68*cut.follow)
     const freeHand=lead?heel:toe
     const away=origin.clone().add(V(lead?.59:-.53,lead?-.05+.3*cut.sweep:-.14-.28*cut.sweep,lead?.19-.16*cut.reach:.24+.15*cut.reach))
     target.lerp(away,freeHand)
     if(dragHand){
       const x=origin.x+(lead?.12:-.11),z=origin.z+(lead?.143:-.135)
       const y=cut.floor(x,z)+(lead?.091:.069)+(rider.key==="bear"?.116:rider.key==="dog"?-.01:0)
       const low=V(x,y,z)
       brush=cut.touch*dragHand
       target.lerp(low,dragHand)
       pole.lerp(V(lead?.2:.53,-.11,-.87),dragHand)
     }
   }
   const lower=solve(arm,arm+1,origin,target,pole,chest,fore.clone())
   const elbow=offset(arm+1).applyQuaternion(joints[arm].quaternion).applyQuaternion(chest).add(origin)
   const joint=fore.applyQuaternion(lower).add(elbow)
   const direction=joint.clone().sub(elbow).normalize()
   const fingers=V(s*dx,dy,dz).normalize()
   if(board){
     // Drop the fingertips slightly below the wrist on the balancing arm.
     const reach=fingers.clone().applyQuaternion(lower)
     const relaxed=direction.clone().add(V(-s*.05,-.13-.1*carving+.055*flight,.04)).normalize()
     if(brush)relaxed.lerp(V(-.49,-.85,.06).normalize(),brush).normalize()
     const palm=Q().setFromUnitVectors(reach,relaxed).multiply(lower)
     local(hand,lower,palm)
   }else{
     // Roll the glove around the grip. Re-evaluate the shaft angle using
     // the palm centre so the pole cannot slide through the fingers.
     const up=V(),palm=Q(),grip=joint.clone()
     const rest=palmFrame(fingers,V(0,0,1)).invert()
     const centre=fingers.clone().multiplyScalar(knuckle)
       .addScaledVector(V(-s*dy,dx,0).normalize(),-.53*radius)
     const out=s*(.31+.05*load+.075*outside+.085*flight-.089*plunge)
     for(let pass=0;pass<2;pass++){
       const drop=race?Math.max(.035,softMin(.91,(grip.y+1.06)/1.18-.009-.14*(1-plunge)-.19*flight-.16*gather)):
         Math.max(.035,softMin(.844,(grip.y+1.06)/1.18-.006-.049*(1-plunge)-.145*flight))
       up.set(-out,drop,Math.sqrt(Math.max(0,1-drop*drop-out*out))).normalize()
       const across=direction.clone().addScaledVector(up,-direction.dot(up)).normalize()
       const gripForward=direction.clone().lerp(across,.54).normalize()
       palm.copy(palmFrame(gripForward,up)).multiply(rest)
       grip.copy(centre).applyQuaternion(palm).add(joint)
     }
     local(hand,lower,palm)
     const stick=planks.poles?.[s<0?0:1]
     if(stick){
       stick.position.copy(grip).sub(planks.root.position)
       stick.quaternion.setFromUnitVectors(V(0,1,0),up)
     }
   }
 }
 const tail=index('Tail')
 if(tail>=0){
   const wind=(state.race?.tail??state.hands)
   const trail=orient(.47+.14*carving+.16*tuck-.035*impact,1.1+.22*wind-(board?.7:0),.024,'XYZ')
   if(cut)trail.slerp(orient(.06,2.26+.18*wind,.51+.24*deep),cut.drive)
   local(tail,pelvis,trail)
   // The tip trails the hips through the change of edge. Each link is
   // oriented independently so the tail never takes the full pelvic roll.
   if(index('TailMid')>=0){
     const mid=orient(.52+.14*carving+.11*tuck-.04*impact+(board?.13:0),1.16+.39*(state.race?.tail??state.hands)-(board?.76:0),.03,'XYZ')
     const tip=orient(.29+.22*carving+.06*Math.sin(5*wave)-.08*impact+(board?.22:0),1.27+.5*(state.race?.tail??state.hands)-(board?.84:0),.04,'XYZ')
     if(cut){
       mid.slerp(orient(.07,2.47+.24*wind,.76+.35*deep),cut.drive)
       tip.slerp(orient(.1,2.56+.33*wind,.72+.33*deep+.07*Math.sin(6*wave)),cut.drive)
     }
     local(index('TailMid'),trail,mid)
     local(index('TailTip'),mid,tip)
   }
 }
 if(rider.key==='hare'){
   // Ear tips drag into the wind, fold under impact and spring back.
   for(const s of [-1,1]){
     const dt=state.landing-.025*(s+1)
     const bounce=dt>0?Math.sin(dt*19)*Math.exp(-dt*5.7):0
     const lag=(state.race?.tail??state.hands)-lean
     joints[index(s<0?'RightEar':'LeftEar')].rotation.set(
       -.15-.055*gather+.054*pop,-.11*lag+s*(.11+.11*tuck),
       .19*lag+s*(.025*Math.sin(wave*11+s)-.26*bounce+.085*tuck))
   }
 }
}


// Reuse the hare's articulated boots, gloves and sleeve topology below the collar.
// Build a separate skull, muzzle, velvet antlers and bib in head/spine space.
function deerKit(joints,rig,g){
 const a=g.attributes.position,ids=g.index.array,keep=[]
 for(let i=0;i<ids.length;i+=3){
   if(Math.max(a.getY(ids[i]),a.getY(ids[i+1]),a.getY(ids[i+2]))<.479)keep.push(ids[i],ids[i+1],ids[i+2])
 }
 g.setIndex(keep)
 for(const attr of [a,...g.morphAttributes.position]){
   for(let i=0;i<attr.count;i++){
     const x=attr.getX(i),y=attr.getY(i)
     if(Math.abs(x)<.314 && y<.09 && y>-.375){
       const pinch=.29*smooth(-.375,-.27,y)*(1-smooth(-.20,.08,y))
       attr.setX(i,x*(1-pinch));attr.setZ(i,attr.getZ(i)*(1-pinch))
     }
   }
 }
 const head=joints[2],fur=0xc58048,milk=0xffe4b6,espresso=0x372027,amber=0xf38a1c
 const oval=(parent,col,x,y,z,w,h,d)=>{
   const o=gearPart(parent,new T.SphereGeometry(1,26,18),col,x,y,z)
   o.scale.set(w,h,d);return o
 }
 const strand=(parent,color,r,...pts)=>{
   const curve=new T.CatmullRomCurve3(pts.map(p=>V(...p)))
   const geo=new T.TubeGeometry(curve,22,r,9,false),v=geo.attributes.position
   for(let i=0;i<v.count;i++){
     const t=Math.floor(i/10)/22,center=curve.getPointAt(t)
     const p=V().fromBufferAttribute(v,i).sub(center).multiplyScalar(1-.98*t**3).add(center)
     v.setXYZ(i,p.x,p.y,p.z)
   }
   geo.computeVertexNormals();gearPart(parent,geo,color)
 }
 oval(head,fur,0,.035,0,.096,.177,.098)
 oval(head,fur,0,.241,.014,.187,.196,.165)
 oval(head,milk,0,.16,.129,.117,.086,.109)
 oval(head,espresso,0,.187,.225,.061,.035,.031)
 for(const s of [-1,1]){
   const ear=oval(head,fur,s*.209,.343,-.009,.13,.059,.038)
   ear.rotation.z=s*.47
   oval(head,0xe7977b,s*.216,.345,.015,.092,.037,.021).rotation.z=s*.47
   oval(head,milk,s*.078,.247,.148,.052,.061,.026)
   oval(head,0x275653,s*.078,.246,.17,.033,.043,.018)
   oval(head,espresso,s*.078,.246,.183,.023,.033,.013)
   oval(head,0xffffff,s*.072,.261,.197,.009,.011,.005)
   for(let j=0;j<3;j++)oval(head,milk,s*(.12+.018*j),.201+.016*j,.125-.013*j,.009,.007,.008)
   const rack=group(head);rack.scale.x=s
   strand(rack,0x965b34,.027,[.088,.386,0],[.151,.476,-.024],[.31,.524,-.041],[.372,.58,-.027],[.37,.636,0])
   strand(rack,0xb57a46,.021,[.218,.501,-.04],[.285,.577,-.051],[.29,.654,-.048],[.25,.709,-.019])
   strand(rack,0xad6636,.019,[.122,.44,-.023],[.123,.534,-.018],[.098,.595,.021])
   strand(rack,0xae693b,.016,[.277,.566,-.047],[.224,.635,-.036],[.188,.672,-.003])
 }
 for(let j=0;j<6;j++)strand(head,0x874321+j*0x080504,.033,[.06-j*.019,.396,.023],[.031-j*.021,.421,.117],[-.006-j*.023,.371,.149],[-.092-j*.014,.302,.13])
 for(let j=0;j<3;j++){
   const loop=gearPart(head,new T.TorusGeometry(.158+.011*j,.034,12,48),j===1?0xd8610c:amber,0,-.005-.038*j,.009)
   loop.rotation.set(1.57,.14-j*.13,.08)
 }
 const chest=joints[1]
 for(const s of [-1,1]){
   gearBox(chest,0x214636,.095*s,.265,.178,.039,.292,.03).rotation.z=-s*.13
   gearBox(chest,0xe1c498,.098*s,.29,.2,.042,.037,.014)
 }
 gearBox(chest,0x234437,0,.176,.192,.22,.146,.022)
 gearBox(chest,0x142c29,0,.2,.208,.162,.008,.008)
}

const decoded=new Map()
function decode(s,Type,n=1){
 const b=atob(s),a=new Uint8Array(b.length),width=n*Type.BYTES_PER_ELEMENT
 for(let i=0,k=0;i<width;i++)for(let j=i;j<a.length;j+=width)a[j]=b.charCodeAt(k++)
 return new Type(a.buffer)
}
function raceActor(skis=false,delivery=false,style=skis?7:0){
 const animal=Math.floor(style/6),deer=animal===5,id=deer?1:animal,key=['dog','hare','bear','fox','panda'][id]
 const data=athletes[id],g=new T.BufferGeometry()
 for(const [k,s,n] of [['position','pos',3],['normal','normal',3],['uv','uv',2]])g.setAttribute(k,new T.BufferAttribute(decode(data[s],Float32Array,n),n))
 g.setIndex(new T.BufferAttribute(decode(data.idx,Uint16Array),1))
 const rig=alignRider(snowRig(key,g.attributes.position.array,g.index.array,true),key)
 g.setAttribute('skinIndex',new T.BufferAttribute(rig.joints,4))
 g.setAttribute('skinWeight',new T.BufferAttribute(rig.weights,4))
 const foxFit=key==='fox'
 fitRiderGear(g,key,rig)
 if(foxFit)compactFoxLegs(g,rig)
 else if(key==='hare'||key==='dog')fitSnowPants(g,rig,key)
 const joints=rig.bones.map(j=>{const b=new T.Bone();b.name=j.name;b.position.fromArray(j.offset);return b})
 rig.bones.forEach((b,i)=>{if(b.parent>=0)joints[b.parent].add(joints[i])})
 if(deer)deerKit(joints,rig,g)
 if(!decoded.has(id)){
   const t=SnowBoot.texture(data.map)
   t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
   decoded.set(id,t)
 }
 const mat=new T.MeshStandardMaterial({map:decoded.get(id),roughness:.72})
 if(deer||style%6!==[0,1,5,2,4,3][animal]){
   const col=new T.Color(suits[style%6][1])
   mat.onBeforeCompile=s=>{
     s.uniforms.dye={value:col}
     s.vertexShader='varying vec3 rest;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrest=position;')
     s.fragmentShader='varying vec3 rest; uniform vec3 dye;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     if(rest.y<${deer?'.51':String(rig.bones[2].pivot[1]-.06)}&&rest.y>-.99){
       float lum=dot(diffuseColor.rgb,vec3(.33,.5,.17));
       vec3 dyeColor=${deer?'(rest.y<-.68 || (abs(rest.x)>.342 && rest.y<.07) ? vec3(.083,.059,.047) : abs(rest.x)>.192 && rest.y>.035 ? vec3(.57,.71,.47):dye*.44)':'dye'};
       diffuseColor.rgb=mix(diffuseColor.rgb,dyeColor*(.14+1.69*lum),${deer?'1.0':'.83'});
     }`)
   }
   mat.customProgramCacheKey=()=>String(animal)
 }
 const obj=new T.SkinnedMesh(g,mat)
 obj.add(joints[0]);obj.bind(new T.Skeleton(joints));obj.frustumCulled=false;obj.castShadow=true
 const root=group(scene),spin=group(root),body=group(spin)
 const scale=[.97,1.01,1.08,1.05,.99,1.04][animal]
 body.scale.setScalar(scale);body.position.y=scale*1.06
 const planks=createPlanks(key,!skis,skis?0:({fox:.092,hare:.084,dog:.066,bear:.035,panda:.024})[key])
 planks.root.position.y=-1.03;body.add(obj,planks.root)
 const mask=mountGoggles(joints[2],rig,key,panorama)
 if(foxFit)mask.position.y-=rig.seatDrop
 if(deer){mask.position.y=.245;mask.position.z=.047;mask.scale.set(1.15,1.03,1.12)}
 if(typeof naturalRider==='function')naturalRider(root,T)
 const rider={key,rig,joints,planks}
 let previous=0,last=-1,landing=-5
 function pose(p,time,opening){
   const dt=time-last,continuous=last>=0
   if(dt<0||dt>.25){previous=p.lean;landing=-5}
   const air=p.air?clamp(p.air/(p.flightT||1),0,1):0,flight=sin(PI*air)
   const speed=smooth(.4,7,hypot(p.v,p.vx)),ground=opening||p.stun?0:1-smooth(0,.14,p.air)
   const impact=sat((skis?p.landingFlex:p.impact)??p.impact??0),knee=clamp(p.knee||0,-.13,.85)
   const gather=p.raceTuck??sat(p.crouch||0),brake=p.stopLoad??(p.brake||0)
   const grab=p.grab||0,tuck=Math.max(.57*flight,grab,p.air?p.flipTuck||0:0)
   if(impact>.9)landing=time
   const sign=cos(p.stance)<0?-1:1
   const load=ground*sign
   const fallback=-.71*p.lean*speed
   const lean=(p.hipAngle??fallback)*load,hands=(p.armAngle??(-.71*previous))*load
   const hipLead=(p.edgeAngle??fallback)*load,carving=sat(abs(lean)/.87)
   const rate=clamp((p.edgeRate??0)*load/4,-1,1)
   previous=mix(previous,p.lean,1-Math.exp(-Math.max(0,dt)*11));last=time
   const pop=p.air?1-smooth(0,.17,p.air):0
   const release=(p.releaseLoad||0)*ground
   const drag=(p.reachEdge??p.hand??0)*load
   const support=skis?(p.skiFlex||0)*ground:0
   const fore=skis?(p.foreLoad||0)*ground:0
   const torso=skis?(p.skiChest??lean)*load:lean
   const flex=clamp(.08+.095*speed+.067*carving+.14*gather-.09*pop+.18*tuck+.29*knee+.095*brake-.11*release+.076*support,.045,.53)
   const move=p.poseId||0,styleMix=p.poseLevel||0
   const twist=styleMix*([0,0,.68,.28,-.45,-.54,.59,.21,-.19,-.64,.25,.77,-.61,.24,-.39][move]||0)+.24*grab
   body.rotation.y=opening?.46+.077*sin(time*1.7):skis?PI:PI/2
   const fall=sin(PI*p.stun/1.18),cant=fall*1.39*p.slam+twist*.41*flight
   spin.rotation.set(opening?0:p.flip,opening?0:p.heading+p.stance+p.rotation+p.slide,opening?0:cant,'XYZ')
   spin.position.set(0,opening?0:.86*(1-cos(p.flip))+.65*(1-cos(cant)),opening?0:.86*sin(p.flip))
   let pitch=p.pitch,bank=p.roll,lift=0
   if(!opening&&!p.rail&&!p.air){
     bank=mix(bank,Math.atan(gx(p.s,p.x)),.83)
     pitch=mix(pitch,Math.atan(gs(p.s,p.x)*cos(bank)),.78)
   }
   root.rotation.set(opening?0:pitch,0,opening?0:bank,'ZXY')
   if(!opening&&!p.rail&&!p.air){
     const q=root.quaternion.clone().multiply(spin.quaternion),point=V()
     for(const z of [-.78,0,.78])for(const x of [-.19,.19]){
       point.set(x,.014,z).applyQuaternion(q)
       lift=Math.max(lift,snow(p.s-point.z,p.x+point.x)-point.y-p.y)
     }
   }
   root.position.set(p.x,p.y+.012+Math.min(lift,.44),-p.s)
   let carve=null
   if(!skis&&!opening){
     body.updateWorldMatrix(true,false)
     carve=boardCarve(p,sign,ground,body)
   }
   pose.edgeSpray=carve
   animateRider(rider,{lean,hands,hipLead,shoulders:.56*lean+.15*rate,roll:-hipLead*(skis?.96:.78),carving,air,flight,twist,tuck,gather,pop,impact,flex,wave:time*.61,look:p.heading,heading:p.heading,lag:p.heading+hands-lean,landing:time-landing,
     race:{carve,fore,torso,support,speed,knee,brake,release,rate,drag,grab,move,styleMix,rail:p.rail?p.balance:0,tail:(p.tailAngle??hands)*load}},!skis)
   // Relax the arms through edge changes without delaying a planted glove.
   if(!skis){
     if(!rider.arms)rider.arms=joints.filter(b=>/Arm$|Hand$/.test(b.name)).map(b=>({b,last:b.quaternion.clone()}))
     const follow=carve&&continuous&&dt>0&&dt<.1&&!air&&!p.stun&&!p.rail?
       Math.exp(-dt*28)*(1-smooth(.56,.91,carve.weight))*carve.drive:0
     for(const arm of rider.arms){
       arm.b.quaternion.slerp(arm.last,follow)
       arm.last.copy(arm.b.quaternion)
     }
   }
   if(opening){
     joints.forEach((b,i)=>{b.position.fromArray(rig.bones[i].offset);b.quaternion.identity()})
     joints[1].rotation.y=.039*sin(time*1.5)
     joints[2].rotation.set(.026*sin(time*2),.11+.066*sin(time),.042*cos(time*1.3))
     for(const b of joints)if(/^(Right|Left)Arm$/.test(b.name))b.rotation.z=(b.name.startsWith('Left')?-1:1)*.19
   }
   planks.poles?.forEach(pole=>pole.visible=!opening)
   mask.visible=!opening
   obj.morphTargetInfluences.splice(0,3,+!opening,+!opening,skis?1:.2)

 }
 pose.root=root;pose.style=style;pose.head=joints[2]
 pose.fabrics=new Set([obj.skeleton])
 root.traverse(o=>{if(o.material)pose.fabrics.add(o.material)})
 return pose
}
return raceActor

})();

// Winter sunlight. Stabilize the orthographic light grid during the downhill pan.
const sunOffset=V(39,25,-24), lightZ=sunOffset.clone().normalize()
const lightX=up.clone().cross(lightZ).normalize(), lightY=lightZ.clone().cross(lightX)
function locateSun(s){
 const center=sun.target.position.set(road(s+11),base(s+11),-s-11)
 for(const axis of [lightX,lightY]){
   const step=54/sun.shadow.mapSize.x,coord=axis.dot(center)
   center.addScaledVector(axis,Math.round(coord/step)*step-coord)
 }
 sun.position.copy(center).add(sunOffset)
}
// Fade distant shadows into the haze instead of a hard seam from the shadow camera.
const shadowText=T.ShaderChunk.shadowmap_pars_fragment
T.ShaderChunk.shadowmap_pars_fragment=shadowText.replace('return shadow;',`
  float boundary=max(abs(shadowCoord.x-0.5),abs(shadowCoord.y-0.5));
  return mix(shadow,1.,smoothstep(.38,.495,boundary));`)

// The snow is a large smooth receiver. Estimate the separation from the light
// blocker, then filter the shadow over the apparent width of the sun at that gap.
// Close self-shadows use Three's original PCF. Limit the search to the piste.
const softPisteShadow=`
  if (frustumTest) {
    vec2 uv=shadowCoord.xy;
    vec2 texel=1./shadowMapSize;
    float separation=0.;
    vec2 axis=vec2(0.,1.);
    for(int i=0;i<6;i++){
       float depth=unpackRGBAToDepth(texture2D(shadowMap,uv+axis*texel*5.));
       separation=max(separation,(shadowCoord.z-depth)*108.);
       axis=mat2(.5,.866,-.866,.5)*axis;
    }
    if(separation>.42){
       float spread=clamp(separation*.0135,0.,.176);
       float sum=0.;
       axis=vec2(.707,.707);
       for(int i=0;i<20;i++){
          float radius=sqrt((float(i)+.5)/20.);
          vec2 offset=axis*radius*spread/54.;
          sum+=texture2DCompare(shadowMap,uv+offset,shadowCoord.z-(.025+spread*radius*1.35)/108.);
          axis=mat2(-.737,.676,-.676,-.737)*axis;
       }
       shadow=mix(shadow,sum*.05,smoothstep(.42,2.3,separation));
    }
  }
`

const lanterns=[], lights=[]
let haloMaterial
function lanternsAt(s){
  // Choose nearby practicals by progress, fade outside their support.
  const near=lanterns.filter(a=>abs(-a.z-s)<23)
  near.sort((a,b)=>abs(s+a.z)-abs(s+b.z))
  lights.forEach((light,i)=>{
    if(!near[i]){light.intensity=0;return}
    light.position.copy(near[i]);light.intensity=21*(1-smooth(10,21,abs(s+near[i].z)))
  })
}
function streetLighting(){
  const glowMap=makeTex(128,128,g=>{
    let l=g.createRadialGradient(64,64,1,64,64,63)
    l.addColorStop(0,'#fff9cf');l.addColorStop(.14,'#ffbc679a');l.addColorStop(.38,'#ff943939');l.addColorStop(1,'#ec642000')
    g.fillStyle=l;g.fillRect(0,0,128,128)
  })
  const halo=new T.SpriteMaterial({map:glowMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.62})
  haloMaterial=halo
  for(let pos of lanterns){
    let sp=new T.Sprite(halo);sp.position.copy(pos);sp.position.z+=.21
    sp.scale.set(2.8,3.2,1);scene.add(sp)
  }
  if(!soft)for(let i=0;i<3;i++){
    let l=new T.PointLight(0xff9435,0,7.5,2)
    scene.add(l);lights.push(l)
  }
  // Subtle skylight from the valley, and a warm reflected key from the sunlit snow.
  const fill=new T.DirectionalLight(0xffd6a3,.48)
  fill.position.set(-3,-4,3);scene.add(fill)
  const blueRim=new T.DirectionalLight(0xa7ccff,.61)
  blueRim.position.set(-6,4,-8);scene.add(blueRim)
  // Window glass glows only where the warm interior is visible.
  facade.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`
      vec3 pixels=texture2D(emissiveMap,vEmissiveMapUv).rgb;
      float lamp=smoothstep(.11,.5,pixels.r-pixels.b)*smoothstep(.23,.75,pixels.r);
      totalEmissiveRadiance=pixels*.082+lamp*vec3(1.68,.69,.135);
    `)
  }
  // Individual glints are locked to the surface UVs. Don't light crystals in shadow.
  snowMat.onBeforeCompile=s=>{
    if(!soft)s.fragmentShader=s.fragmentShader.replace('#include <shadowmap_pars_fragment>',
      T.ShaderChunk.shadowmap_pars_fragment.replace('float boundary=',softPisteShadow+'float boundary='))
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
       vec2 uv=vMapUv*1270.0;
       vec2 cell=floor(uv);
       float rnd=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))));
       float shimmer=pow(max(0.,sin(rnd*451.7+dot(normalize(vViewPosition),vec3(26.,44.,7.)))),12.);
       float ice=smoothstep(.91,.976,rnd)*shimmer*(1.-smoothstep(3.,11.,length(vViewPosition)));
       float fleck=1.-smoothstep(.04,.4,length(fract(uv)-.5));
       outgoingLight+=(1.6*ice*fleck)*reflectedLight.directDiffuse;
       #include <opaque_fragment>
    `)
  }
}
// Capture the actual street before the rider is added. A shared prefiltered cubemap
// keeps glossy reflections stable, with no per-frame scene captures.
function streetProbe(start=0,resolution=256){
  if(soft||!renderer.capabilities.isWebGL2)return
  const cubeTarget=new T.WebGLCubeRenderTarget(resolution,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  const probe=new T.CubeCamera(.18,495,cubeTarget)
  const s=start+22
  probe.position.set(road(s),base(s)+2.3,-s)
  sky.position.copy(probe.position);sky.position.y-=44
  locateSun(s);lanternsAt(s)
  for(let chunk of chunks)chunk.g.visible=chunk.track.visible=chunk.a<s+78
  probe.update(renderer,scene)
  const pmrem=new T.PMREMGenerator(renderer)
  const env=pmrem.fromCubemap(cubeTarget.texture)
  pmrem.dispose();cubeTarget.dispose()
  scene.environment=env.texture
  scene.traverse(m=>{
     if(m.material?.isMeshStandardMaterial)m.material.envMapIntensity=.28
  })
  snowMat.envMapIntensity=.155
  orange.envMapIntensity=.74
  visor.envMapIntensity=1.52
}

function powder(){
 const stamp=makeTex(64,64,(c)=>{
   let f=c.createRadialGradient(32,32,0,32,32,31)
   f.addColorStop(0,'#ffffffff');f.addColorStop(.29,'#ffffffc0');f.addColorStop(1,'#ffffff00')
   c.fillStyle=f;c.fillRect(0,0,64,64)
 })
 const shadow=mesh(scene,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0x17223a,transparent:true,map:stamp,depthWrite:false}))
 shadow.castShadow=false
 const pool=[],flake=new T.SpriteMaterial({map:stamp,transparent:true,depthWrite:false,color:0xfffcfa})
 for(let i=0;i<104;i++){
    let m=new T.Sprite(flake.clone());m.visible=false;scene.add(m);pool.push({m,v:V(),life:0})
    if(typeof snowPlume==='function')snowPlume(m,i)
 }
 
 const tracks=new T.MeshBasicMaterial({color:0x6086ac,opacity:.24,transparent:true,depthWrite:false,side:T.DoubleSide})
 const pos=new T.BufferAttribute(new Float32Array(360*6*3),3)
 let g=new T.BufferGeometry();g.setAttribute('position',pos)
 let ribbon=mesh(scene,g,tracks);ribbon.frustumCulled=false;ribbon.castShadow=false
 let idx=0,k=0,last=null
 return function spray(p,delta,reset,edge=null){
    if(reset){for(let t of pool)t.life=0;pos.array.fill(0);pos.needsUpdate=true;last=null}
    let h=snow(p.s,p.x),gap=Math.max(0,p.y-h)
    shadow.position.set(p.x,h+.048,-p.s)
    shadow.rotation.set(-PI/2+Math.atan(gs(p.s,p.x)),p.heading,Math.atan(gx(p.s,p.x)),'ZXY')
    shadow.scale.set(1.33+gap*.28,2.75+gap*.1,1)
    shadow.material.opacity=season8&&helmetActive()?0:.61/(1+gap*1.8)
    if(season8||p.air||p.rail)last=null
    else if(!last||p.s-.51-last.s>.175){
       const s=p.s-.51,x=p.x-.51*p.vx/Math.max(1,p.v),w=.055+.125*abs(p.lean)+p.brake*.26
       const spread=.175+.14*p.brake+.045*abs(p.lean)
       const cuts=(p.skis?[-spread,spread]:[0]).map(dx=>[-1,1].map(side=>{
          const u=x+dx+(p.skis?.046+w*.36:w)*side
          return V(u,snow(s,u)+.033,-s)
       }))
       if(last&&s-last.s<2&&last.cuts.length===cuts.length){
          cuts.forEach((pair,j)=>{
             let prev=last.cuts[j]
             for(let v of [prev[0],pair[0],pair[1],prev[0],pair[1],prev[1]]){pos.setXYZ(k,v.x,v.y,v.z);k=(k+1)%pos.count}
          })
          pos.needsUpdate=true
       }
       last={cuts,s}
    }
    let force=.24+abs(p.lean)*.68+p.impact+p.brake+.6*abs(p.hand)
    if(edge)force=.18+.22*abs(edge.roll)+edge.weight*1.1+p.impact+.53*p.brake
    if(!reset&&!p.air&&delta>0&&(!season8||p.v>.45)&&!(season8&&helmetActive())&&!(northFace&&rockSkin(p.s,p.x-road(p.s))>.48))for(let i=0;i<(p.rail?.05:force)*130*delta;i++){
       let t=pool[idx++%pool.length],v=t.v,side=(p.lean>.3?-1:p.lean<-.3?1:Math.sign(rand()-.5))
       if(edge){
          // Throw a low fan from the loaded edge, away from the rider.
          const a=p.heading+p.stance,c=cos(a),s=sin(a)
          const rear=rand()*1.37-.46,across=-Math.sign(edge.roll)*.135
          const x=p.x+rear*s+across*c,z=-p.s+rear*c-across*s
          const kick=Math.sign(edge.reaction)*(1.6+rand()*6.7)*force
          t.m.position.set(x,snow(-z,x)+.04,z)
          v.set(.38*p.vx+c*kick,.65+rand()*3.8*force,-.43*p.v-s*kick)
          t.original=t.life=.12+rand()*.28
          t.size=(.017+rand()**4*.21)*(.58+force)
          continue
       }
       t.m.position.set(p.x+side*.1,p.y+.07,-p.s+rand()*.53)
       v.set(p.vx*.35+side*(.5+rand()*4.5)*force,rand()*4.8*force+1,-p.v*.4+rand()*3)
       t.original=t.life=.19+rand()*.29
       t.size=p.rail?.035:(.024+rand()**3*.55)*(.55+force)
    }
    for(let t of pool){
       t.life-=delta;t.m.visible=t.life>0
       if(!t.m.visible)continue
       t.v.y-=delta*8;t.m.position.addScaledVector(t.v,delta)
       t.m.material.opacity=.9*t.life/t.original
       if(mode==='film')t.m.material.opacity*=p.skis?.36:.68; t.m.scale.setScalar(t.size*(2.2-t.life/t.original))
    }
 }
}

// Resolve scene depth with colour so contact shading stays in screen space at speed.
function optics(){
 if(low||!renderer.capabilities.isWebGL2)return ()=>renderer.render(scene,camera)
 const hdr=!!gl.getExtension('EXT_color_buffer_float')
 const target=new T.WebGLRenderTarget(1,1,{samples:4,type:hdr?T.HalfFloatType:T.UnsignedByteType})
 target.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 const pass=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const shader=new T.ShaderMaterial({
   depthWrite:false,depthTest:false,
   uniforms:{picture:{value:target.texture},depthImage:{value:target.depthTexture},incidence:{value:0},speed:{value:0},res:{value:new T.Vector2()}},
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`
    varying vec2 v;
    uniform sampler2D picture,depthImage;
    uniform vec2 res;
    uniform float speed,incidence;
    float dist(vec2 t){
      float z=texture2D(depthImage,t).r;
      return 0.044/(1.0-z*(1.0-.044/520.));
    }
    void main(){
      vec2 r=v-vec2(.5,.55);
      float d=dist(v);
      vec3 c=texture2D(picture,v).rgb;
      float ao=0.;
      if(d<48.){
        vec2 q=vec2(1.0,0.0);
        float len=clamp(res.y*.21/d,4.,33.);
        for(int i=0;i<14;i++){
          float f=(float(i)+1.0)/14.;
          float gap=d-dist(v+q*(1.4+len*f)/res);
          ao+=smoothstep(.006,.031,gap)*(1.-smoothstep(.08,.5,gap));
          q=mat2(-.737,.676,-.676,-.737)*q;
        }
      }
      float radius=smoothstep(.22,.67,length(r));
      vec2 shift=r*radius*speed*.009;
      vec3 halo=vec3(0.);
      for(int i=1;i<=4;i++){
        vec3 t=texture2D(picture,v+shift*float(i)).rgb;
        c+=t;
        vec3 sampleLight=texture2D(picture,v+vec2(cos(float(i)*1.57),sin(float(i)*1.57))*6./res).rgb;
        halo+=max(vec3(0.),sampleLight-.77);
      }
      c=c*.2;
      c*=1.-ao*.053;
      c+=halo*.037;
      float luma=dot(c,vec3(.21,.72,.07));
      c=mix(vec3(luma),c,1.08);
      c*=vec3(1.036,1.02,1.015);
      // Roll off the upper stop, preserving detail in the piste.
      vec3 high=max(c-.64,vec3(0.));
      c=min(c,vec3(.64))+.36*(1.-exp(-high/.38));
      c+=vec3(.002,.005,.014)*(1.-smoothstep(.0,.52,luma));
      c*=1.-.27*radius;
      float glare=pow(max(0.,1.-length((v-vec2(1.045,1.063))*vec2(.94,1.12))),4.);
      c+=vec3(1.,.58,.22)*glare*.72*incidence;
      gl_FragColor=vec4(max(c,vec3(0.)),1.);
      #include <colorspace_fragment>
    }`
 })
 pass.add(new T.Mesh(new T.PlaneGeometry(2,2),shader))
 return speed=>{
   const v=shader.uniforms
   renderer.getDrawingBufferSize(v.res.value)
   target.setSize(v.res.value.x,v.res.value.y)
   v.speed.value=speed
   v.incidence.value=smooth(-.47,.36,camera.getWorldDirection(V()).dot(lightZ))
   renderer.setRenderTarget(target);renderer.render(scene,camera)
   renderer.setRenderTarget(null);renderer.render(pass,flat)
 }
}

const ochre=0xff6215,jade=0x067778,honey=new T.MeshBasicMaterial({color:0xffcb52})
const boulder=new T.DodecahedronGeometry(1,0)
const trackings=(s,k)=>road(s)+(k<0?-13.5+2.1*cos(s*.052):13.9+.8*sin(s*.07))

// One connected grid from flank to flank. The extra row at either end
// keeps normals identical at chunk boundaries, even across a steep ridge.
const photoSlopes=typeof naturalSurface==="function"
const halfGrid=[]
for(let x=.3125;x<=25;x+=.3125)halfGrid.push(x)
const openSampling=photoSlopes&&!northFace
for(let x=25;x<50;)halfGrid.push(x+=openSampling?1.25:.625)
for(let x=50;x<86;)halfGrid.push(x+=openSampling?3:1.5)
for(let x=86;x<152;)halfGrid.push(x+=openSampling?6:3)
const grid=[...halfGrid.slice().reverse().map(x=>-x),0,...halfGrid]
// Sample the mountain toward the sun once at load time. This gives the
// ravine and rock ribs long shadows beyond the moving tree shadow map.
function terrainLight(){
 const W=272,H=(end+256)/2,field=new Float32Array(W*H),filled=new Uint8Array(H)
 function fill(j){
   const s=j*2-96,row=section(s)
   for(let i=0;i<W;i++)field[j*W+i]=snow(s,i*2-256,row)
   filled[j]=1
 }
 const steps=[2,4,6,10,14,18,24,32,42]
 return (x,s,y)=>{
   const u=(x+256)*.5,i=Math.floor(u),a=u-i
   let slope=0
   for(let d of steps){
     const v=(s+96+d*(photoSlopes?29/35:24/39))*.5,j=Math.floor(v),k=j*W+i+(d>>1)
     if(!filled[j])fill(j)
     if(!filled[j+1])fill(j+1)
     const h=mix(mix(field[k],field[k+1],a),mix(field[k+W],field[k+W+1],a),v-j)
     slope=Math.max(slope,(h-y-.18)/d)
   }
   return photoSlopes?smooth(.42,.61,slope):smooth(.57,.78,slope)
 }
}
function* surface(a,b,shade){
 const N=grid.length,step=northFace&&(a<450||a>=4392&&a<4512)?.25:.5,rows=Math.round((b-a)/step)+1
 const geom=new T.BufferGeometry(),n=N*rows
 const xyz=new Float32Array(n*3),normal=new Float32Array(n*3),rgb=new Float32Array(n*3)
 const uv=new Float32Array(n*2),stone=new Float32Array(n),tri=new Uint16Array((rows-1)*(N-1)*6)
 const heights=new Float64Array(n+2*N),sections=[]
 for(let j=-1;j<=rows;j++){
    const s=a+j*step,row=section(s)
    if(j>=0)sections.push(row)
    for(let k=0;k<N;k++)heights[(j+1)*N+k]=snow(s,grid[k]+row.c,row)
    if(j%8===0)yield
 }
 let index=0
 const tint=new T.Color()
 for(let j=0;j<rows;j++){
   const s=a+j*step,row=sections[j]
   const taper=trailNo?splitWeight(s,false):span(s,76,175,307,408)
   const trail=row.c+1.25*sin(s*.065)+.54*cos(s*.155)
   const line1=mix(trail,trackings(s,-1),taper)-15.5*highPass(s)
   const line2=mix(trail,trackings(s,1),taper)+15.5*highPass(s)
   const tracks=(season8?.13:1)*smooth(62,90,s)*(1-.86*row.drift)
   const lip=jumps.find(j=>s>=j.s-11.4&&s<=j.s)
   for(let k=0;k<N;k++){
     const x=grid[k]+row.c,q=j*N+k,t=q+N,y=heights[t]
     const lo=k===0?0:1,hi=k===N-1?0:1
     const dx=(heights[t+hi]-heights[t-lo])/(grid[k+hi]-grid[k-lo])
     const ds=(heights[t+N]-heights[t-N])/(2*step)-row.turn*dx
     const ny=1/sqrt(1+dx*dx+ds*ds)
     normal[3*q]=-dx*ny;normal[3*q+1]=ny;normal[3*q+2]=ds*ny
     xyz[3*q]=x;xyz[3*q+1]=y;xyz[3*q+2]=-s
     uv[2*q]=grid[k]/7;uv[2*q+1]=-s/7
     const scoured=noise2(s*.15+x*.089,x*.24)
     const edge=Math.min(x-row.l,row.r-x,Math.max(row.a-x,x-row.b)+(1-row.f)*10)
     const outside=smooth(-.6,2.6,-edge)
     const groove=Math.min(abs(abs(x-line1)-.5),abs(abs(x-line2)-.5))
     const track=(1-smooth(.08,.43,groove))*tracks
     const basin=smooth(.4,10,base(s)-y)
     const shadow=shade(x,s,y)
     const ao=(1-.23*basin-.13*outside*(.5+.5*scoured))*(1-.27*shadow)
     const albedo=(.992+.016*scoured-.255*track-.048*noise2(s*.11,x*.11))*ao
     tint.setRGB(albedo*(.965-.14*basin-.32*shadow),albedo*(.987-.06*basin-.15*shadow),albedo)
     if(row.park>.25&&abs(abs(grid[k])-7.76)<.17)tint.setHex(0x087e9f)
     if(row.park>.5&&abs(grid[k])>6.55&&abs(grid[k])<7.18&&s%14<3)tint.setHex(0xe26d32)
     if(lip&&(abs(abs(grid[k]-lip.offset)-lip.w*.69)<.18||s>=lip.s-.5&&abs(grid[k]-lip.offset)<lip.w*.69))tint.setHex(0x258a97)
     if(ice(s)>0){tint.r*=1-.34*ice(s);tint.g*=1-.065*ice(s)}
     if(lake(s)>0){tint.r*=1-lake(s)*.18;tint.b*=1+.09*lake(s)}
     rgb[3*q]=tint.r;rgb[3*q+1]=tint.g;rgb[3*q+2]=tint.b
     // Snow settles on benches. Wind exposes dipping rock beds and gullies.
     stone[q]=outside*clamp((.882-ny)*3.65+.29*scoured+.21*noise2(x*.68,s*.38),0,1.36)*(1-.74*ice(s))
     if(northFace){
        const rock=rockSkin(s,grid[k],row.bench)
        const steep=1-smooth(.37,.57,ny)
        const faceMask=smooth(.04,1.28,-edge)
        const deposit=noise2(x*.37,s*.26)
        stone[q]=Math.max(rock*1.6,steep*1.42,faceMask*(.18+.72*steep+.46*deposit))
        if(row.bench){
          const dust=.97-.26*rock
          rgb[3*q]*=dust;rgb[3*q+1]*=dust;rgb[3*q+2]*=dust
        }
     }
     if(k&&j){
       tri[index++]=q-N-1;tri[index++]=q-N;tri[index++]=q
       tri[index++]=q-N-1;tri[index++]=q;tri[index++]=q-1
     }
   }
   if(j%8===0)yield
 }
 for(let [key,array,width] of [['position',xyz,3],['normal',normal,3],['color',rgb,3],['uv',uv,2],['exposure',stone,1]])
   geom.setAttribute(key,new T.BufferAttribute(array,width))
 geom.setIndex(new T.BufferAttribute(tri,1))
 if(photoSlopes&&!northFace)forestFloor(a,b,grid,step,sections,rgb)
 const top=mesh(scene,geom,snowMat)
 top.castShadow=false
 return top
}

// World-space strata continue across adjacent triangles and over tilted
// faces. Keep the snow lighting, including soft tree shadows and ice grains.
function alpineStone(){
 const prev=snowMat.onBeforeCompile
 // Periodic fractured stone, sampled in two orientations to avoid
 // stretching a horizontal map across slanted and almost vertical ribs.
 const size=512,pixels=new Uint8Array(size*size*4)
 function octave(u,v,n){
    const x=u*n,y=v*n,i=Math.floor(x),j=Math.floor(y),mask=n-1
    const h=(a,b)=>grain(a&mask,b&mask)
    return mix(mix(h(i,j),h(i+1,j),x-i),mix(h(i,j+1),h(i+1,j+1),x-i),y-j)
 }
 for(let i=0;i<size*size;i++){
   const x=(i%size)/size,y=(i>>9)/size
   const u=x+.011*octave(x,y,16)+.0026*octave(x,y,64)
   const v=y+.012*octave(x,y,8)+.0019*octave(x,y,128)
   const flake=octave(u,v,128)*.31+octave(u,v,256)*.2+grain(i%size,i>>9)*.11
   const plate=octave(u,v,8)*.35+octave(u,v,16)*.29+octave(u,v,32)*.23+octave(u,v,64)*.16
   const fault=abs(octave(u,v,16)+.27*octave(u,v,32)+.25*flake)
   pixels[i*4]=255*sat(.49+plate+flake*.46)
   pixels[i*4+1]=255*sat(.42+flake+.46*octave(u,v,64))
   pixels[i*4+2]=255*sat(.28+abs(octave(u,v,32))*.7+.48*flake-.34*(1-smooth(.01,.09,fault)))
   pixels[i*4+3]=255
 }
 const tex=new T.DataTexture(pixels,size,size)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 snowMat.onBeforeCompile=shader=>{
   prev(shader)
   shader.uniforms.crags={value:tex}
   shader.vertexShader='attribute float exposure; varying vec4 terrain; varying vec3 face;\n'+shader.vertexShader
     .replace('#include <begin_vertex>','#include <begin_vertex>\nterrain=vec4(position,exposure); face=normal;')
   shader.fragmentShader='varying vec4 terrain; varying vec3 face; uniform sampler2D crags;\n'+shader.fragmentShader
     .replace('#include <color_fragment>',`
       #include <color_fragment>
       float rockHeight=0.;
       if(terrain.w>.01){
          vec3 p=terrain.xyz;
          float bed=p.y-.28*p.x+.17*p.z;
          vec2 axis=vec2(p.z+.34*p.y,bed);
          vec2 plane=vec2(p.x-.29*p.y,bed);
          float w=smoothstep(.14,.65,abs(face.x)-abs(face.z)*.4);
          vec3 stratum=mix(texture2D(crags,plane*vec2(.059,.142)).rgb,texture2D(crags,axis*vec2(.067,.159)).rgb,w);
          vec3 fissure=texture2D(crags,vec2(p.x*.53+p.z*.91,p.y+p.x*.25-p.z*.41)*vec2(.247,.186)).rgb;
          float mask=smoothstep(.37,.65,terrain.w+.77*(stratum.r-.5)+.5*(stratum.g-.43)+.43*(fissure.b-.51));
          vec3 rock=mix(vec3(.043,.050,.074),vec3(.31,.268,.257),stratum.r);
          rock*= (.26+stratum.b+.55*stratum.g)*(.29+.8*fissure.g+.7*fissure.r);
          rockHeight=mask*(stratum.b+.75*stratum.r+.52*fissure.g);
          diffuseColor.rgb*=mix(vec3(1.),rock,mask);
       }
`).replace('#include <normal_fragment_maps>',`
       #include <normal_fragment_maps>
       vec2 reliefDeriv=vec2(dFdx(rockHeight),dFdy(rockHeight));
       normal=perturbNormalArb(-vViewPosition,normal,reliefDeriv*.76,faceDirection);
     `)
 }
 snowMat.needsUpdate=true
}
function banner(text,bg='#12384b',wide=3.8){
 const tex=makeTex(768,174,(c,w,h)=>{
   c.fillStyle=bg;c.fillRect(0,0,w,h)
   c.strokeStyle='#fff3c5';c.lineWidth=4;c.strokeRect(10,10,w-20,h-20)
   c.fillStyle='#fff9e6';c.textAlign='center';c.textBaseline='middle'
   c.font='bold 94px "PingFang SC",sans-serif';c.fillText(text,w/2,h*.53,w-66)
 })
 return new T.MeshLambertMaterial({map:tex,emissiveMap:tex,emissive:0xa3a19a})
}
const pineWay=banner('↙  '+trail.lines[0]+'  ●','#086765'),ridgeWay=banner('◆  '+trail.lines[1]+'  ↘','#b43d1b')
const welcome=banner((league?trail.name:polar?'海 港':temple?'雪 寺':'山 脚')+'  /  FINISH','#c6401a'),shelter=banner('避 风 屋','#aa3a1c')
function place(x,s,h=0){return V(x,snow(s,x)+h,-s)}
function flag(g,x,s,dir,h=1.96,color=ochre){
 let a=group(g);a.position.copy(place(x,s,-.12))
 cyl(a,iron,0,h*.5,0,.036,h)
 cyl(a,cream,0,h-.52,0,.041,.23)
 let f=box(a,color,dir*.26,h-.218,0,.54,.368,.02);f.rotation.y=dir*.19
 box(a,cream,dir*.28,h-.22,.069,.268,.072,.02)
}
const fires=[],lampGlow=makeTex(96,96,c=>{
 const l=c.createRadialGradient(48,48,2,48,48,47)
 l.addColorStop(0,'#ffe0a0ff');l.addColorStop(.26,'#ffad5599');l.addColorStop(1,'#ff851000');c.fillStyle=l;c.fillRect(0,0,96,96)
})
const glimmer=new T.SpriteMaterial({map:lampGlow,depthWrite:false,blending:T.AdditiveBlending,transparent:true})
function glow(x,y,z,w){
 const s=new T.Sprite(glimmer);s.position.set(x,y,z);s.scale.set(w,w,1);scene.add(s)
}
function lodge(g,x,s,sign){
 const u=x+10*sign,y=snow(s,u)
 const hut=group(g,u,y,-s)
 box(hut,facade,0,1.53,0,6.72,5.1,6.42)
 for(let k of [-1,1]){
    for(let h of [.28,3.8])box(hut,wood,0,h,0,7,.24,6.66)
    const roof=group(hut,k*1.8,4.54,0);roof.rotation.z=-.37*k
    box(roof,0x5c2e1b,0,0,0,4.15,.215,7.91)
    box(roof,snowWhite,0,.32,0,4.23,.44,8.12)
    box(hut,wood,k*3.31,1.78,3.27,.26,4.28,.3)
    box(hut,bulb,k*2,2.04,3.25,1.48,1.55,.055)
    for(let j of [-1,0,1])box(hut,wood,k*2+j*.72,2.04,3.3,.079,1.65,.09)
    glow(u+k*2,y+2.08,-s+3.45,4.41)
 }
 box(hut,wood,0,1.4,3.27,1.57,3.15,.12)
 box(hut,shelter,0,3.11,3.42,3.24,.75,.13)
 cyl(hut,wood,1.94,5.25,-1,.315,2.86)
 const fire=group(g);fire.position.copy(place(x,s))
 for(let i=0;i<11;i++)box(fire,0x784528,1*cos(i*.57),.12,1*sin(i*.57),.47,.32,.44).rotation.y=i*.57
 for(let j=0;j<5;j++){
   let q=group(fire);q.rotation.y=j*1.27
   cyl(q,honey,.31,.68,0,.03,1.27,.31,8).rotation.z=.29
 }
 fires.push(fire.position.clone())
 glow(x,fire.position.y+1,-s,6.5)
 for(let k of [-1,1])lamp(g,x+sign*2.51,s+k*4.34)
}
const hearth=new T.PointLight(0xff7c1d,0,13,2);scene.add(hearth)
function markerLight(p){
 let v=fires.find(v=>abs(v.z+p.s)<26)
 if(!v){hearth.intensity=0;return}
 hearth.position.copy(v);hearth.position.y+=1.5;hearth.intensity=120+sin(p.t*12)*20
}
function valleyMist(){
 // Below the snow cornice, a continuous sea of clouds hides the bottom of
 // the sky cylinder. Its ridges sit at fixed world coordinates during a fall.
 const rolling=photoSlopes&&!polar&&typeof lowClouds==='function'
 const geo=new T.PlaneGeometry(710,end+600,rolling?110:64,rolling?470:310)
 geo.rotateX(-PI/2)
 const v=geo.attributes.position,col=[]
 for(let j=0;j<v.count;j++){
    const x=v.getX(j),s=-v.getZ(j)+end*.5
    const n=sin(x*.076+sin(s*.21))*.44+.36*cos(s*.15-x*.055)+.2*cos(x*.26+s*.4)
    if(rolling){
       const cliff=!trailNo?span(s,3290,3410,3930,4030):0
       const bank=cloud(s)
       const belly=noise2(x*.049,s*.046)*3.5+noise2(x*.024,s*.015)*5.3+n*1.7
       v.setY(j,base(s)-(northFace?145:56)+bank*36+belly+cliff*4)
    }else v.setY(j,base(s)-(northFace?145:56)+cloud(s)*39+8*n)
    col.push(.56+n*.14,.632+n*.16,.789+n*.14)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
 if(rolling)return lowClouds(geo)
 const sea=mesh(scene,geo,new T.MeshBasicMaterial({vertexColors:true}),0,0,-end*.5)
 sea.castShadow=false

}
function buildValley(){
 valleyMist()
 if(northFace){buildNorthBasin();streamValley(0);return}
 buildLandmarks()
 const fixed=group(scene)
 for(let [x,s,k] of houses)lodge(fixed,x,s,k)
 for(const [begin,stop] of trailNo?trail.squalls.map(([a,,,d])=>[a+18,d-16]):[[2960,3340]])for(let s=begin;s<=stop;s+=13){
    const x=guide(s)-4.2
    cyl(fixed,wood,x,snow(s,x)+3,-s,.119,6.42)
    box(fixed,wood,x,snow(s,x)+6,-s,2.3,.21,.22)
    lamp(fixed,x+.44,s)
    if(s+13<=stop)for(let k of [-1,1]){
      const pt=t=>place(guide(t)-4.2+k,t,6.16-.7*sin((t-s)/13*PI))
      bar(fixed,iron,pt(s),pt(s+6.5),.029);bar(fixed,iron,pt(s+6.5),pt(s+13),.029)
    }
 }
 for(let s of [-18,6])for(let k of [-1,1])lamp(fixed,k*8.2,s)
 for(let s=end-522;s<end+28;s+=24)for(let k of [-1,1])lamp(fixed,road(s)+k*10.5,s)
 bake(fixed)
 streamValley(0)
}
function scenery(a){
 const trees=[]
 const warnings=trailNo?[]:[[-1,25],[1,31],[-1,59],[1,83],[1,126],
    [1,181],[1,211],[1,245],[1,277],[1,306],[-1,334],[1,356]]
 const b=a+24,g=group(scene),has=s=>s>=a&&s<b
 if(northFace)return northScarp(g,a)
 for(let [k,s] of warnings)if(has(s)){
    const [l,,,r]=banks(s)
    flag(g,(k<0?l:r)-k*1.05,s,-k,1.52)
 }
 for(let s of trailNo?trail.passes.flatMap(([,,a,b])=>[a-10,a+21,b-21,b+9]):[190,202,233,270,297,3565,3601,3650,3710,3754])if(has(s)){
    const [,i,o]=banks(s)
    if(s!==233)flag(g,i-.86,s,-1,1.55,jade)
    if(s!==270)flag(g,o+.72,s,1,1.64)
 }
 for(let k of [-1,1]){
   const count=season8&&(france||wyoming)&&snowBasin(a+12)>.5?0:extended?treeCover(a):polar?0:temple?(cloud(a)>.43||plain(a)>.12?4:16):a>4000?2:a>=1200&&a<1800?0:a>=560&&a<=1140?22:12
   for(let j=0;j<count;j++){
     const s=a+rand()*24,[l,,,r]=banks(s)
     const dist=j<4?rand()*6:5+rand()*39
     const x=(k<0?l:r)+k*dist
     if(!trailNo&&k>0&&(s>1810&&s<2250||s>3450&&s<3920))continue
     if(noise2(x*.074,s*.047)<-.16||abs(gx(s,x))>.91||abs(gs(s,x))>.82)continue
     if(s>130&&s<314&&k>0&&dist<13)continue
     if(x<0&&s<22&&s>2&&dist<6)continue
     const h=canada?6.4+rand()*12:3.6+rand()*6.9
     if(photoSlopes){
        if(dist<15||j%4===1)trees.push({x,s,h:h*(dist<8?1.4:1.14),near:dist<5})
     }else plant(g,x,s,h)
   }
   if(!trailNo&&((a===-24||a===0)&&(!league||k>0)||a>=4032&&a<end+40)){
      const s=a+12
      chalet(g,k,s,10,7.35,a>0&&a%72===0?3:2,a===0?8.62:a>0?12.1:10,-Math.atan(tangent(s)))
   }
 }
 for(let {x,s} of forest)if(has(s)){
    if(france&&photoSlopes){
       // Glacier survey poles mark the same collision cylinders as the
       // forest obstacles on the wooded courses.
       const h=snow(s,x),pole=group(g,x,h,-s)
       cyl(pole,0x50565a,0,1.72,0,.139,3.69,.21)
       for(let j=1;j<=5;j++)cyl(pole,j%2?0xd97921:0xfffbed,0,2.04+.285*j,0,.152,.281)
       box(pole,0xde4c11,0,3.12,0,.59,.37,.12)
       box(pole,snowWhite,0,3.337,0,.63,.084,.23)
       continue
    }
    const clearance=Math.min(abs(x-road(s)+14),abs(x-trackings(s,-1)))
    const h=Math.min(6.5+rand()*7,4.6+1.18*clearance)
    if(photoSlopes){
       const mature=(!trailNo&&s>550&&s<1165)||canada||temple
       const tall=mature?15.6+10*noise2(x/13,s/9)+.45*h:h*1.24
       trees.push({x,s,h:Math.max(h,tall),near:true,solid:true})
    }
    else plant(g,x,s,h)
 }
 for(let o of stones)if(has(o.s)){
    let r=group(g);r.position.copy(place(o.x,o.s))
    r.rotation.x=Math.atan(gs(o.s,o.x))
    if(photoSlopes)granite(r,o)
    else{
      const m=mesh(r,boulder,0x514951,0,o.h*.26,0);m.scale.set(o.w*.58,o.h*.84,o.d*.58)
      const cap=mesh(r,boulder,snowWhite,0,o.h*.76,0);cap.scale.set(o.w*.5,o.h*.365,o.d*.54)
    }
    for(let k of [-1,1])flag(g,o.x+k*o.w*.5,o.s,-k,1.19,0xe64325)
 }
 for(let s of trailNo?trail.passes.flatMap(([start])=>[start-40,start]):[115,154,3484,3525])if(has(s)){
   // Place the junction map on the shoulder, clear of the rider and
   // the chase camera. Keep it away from the centre of a landing.
   const post=road(s)-(!trailNo&&s>3400?9:Math.min(10,road(s)-banks(s)[0]-.45))
   let m=group(g);m.position.copy(place(post,s))
   m.rotation.y=-Math.atan(tangent(s))
   cyl(m,wood,0,1.72,0,.109,3.94)
   for(let k of [-1,1]){
     box(m,k<0?pineWay:ridgeWay,k*2.09,3.12,0,4.16,.948,.136)
     box(m,snowWhite,k*2.09,3.66,0,4.16,.14,.19)
   }
 }
 if(has(end)){
    for(let k of [-1,1])cyl(g,wood,k*14,base(end)+3,-end,.211,7.31)
    box(g,welcome,0,base(end)+5.42,-end,16.1,2.5,.16)
    box(g,wood,0,base(end)+6.81,-end,28.55,.36,.34)
    for(let j=-14;j<=14;j++)cyl(g,j%2?jade:ochre,j,base(end)+6,-end,.38,1,.03,4)
 }
 if(photoSlopes)g.userData.spruce=trees
 regionProps(g,a)
 const result=bake(g)
 if(photoSlopes)mountainForest(result,a,trees)
 if(photoSlopes&&typeof pisteMargins==='function')pisteMargins(result,a)
 return result
}

// Maintain a short rolling window of real meshes. Generate upcoming
// terrain a few rows per frame. A replay cut can preload a second window.
const shadeTerrain=terrainLight()
const queued=new Map()
function streamValley(s,upcoming){
 const horizon=photoSlopes&&!northFace?(low?120:168):low?144:192,needed=new Set(),prefetch=new Set()
 function request(pos,active){
   const first=Math.floor(pos/24)*24
   for(let a=first-48;a<=first+horizon+48&&a<=end+96;a+=24){
     if(active&&a<=first+horizon)needed.add(a)
     else prefetch.add(a)
   }
 }
 request(s,true)
 if(upcoming!=null)request(upcoming,false)
 for(let n=chunks.length-1;n>=0;n--){
   const q=chunks[n],visible=needed.has(q.a)
   q.g.visible=q.track.visible=visible
   if(!visible&&!prefetch.has(q.a)){
     for(let m of [q.g,q.track]){
       m.removeFromParent();m.traverse(o=>o.geometry?.dispose())
     }
     chunks.splice(n,1)
   }
 }
 for(const a of queued.keys())if(!needed.has(a)&&!prefetch.has(a))queued.delete(a)
 function advance(a,sync){
    if(chunks.some(c=>c.a===a))return false
    if(!queued.has(a))queued.set(a,surface(a,a+24,shadeTerrain))
    const task=queued.get(a)
    let next=task.next()
    while(sync&&!next.done)next=task.next()
    if(next.done){
      queued.delete(a)
      const old=seed
      seed=723+(a+48)*113
      const g=scenery(a),track=next.value
      seed=old
      track.visible=g.visible=needed.has(a)
      chunks.push({a,g,track})
    }
    return true
 }
 for(const a of needed)advance(a,true)
 const until=performance.now()+3.5
 for(const a of prefetch){
   while(advance(a,false))if(performance.now()>=until)return
 }
}
function weather(){
 const n=low?1280:4200,xyz=new Float32Array(n*3)
 const g=new T.BufferGeometry(),v=new T.BufferAttribute(xyz,3)
 g.setAttribute('position',v)
 const puff=makeTex(32,32,c=>{
    const falloff=c.createRadialGradient(16,16,1,16,16,15)
    falloff.addColorStop(0,'white');falloff.addColorStop(.47,'#ffffffd8');falloff.addColorStop(1,'#ffffff00')
    c.fillStyle=falloff;c.fillRect(0,0,32,32)
 })
 const mat=new T.PointsMaterial({color:0xffffff,map:puff,size:.103,transparent:true,opacity:0,depthWrite:false})
 const flakes=new T.Points(g,mat);flakes.frustumCulled=false;scene.add(flakes)
 const mist=new T.Color(0xd0dcea),fair=new T.Color(0xb9c5e0)
 const tint=new T.Color(0xffd69d)
 const veil={value:0},dusk={value:0},cold={value:0}
 const blue=new T.Color(0x91c4e5),golden=new T.Color(0xffc278),last=new T.Color(0xff9966)
 const twilight=new T.Color(0x717da1),ambient=scene.children.find(o=>o.isHemisphereLight)
 const alpenglow=new T.Color(0xb9b5dd)
 sky.material.onBeforeCompile=shader=>{
    shader.uniforms.blizzard=veil
    shader.uniforms.evening=dusk;shader.uniforms.coldLight=cold
    shader.fragmentShader='uniform float blizzard, evening, coldLight;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      outgoingLight=mix(outgoingLight,outgoingLight.bgr*vec3(.66,.92,1.16),coldLight*.42);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.37,.31,.57)+vec3(.026,.019,.06),evening);
      outgoingLight=mix(outgoingLight,vec3(.625,.716,.822),blizzard);
      #include <opaque_fragment>`)
 }
 if(trailNo)courseSky()
 if(photoSlopes)distantAir()
 const skyMotion=photoSlopes&&typeof ridgeSky==='function'&&ridgeSky()
 sky.material.needsUpdate=true
 return (p,z)=>{
    const s=p.s,late=extended?smooth(end-1450,end,s)*.43:temple?.27+.72*smooth(860,4230,s):polar?.77:smooth(3810,4320,s),frozen=ice(s)+lake(s)*.58
    if(skyMotion)skyMotion(p)
    dusk.value=late;cold.value=frozen
    scene.fog.color.copy(fair).lerp(blue,frozen*.52).lerp(alpenglow,cloud(s)).lerp(twilight,late).lerp(mist,z)
    scene.fog.density=.0063+.068*z*z+.003*ice(s)+.003*late
    veil.value=smooth(.01,.78,z)
    sun.intensity=4.47-z*2.93-late*3.22
    sun.color.copy(tint).lerp(golden,forestValley(s)).lerp(mist,frozen).lerp(last,late).lerp(mist,z)
    ambient.intensity=1.44-.68*late
    if(trailNo)z=courseLight(p,z,late,ambient)
    if(photoSlopes)daylight(ambient,p,z,late)
    flakes.visible=z>.025
    if(!flakes.visible)return
    mat.opacity=z*.82
    for(let i=0;i<n;i++){
       const a=i*1.713
       const x=(a*13+p.t*(9+sin(i)*3))%28-14
       const y=(a*17+27-(p.t*(4+cos(i)*1.5))%16)%16-7
       const s=(a*3.96+p.t*2.4+7206-p.s)%34-7
       v.setXYZ(i,x+p.x,y+base(p.s+s),-p.s-s)
    }
    v.needsUpdate=true
 }
}

// A common mesh per body part, with a separate neck pivot and articulated
// legs. Local +Z is the animal's nose. Distances are metres.
function cutSheep(){
 const coat=new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide})
 coat.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 hidePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhidePoint=position;')
   shader.fragmentShader='varying vec3 hidePoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec2 q=vec2(hidePoint.z+hidePoint.x,hidePoint.y+.47*hidePoint.z);
     float threads=1.-smoothstep(.002,.012,length(fwidth(q)));
     diffuseColor.rgb*=1.+threads*.16*(fract(sin(dot(floor(q*vec2(109.,488.)),vec2(13.7,31.4)))*15422.19)-.5);
   `)
 }
 const slate=0x81776c,shadow=0x4c423d,pale=0xe4d5b7,black=0x261e1b
 function shape(model){
   const pos=[],idx=[],cols=[]
   // Loft asymmetrical sections along a curved spine. The short axis
   // stays perpendicular to the spine even where the horn hooks back.
   function skin(points,paint,n=low?9:15,axis=V(1,0,0)){
     let offset=pos.length/3
     for(let i=0;i<points.length;i++){
       const [x,y,z,w,h,tint]=points[i],last=points[Math.max(0,i-1)],next=points[Math.min(i+1,points.length-1)]
       const t=V(next[0]-last[0],next[1]-last[1],next[2]-last[2]).normalize()
       const v=V().crossVectors(t,axis).normalize(),u=V().crossVectors(v,t).normalize()
       for(let j=0;j<n;j++){
          const a=j*2*PI/n,dx=cos(a),dy=sin(a)
          const pt=V(x,y,z).addScaledVector(u,w*dx).addScaledVector(v,h*dy)
          const c=new T.Color(typeof paint==='function'?paint(pt,i,dx,dy):tint??paint)
          c.multiplyScalar(.95+.085*sin(i*4.13+j*44.9))
          pos.push(pt.x,pt.y,pt.z);cols.push(c.r,c.g,c.b)
          if(i){
            const a=offset+(i-1)*n+j,b=offset+(i-1)*n+(j+1)%n
            idx.push(a,b,b+n,a,b+n,a+n)
          }
       }
     }
   }
   model(skin)
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
   g.setIndex(idx);g.computeVertexNormals()
   return g
 }
 const trunk=shape(skin=>{
   skin([[0,.82,-.62,.01,.015],[0,.79,-.55,.142,.153],[0,.76,-.43,.193,.231],
      [0,.747,-.24,.206,.236],[0,.728,-.055,.218,.243],[0,.73,.17,.216,.268],
      [0,.754,.35,.202,.263],[0,.78,.471,.154,.22],[0,.83,.535,.06,.11],[0,.86,.565,.003,.01]],
      (p,i,x,y)=>i<2?(y>.55?slate:pale):y<-.68?pale:y<-.39&&i<7?shadow:y>.74?0x6c625a:0x958b7e,22)
   skin([[0,.9,-.51,.044,.045],[0,.861,-.61,.059,.054],[0,.71,-.659,.017,.012]],shadow)
 })
 function crown(ram){
   return shape(skin=>{
     skin([[0,-.07,-.1,.151,.154],[0,.036,.022,.165,.172],[0,.141,.105,.136,.139],[0,.273,.18,.099,.122],[0,.32,.23,.081,.079]],(p,i,x,y)=>y<-.46?(i<2?shadow:0x52463b):slate)
     skin([[0,.33,.11,.03,.041],[0,.35,.163,.105,.109],[0,.359,.238,.114,.132],
       [0,.335,.31,.091,.113],[0,.286,.39,.071,.085],[0,.238,.459,.063,.066],
       [0,.235,.493,.05,.048],[0,.234,.51,.018,.018]],(p,i,x,y)=>i>=6?black:y<-.54?pale:i===3&&y>.2?0xb9a58c:i>=4?shadow:0x75665a)
     for(const k of [-1,1]){
        skin([[.071*k,.375,.186,.029,.03],[.148*k,.406,.135,.049,.023],[.226*k,.442,.104,.002,.002]],0x695644,10,V(0,1,0))
        skin([[.099*k,.365,.28,.01,.01],[.103*k,.369,.294,.015,.014],[.097*k,.369,.313,.008,.009]],0x130f0a,10)
        const horn=[],length=ram?1:.51
        for(let i=0;i<=36;i++){
           const f=i/36,r=(.062*(1-f)**.69+.0025)*(ram?1:.7)*(i%2?.937:1.08)
           horn.push([k*(.07+length*(.51*f-.155*f*f+.106*sin(f*PI))),.437+length*(.147*sin(PI*f*1.27)+.021*f),
             .214-length*(.44*f*f+.035*sin(PI*f)),r,r*.9,i%2?0x746456:0x55493e])
        }
        skin(horn,black,low?7:11,V(0,1,0))
     }
   })
 }
 const heads=[crown(false),crown(true)],limbs=[]
 for(const k of [-1,1]){
   limbs.push(shape(skin=>skin([[0,.163,0,.052,.063],[0,.032,0,.094,k>0?.102:.137],[0,-.079,-k*.018,.093,.112],[0,-.22,-k*.043,.051,.055],[0,-.316,k*.001,.034,.035],[0,-.36,k*.026,.029,.031]],
     (p,i)=>i<3?slate:i===3?shadow:black)))
 }
 const shin=shape(skin=>skin([[0,.05,0,.025,.026],[0,0,0,.036,.037],[0,-.066,.008,.026,.027],[0,-.207,-.024,.021,.022],[0,-.246,-.024,.033,.031],[0,-.301,.005,.023,.03],[0,-.342,.022,.04,.06],[0,-.395,.03,.043,.065]],(p,i)=>i>=6?0x231d1b:i===4||i===5?0xb29b80:0x423730))
 const herd=group(scene)
 const actors=shepherds().map((a,i)=>{
   const root=group(herd),body=mesh(root,trunk,coat),head=mesh(body,heads[i%3?1:0],coat,0,.837,.366)
   const legs=[]
   for(const f of [-1,1])for(const k of [-1,1]){
     const top=mesh(root,limbs[Number(f>0)],coat,k*.116,.73,f*.363)
     legs.push({top,leg:mesh(top,shin,coat,0,-.337,.015*f),f,k})
   }
   return {root,body,head,legs}
 })
 const skyward=V(0,1,0),normal=V(),yaw=new T.Quaternion()
 return q=>{
   herd.visible=q.s<110
   if(!herd.visible)return
   q.herd.forEach((a,i)=>{
     const {root,body,head,legs}=actors[i],t=q.t
     const side=Math.sign(a.origin),move=smooth(.12,3.15,abs(a.speed)),look=smooth(27,12,a.s-q.s)
     const beat=a.phase*4+t*2.4+abs(a.x-a.origin)*3.82
     const size=(i%3?1.13:.94)+.04*sin(i*2.7)
     root.scale.setScalar(size)
     normal.set(-gx(a.s,a.x),1,gs(a.s,a.x)).normalize()
     root.position.copy(place(a.x,a.s,-.015+.041*move*abs(sin(beat))))
     const turn=side*(1.206+.19*sin(a.phase)+.42*smooth(.04,1.64,abs(a.x-a.origin)))
     root.quaternion.setFromUnitVectors(skyward,normal).multiply(yaw.setFromAxisAngle(skyward,turn))
     head.rotation.y=-side*(.31+.56*look)*(1-.78*move)+.144*sin(t*2.5+a.phase)
     head.rotation.x=.1+.48*(1-look)*(.5+.5*sin(t*1.91+a.phase))-.14*look+.081*move*cos(beat*2)
     body.rotation.x=.017*sin(t*2+a.phase)+.044*move*cos(beat*2)
     for(const {top,leg,f,k} of legs){
       const swing=sin(beat)*f*k,lift=Math.max(0,cos(beat)*f*k)
       top.rotation.x=.069*f+.042*k+move*(.43*swing-.18*lift*f)
       leg.rotation.x=-.109*f+move*lift*f*.65
     }
   })
 }
}

// Curves are marked on the outside, leaving the line through the apex open.
function turnBoard(g,s,k){
 const [l,,,r]=banks(s),x=k<0?l+1.55:r-1.55
 const post=group(g);post.position.copy(place(x,s,-.24))
 post.rotation.y=-Math.atan(tangent(s-16))-.25*k
 cyl(post,wood,0,1.18,0,.071,2.65)
 box(post,0x302836,0,2.35,0,2.65,1.14,.15)
 box(post,snowWhite,0,2.97,0,2.7,.14,.21)
 for(let j of [-1,0,1])for(let h of [-1,1]){
    box(post,honey,j*.75,2.35+h*.188,.09,.595,.175,.046).rotation.z=h*k*.73
 }
}
function plant(g,x,s,h){
 if(forestValley(s)<.35||rand()<.19)return fir(g,x,s,h)
 const trunk=group(g,x,snow(s,x)-.48,-s)
 cyl(trunk,wood,0,h*.46,0,.036,h*.93,.15,7)
 const colors=[[0x984323,0xc2652c,0xf49c3d],[0xb46526,0xe69824,0xffc752],[0x9c531e,0xc97a28,0xe8ab36]][Math.floor(rand()*3)]
 const layers=[[],[],[],[]]
 for(let j=0;j<13;j++){
    const size=h*(1-j*.061)*(.19+rand()*.053)
    for(let i=0;i<10;i++){
       const a=i*2*PI/10+1.5*j+rand()*.33
       const reach=size*(.48+rand()*.65)
       const y=h*(.127+.065*j+rand()*.062)
       const point=(u,t,z)=>[reach*u*cos(a+t),y+z*h,reach*u*sin(a+t)]
       const root=point(.022,0,.075),crest=point(.55,0,.039)
       const left=point(.72,-.33,-.014),right=point(.78,.35,-.01),tip=point(1,0,-.029)
       const tint=Math.floor(rand()*2+j/13)
       layers[tint].push(...root,...crest,...left,...root,...right,...crest,...left,...crest,...tip,...tip,...crest,...right)
       if(rand()<.29){
         const cap=point(.55,0,.047)
         layers[3].push(...root,...cap,...left,...root,...right,...cap)
       }
    }
 }
 for(let i=0;i<4;i++){
   const geom=new T.BufferGeometry()
   geom.setAttribute('position',new T.Float32BufferAttribute(layers[i],3));geom.computeVertexNormals()
   mesh(trunk,geom,i===3?snowWhite:colors[i])
 }
}
const iceColors=[0x296b89,0x419fbf,0x71cdda,0xb3e3ed,0xe1f4fd]
function facets(g,points,color){
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geom.computeVertexNormals();mesh(g,geom,color)
}
// Fractured, tilted slabs with a continuous cap and a darker basal band.
function serac(g,x,s,h,r,side){
 // Low, broken glacier shoulders. A single connected footprint replaces
 // the suspended ice cap. The last ring feeds world-space snow and stone.
 const count=low?9:16,xyz=[],sides=[],cap=[]
 const angle=PI*rand(),lean=.33*(rand()-.5),depth=1.08+.66*rand()
 const z0=snow(s,x),rise=h*(.34+.34*rand()),shear=.28+.23*rand()
 const ring=[[-.48,1.43],[.13,1.27],[.38,1.01],[.59,.95],[.72,.87],[.84,.78],[.96,.52],[1,.23]]
 const cuts=[]
 for(let j=0;j<count;j++){
   const a=angle+2*PI*(j+.28*rand())/count
   const flat=v=>Math.sign(v)*Math.pow(abs(v),.75)
   const u=flat(cos(a)),v=flat(sin(a))
   cuts.push([u,v,.87+.24*rand(),.14*sin(2*a)+.16*rand()])
 }
 for(let i=0;i<ring.length;i++){
    const [f,rad]=ring[i]
    for(let j=0;j<count;j++){
       const [u,v,slab,notch]=cuts[j]
       const d=rad*slab*(1+.087*sin(i*2.4+v*4))
       const t=s-r*(v*d*depth+lean*f),wall=banks(t)[side<0?0:3]
       const X=wall+side*Math.max(1.62,side*(x-wall)+r*(side*u*d+shear*f))
       const y=z0+rise*f*(1+notch*rad)+r*(.22*u+.16*v)*d
       xyz.push(X,i?y:Math.min(y,snow(t,X)-r-1),-t)
       if(i){
         const prev=(i-1)*count+j,next=(i-1)*count+(j+1)%count
         const bucket=i>=4?cap:sides
         bucket.push(prev,prev+count,next,next,prev+count,next+count)
       }
    }
 }
 const top=xyz.length/3
 xyz.push(x+side*r*shear,z0+rise*1.018,-s+lean*r)
 for(let j=0;j<count;j++)cap.push(top-count+j,top,top-count+(j+1)%count)
 const pos=new T.Float32BufferAttribute(xyz,3)
 for(const [idx,material] of [[sides,photoSlopes?snowMat:0x7da4b1],[cap,snowMat]]){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',pos);geo.setIndex(idx);geo.computeVertexNormals()
   mesh(g,geo,material)
 }
}
function iceArch(g,s){
 if(photoSlopes)return
 const x=road(s),y=base(s)
 // An eroded snow bridge, with separate rims along the opening and crown.
 const rings=[],n=36
 for(let i=0;i<=n;i++){
   const t=i/n*PI,dx=22*cos(t),dy=sin(t)
   const floor=y-1+13.5*dy+rand()*.94
   const roof=y+3+17*dy+rand()*1.65
   const z=-s+4+rand()*2.7
   rings.push([[x+dx,floor,-s-6],[x+dx,floor-.9*rand(),z],
      [x+dx,roof-1.42,z+rand()],[x+dx,roof,z-.75],[x+dx,roof,-s-6]])
   if(i>5&&i<30&&rand()<.62){
      const h=.44+rand()*2.42
      cyl(g,0x8dc7d7,x+dx,floor-h*.5,z-.38,.37,h,.012,6)
   }
 }
 for(let k=0;k<4;k++){
   const pts=[]
   for(let i=1;i<=n;i++){
     const a=rings[i-1],b=rings[i]
     pts.push(...a[k],...a[k+1],...b[k],...b[k],...a[k+1],...b[k+1])
   }
   facets(g,pts,[0x539cb1,0x81c6db,0xc4e8ef,snowWhite][k])
 }
}

function regionProps(g,a){
 if(snowPark&&a>=0&&a<360)return
 const mid=a+12
 if(a>=(trailNo?36:360)&&a<(trailNo?end-85:3990)&&plain(mid)<.4){
   const [l,,,r]=banks(mid)
   const k=tangent(mid)>0?-1:1
   flag(g,(k===-1?l:r)-k*1.4,mid,-k,1.68)
 }
 for(let i=1;i<bends.length-1;i++){
   const [s,x]=bends[i]
   if(plain(s)>.12||highPass(s)>.12||trailNo&&fork(s))continue
   for(let t of [s-26,s-9,s+8])if(t>=a&&t<a+24)turnBoard(g,t,Math.sign(x-bends[i-1][1]))
 }
 if(trailNo)return trailScenery(g,a)
 if(mid>1176&&mid<1812){
    for(let k of [-1,1])for(let i=0;i<10;i++){
       const s=a+rand()*24,[l,,,r]=banks(s),x=(k<0?l:r)+k*(5+rand()*16)
       serac(g,x,s,6+ice(s)*(5+rand()*17),2+rand()*4.3,k)
    }
    for(let t of [1334,1642])if(t>=a&&t<a+24)iceArch(g,t)
 }
 if(mid>4020&&mid<end&&a%48===0){
    const y=base(mid),x=road(mid),sag=i=>y+8.5+.012*i*i
    for(let i of [-12,12])cyl(g,wood,x+i,y+4.3,-mid,.11,12.2)
    for(let i=-12;i<12;i++){
       bar(g,iron,V(x+i,sag(i),-mid),V(x+i+1,sag(i+1),-mid),.031)
       ball(g,i%3?bulb:honey,x+i,sag(i)-.16,-mid,.113,.154,.113)
    }
 }
}
function makeLake(){
 // This is a level body of water. As the run descends, the rocky shore
 // gradually gives way to ice floes right alongside the board.
 const floor=-495.3,g=new T.PlaneGeometry(310,465,95,138)
 g.rotateX(-PI*.5)
 const data=g.attributes.position,cols=[]
 for(let i=0;i<data.count;i++){
   const x=data.getX(i)+76,s=2004-data.getZ(i)
   const u=noise2(.051*x,.094*s)*.09+grain(i,56)*.022
   data.setY(i,u*.44)
   const edge=smooth(5,26,x-banks(s)[3])
   cols.push(.026+u*.18,.48-.21*edge+u,.71-.29*edge+u)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 g.computeVertexNormals()
 const water=mesh(scene,g,new T.MeshStandardMaterial({vertexColors:true,roughness:.27,metalness:.13,envMapIntensity:.28}),76,floor,-2004)
 water.castShadow=false
 const shore=group(scene)
 for(let j=0;j<145;j++){
   const s=1810+rand()*410,x=banks(s)[3]+5+rand()*36
   const r=.45+rand()**2*4.1
   if(snow(s,x)>floor-.4)continue
   const m=cyl(shore,0xcfeaf7,x,floor-.08,-s,r*.93,.41,r,6)
   m.rotation.y=rand()*PI;m.scale.z=.38+rand()*.65
 }
 for(let [u,s,h] of [[52,1919,11],[79,1969,15],[59,2029,12],[41,2130,10],[70,2200,16]]){
   const x=banks(s)[3]+u
   for(let i=0;i<9;i++){
      let dx=rand()*25-12.5,dz=rand()*16-8
      const r=mesh(shore,boulder,0x596577,x+dx,floor-3,-s+dz)
      r.scale.set(7+rand()*7,h*.69+rand()*4,6+rand()*6);r.rotation.set(rand()*.41,rand()*2,rand()*.5)
      const cap=mesh(shore,boulder,snowWhite,x+dx,floor-.8,-s+dz)
      cap.scale.copy(r.scale).multiplyScalar(.93);cap.rotation.copy(r.rotation)
   }
 }
 bake(shore)
}
const viaduct=2590
let expressTrain
function railway(){
 const x=road(viaduct),y=base(viaduct)+14,g=group(scene,x,y,-viaduct)
 const red=0x913723
 box(g,iron,0,0,0,345,.58,5.6)
 for(let k of [-1,1]){
   box(g,snowWhite,0,.36,k*2.56,345,.19,.45)
   for(let j=-168;j<168;j+=6){
      bar(g,red,V(j,-.1,k*2.52),V(j+6,-3.2,k*2.52),.17)
      bar(g,red,V(j,-3.2,k*2.52),V(j+6,-.1,k*2.52),.17)
      box(g,red,j+3,-3.2,k*2.52,6,.32,.44)
   }
   for(let j=0;j<5;j++){
     const u=k*(26+j*33)
     box(g,0x887a76,u,-33,0,3.75,60,5.8)
     box(g,0x725855,u,-4,0,6,1.5,6.15)
     box(g,snowWhite,u,-3.32,0,6.2,.25,6.27)
   }
 }
 bake(g)
 const train=group(scene)
 for(let j=0;j<8;j++){
   const car=group(train,-j*12.1,0,0)
   box(car,0xad1812,0,2.22,0,11.88,3.25,3.51)
   box(car,0xfff0ce,0,2.18,0,11.91,1.28,3.57)
   box(car,snowWhite,0,3.9,0,11.99,.28,3.68)
   for(let k of [-1,1])for(let i=-3;i<=3;i++)box(car,bulb,i*1.49,2.45,k*1.8,1.14,.86,.07)
   for(let u of [-4.3,4.3])box(car,iron,u,.61,0,2.7,.61,3.25)
 }
 expressTrain=bake(train)
 expressTrain.position.set(x,y,-viaduct)
}
function clockTower(){
 const s=4514,x=road(s)+20,y=base(s)-1.5,t=group(scene,x,y,-s)
 box(t,0xc89674,0,9,0,7.4,21,7.4)
 for(let h of [1,12,18.6])box(t,wood,0,h,0,8.2,.36,8.2)
 cyl(t,0x214354,0,25,0,.16,11,7.2,4).rotation.y=PI*.25
 cyl(t,gold,0,31,0,.081,3.1)
 ball(t,honey,0,32.6,0,.39,.39,.39)
 for(let k=0;k<4;k++){
    const face=group(t);face.rotation.y=PI*.5*k
    cyl(face,bulb,0,15.4,3.78,2.22,.12,2.22,32).rotation.x=PI*.5
    bar(face,iron,V(0,15.4,3.87),V(.73,16.64,3.87),.094)
    bar(face,iron,V(0,15.4,3.87),V(-1.57,15.65,3.87),.079)
    for(let n=-1;n<=1;n++)box(face,honey,n*1.73,10,3.75,.81,1.88,.14)
 }
 bake(t)
}
function buildLandmarks(){
 if(league)buildResort()
 if(trailNo)return buildTrail()
 makeLake();railway();clockTower()
}
function moveLandmarks(p){
 if(league)moveResort(p)
 if(trailNo)return animateTrail(p)
 const d=viaduct-p.s
 expressTrain.visible=abs(d)<190
 expressTrain.position.x=road(viaduct)+41-(d-45)*1.03
}

// Course landmarks. Static geometry is baked per 24 m chunk except for the
// moving birds and the revolving optics at the lighthouse.
const vermilion=0xc73219,slate=0x203044,ricePaper=new T.MeshBasicMaterial({color:0xff6531})
const seaLamp=new T.MeshBasicMaterial({color:0x82fff3})
function paper(g,x,y,z,r=.37){
 cyl(g,ricePaper,x,y,z,r,r*2.5,r*.96,12)
 for(const h of [-1,1]){
   cyl(g,slate,x,y+h*1.28*r,z,r*.76,r*.22)
   cyl(g,bulb,x,y+h*.87*r,z,r*1.02,r*.085)
 }
 cyl(g,gold,x,y-r*1.8,z,r*.08,r,.15*r)
}
function shrineGate(g,s){
 const root=group(g,road(s),base(s),-s)
 root.rotation.y=-Math.atan(tangent(s))
 const radius=9.3
 for(const k of [-1,1]){
   const x=radius*k
   cyl(root,vermilion,x,2.98,0,.39,12.6,.56,14)
   cyl(root,slate,x,.42,0,.62,3.16)
   for(let y of [2.04,6.84,8.84])cyl(root,gold,x,y,0,.57,.17)
   for(let j=0;j<3;j++){
     const a=(j+1)*1.9*k
     bar(root,wood,V(a,7,0),V(a,5.92,0),.024)
     paper(root,a,5.7+j*.184,0,.38)
   }
 }
 box(root,vermilion,0,7,0,21.6,.65,.71)
 box(root,vermilion,0,7.94,0,.86,1.74,.57)
 box(root,gold,0,7.91,.35,1.28,1.81,.28)
 box(root,slate,0,7.91,.52,1.09,1.65,.14)
 cyl(root,honey,0,7.88,.61,.29,.12).rotation.x=PI*.5
 for(let j=-7;j<=7;j++){
   const x=j*1.65,y=8.71+.006*x*x
   for(let [c,h,w,d] of [[vermilion,0,.52,1.32],[slate,.43,.46,1.72],[snowWhite,.82,.36,1.84]]){
     box(root,c,x,y+h,0,1.703,w,d).rotation.z=.012*x
   }
 }
}
function pagoda(g,s,k,levels=5){
 const x=road(s)+k*(s<30?18:23)
 const y=Math.max(base(s)-9,snow(s,x)-2)
 const tower=group(g,x,y,-s)
 tower.rotation.y=.4*k
 box(tower,0x434454,0,-18,0,12,38.8,12)
 for(let i=0;i<levels;i++){
   const t=group(tower,0,1.35+4.65*i,0)
   const r=4.2-i*.33
   box(t,vermilion,0,2,0,2*r,4.6,2*r)
   for(let side=0;side<4;side++){
     const wall=group(t);wall.rotation.y=side*PI/2
     box(wall,bulb,0,2,r,r*1.8,2.05,.09)
     for(let j=-4;j<=4;j++)box(wall,j%2?wood:vermilion,j*r*.235,2,r+.13,j%2?.088:.23,4.52,.27)
     for(let h of [.13,1.05,2.95])box(wall,wood,0,h,r+.13,r*2+.5,.17,.32)
     const size=r+2.5
     for(let j=-5;j<=5;j++){
       const t=j/5,u=t*size*.91,v=3.49+.66*t**4
       const eave=group(wall,u,v,size-.9)
       eave.rotation.z=.36*t**3;eave.rotation.x=.34
       box(eave,slate,0,0,0,size*.21,.34,3.36)
       box(eave,snowWhite,0,.29,0,size*.219,.3,3.36)
       if(j===4)paper(wall,u,v-1.15,size-.55,.26)
     }
   }
 }
 const h=levels*4.65+1.1
 cyl(tower,slate,0,h+1.46,0,.25,3.9,4.2,4).rotation.y=PI/4
 cyl(tower,gold,0,h+4.44,0,.047,6.3,.24)
 for(let i=0;i<6;i++)cyl(tower,gold,0,h+3.5+i*.47,0,.71-i*.077,.13)
}
function hangingBridge(g,s){
 const r=group(g,road(s),base(s)+12,-s)
 for(let k of [-1,1])box(r,0x5d5862,40*k,-1.41,0,3,3.2,6.1)
 box(r,wood,0,0,0,82,.56,4.4)
 box(r,snowWhite,0,.32,0,82,.15,4.51)
 for(let k of [-1,1]){
   for(let u of [-24,24]){
     box(r,vermilion,u,-24,k*2.22,1.6,73,1.33)
     box(r,slate,u,12.68,k*2.22,1.98,.62,1.82)
   }
   const rope=x=>V(x,abs(x)>24?11.464-(abs(x)-24)*.73:3.4+x*x*.014,k*2.1)
   for(let u=-40;u<=40;u+=2){
     bar(r,iron,V(u,.1,k*2.1),rope(u),.064)
     if(u<40)bar(r,vermilion,rope(u),rope(u+2.5),.19)
     if(u%5===0)paper(r,u,-.88,k*2.1,.34)
   }
 }
}
function templeScenery(g,a){
 const mid=a+12
 for(let s of lanternPosts)if(s>=a&&s<a+24)shrineGate(g,s)
 for(let s of [1688,1902])if(s>=a&&s<a+24)hangingBridge(g,s)
 for(let [s,k,n] of [[22,-1,5],[233,1,3],[899,-1,3],[1405,1,3],[2114,-1,3],[2670,1,4],[3180,-1,4],[3230,1,4],[4380,1,4],[4560,-1,3],[4780,1,4],[4906,-1,5]]){
   if(s>=a&&s<a+24)pagoda(g,s,k,n)
 }
 for(let k of [-1,1]){
   if(mid>3600&&mid<4320){
     for(let i=0;i<25;i++){
       const s=a+rand()*24,x=road(s)+k*(12+rand()*11),h=6+rand()*12
       const stem=group(g,x,snow(s,x)-1,-s);stem.rotation.z=k*(rand()-.28)*.27
       cyl(stem,i%2?0x486748:0x7d864a,0,h*.5,0,.052,h,.141,6)
       for(let j=1;j<7;j++)cyl(stem,0x253b29,0,h*j/7,0,.15,.082)
     }
   }
   if(mid<0||plain(mid)>.1||mid>end)continue
   const [l,,,r]=banks(mid),x=(k===1?r:l)-k*1.5
   const post=group(g);post.position.copy(place(x,mid))
   cyl(post,slate,0,.73,0,.26,2.33,.34,6)
   box(post,bulb,0,2.19,0,.74,.84,.74)
   box(post,vermilion,0,1.73,0,1,.16,1)
   for(let j of [-1,1])box(post,slate,j*.34,2.19,.4,.07,.87,.07)
   cyl(post,slate,0,2.79,0,.25,.48,1.04,4).rotation.y=PI/4
   cyl(post,snowWhite,0,2.91,0,.17,.44,1,4).rotation.y=PI/4
 }
}
const opticalHeads=[]
function beaconTower(s,k){
 const x=road(s)+k*(s<32?16:22),y=Math.max(base(s)-12,snow(s,x)-1)
 const q=group(scene,x,y,-s)
 cyl(q,0x343c48,0,-18,0,5.9,40,10,9)
 for(let i=0;i<5;i++){
   const r=4.3-i*.38
   cyl(q,i%2?0xbe241a:0xe7dfc9,0,3.82+i*3.68,0,r-.38,3.7,r,22)
   if(i!==1)box(q,bulb,0,3.82+i*3.68,r-.04,.71,1.5,.16)
 }
 cyl(q,slate,0,20.6,0,3.95,.55)
 cyl(q,vermilion,0,21,0,2.67,.45)
 cyl(q,bulb,0,22.54,0,2.16,3.05,2.24,16)
 for(let j=0;j<16;j++){
   const u=j*PI/8
   cyl(q,iron,2.27*cos(u),22.45,2.27*sin(u),.093,3.19)
   cyl(q,iron,3.72*cos(u),21.23,3.72*sin(u),.054,1.21)
 }
 cyl(q,slate,0,21.87,0,3.82,.09,3.82)
 cyl(q,vermilion,0,24.85,0,.16,2.08,3.32,16)
 cyl(q,iron,0,26.35,0,.08,2.02)
 ball(q,honey,0,27.42,0,.23,.23,.23)
 bake(q)
 const optics=group(scene,x,y+22.59,-s)
 const beam=new T.Mesh(new T.ConeGeometry(6,93,20,1,true),new T.MeshBasicMaterial({
   transparent:true,color:0xffe29f,opacity:.043,blending:T.AdditiveBlending,depthWrite:false,fog:false
 }))
 beam.rotation.z=PI/2;beam.position.x=46.5;optics.add(beam)
 opticalHeads.push(optics);glow(x,y+22.59,-s,16)
}
// A common cut-glass cabin with curved skirts and a warm ceiling strip.
// Share its baked geometry between all lifts, including the window mullions.
let polarCar
function polarCabin(){
 if(polarCar){
   const copy=polarCar.clone()
   scene.add(copy)
   return copy
 }
 const body=group(scene)
 function band(c,y,h,r1,r2){
   const m=cyl(body,c,0,y,0,r1,h,r2,24),pos=m.geometry.attributes.position
   const corner=u=>Math.sign(u)*Math.pow(abs(u),.47)
   for(let n=0;n<pos.count;n++){
     const r=pos.getY(n)>0?r1:r2
     pos.setX(n,corner(pos.getX(n)/r)*r)
     pos.setZ(n,corner(pos.getZ(n)/r)*r*.718)
   }
   m.geometry.computeVertexNormals()
 }
 box(body,iron,0,-.04,0,.85,.19,.2)
 for(const k of [-1,1])bar(body,iron,V(0,-.04,0),V(k*.51,-1.28,0),.053)
 band(snowWhite,-1.33,.13,1.42,1.61)
 band(0x9f2921,-1.49,.20,1.63,1.69)
 band(0x132435,-1.65,.12,1.69,1.65)
 band(0x24435b,-2.17,1.03,1.615,1.675)
 band(0x071623,-2.72,.14,1.69,1.71)
 band(0x962522,-2.99,.47,1.71,1.59)
 band(0x421e23,-3.33,.22,1.59,1.28)
 band(0x1b2832,-3.49,.12,1.28,1.13)
 for(const k of [-1,1]){
   for(const x of [-.67,.67]){
     box(body,bulb,x,-1.81,1.17*k,1.16,.044,.025)
     box(body,0xc9aa82,x,-1.91,1.173*k,1.1,.106,.02)
   }
   for(const x of [-1.28,0,1.28])box(body,iron,x,-2.24,1.156*k,.071,1.13,.094)
   box(body,bulb,1.63*k,-1.84,0,.05,.064,1.19)
   box(body,iron,1.651*k,-2.26,0,.12,1.24,.065)
 }
 return polarCar=bake(body)
}
// Smooth weathered crowns, fractured blue ice and a submerged foot share
// the same irregular contour. Merge the whole bay into a single draw.
function floeField(){
 const points=[],uv=[],colors=[],faces=[]
 function slab(x,y,s,r,h,yaw,width){
   const cols=h>1?13:9,cs=cos(yaw),sn=sin(yaw),foot=points.length/3
   const rings=h>1?[[-.61,1.1,.22],[.1,1,.32],[.51,.79,.52],[.73,.57,.71],[.77,.55,.94],[.89,.37,1]]:
    [[-.65,.92,.31],[.35,1,.52],[.57,.96,.82],[.69,.92,1],[.79,.6,1]]
   for(let k=0;k<rings.length;k++){
     const [top,radius,c]=rings[k]
     for(let j=0;j<cols;j++){
       const t=2*PI*j/cols
       const p=radius*(.72+.23*grain(j+27,x)+.09*grain(j*3,s))
       const u=r*(cos(t)*p+top*.23),v=r*width*sin(t)*p
       const X=x+u*cs-v*sn,Z=-s+u*sn+v*cs
       const rise=top*h+h*(.28*grain(j*13,s)+.092*grain(j,x))*(h>1?1:.52)
       points.push(X,y+rise,Z);uv.push(X*.14,Z*.14)
       colors.push(c*c*.98,c*.87+.09,.34+.66*c)
       if(k){
         const a=foot+(k-1)*cols+j,b=foot+(k-1)*cols+(j+1)%cols
         faces.push(a,a+cols,b,b,a+cols,b+cols)
       }
     }
   }
   const last=points.length/3
   points.push(x+r*.23*cs,y+h,-s+r*.23*sn);uv.push(x*.14,-s*.14);colors.push(.94,.99,1)
   for(let j=0;j<cols;j++)faces.push(last-cols+j,last,last-cols+(j+1)%cols)
 }
 function finish(){
   const g=new T.BufferGeometry()
   for(const [name,a,d] of [['position',points,3],['color',colors,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(a,d))
   g.setIndex(faces);g.computeVertexNormals()
   mesh(scene,g,new T.MeshStandardMaterial({map:snowTex,vertexColors:true,roughness:.64}))
 }
 return {slab,finish}
}
function bay(start,stop){
 const s0=(start+stop)/2,y=base(stop)-3.8
 const sea=new T.PlaneGeometry(398,stop-start,82,134)
 sea.rotateX(-PI/2)
 const points=sea.attributes.position,colors=[]
 for(let n=0;n<points.count;n++){
   const x=points.getX(n)+122,s=s0-points.getZ(n)
   const d=smooth(0,42,x-banks(s)[3]),u=noise2(x*.043,s*.135)*.12+grain(n,12)*.04
   points.setY(n,.28*u)
   colors.push(.015+.075*u,.246-.126*d+u,.32-.105*d+u)
 }
 sea.setAttribute('color',new T.Float32BufferAttribute(colors,3));sea.computeVertexNormals()
 const water=mesh(scene,sea,new T.MeshStandardMaterial({vertexColors:true,roughness:.27,metalness:.12}),122,y,-s0)
 water.castShadow=false
 if(polar)water.material.onBeforeCompile=shader=>polarProgram(shader,true)
 const g=group(scene)
 const slabs=floeField()
 fishingBoats(g,start,y)
 for(let i=0;i<205;i++){
    const s=start+rand()*(stop-start),x=banks(s)[3]+7+rand()*67
    if(snow(s,x)>y-.3||x-banks(s)[3]<36)continue
    const size=1+rand()**2*5
    slabs.slab(x,y,s,size,.21+.044*size,rand()*PI,.31+rand()*.62)
 }
 for(let i=0;i<17;i++){
   const s=start+rand()*(stop-start),x=banks(s)[3]+36+rand()*85
   const size=7+rand()*15
   for(let n=0;n<6;n++){
     const u=x+rand()*size,t=s+rand()*size
     const height=.46*(size+rand()*14),yaw=.11+rand()*.38
     slabs.slab(u,y,t,size*.56,height,yaw*9,.54+.36*grain(u,t))
   }
 }
 slabs.finish()
 bake(g)
}
function northScenery(g,a){
 const s=a+12
 if(!league&&(s>1800&&s<2280||s>4140&&s<4510)){
   for(let k of [-1,1])for(let i=0;i<7;i++){
     const t=a+rand()*24,[l,,,r]=banks(t)
     serac(g,(k<0?l:r)+k*(6+rand()*18),t,9+14*rand(),2+3*rand(),k)
   }
   for(let t of [1888,2122,2245])if(t>=a&&t<a+24)iceArch(g,t)
 }else if(!league&&!plain(s)){
   for(let k of [-1,1])for(let j=0;j<(k>0?4:11);j++){
     const t=a+rand()*24,[l,,,r]=banks(t),x=(k<0?l:r)+k*(5+rand()*17)
     if(k>0&&(lake(t)>.25||cloud(t)>.15||t<205||t>3250))continue
     const col=group(g,x,snow(t,x)-4,-t)
     const h=4+rand()*7+(s>2950&&s<3550&&k<0?9:0)
     col.rotation.z=-.32*k+rand()*.22
     cyl(col,rand()>.5?0x364251:0x293548,0,h*.5-1.5,0,2.05,h+3,3.5,6)
     cyl(col,snowWhite,0,h+.26,0,1.97,.62,2.13,6)
   }
 }
 if(s>4710||s>845&&s<1260){
   const x=road(s)-17
   const hut=group(g,x,snow(s,x),-s)
   hut.rotation.y=-Math.atan(tangent(s))+.31
   box(hut,a%72?0xb63829:0xdf892e,0,1.06,0,7,6.8,8)
   for(let k of [-1,1]){
     box(hut,snowWhite,k*1.93,5.45,0,4.9,.49,9).rotation.z=-k*.54
     box(hut,bulb,k*1.81,2.33,4.04,1.45,1.57,.11)
     box(hut,slate,k*1.81,2.33,4.15,.1,1.68,.11)
   }
   box(hut,wood,0,1.34,4.13,1.28,3.32,.2)
   const b=group(g,road(s)+8.15,base(s)-1,-s)
   cyl(b,iron,0,2,0,.09,6)
   cyl(b,seaLamp,0,5.03,0,.14,.81)
 }
}
function trailScenery(g,a){
 if(league)return resortScenery(g,a)
 if(temple)templeScenery(g,a)
 else northScenery(g,a)
}

// The flight is driven by the approaching rider, so replaying a route also
// reproduces when each crane leaves the path.
const cranes=[]
function cranesAt(s){
 for(let i=0;i<9;i++){
   const t=s+3*sin(i*3.7),x=road(t)+(i-4)*1.63
   const body=group(scene,x,snow(t,x)+.74,-t)
   ball(body,snowWhite,0,0,0,.21,.22,.52)
   ball(body,slate,0,0,.34,.19,.15,.25)
   const neck=group(body,0,.06,-.36)
   bar(neck,slate,V(),V(0,.56,-.08),.055)
   ball(neck,snowWhite,0,.57,-.08,.094,.1,.143)
   ball(neck,vermilion,0,.65,-.08,.073,.052,.088)
   bar(neck,gold,V(0,.58,-.15),V(0,.55,-.455),.027)
   const wings=[],legs=[]
   for(let k of [-1,1]){
     const wing=group(body)
     ball(wing,snowWhite,k*.48,.04,0,.54,.075,.275)
     ball(wing,slate,k*.97,0,.166,.38,.055,.24)
     wings.push(wing)
     const leg=group(body,k*.06,-.09,.09)
     cyl(leg,slate,0,-.32,0,.021,.7)
     legs.push(leg)
   }
   cranes.push({body,neck,wings,legs,t,x,y:body.position.y,i})
 }
}
function buildTrail(){
 if(league)return
 if(temple){
   cranesAt(67);cranesAt(3794)
   for(let s of lanternPosts)for(let k of [-1,1]){
     const a=Math.atan(tangent(s))
     lanterns.push(V(road(s)+k*3.8*cos(a),base(s)+6.02,-s+k*3.8*sin(a)))
   }
 }else{
   bay(831,1230);bay(4740,5295)
   for(let [s,k] of [[22,-1],[337,1],[966,1],[1218,1],[1814,-1],[2640,1],[3390,1],[4074,1],[4644,1],[5032,1],[5256,1]])beaconTower(s,k)
 }
}
function animateTrail(p){
 for(let {body,neck,wings,legs,t,x,y,i} of cranes){
   body.visible=p.s>t-128&&p.s<t+50
   if(!body.visible)continue
   const side=i<4?-1:1,f=smooth(-23+abs(i-4),39,p.s-t)
   body.position.set(x+side*f*16,y+f*22,-t-f*27)
   body.rotation.y=side*(.65-.97*f)
   neck.rotation.x=-1.35*f
   for(let n=0;n<2;n++){
     wings[n].rotation.z=(n?1:-1)*mix(1.26,.87*sin(p.t*10+i),smooth(0,.115,f))
     wings[n].rotation.y=(n?-1:1)*1.36*(1-smooth(0,.12,f))
     legs[n].rotation.x=-1.48*smooth(0,.33,f)
   }
 }
 for(let o of opticalHeads){
   o.visible=abs(o.position.z+p.s)<173
   o.rotation.y=(mode==='home'?clock:p.t)*.89+o.position.z
 }
}
const movingSky={value:0}
// World-direction lighting for the polar course. Use the same sky on
// the fjord, with a rougher reflection lobe and no reflected stars.
let borealMaps
function polarMaps(){
 if(borealMaps)return borealMaps
 let seed=318709
 const next=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const field=new Uint8Array(256*256)
 for(let i=0;i<field.length;i++)field[i]=next()*256
 const noise=new T.DataTexture(field,256,256,T.RedFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.generateMipmaps=true
 noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter;noise.needsUpdate=true
 // The auxiliary atlas is fixed in angular space. Mipmaps integrate
 // subpixel stars instead of blinking when the field of view changes.
 const stars=makeTex(3072,512,(ctx,w,h)=>{
   for(let i=0;i<4750;i++){
     const x=next()*w,y=next()*h,k=next()**5,r=.29+.65*k
     const tint=next()
     ctx.fillStyle=tint<.16?'#ffe3bc':tint<.47?'#aed9ff':'#fbfeff'
     ctx.globalAlpha=.15+.78*k
     ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fill()
     if(k>.922){
       ctx.globalAlpha=.093
       ctx.beginPath();ctx.arc(x,y,r*2.4,0,2*PI);ctx.fill()
     }
   }
 })
 stars.wrapS=T.RepeatWrapping;stars.anisotropy=2
 return borealMaps={northGrain:{value:noise},northStars:{value:stars},skyClock:movingSky}
}
const borealGLSL=`
 uniform sampler2D northGrain;
 uniform float skyClock;
 varying vec3 northView;
 const vec3 moonAxis=vec3(.358,.102,-.928);
 float northernNoise(vec2 p){
   vec2 f=fract(p);
   return texture2D(northGrain,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
 }
 vec3 polarCurtain(vec3 ray){
   // Project onto a ring around the horizon rather than a UV strip. The
   // ends meet in position, slope, animation and every octave of detail.
   vec2 ring=ray.xz/max(.01,length(ray.xz));
   float h=ray.y;
   float t=skyClock*.026;
   vec2 q=ring*3.65+vec2(9.4+t,27.8-.73*t);
   float roll=northernNoise(q);
   float folds=northernNoise(q*2.64+roll*1.53+.42*t);
   float edge=northernNoise(q*7.31+folds*.87);
   float altitude=.088+.18*(roll-.48)+.071*(folds-.5)+.018*(edge-.5);
   vec2 flow=ring+vec2(.019,-.008)*h+vec2(.01,-.018)*folds;
   float stria=northernNoise(flow*132.+t*.51);
   float thread=northernNoise(flow*531.+t*.37);
   float veil=.27+.84*stria+.32*thread;
   float band=h-altitude;
   float tail=.07+.11*edge+.085*stria;
   float a=smoothstep(-.034,.013,band)*exp(-max(0.,band)*1.38/tail);
   float limb=exp(-abs(band-.014)*47.);
   float wisp=h-(.20+.112*(folds-.48)+.054*(edge-.5)+.045*roll);
   float b=smoothstep(-.039,.014,wisp)*exp(-abs(wisp)*10.);
   float curtain=(.29*a*veil+.12*limb+.049*exp(-abs(band)*8.))*(.32+.96*folds);
   vec3 tint=mix(vec3(.064,.98,.51),vec3(.018,.55,.65),smoothstep(.01,.16,band));
   tint=mix(tint,vec3(.39,.087,.82),smoothstep(.097,.31,band));
   vec3 light=tint*curtain+mix(vec3(.09,.77,.74),vec3(.48,.12,.82),smoothstep(.018,.19,wisp))*.132*b*veil;
   return light*smoothstep(-.046,.023,h)*(1.-smoothstep(.54,.80,h));
 }`
function polarProgram(shader,sea){
 const maps=polarMaps()
 Object.assign(shader.uniforms,maps)
 shader.vertexShader='varying vec3 northView;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nnorthView=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;')
 shader.fragmentShader=borealGLSL+'\n'+(sea?'':'uniform sampler2D northStars;\n')+shader.fragmentShader
 const code=sea?`
   vec2 patchXZ=(northView+cameraPosition).xz;
   float swell=northernNoise(patchXZ*vec2(.34,1.23)+vec2(.19,-.4)*skyClock);
   float riffle=northernNoise(patchXZ*vec2(1.81,4.74)+vec2(.082,.55)*skyClock);
   vec3 facet=normalize(vec3(.06*(riffle-.5),1.,.11*(swell-.5)+.064*(riffle-.5)));
   vec3 incoming=normalize(northView);
   vec3 bounced=reflect(incoming,facet);
   float crescent=length(bounced-normalize(moonAxis));
   float fresnel=pow(1.-clamp(-incoming.y,0.,1.),3.);
   vec3 pool=vec3(.012,.039,.078)+polarCurtain(bounced)*.44;
   pool+=vec3(.78,.87,1.)*(.42*exp(-22.*crescent)+1.12*exp(-78.*crescent));
   outgoingLight=mix(outgoingLight*vec3(.23,.26,.42),pool,.26+.6*fresnel);
   outgoingLight+=vec3(.05,.27,.31)*(.46+.52*swell)*.041;
 `:`
   vec3 lookNorth=normalize(northView);
   float skyHeight=lookNorth.y;
   float northU=(vMapUv.x-.5)/2.16;
   vec2 starUV=vec2(northU+.5,.91-skyHeight*.95);
   float skyMask=smoothstep(-.04,.046,skyHeight);
   vec3 midnightSky=mix(vec3(.033,.078,.149),vec3(.0019,.0047,.023),smoothstep(-.096,.215,skyHeight));
   vec3 skyBand=polarCurtain(lookNorth);
   float moonDist=length(lookNorth-normalize(moonAxis));
   float halo=.19*exp(-12.*moonDist)+.44*exp(-64.*moonDist);
   float limbWidth=max(.0005,fwidth(moonDist));
   float disc=1.-smoothstep(.012-limbWidth,.012+limbWidth,moonDist);
   float dust=northernNoise(lookNorth.xz*9.+skyHeight*17.);
   vec3 stars=texture2D(northStars,starUV).rgb*(.47+.84*dust);
   midnightSky+=stars*(1.-smoothstep(.056,.35,skyBand.g))*(1.-smoothstep(.78,.87,skyHeight));
   midnightSky+=skyBand+vec3(.67,.83,1.)*(halo+disc*(1.45+.39*northernNoise(lookNorth.xy*226.)));
   vec3 peaks=outgoingLight*vec3(.097,.199,.31)+vec3(.005,.018,.046);
   outgoingLight=mix(mix(peaks,midnightSky,skyMask),vec3(.314,.402,.55),blizzard);
 `
 if(!sea)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   // Match the exact two-photo mirror period, including behind the camera.
   float uNorth=.76+(vMapUv.x-.5)/1.08;
   diffuseColor.rgb*=texture2D(map,vec2(uNorth,clamp(vMapUv.y,.008,.996))).rgb;
 `)
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',code+'\n#include <opaque_fragment>')
}

function courseSky(){
 if(extended)return expansionSky()
 sky.rotation.y=polar?.78:-.41
 if(league)sky.rotation.y+=temple?1.05:.35
 const original=sky.material.onBeforeCompile
 sky.material.onBeforeCompile=shader=>{
   original(shader)
   if(polar)return polarProgram(shader,false)
   const code=`
    float sunFade=1.-smoothstep(.54,1.18,vMapUv.y);
    outgoingLight=outgoingLight*vec3(1.22,.76,.85)+vec3(.28,.06,.032)*sunFade*(1.-blizzard);
   `
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',code+'\n#include <opaque_fragment>')
 }
}
const midnight=new T.Color(0x365278),peach=new T.Color(0xfabb98),marine=new T.Color(0xc1eaff)
function courseLight(p,z,late,ambient){
 if(extended)return expansionLight(p,z,late,ambient)
 movingSky.value=mode==='home'?clock:p.t
 if(polar){
   scene.fog.color.copy(midnight).lerp(marine,z*.68)
   scene.fog.density=.0068+.002*ice(p.s)+.055*z*z
   sun.color.setHex(0x91f3ef)
   sun.intensity=1.53-z
   ambient.intensity=.77
 }else{
   scene.fog.color.lerp(peach,.34*(1-z))
   sun.color.setHex(0xffc78d)
   sun.intensity=4.19-late*2.83-z*.82
 }
 return Math.max(z,temple?.24:.103)
}

function fishingBoats(g,start,waterline){
 const routes=start<2000?[[938,40],[1064,29],[1152,23],[1187,40]]:[[4810,38],[4917,30],[4953,24],[5110,29],[5160,17],[5207,24],[5230,45]]
 for(let [s,gap] of routes){
   const x=banks(s)[3]+gap
   const launch=group(g,x,waterline,-s)
   launch.rotation.y=.6*sin(s)
   const hull=s%2?0x297a88:0xcb3a21
   const deck=cyl(launch,hull,0,.38,0,2.55,2.06,1.87,9);deck.scale.z=2.74
   cyl(launch,snowWhite,0,1.42,0,2.61,.22,2.47,9).scale.z=2.76
   box(launch,0xe3cdab,0,2.27,-1,3.45,1.65,4.92)
   box(launch,bulb,0,3.31,-.61,3.27,1.08,3.86)
   box(launch,slate,0,3.92,-.61,3.91,.28,4.24)
   box(launch,snowWhite,0,4.13,-.61,3.85,.22,4.3)
   for(let k of [-1,1])for(let n of [-1,0,1])box(launch,iron,k*1.66,3.25,-.61+n*1.86,.13,1.31,.14)
   cyl(launch,iron,0,6.2,2.38,.081,9.76)
   bar(launch,wood,V(-3.3,8,2.38),V(3.3,8,2.38),.09)
   bar(launch,iron,V(0,10.75,2.38),V(0,2.11,-5.8),.035)
   for(let k of [-1,1]){
     bar(launch,iron,V(k*3.3,8,2.38),V(0,10.75,2.38),.034)
     ball(launch,k<0?seaLamp:ricePaper,k*3.3,8,2.38,.19,.19,.19)
   }
   for(let j=0;j<9;j++)ball(launch,bulb,0,10.52-j*.96,2.26-j*.91,.11,.11,.11)
   for(let k of [-1,1])for(let i of [-1,1])cyl(launch,slate,k*2.44,.98,i*1.66,.39,.32).rotation.z=PI/2
 }
}

// Race art is inspired by the resorts, not a survey of their trails.
const cableCars=[]
const destinations=northFace?['BEC DES ROSSES','VERBIER','VAL DE BAGNES']:extended?[
 ['WHISTLER','PEAK 2 PEAK','BLACKCOMB'],['TOFANA','OLIMPIA','CORTINA'],['RENDEZVOUS','CORBET’S','TETON VILLAGE'],['AIGUILLE DU MIDI','VALLÉE BLANCHE','CHAMONIX']
][trailNo-3]:trailNo===0?['GORNERGRAT','RIFFELBERG','ZERMATT']:temple?
 ['YAMABIKO','SKYLINE','NAGASAKA']:['NARVIKFJELLET','OFOTFJORD','NARVIK']
const resortSigns=destinations.map(name=>banner(name,temple?'#163e36':polar?'#124c75':'#b82223'))
function observatory(){
 const q=group(scene,-30,base(38)-3,-38)
 q.rotation.y=.51
 // The station stands directly beside the start, so the curved towers
 // and foundations need metre-scale masonry even on a low chase camera.
 let stone=0x9d806b
 if(photoSlopes){
   stone=new T.MeshStandardMaterial({color:0xe7ddd2,roughness:.86,map:mountainMaps[2]})
   stone.onBeforeCompile=shader=>{
     shader.vertexShader='varying vec3 brickPoint,brickN;\n'+shader.vertexShader.replace('#include <begin_vertex>',
       '#include <begin_vertex>\nbrickPoint=position;brickN=normal;')
     shader.fragmentShader='varying vec3 brickPoint,brickN;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
       vec3 pt=brickPoint;
       vec2 uvA=vec2(pt.x,pt.y)*vec2(.89,1.85);
       vec2 uvB=vec2(pt.z,pt.y)*vec2(.89,1.85);
       uvA.x+=.46*floor(uvA.y);
       uvB.x+=.46*floor(uvB.y);
       float mask=smoothstep(.34,.84,abs(normalize(brickN).x));
       vec2 joints=min(fract(uvA),1.-fract(uvA));
       joints.x=mix(joints.x,min(fract(uvB.x),1.-fract(uvB.x)),mask);
       vec3 strata=mix(texture2D(map,pt.xy*.24).rgb,texture2D(map,pt.zy*.24).rgb,mask);
       float grout=smoothstep(.003,.032,min(joints.x*1.6,joints.y)+.083*(strata.r-.22));
       diffuseColor.rgb*=mix(vec3(.086,.083,.078),strata*vec3(1.25,1.22,1.18),grout);
     `)
   }
 }
 box(q,stone,0,-4,0,34,26,13)
 box(q,0xeae0d6,0,9,0,34.8,.57,13.8)
 for(let x=-11;x<=11;x+=2.3)for(let y=0;y<9;y+=2.45){
    box(q,0x39313a,x,y,6.54,1.12,1.77,.17)
    box(q,y<1?bulb:0x6e8da9,x,y,6.65,.83,1.27,.14)
    box(q,snowWhite,x,y-.75,6.69,1.4,.14,.46)
 }
 for(let k of [-1,1]){
   const t=group(q,k*15,0,0)
   cyl(t,stone,0,1,0,5.39,23,5.62,32)
   for(let h of [7.9,11.6,12.2])cyl(t,0xe7dac7,0,h,0,5.69,.42,5.72,14)
   ball(t,0x697988,0,12.56,0,5.48,5,5.48)
   for(let y=0;y<15;y++){
      const a=y*PI/30
      box(t,0x253649,0,12.56+5.06*sin(a),5.52*cos(a),1.19,.62,.17).rotation.x=-a
   }
   for(let i=0;i<14;i++){
     const a=i*PI/7
     const frame=group(t);frame.rotation.y=a
     box(frame,0x2b3546,0,9.8,5.43,.94,1.44,.16)
   }
 }
 box(q,resortSigns[0],0,10.32,6.35,10,2.18,.16)
 bake(q)
}
function gondola(s,angle){
 const start=road(s),h=base(s)+(wyoming?18:14),g=group(scene)
 const pt=(x,k)=>V(start+x,h+.00094*x*x+x*angle,-s+k*(wyoming?3.32:1.67)+.22*x)
 for(let x of [-68,68]){
   const top=pt(x,0)
   cyl(g,slate,top.x,top.y-30,top.z,.43,60,.89)
   box(g,slate,top.x,top.y,top.z,1.4,.76,6.4)
 }
 for(let k of [-1,1]){
   for(let x=-144;x<144;x+=6)bar(g,iron,pt(x,k),pt(x+6,k),.046)
   for(let i=0;i<(wyoming?1:5);i++){
     if(polar){cableCars.push({cabin:polarCabin(),s,i,k,pt});continue}
     const cabin=group(scene),color=temple?0x047957:0xb53829
     cyl(cabin,iron,0,-.62,0,.086,1.62)
     box(cabin,color,0,-1.46,0,3.34,.31,2.45)
     box(cabin,snowWhite,0,-1.27,0,3.38,.13,2.57)
     box(cabin,0x192e40,0,-2.21,0,3.23,1.26,2.28)
     box(cabin,color,0,-3.14,0,3.34,.7,2.33)
     for(let j of [-1,0,1])box(cabin,iron,j*1.56,-2.1,0,.077,1.7,2.35)
     box(cabin,bulb,0,-3.01,1.18,2.75,.083,.07)
     if(wyoming)cabin.scale.set(2.39,1.65,1.76)
     cableCars.push({cabin,s,i,k,pt})
   }
 }
 bake(g)
}
function resortBoard(g,s,k,index){
 const [l,,,r]=banks(s),x=k<0?l+1.4:r-1.35
 const b=group(g,x,snow(s,x),-s)
 b.rotation.y=-Math.atan(tangent(s))-.19*k
 for(let n of [-1,1])cyl(b,iron,n*1.65,1.38,0,.081,3.7)
 box(b,resortSigns[index],0,3.05,0,5.1,1.17,.22)
 box(b,snowWhite,0,3.68,0,5.12,.14,.3)
}
function buildResort(){
 if(extended)return buildExpansion()
 if(!trailNo)observatory()
 const fixed=group(scene)
 const signs=temple?[36,320,4056]:polar?[41,914,4610]:[38,1112,3954]
 signs.forEach((s,i)=>resortBoard(fixed,s,i%2?-1:1,i))
 bake(fixed)
 if(!trailNo)return
 for(let [j,s] of (temple?[28,767,1360,2398,3040,3610,3880,4180,4382]:[56,828,1838,2780,3475,4120,4750]).entries())gondola(s,j%2?.12:-.12)
 if(temple){
    for(let s=4350;s<end;s+=22)for(let k of [-1,1]){
       const x=road(s)+k*9.5
       lanterns.push(V(x,snow(s,x)+2.51,-s))
    }
 }else{
   bay(831,1230);bay(4740,5295)
   harborLights()
 }
}
function moveResort(p){
 const t=mode==='home'?clock:p.t
 for(const {cabin,s,i,k,pt} of cableCars){
   cabin.visible=abs(s-p.s)<165
   if(cabin.visible){
     cabin.position.copy(pt(wyoming?k*111*sin(.054*t+.14):k*((i*55+t*4.3+11)%275-137.5),k))
     cabin.rotation.z=.052*sin(t*1.5+i)
   }
 }
}
function harborLights(){
 const g=group(scene)
 for(let s of [948,4870,5112]){
   const x=road(s)+65,y=base(s<2000?1230:5295)-4
   for(let j=0;j<33;j++){
     const h=3+rand()*11,w=4+rand()*5
     const t=group(g,x+rand()*48,y,-s+rand()*119-57)
     box(t,0x29394e,0,h*.5,0,w,h,w)
     box(t,snowWhite,0,h+.2,0,w+.33,.42,w+.33)
     for(let n=0;n<3;n++)for(let k of [-1,1]){
       const c=rand()<.51?bulb:honey
       box(t,c,k*w*.24,h-.94-n*2.66,w*.506,.93,.66,.11)
       box(t,c,-w*.507,h-.94-n*2.66,k*w*.26,.12,.63,1.23)
     }
   }
 }
 bake(g)
}
function snowBeech(g,x,s,h){
 const tree=group(g,x,snow(s,x)-.64,-s)
 cyl(tree,0x443541,0,h*.42,0,.052,h*.86,.24,7)
 for(let i=0;i<9;i++){
   const a=i*2.399,r=h*(.163+.166*rand()),y=h*(.36+i*.055)
   const u=V(0,y,0),v=V(r*cos(a),y+h*.201,r*sin(a))
   bar(tree,0x5e4843,u,v,.062)
   bar(tree,snowWhite,u.add(V(0,.098,0)),v.add(V(0,.116,0)),.104)
   bar(tree,0x524846,v,v.clone().add(V(.36,.93,-.26)),.038)
 }
}
function resortScenery(g,a){
 if(extended)return expansionScenery(g,a)
 const s=a+12
 if(polar){
    northScenery(g,a)
    if(s>0&&s<4700&&plain(s)<.3){
      for(const k of [-1,1]){
        const [l,,,r]=banks(s),x=(k<0?l:r)-k*.93
        const pole=group(g,x,snow(s,x),-s)
        cyl(pole,iron,0,1.18,0,.036,2.93)
        box(pole,k<0?0x146ac7:0xc83637,0,1.93,0,1.51,.79,.066)
        box(pole,snowWhite,0,2.18,0,1.49,.094,.072)
        if(a%72===0&&k===-1){
           cyl(pole,iron,-2,4.53,0,.14,11)
           box(pole,slate,-2,9.1,0,2.6,1.29,.53)
           for(let i=-1;i<=1;i++)box(pole,bulb,-2+i*.79,9.1,.29,.73,.97,.12)
        }
      }
    }
    if(s>2520&&s<4670&&s%48===12)for(let j=0;j<5;j++){
       const t=s+rand()*15,x=banks(t)[0]-5-13*rand()
       if(photoSlopes)g.userData.spruce.push({x,s:t,h:5+rand()*6})
       else fir(g,x,t,5+rand()*6)
    }
    return
 }
 if(s<0||s>end)return
 if(s<4300){
    for(let j=0;j<7;j++){
       const t=a+rand()*24,[l,,,r]=banks(t),x=j%2?l-2-rand()*9:r+2+rand()*9
       if(abs(gx(t,x))<.85){
          if(photoSlopes)g.userData.spruce.push({x,s:t,h:6+rand()*6})
          else snowBeech(g,x,t,6+rand()*6)
       }
    }
 }else{
   for(let k of [-1,1]){
     const x=road(s)+16*k,inn=group(g,x,snow(s,x)-.66,-s)
     inn.rotation.y=-Math.atan(tangent(s))-.48*k
     box(inn,0x503127,0,2.7,0,9.6,9.9,9.8)
     for(let level of [0,3.42]){
       box(inn,bulb,0,level+2.11,4.91,8.3,1.89,.13)
       for(let i=-9;i<=9;i++)box(inn,wood,i*.47,level+2.11,5,.102,2.16,.12)
       box(inn,slate,0,level+3.74,0,10.57,.39,11.4)
       box(inn,snowWhite,0,level+4,0,10.61,.36,11.48)
     }
     box(inn,slate,0,7.89,0,10.66,.52,11.56)
     box(inn,snowWhite,0,8.28,0,10.7,.54,11.61)
     for(let j=-3;j<=3;j++)paper(inn,j*1.25,3.08,5.55,.26)
     const edge=road(s)+9.5*k,y=snow(s,edge)
     cyl(g,wood,edge,y+1.42,-s,.083,3.29)
     paper(g,edge,y+2.52,-s+.21,.47)
   }
 }
}

// Fixed skyline and moving cable cars. The roadside details stream in
// with their terrain, so the last stage needn't keep 6.72 km of trees alive.
function treeCover(s){
 if(s>end-450)return france?1:4
 if(france)return 0
 if(canada)return cloud(s)>.5?4:s<70?9:18
 if(wyoming){
   // Leave the alpine bowls above the tree line. Collision trees are
   // drawn separately in scenery(), including solitary trees on the piste.
   if(s<3320||s>3660&&s<4250||s>4780&&s<5510)return 0
   return s<5500?2:7
 }
 return forestValley(s)>.3?9:s<1400?0:3
}
function expansionSky(){
 sky.rotation.y=canada?.65:italy?-.72:wyoming?2.68:.63
 const compile=sky.material.onBeforeCompile
 const tone=canada?'vec3(.84,1.08,1.15)':italy?'vec3(1.58,.89,.74)':wyoming?'vec3(1.2,1.08,.91)':'vec3(.72,1.10,1.45)'
 sky.material.onBeforeCompile=shader=>{
    compile(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
       'outgoingLight*=mix('+tone+',vec3(1.),blizzard);\n#include <opaque_fragment>')
 }
}
const driftHaze=new T.Color(0xd2dfeb)
function expansionLight(p,z,late,ambient){
 scene.fog.color.setHex(canada?0xb6cfdd:italy?0xebbdab:wyoming?0xd1d1cf:0x9dcce7).lerp(driftHaze,z)
 scene.fog.density=(northFace?.0039:canada?.0082:italy?.0041:wyoming?.0035:.0032)+.003*cloud(p.s)+.065*z*z
 sun.color.setHex(canada?0xfbe5bd:italy?0xffb480:wyoming?0xffd69b:0xf0faff).lerp(driftHaze,z)
 sun.intensity=(canada?3.65:italy?4.42:wyoming?4.72:4.06)-2.51*z-late*2.5
 ambient.intensity=(france?1.59:italy?1.29:1.48)-.48*late
 return Math.max(z,canada?.18:0)
}
// Each ring shares its irregular ridge line with the one beneath it.
// Sloping strata and snow collecting over ledges break up the silhouette.
function bakeSpire(bg,a,distant=false){
 // Feed the same world-space rock shader as the skiable mountain.
 const tex=[],mask=[],color=bg.attributes.color
 for(let j=0;j<a.p.length;j+=3){
    const x=a.p[j],y=a.p[j+1],z=a.p[j+2],ny=a.n[j+1]
    tex.push((x+.61*y)/8,(z-.48*y)/8)
    const steep=1-smooth(.33,.93,ny)
    const windward=noise2(x*.12+z*.034,y*.17)
    const frost=northFace?sat(.12+.98*(1-smooth(.19,.68,ny))+.2*windward):sat(.12+.72*steep+.37*windward)
    if((!trailNo||polar)&&ice(-z)>.5&&abs(x-road(-z))>9){
       const seam=noise2(.25*x-.19*z,.56*y+.052*z)
       const glacier=smooth(.24,.91,steep)
       const blend=glacier*(.82+.12*windward+.15*seam)
       color.setXYZ(j/3,.93-.78*blend,.99-.37*blend,1.03-.21*blend)
       mask.push(.056*steep)
    }else if(france||wyoming||italy){
       // The steep bank of a glacier exposes compressed blue ice, with
       // white recrystallised layers running through the shaded fracture.
       const glacier=france&&!distant?smooth(120,280,-z):0
       const strata=noise2(x*.15-z*.047,y*.82+.17*x-.13*z)
       const vein=glacier*steep*(.79+.18*strata-.12*windward)
       const occlusion=1-.17*steep*(1-windward)
       const rock=sat(.88*steep+.27*windward+.23*strata)
       mask.push((1-.96*glacier)*rock)
       if(france)color.setXYZ(j/3,(.94-.83*vein)*occlusion,(.99-.38*vein)*occlusion,(1.03-.17*vein)*occlusion)
       if(italy)color.setXYZ(j/3,1+.43*rock,1-.13*rock,.99-.31*rock)
       if(wyoming)color.setXYZ(j/3,occlusion*(1+.14*rock),occlusion,occlusion*(1-.12*rock))
    }else mask.push(frost)
 }
 bg.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
 bg.setAttribute('exposure',new T.Float32BufferAttribute(mask,1))
}
function ridgeSpire(g,x,s,w,h,k){
 // A section of the hillside, rooted in its actual relief. Each row follows
 // the bank rather than projecting a flat-bottomed cone across the ravine.
 const spur=w>6,lite=low||w<1.35
 const rows=spur?(lite?16:30):(lite?6:12),cols=spur?(lite?10:17):(lite?5:8)
 const edge=k<0?0:3,centre=(x-banks(s)[edge])*k
 const foot=spur?2.8:.53
 const along=w*(spur?(italy?1.41:1.24):1.03)
 const dip=.19*sin(x*.21+s*.085),grade=spur?.32:.16
 const xyz=[],tri=[],pitch=spur&&italy?.82:1
 for(let j=0;j<=rows;j++){
   const v=2*j/rows-1,t=s+along*v,row=section(t),lip=k<0?row.l:row.r
   const rib=noise2(v*4.3+x,.13*s),split=noise2(v*9.6+s,x)
   const fold=.108*rib+.046*split+dip*v
   const taper=1-smooth(.42,1,abs(v+.085*rib))
   const peak=1-.36*abs(v-dip)+.16*rib-.12*abs(split)
   // Long dipping beds give way to broken steps up the scarp. The rim
   // always lies below the local mesh, even on the overhanging north face.
   for(let i=0;i<=cols;i++){
     const u=i/cols,off=2*u-1
     const d=Math.max(foot,centre-w+w*fold*.44)+2*w*u
     const X=lip+k*d,Y=snow(t,X,row)
     const q=u+fold*(1-off*off)
     const bench=sin(24*q-4*v+rib*2)+.45*sin(39*q+6*v+split)
     const front=smooth(.04,.55*pitch,q),back=1-smooth(.54,1,q)
     const layer=(.69*front+.31*smooth(.19,.74,q))*back
     const detail=noise2(q*7+s,v*6+x)
     const face=(peak+.054*bench+.11*detail)*layer
     const apron=smooth(0,.21,u)*(1-smooth(.78,1,u))*taper
     const anchor=spur?mix(Y,row.y+grade*(Y-row.y),apron):Y
     const sink=(1-apron)*(spur?Math.max(4,w*.57):.48+w*.66)
     const y=anchor+face*taper*h-sink
     const n=xyz.length/3
     xyz.push(X,y,-t)
     if(i&&j){
       const m=n-cols-2
       if(k>0)tri.push(m,m+1,n,m,n,n-1)
       else tri.push(m,n,m+1,m,n-1,n)
     }
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setIndex(tri);geo.computeVertexNormals()
 mesh(g,geo,snowMat)
}
function timberSpan(g,s,sign){
 const q=group(g,road(s),base(s),-s)
 q.rotation.y=-Math.atan(tangent(s))
 for(const k of [-1,1]){
   for(const z of [-1.55,1.55]){
     cyl(q,wood,k*12.3,-.25,z,.42,20,.66)
     bar(q,wood,V(k*12.3,4.56,z),V(k*7.1,8.52,z),.36)
     for(const y of [4.5,5.05,8.65])cyl(q,iron,k*12.3,y,z,.61,.2)
   }
   box(q,wood,0,8.5,k*1.56,28,.9,.78)
   box(q,snowWhite,0,9.05,k*1.56,28,.25,.83)
   box(q,wood,0,10.76,k*1.56,28,.36,.35)
   box(q,snowWhite,0,11.02,k*1.56,28.1,.21,.41)
   for(let j=-7;j<7;j++)bar(q,wood,V(j*2,j%2?10.76:8.5,k*1.56),V(j*2+2,j%2?8.5:10.76,k*1.56),.136)
 }
 box(q,wood,0,8.41,0,27,.31,3.6)
 box(q,sign,0,9.73,1.97,9.4,2.01,.17)
 box(q,snowWhite,0,10.8,1.97,9.6,.2,.4)
}
function needleStation(g){
 const s=45,x=Math.min(-76,banks(s)[0]-17)
 ridgeSpire(g,x,s,14,32,-1)
 const q=group(g,x,base(s)+26,-s)
 q.rotation.y=.59
 cyl(q,0x70635f,0,-32,0,4.15,64,5.2,16)
 box(q,0x4a5860,0,.43,0,14,3.3,9)
 box(q,snowWhite,0,2.24,0,14.3,.39,9.4)
 for(let i=-5;i<=5;i++)box(q,bulb,i*1.12,.66,4.52,.87,1.45,.16)
 cyl(q,0x757373,0,4,0,2.45,5.72,2.56)
 cyl(q,slate,0,7,0,2.91,.37)
 for(let i=0;i<7;i++)cyl(q,i%2?0xd43a2e:snowWhite,0,8.52+i*2.55,0,.33-i*.036,2.6,.4-i*.036)
 ball(q,bulb,0,25,0,.32,.34,.32)
 bar(g,iron,V(x,base(s)+26,-s),V(57,base(166)+8,-166),.061)
}
// Off-piste relief. The inner edge tracks the real bank, but the outer
// skyline stays in world space as the piste doubles back underneath it.
// One ghost row per end keeps the normals continuous between sections.
function alpineBank(g,start,side,distant){
 const length=distant?192:24
 const rows=distant?(low?40:96):(low?16:32)
 const cols=low?14:26
 const xyz=[],tri=[]
 let visible=false
 for(let j=-1;j<=rows+1;j++){
    const s=start+j*length/rows
    const lip=side*banks(s)[side<0?0:3]
    const y0=base(s),m=s+side*379
    const ridge=noise2(m/63,side*4),spur=noise2(m/19,32)
    const cleft=1-smooth(.08,.56,abs(noise2(m/15,side*12)))
    // Corbet's and the second couloir have two shoulders. The broad
    // snowfields in between have an open lee side and low wind lips.
    const gate=wyoming?span(s,189,333,1010,1290)+span(s,3510,3780,4630,4810):
       italy?span(s,170,370,1240,1510)+span(s,3830,4070,4460,4670):0
    const flow=france?span(s,135,320,6000,6210):0
    const bulk=smooth(-24,66,s)*(1-smooth(end-620,end-460,s))
    const bias=.5+.5*sin(s*.018+side*1.71)
    const height=bulk*(france?flow*(3+8*bias+lake(s)*6):
       italy?6+21*bias+24*gate:1.2+5*bias+gate*(9+17*bias))
    const crest=height*(.96+.24*ridge+.19*spur-(france?.48:.19)*cleft)
    const front=france?6+6*bias+1.6*spur:6+11*(1-gate)+3*ridge
    // Keep the distant spur independent of the switchbacks, including
    // wider fork approaches where the bank may reach into its apron.
    const safeLip=(wyoming||france)?Math.max(lip,side*road(s)+(wyoming?50:61)):lip
    const toe=Math.max(safeLip+8,51+12*ridge+9*side)
    const summit=(italy?86:france?72:52)*(1+.43*ridge+.21*spur)
    const distantHeight=summit*(.16+.84*smooth(-.76,.93,noise2(m/154,17)))
    if(height>0||distant)visible=true
    for(let i=0;i<=cols;i++){
       const u=i/cols
       let x,y
       if(distant){
          const reach=139*u
          x=side*(toe+reach)
          const v=s+side*reach*.58
          const rib=noise2(v/22,x/43)+.31*noise2(v/8,x/16)
          const flute=.51-abs(rib)
          const band=noise2(v/8+rib,reach/12)
          const tooth=.39-abs(noise2(v/4+rib*.58,reach/7))
          const p=u+.056*rib+.018*tooth
          const slope=smooth(-.03,.54,p)*(1-smooth(.51,.99,p))
          const face=(distantHeight+20*flute+6.5*band+5*tooth)*slope
          y=y0-41+face+31*smooth(.04,.38,u)-58*smooth(.59,1,u)
       }else{
          const d=front+(france?33:italy?58:49)*u
          x=side*(lip+d)
          const warp=noise2(m/8,u*3)
          const detail=noise2(m*.56+warp,u*11)
          const cut=.5-abs(noise2(m/4+1.2*u,side*3+u))
          const v=u+(.032*warp+.025*cut)*sin(PI*u)
          const step=france?.17:italy?.31:.53-.23*gate
          const face=smooth(.02,step,v)
          const crown=1-smooth(.40,.98,u)
          const bed=.81*face+.19*smooth(.04,.56,v)
          const strata=sin(52*v+warp*2.2+.22*s)+.6*detail
          const relief=france?1.05*warp+.54*detail+2.5*cut:
             (italy?1:gate)*(.92*strata+3.5*cut+2.43*warp)+.62*warp
          const cap=(crest*bed+relief*smooth(.03,.24,u))*crown
          y=y0+cap-2.3-17*(1-face)-52*smooth(.58,1,u)-61*(1-smooth(0,1.6,height))
       }
       const n=xyz.length/3
       xyz.push(x,y,-s)
       if(i&&j>=0){
          const a=n-cols-2
          if(side>0)tri.push(a,a+1,n,a,n,n-1)
          else tri.push(a,n,a+1,a,n-1,n)
       }
    }
 }
 if(!visible)return
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setIndex(tri);geo.computeVertexNormals()
 const pad=cols*6
 geo.setIndex(tri.slice(pad,-pad))
 if(distant){
    // Static sections use the same textured snow shader as the main
    // run, but remain separately frustum culled and cast no near shadow.
    geo.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(xyz.length),3))
    bakeSpire(geo,{p:xyz,n:geo.attributes.normal.array},true)
 }
 const slope=mesh(g,geo,snowMat)
 if(distant)slope.castShadow=false
}
function buildExpansion(){
 const g=group(scene)
 ;[39,trail.marks[2],end-180].forEach((s,i)=>resortBoard(g,s,i%2?-1:1,i))
 if(canada){
    for(const s of [29,583,1160,2530,3410,4090,5200])gondola(s,.095)
    for(const s of [72,1090,3860,5420])timberSpan(g,s,resortSigns[s<5100?1:2])
 }else if(wyoming){
    for(const s of [36,812,2110,3700,4660,5810])gondola(s,-.128)
    timberSpan(g,6122,resortSigns[2])
 }else if(france){
    needleStation(g)
 }
 if(wyoming||france||italy){
    // Clean upper air above the valley haze. The central piste keeps its
    // full visibility falloff, including the leading edge of streamed snow.
    const compile=snowMat.onBeforeCompile
    snowMat.onBeforeCompile=shader=>{
       compile(shader)
       shader.vertexShader=shader.vertexShader.replace('#include <fog_vertex>',`
          #include <fog_vertex>
          #ifdef USE_FOG
             vFogDepth*=1.-.32*smoothstep(76.,123.,abs(position.x));
          #endif
       `)
    }
    for(let a=-192;a<=end+192;a+=192){
       for(const side of [-1,1])alpineBank(scene,a,side,true)
    }
 }
 bake(g)
}
function raceEdge(g,s,k,finish){
 const [l,,,r]=banks(s),x=k<0?l+.47:r-.47
 const panel=group(g,x,snow(s,x)-.21,-s)
 panel.rotation.y=-Math.atan(tangent(s))-.24*k
 for(const dx of [-.89,.89])cyl(panel,slate,dx,1.15,0,.048,2.82)
 const col=k<0?0x1262b8:0xc82827
 box(panel,col,0,1.89,0,1.84,1.17,.092)
 for(const y of [1.48,2.31])box(panel,snowWhite,0,y,.051,1.85,.08,.03)
 if(!finish)return
 const stand=group(g,road(s)+k*18,base(s),-s)
 stand.rotation.y=-Math.atan(tangent(s))-k*1.53
 for(let j=0;j<5;j++){
    box(stand,0x454958,0,j*.78-2,-j*1.35,15,4,1.39)
    box(stand,snowWhite,0,j*.78,-j*1.35,15,.13,1.43)
    for(let n=-6;n<=6;n++){
       const color=[0xcf3934,0x144363,0x20a992,0xffb636,0x493367][Math.floor(rand()*5)]
       const y=j*.78+.61+rand()*.26
       cyl(stand,color,n,y,-j*1.35,.27,1.27,.28,6)
       ball(stand,slate,n,y+.79,-j*1.35,.25,.27,.25)
    }
 }
}
function expansionScenery(g,a){
 const s=a+12
 if(s<0||s>end)return
 if(s>end-435&&!italy){
    for(const k of [-1,1])chalet(g,k,s,10,7.1,canada?3:2,15,-Math.atan(tangent(s)))
    return
 }
 if(italy){
    const k=a%48?-1:1
    raceEdge(g,s,k,s>end-201)
    raceEdge(g,s+11,-k,false)
    if(s>end-365)return
 }
 if(italy||france||wyoming)for(const side of [-1,1])alpineBank(g,a,side,false)
}

// Only the replay consumes these samples. They are reconstructed from the
// player's inputs, never serialized to the leaderboard or the replay packet.
function highlightPlan(run,start,until,cam,index=0,focus){
 const duration=Math.max(dt,until-start)
 const finish=cam===2,action=cam===1||cam===11
 const kind=finish?'finish':action?'pass':cam===3||cam===6||cam===9?'lift':index===0||cam===8?'track':'pass'
 let at=start+duration*(finish?.78:action?.62:.55),side=index%2?-1:1,best=-Infinity
 for(const [t,turn,speed,air,offset] of run.shots||[]){
   if(t<start+.21*duration||t>until-.19*duration)continue
   const rank=(action?air*2:0)+Math.abs(turn)*.7+Math.min(1,speed/20)*.32-
      Math.abs(t-(focus??(start+duration*.55)))/duration
   if(rank>best){
     best=rank
     if(!finish)at=t
     side=Math.abs(offset)>5?-Math.sign(offset):Math.abs(turn)>.16?Math.sign(turn):side
   }
 }
 return {start,until,at,side,kind,loft:cam===4||cam===10}
}
function highlightView(q,shot,aspect){
 const {s,x,y,t}=q,{start,until,side,kind}=shot
 const phase=clamp((t-start)/Math.max(dt,until-start),0,1)
 const u=t-shot.at,near=Math.exp(-3.7*u*u)
 const portrait=clamp((1.28-aspect)/.72,0,1)
 const speed=smooth(2,21,Math.hypot(q.v,q.vx))
 const air=Math.max(0,y-snow(s,x))
 const animal=Math.floor((q.style||0)/6)
 const tall=animal===2||animal===5||animal===1
 const wide=(1+.64*portrait)*(tall?1.15:1.04)
 let dx,dz,height,bank,fov
 if(kind==='lift'){
   const a=2.95-.53*sin(phase*5)
   const d=(4.35-1.68*near)*wide
   dx=d*sin(a);dz=-d*cos(a)
   height=1.32+2.85*Math.exp(-((u+.33)**2)/.18)
   bank=.12*sin(phase*5);fov=42+11*near
 }else if(kind==='track'){
   dx=side*(5.6-3.12*near+.45*cos(phase*6))*wide
   dz=2.35*cos(phase*4.2)+.6
   height=1.65-1.03*near
   bank=.055*side*sin(phase*5);fov=39+10*near
 }else{
   const span=kind==='finish'?10:8.7
   dz=span*Math.tanh(u*(4.8+4*speed)/span)
   dx=side*(1.73+.46*(1-speed)+1.68*(1-near)+.24*sin(2.6*u))*wide
   height=.39+.88*(1-near)+(shot.loft?3.6*(1-smooth(.04,.53,phase)):0)
   bank=side*(.083*near+.044*sin(1.85*u));fov=40+19*near
 }
 // Frame the landing as well as the jumper. Give portrait exports enough
 // horizontal room for the full board when it crosses the lens.
 dx*=1+Math.min(air*.11,.55)
 const cx=x+dx,cz=-s+dz,ground=snow(-cz,cx)
 let cy=Math.max(ground+.23,ground*.68+(y+dz*(q.pitch||0))*.32+height+air*.24)
 const aim=y+(tall?.92:.82)-.14*near
 // Clear convex rolls between the subject and the camera.
 for(let i=1;i<6;i++){
   const k=i/6
   cy=Math.max(cy,aim+(snow(s-dz*k,x+dx*k)+.14-aim)/k)
 }
 // The open sky cylinder ends 43 degrees above the horizon.
 // Keep the upper corners in the panorama even at a jump apex.
 const vfov=fov+7*portrait
 const ceiling=.72-vfov*PI/360-Math.abs(bank)*Math.min(2,aspect)
 cy=Math.max(cy,aim-Math.hypot(dx,dz)*Math.tan(ceiling))
 camera.position.set(cx,cy,cz)
 camera.lookAt(x,aim,-s)
 camera.rotateY((1-.8*portrait)*.1*sin(2.25*u)*side)
 return [bank*(1-.55*portrait),vfov]
}

// Sample times belong to the original run. A segment seeks once. Switching
// lenses inside that segment never resets the skis, tracks or input cursor.
function mountainReel(q,short){
 const best=bestTrick(q),flights=[]
 let lift=null
 for(const [t,,,air] of q.shots){
    if(air&&lift==null)lift=Math.max(0,t-.0625)
    if(!air&&lift!=null){
       const land=t-.0625
       if(land-lift>=.65){
          const peak=q.peaks.find(([at])=>Math.abs(at-land)<.15)
          const rating=land-lift+(peak?.35:0)+(Math.abs(best[0]-land)<.22?.75:0)
          flights.push({lift,land,peak,rating})
       }
       lift=null
    }
 }
 const hero=flights.sort((a,b)=>b.rating-a.rating)[0]
 const focus=hero?(hero.lift+hero.land)*.5:clamp(best[0],0,q.t)
 const a=Math.max(0,hero?hero.lift-2.28:Math.min(q.t-5,focus-2.9))
 const b=Math.min(q.t,hero?hero.land+1.94:a+5.18)
 const side=highlightPlan(q,a,b,1,0,focus).side
 const angles=[]
 function lens(start,until,line,at=(start+until)/2){
   angles.push({start,until,line,side,at})
 }
 if(hero){
   const takeoff=hero.lift-.12,landing=hero.land+.16
   if(takeoff-a>.78)lens(a,takeoff,short?'bank':'pov')
   lens(angles.length?takeoff:a,b-landing>.82?landing:b,
      !short&&hero.land-hero.lift>1.68&&trailNo!==7?'summit':'passby',focus)
   if(b-landing>.82)lens(landing,b,'skim')
 }else if(b-a>3.1){
   const t=a+(b-a)*.5
   lens(a,t,'vista');lens(t,b,'skim')
 }else lens(a,b,'bank')
 const main=[a,b,hero?1:0,focus,angles,hero?.peak?.[1]||'凌空飞跃']
 if(short)return [main]
 const segments=[main]
 function add(start,until,cam,line,dir){
   if(start<0||until>q.t||segments.some(([lo,hi])=>start<hi+.4&&until>lo-.4))return
   const mid=(start+until)/2
   segments.push([start,until,cam,mid,[{start,until,line,side:dir,at:mid}]])
 }
 add(q.t-2.38,q.t,2,'bank',1)
 const order=['summit','skim','pov','vista','bank','passby','skim','summit','pov']
 q.moments.forEach((t,i)=>{
   const line=order[i%order.length],d=line==='summit'?1.88:1.29
   add(Math.max(0,t-d),t+d,0,line,i%2?-1:1)
 })
 return segments.sort((a,b)=>a[0]-b[0])
}

const $=id=>document.getElementById(id)
const pad=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
const renderView=photoSlopes?mountainLens():optics()
// A single synthesised environment bus feeds the speakers and the action
// camera. Only game sound enters the encoder, never a microphone.
function slopeSound(){
 let ac,out,record,air,edge
 function wake(){
    if(ac){ac.resume();return}
    ac=SnowBoot.audio||new AudioContext();if(ac.state==="suspended")ac.resume().catch(()=>{});out=ac.createGain();out.gain.value=.71
    out.connect(ac.destination)
    if(ac.createMediaStreamDestination){record=ac.createMediaStreamDestination();out.connect(record)}
    const wave=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate)
    const a=wave.getChannelData(0)
    for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
    function layer(type,hz){
       const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain()
       src.buffer=wave;src.loop=true;f.type=type;f.frequency.value=hz;g.gain.value=0
       src.connect(f).connect(g).connect(out);src.start()
       return {level:g.gain,hz:f.frequency}
    }
    air=layer('lowpass',460);edge=layer('bandpass',2670)
 }
 function update(p,on){
   if(!ac)return
   const t=ac.currentTime,z=storm(p.s)
   air.level.setTargetAtTime(on?p.v*.013+z*(.25+.056*sin(p.t*3)):0,t,.09)
   air.hz.setTargetAtTime(175+p.v*22+p.air*114+z*(344+142*cos(p.t*5)),t,.1)
   edge.level.setTargetAtTime(on&&!p.air?.042+abs(p.lean)*.186+p.brake*.18+p.impact*.27:0,t,.049)
 }
 function bump(freq){
    if(!ac)return
    let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime
    o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(freq*.24,t+.16)
    g.gain.value=.158;g.gain.exponentialRampToValueAtTime(.001,t+.19)
    o.connect(g).connect(out);o.start();o.stop(t+.21)
 }
 return {wake,update,bump,get bus(){return out},get context(){return ac},audio:()=>record?.stream.getAudioTracks()[0]?.clone()}
}
const snd=slopeSound()
const shelf=(season8?'snow.summit.replays.1':league?'snow.pass.replays.1':'snow.ridge.v2')+(trailNo?'.'+trailNo:'')
let mode='load',p,contacts,skis=false,quiet=false,clock=0,elapsed=0,lastMS=0,held=0,tap=0,acc=0
let rides,hoof,blow,spray,track,recording=null,finished=null,film=null,cut=null,other=false,toastTime=0,danger=0,roll=0
const records=[]
try{
 const saved=JSON.parse(localStorage.getItem(shelf)||'[]')
 if(Array.isArray(saved))records.push(...saved.slice(0,10))
}catch{}
function keep(){
 records.sort((a,b)=>b.score-a.score||a.time-b.time);records.splice(10)
 try{localStorage.setItem(shelf,JSON.stringify(records))}catch{}
 if(!league&&records.length)$('best').textContent='个人最高　'+Math.max(0,...records.filter(a=>!a.friend).map(a=>a.score))+' 分　 /　'+records.length+' 趟记录'
}
function addRecord(q,data,friend){
 const row={data,score:q.score,time:q.t,branch:q.branch,friend}
 records.push(row);keep()
}
function getData(q){return {v:2,trail:trailNo,kit:q.kit,keys:q.inputs,skis:q.skis,style:q.style,lane:q.lane,...(season8?{frames:q.frames,impacts:q.hitTape,bigAir:q.bigAir}:{})}}
function show(id,v){$(id).hidden=!v}
function hudText(){
 const ready=p.grace>0
 $('speed').textContent=(ready?'蓄满 ':p.drive?'» ':'')+(p.frames?Math.round(p.v*3.6):0)+' km/h'
 $('speed').classList.toggle('pushing',!!p.drive)
 if(pad)$('boost').style.setProperty('--boost',100*p.charge/chargeFrames+'%')
 for(const id of ['speed','boost','jump'])$(id).classList.toggle('ready',ready)
 $('remain').textContent='余 '+Math.max(0,Math.ceil(end-p.s))+' m'
 $('points').textContent=p.score+' 分'
 $('progress').style.width=100*sat(p.s/end)+'%'
 const s=p.s,w=storm(s),area=regionAt(s)
 $('sector').textContent=String(area+1).padStart(2,'0')+'　'+regions[area][1]
 let hint=''
 if(league&&p.air&&(p.kit&1))hint=p.poseLevel>.4?(p.poseId===1?'飞燕展臂':'扭身抓板'):'空中按刹车展臂'+(p.kit&2?'　·　再按跳抓板':'')
 else if(trailNo)hint=trailHint(p,w)
 else if(s<34)hint=pad?'长按加速　·　蓄满点跳':'← → 转向　·　↑ 加速　·　↓ 刹车　·　空格跳'
 else if(s<72)hint='前方有岩羊　·　从中间通过'
 else if(s<189)hint=abs(p.x)<6&&s>127?'↙ 提前选边　·　避开中间的深沟 ↘':'↙ 左走松林　 ·　右上雪脊 ↘'
 else if(s<312&&p.branch==='断云脊'&&!p.air)hint='蓝边跳台会自动起跳'
 else if(s>2910&&s<3000)hint='风雪将至　·　沿缆线找暖灯'
 else if(w>.45){
    const near=closestHut(s,p.x)
    if(p.toasty)hint='靠近篝火，正在回温'
    else if(p.warmth<60&&near.distance<33)hint=near.side<0?'◀ 左边有火光':'右边有火光 ▶'
    else if(drift(s,p.x)>.2)hint='深雪减速　·　往'+(p.x>road(s)?'左':'右')+'找回缆线'
    else if(p.warmth<40)hint='快失温了，靠近暖灯'
 }else if(s>3460&&s<3560)hint='↙ 松林　·　中间是深沟　·　雪脊 ↘'
 else if(s>1810&&s<1875)hint='湖岸冰滑　·　提前换刃'
 else if(s>4360&&s<4388)hint='最后一跃　·　落稳再得分'
 else if(s>326){
    const i=bendAt(s)
    if(i<bends.length-1&&bends[i][0]-s<48&&bends[i][0]-s>4&&highPass(s)<.05){
      hint=bends[i+1][1]>bends[i][1]?'前方右弯　❯❯':'❮❮　前方左弯'
    }
 }
 if(ready&&(s<34||(!hint&&p.charge<chargeFrames)))hint=pad?'蓄满　·　点跳腾跃，上划跳键前翻':'蓄满　·　空格腾跃，配合 W / S 空翻'
 if(p.air){
    if(p.poseId>=3)hint=(p.poseId>=10?league.combos[p.poseId-10].name:powerMoves[p.poseId][0])+(p.air/p.flightT>.52?'　·　松手落地':'')
    else if(!p.poseId&&p.s<310)hint=pad?'按住跳抓板　·　左右转体　·　上下划跳键空翻':'A / D 转体　·　W / S 空翻　·　长按空格抓板'
 }
 if(season8)hint=mountainHint(p,hint)
 if(p.stun>.14)hint='摔倒了，稳住重心'
 const turn=recovery(s,p.x,p.v,p.vx)
 if(turn&&!p.air)hint=turn>0?'往右回切 ▶':'◀ 往左回切'
 if(league)cupHud(p)
 $('hint').textContent=hint
 if(p.t>toastTime)$('toast').textContent=''
 show('heat',w>.1||p.warmth<99)
 $('temp').textContent=(p.toasty?'回温 ':p.warmth<28?'即将失温 ':'体温 ')+Math.round(p.warmth)+'%'
 $('energy').style.width=p.warmth+'%'
 $('energy').style.background=p.warmth>30?'#ffc658':'#ff644c'
}
function react(name,pts){
 if(mode!=='run')return
 if(pts>0||pts<0){
    $('toast').textContent=name+(pts>0?'  +'+pts:'')
    toastTime=p.t+1.27
 }
 if(!quiet)snd.bump(pts>0?440:pts<0?67:195)
}
function setupAudio(){
 if(!quiet)try{snd.wake()}catch{}
}
let lastBell=-20
function bell(x,volume,freq){
 if(quiet||!snd.context)return
 try{
    const bellCtx=snd.context
    const t=bellCtx.currentTime,pan=bellCtx.createStereoPanner()
    pan.pan.value=clamp(x/18,-.98,.98);pan.connect(snd.bus)
    for(let r of [1,2.72,4.18]){
       const tone=bellCtx.createOscillator(),a=bellCtx.createGain()
       tone.frequency.value=freq*r;tone.connect(a).connect(pan)
       a.gain.setValueAtTime(volume/r,t);a.gain.exponentialRampToValueAtTime(.00005,t+.69)
       tone.start(t);tone.stop(t+.72)
    }
 }catch{}
}
function ring(){
 const hut=closestHut(p.s,p.x)
 if(hut.distance<48&&p.t-lastBell>1.16){
    bell(hut.side,.105*(1-hut.distance/58),515);lastBell=p.t
 }
}
let jumpSwipe=null
function clear(){
 held=tap=0;jumpSwipe=null
 document.querySelectorAll('[data-key]').forEach(b=>b.classList.remove('on'))
}
function state(next){
 clear();mode=next;elapsed=0;acc=0
 show('cover',next==='home')
 show('menu',next==='home')
 show('hud',next==='run')
 show('theater',next==='film')
 show('pauseWrap',next==='pause'||next==='result')
 if(next!=='run')snd.update(p,false)
}
function preview(){
 if(league)clearLiveView()
 discardFilm()
 state('home');finished=null;other=false
 if(league){passportHome();highlights.home()}
 p=new Journey(contacts,skis);p.s=3;p.y=snow(3,0);p.v=p.vx=0
 p.pitch=Math.atan(gs(3,0))
 $('board').setAttribute('aria-pressed',String(!skis));$('ski').setAttribute('aria-pressed',String(skis))
 draw(0,true)
}
function start(){
 if(league&&!canStart())return
 setupAudio();discardFilm()
 state('run');p=new Journey(contacts,skis,react,league?activeEntry.kit:0);document.dispatchEvent(new Event('ridge:started'));finished=null;other=false
 if(league){p.style=wardrobe;startGhost();if(activeEntry.live)stageStart()}
 if(season8)prepareRiders(p)
 $('toast').textContent='';toastTime=lastBell=-10;roll=0;danger=0;lastMS=performance.now()
 draw(0,true);hudText()
}
function endRun(){
 finished=p
 p.endS=p.s
 if(league)highlights.collect(p)
 if(p.status==='win'){
   if(league){if(activeEntry.live)finishLive(p);else finishCup(p)}
   else if(tour)rememberFinish()
   document.dispatchEvent(new Event('ridge:finished'));addRecord(p,getData(p),false);playClip(p,false)
 }else{
   if(league&&activeEntry?.live)finishLive(p)
   state('fall');if(!quiet)snd.bump(85)
 }
}
function present(paused=false){
 state(paused?'pause':'result')
 const q=paused?p:finished,won=q.status==='win',ice=q.status==='frozen'
 $('tag').textContent='0'+(trailNo+1)+'　 /　'+trail.name+'　 ·　'+(won?q.branch:regions[regionAt(q.s)][1])
 $('title').textContent=paused?'休息一会儿':won?(other?'滑行回放':'平安抵达终点'):ice?'失温，没能走出风雪':'滑出了悬崖'
 $('summary').textContent=paused?'按 P 或点继续返回雪道。':won?
   q.t.toFixed(2)+' 秒　 ·　'+q.score+' 分　 ·　'+q.tricks+' 个动作'+(q.peaks.length?'　 /　'+bestTrick(q)[1]:''):
   '滑过 '+Math.floor(q.endS??q.s)+' 米。'+(ice?'别在深雪里久留。靠近缆线旁的篝火能恢复体温。':fork(q.s)>.12?'提前选边，沿雪痕走。左侧是'+trail.lines[0]+'，右侧是'+trail.lines[1]+'。':'雪面开始向外倾斜时，往坡上回切。')
 $('again').textContent=paused?'继续滑行':other?'我也来试试':'再滑一趟'
 for(let id of ['reel','share','save'])show(id,won)
 if(won)show('save',!!film)
 else if(league&&!paused&&q.t>=3)show('reel',true)
 show('top',!paused)
 if(tour)show('nextTrail',won&&!other&&trailNo<trails.length-1)
 if(league){cupPanel(paused,won,q);highlights.present(paused,q)}
}
function pause(){
 if(league&&liveRunning()){askRetire();return}
 if(mode==='run')present(true)
 else if(mode==='pause'){state('run');lastMS=performance.now();setupAudio()}
}
function bestTrick(q){
 return q.peaks.filter(a=>a[1]!=='穿越'+trail.lines[1]).sort((a,b)=>b[2]-a[2])[0]||q.peaks[0]||[q.t-2,'顺利完赛']
}
function discardFilm(){
 if(recording){recording.onstop=null;if(recording.state!=='inactive')recording.stop();recording.stream.getTracks().forEach(t=>t.stop());recording=null}
 film=null
}
function capture(){
 if(!window.MediaRecorder||!cvs.captureStream)return
 try{
    const mime=['video/mp4;codecs=avc1.42002a,mp4a.40.2','video/webm;codecs=vp9','video/webm;codecs=vp8','video/mp4'].find(m=>MediaRecorder.isTypeSupported(m))
    if(!mime)return
    const stream=cvs.captureStream(30),audio=!quiet&&snd.audio()
    if(audio)stream.addTrack(audio)
    const rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6500000}),blobs=[]
    recording=rec
    rec.ondataavailable=e=>{if(e.data.size)blobs.push(e.data)}
    rec.onstop=()=>{
       stream.getTracks().forEach(t=>t.stop())
       if(recording!==rec)return
       recording=null
       if(blobs.length){film=new Blob(blobs,{type:mime});show('save',true)}
    }
    rec.start(500)
 }catch{discardFilm()}
}
function tickClip(){
 const keys=finished.inputs
 if(keys[cut.index]?.[0]===p.frames)cut.mask=keys[cut.index++][1]
 p.advance(cut.mask)
}
function playClip(q,guest,short=false){
 other=guest;finished=q;discardFilm();setupAudio()
 state('film')
 if(season8&&typeof lineView==='function'&&q.shots?.length){
   cut={segments:mountainReel(q,short),no:-1}
 }else{
 let best=bestTrick(q),focus=best[0]
 const segments=q.moments.map((t,i)=>[t-1.18,t+1.14,[0,3,5,6,7,8,4,9,10][i]])
 segments.push([q.t-2.12,q.t,2])
 if(focus>q.moments[0]+2&&focus<q.t-2.14){
    for(let i=segments.length-2;i>0;i--)if(focus>segments[i][0]-.36&&focus<segments[i][1]+2.14)segments.splice(i,1)
    segments.push([focus-2.11,focus+.39,1,focus-.24]);segments.sort((a,b)=>a[0]-b[0])
 }
 cut={segments:short?highlights.shortCuts(q):segments,no:-1}
 }
 cut.portrait=short&&highlights.exporting
 nextCut();if(!short)capture()
}
function seekPoint(q,t){
 return q.seeks[Math.min(q.seeks.length-1,Math.max(0,Math.floor(t/2)))]
}
function nextCut(){
 const segments=cut.segments,no=cut.no+1
 if(no>=segments.length){stopClip(true);return}
 const [a,b,cam,focus,angles,label]=segments[no]
 const portrait=cut.portrait
 const seek=seekPoint(finished,a)
 cut={segments,no,angles,shot:highlightPlan(finished,Math.max(0,a),b,cam,no,focus),index:seek.index,mask:seek.state.prev,until:b,cam,
    preload:segments[no+1]?seekPoint(finished,segments[no+1][0]).state.s:null}
 p=Object.assign(new Journey(contacts,finished.skis),seek.state,{replaying:true})
 cut.portrait=cut.shot.portrait=portrait
 if(b-a>10)cut.shot=null
 if(finished.style!=null)p.style=finished.style
 if(season8)p.hitTape=finished.hitTape
 if(seek.herd)p.herd=seek.herd.map(v=>({...v}))
 while(p.t<a&&p.status==='go')tickClip()
 $('watch').textContent='●　精彩回放　 /　'+(trailNo||league?(cam===1?(label||bestTrick(finished)[1]):regions[regionAt(p.s)][1]):['雪坡岩羊',bestTrick(finished)[1],'山脚冲线',finished.branch,'风雪寻灯','金松林海','蓝冰峡谷','月镜湖畔','飞虹铁道','云端天脊','暮雪灯村'][cam])
 lastBell=-10
 draw(0,true)
}
function stopClip(done=false){
 if(mode!=='film')return
 if(done&&recording?.state==='recording')recording.stop()
 if(!done)discardFilm()
 present()
 if(league)highlights.after(done)
}
function download(blob,name){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download=name;link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),10000)
}
function dialog(rank){
 show('ranking',rank);show('guide',!rank)
 if(rank){
   const rows=$('rows');rows.replaceChildren()
   function row(data,headline,desc,score){
     const b=document.createElement('button'),name=document.createElement('span'),sub=document.createElement('small'),pts=document.createElement('em')
     name.textContent=headline;sub.textContent=desc;pts.textContent=score+'  ▷'
     name.append(sub);b.append(name,pts)
     b.onclick=()=>{try{
       const q=simulate(data,contacts)
       if(q.status!=='win')throw Error()
       $('popup').close();playClip(q,true)
     }catch{b.textContent='无法播放这条记录'}}
     rows.append(b)
   }
   records.forEach((q,i)=>row(q.data,(i+1)+'　'+(q.friend?'朋友':'我')+' · '+q.branch,(q.data.skis?'双板':'单板')+'　'+q.time.toFixed(2)+' 秒',q.score+' 分'))
   for(let [k,v] of Object.entries(demos))row(v,'示范　'+k,v.skis?'兔兔 · 双板':'狗狗 · 单板','看路线')
 }
 $('popup').showModal()
}
$('file').onchange=async e=>{
 const f=e.target.files[0];e.target.value=''
 if(!f)return
 try{
   if(f.size>1000000)throw Error('文件过大')
   const data=JSON.parse(await f.text()),q=simulate(data,contacts)
   if(q.status!=='win')throw Error('这趟滑行没有完赛')
   addRecord(q,getData(q),true);$('popup').close();playClip(q,true)
 }catch{$('note').textContent='请选择在'+trail.name+'完赛后的 .ridge 文件。'}
}
$('begin').onclick=start;$('home').onclick=preview;$('cut').onclick=()=>stopClip()
$('save').onclick=()=>{if(film)download(film,trail.name+'-高光.'+(film.type.startsWith('video/mp4')?'mp4':'webm'))}
$('share').onclick=()=>download(new Blob([JSON.stringify(getData(finished))],{type:'application/json'}),trail.name+'-'+finished.score+'.ridge')
$('again').onclick=()=>mode==='pause'?pause():start()
$('reel').onclick=()=>playClip(finished,other,!!league&&finished.status!=='win')
$('pauseBtn').onclick=pause
$('audio').onclick=()=>{quiet=!quiet;$('audio').textContent=quiet?'声音 关':'声音 开';if(!quiet)setupAudio()}
$('board').onclick=()=>{skis=false;preview()};$('ski').onclick=()=>{skis=true;preview()}
$('rank').onclick=$('top').onclick=()=>dialog(true)
$('how').onclick=()=>dialog(false);$('close').onclick=()=>$('popup').close()
for(let b of document.querySelectorAll('[data-key]')){
   const bit=1<<Number(b.dataset.key)
   let pointer=null
   b.onpointerdown=e=>{
      if(mode!=='run'||pointer!==null)return
      e.preventDefault();b.setPointerCapture(e.pointerId);pointer=e.pointerId
      held|=bit;tap|=bit;b.classList.add('on')
      if(bit===8)jumpSwipe={id:pointer,x:e.clientX,y:e.clientY}
   }
   function swipe(e){
      if(!jumpSwipe||jumpSwipe.id!==e.pointerId)return
      const dy=e.clientY-jumpSwipe.y
      if(abs(dy)<15||abs(dy)<abs(e.clientX-jumpSwipe.x))return
      tap|=dy<0?64:128
      jumpSwipe=null
   }
   b.onpointermove=swipe
   b.onpointerup=e=>{swipe(e);release(e)}
   function release(e){
      if(pointer!==e.pointerId)return
      if(bit===8)jumpSwipe=null
      pointer=null;held&=~bit;b.classList.remove('on')
   }
   b.onpointercancel=b.onlostpointercapture=release
}
addEventListener('keydown',e=>{
 if($('studio')?.open||e.repeat||mode==='load'||$('popup').open||$('atlas')?.open||$('invite')?.open||$('gridRoom')?.open||$('retire')?.open)return
 const code=e.code
 if(season8&&mode==='home'&&!$('kitOptions').hidden){
    if(code==='Escape'){fitting(false);$('locker').focus()}
    if(code==='ArrowLeft'||code==='ArrowRight'){
       e.preventDefault()
       const direction=code==='ArrowRight'?1:-1
       if($('castStage').hidden)wardrobeYaw+=direction*PI/3
       else $('models').children[(Math.floor(wardrobe/6)+direction+6)%6].click()
    }
    return
 }
 if(league&&trickLesson){
    if(code==='Escape')closeLesson()
    if(code==='ArrowLeft'||code==='ArrowRight'){e.preventDefault();openLesson(trickLesson.index+(code==='ArrowRight'?1:-1))}
    return
 }
 if(code==='Escape'||code==='KeyP'){if(mode==='film')stopClip();else pause();return}
 if(code==='KeyR'&&mode!=='film'&&!(league&&liveRunning())){start();return}
 if(mode==='home'||mode==='result'){
    if(code==='Space'||code==='Enter'){if(e.target.tagName==='BUTTON'&&e.target!==$('begin'))return;e.preventDefault();start()}
    return
 }
 if(mode!=='run')return
 let k=actions.indexOf(code)
 if(k>=0){e.preventDefault();held|=1<<k;tap|=1<<k}
})
addEventListener('keyup',e=>{let k=actions.indexOf(e.code);if(k>=0)held&=~(1<<k)})
function background(){clear();if(mode==='run'&&!(league&&liveRunning()))pause();if(mode==='film')stopClip()}
addEventListener('blur',background)
document.addEventListener('visibilitychange',()=>{if(document.hidden)background()})
cvs.addEventListener('webglcontextlost',e=>{e.preventDefault();background()})
cvs.addEventListener('webglcontextrestored',()=>{if(p)draw(0,true)})
function resize(){
 camera.aspect=innerWidth/innerHeight
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,sqrt((low?870000:2240000)/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight,false);if(p&&rides)draw(0,true)
}
addEventListener('resize',resize)
function positionView(h,reset){
 const {s,x,t,y}=p,high=y-base(s),compact=camera.aspect<1.1
 let rollTo=0,fov=0
 const hero=mode==='home'
 if(hero){
   camera.position.set(x+(compact?1.57:2.71)+.091*sin(clock*.59),y+(compact?1.52:1.54),-s+(compact?4.8:3.2))
   camera.lookAt(x-(compact?.12:1.65)*camera.aspect,y+(compact?-.27:.59),-s-(compact?.26:.82))
   fov=compact?59:42
   if(league&&trickLesson){
      const rise=Math.max(0,y-snow(s,x)),floor=y-rise*.56
      camera.position.set(x+(compact?2.4:3.38),floor+1.64,-s+(compact?3.94:3.03))
      camera.lookAt(x-(compact?.11:1.46)*camera.aspect,floor+(compact?.12:1.09),-s-(compact?.16:1.12))
      fov=compact?57:48
   }else if(season8)fov=wardrobeView(p,compact)
 }else if(mode==='fall'&&p.status==='cliff'){
   const cx=x-p.slam*(3.4+elapsed*3.6)
   camera.position.set(cx,Math.max(y+5.3+elapsed*1.9,snow(s-6.2,cx)+2.5),-s+6.2)
   camera.lookAt(x,y+.72,-s-1.2);fov=62
 }else if(mode==='film'&&cut.shot?.line&&typeof lineView==='function'){
   ;[rollTo,fov]=lineView(p,cut.shot,cut.shot.portrait?9/16:camera.aspect)
 }else if(season8&&helmetActive()){
   ;[rollTo,fov]=slopeLens(p,compact,steepness(s))
 }else if(season8&&mode==='run'){
   ;[rollTo,fov]=followRider(p,compact,reset,h)
 }else if(mode==='film'&&cut.shot){
   ;[rollTo,fov]=highlightView(p,cut.shot,cut.shot.portrait?9/16:camera.aspect)
 }else{
   const left=mode==='film'
   const formation=league&&liveRunning()?1-smooth(2,38,s):0
   const follow=(season8?bowlAt(s)*4.6+1.46:0)+(compact?6.61:5.21)+p.v*.047+(left?2.25:0)+(polar?1.1*lake(s):0)+(league&&liveRunning()?.76:0)
   const back=formation?mix(follow,Math.max(follow,compact?live.members.length*3.85:6.5+live.members.length*.54),formation):follow
   const turn=clamp(.64*tangent(s+6)+.36*p.vx/Math.max(8,p.v),-.91,.91)
   const shore=lake(s),cx=(x+(p.skis?.31:1.19)-turn*back-2.95*shore)*(1-formation)
   camera.position.set(cx,Math.max(snow(s-back,cx)+1.49,base(s)+(season8?bowlAt(s)*4.2+1.03:0)+3.16+.77*high+1.39*smooth(300,440,s)+.6*abs(turn)+1.82*shore+(left?1.7:0)+span(s,100,150,198,232)*1.43+.98*fork(s)), -s+back)
   camera.lookAt(x*(1-formation)+turn*5.6+2.48*shore,base(s)+.92+high*.84-1.22+(polar?.82*shore:0),-s-5.6)
   fov=(compact?65:51)+3*p.drive+smooth(12,23,p.v)*9+smooth(0,.54,p.air)*2
   rollTo=p.lean*.064-p.roll*.092+.073*turn
   // Keep the same chase view. Tighten it continuously as the ground drops away.
   const steep=season8?steepness(s):0
   if(steep){
      const pos=camera.position.clone(),rotation=camera.quaternion.clone()
      const [tilt,angle]=slopeLens(p,compact,steep)
      camera.position.lerp(pos,1-steep)
      camera.quaternion.slerp(rotation,1-steep)
      fov=mix(fov,angle,steep);rollTo=mix(rollTo,tilt,steep)
   }
 }
 roll=reset?rollTo:damp(roll,rollTo,8,h)
 camera.rotateZ(roll+(p.warmth<24?.004*sin(t*75):0))
 camera.fov=reset?fov:damp(camera.fov,fov,8,h);camera.updateProjectionMatrix()
 sky.position.copy(camera.position);sky.position.y-=45
 locateSun(s);lanternsAt(s);markerLight(p)
}
function draw(h,reset=false,changeLens=false){
 if(mode==='film'&&cut.angles){
   const lens=cut.angles.find(l=>p.t<l.until)||cut.angles[cut.angles.length-1]
   if(lens!==cut.shot){
      cut.shot=lens
      lens.portrait=cut.portrait
      changeLens=true
   }
 }
 const intro=mode==='home'&&!(league&&trickLesson)
 streamValley(p.s,mode==='film'?cut.preload:null);moveLandmarks(p)
 const z=storm(p.s)
 if(league)wear(p.skis,p.style??wardrobe)
 rides.forEach((pose,i)=>{pose.root.visible=i===Number(p.skis);if(pose.root.visible)pose(p,intro?clock:p.t,intro)})
 hoof(p);blow(p,z);spray(p,intro?0:h,reset||intro,rides[Number(p.skis)].edgeSpray)
 if(season8)fittingLight(intro)
 positionView(h,reset||changeLens)
 if(photoSlopes){
    const protection=naturalTrees.materials?.get(T)?.userData.rider
    if(protection)protection.value.set(p.x,p.y+.84,-p.s,intro||season8&&helmetActive()?0:1)
 }
 if(season8)cameraGear(p)
 if(season8&&intro) {
    sun.intensity=$('kitOptions').hidden?4.4:3.86
    sun.position.copy(sun.target.position).add(V(34,32,12))
 }
 if(season8&&helmetActive())rides[Number(p.skis)].root.visible=false
 if(season8)drawSnowLines(p,reset,intro)
 if(league){drawGhost(p);drawPack(p,h)}
 $('frost').style.opacity=String(.14*z+.71*(1-smooth(0,51,p.warmth)))
 const travel=photoSlopes?(mode==='run'||mode==='film'?smooth(5,23,p.v)*.71:0):(mode==='run'?smooth(11,25,p.v):0)
 renderView(travel,h,reset||changeLens)
}
function frame(ms){
 const h=clamp((ms-lastMS)/1000,0,.097);lastMS=ms;clock+=h;elapsed+=h
 if(mode==='home'){if(league&&trickLesson)stepLesson(h);if(!season8||$('castStage').hidden)draw(h)}
 else if(mode==='run'){
    if(league&&liveRunning())acc=liveDelta()
    else acc+=h
    while(acc>=dt&&p.status==='go'){
       p.advance(held|tap|(pad?512:0));if(league)stepGhost();tap=0;acc-=dt
    }
    hudText();ring();draw(h)
    if(!quiet)snd.update(p,true)
    if(p.status!=='go')endRun()
 }else if(mode==='fall'){
    if(p.status==='cliff'){
      acc+=h
      while(acc>=dt){p.slideOut(dt);acc-=dt}
    }else{p.stun=Math.min(.58,elapsed*.9);p.slam=-1}
    draw(h)
    if(elapsed>1.04)present()
 }else if(mode==='film'){
    const slow=cut.angles?cut.cam===1&&p.air:cut.cam===1||cut.cam===11
    acc+=h*(slow?.65:1)
    while(acc>=dt&&p.status==='go'&&p.t<cut.until){tickClip();acc-=dt}
    draw(h);if(league)highlights.draw();ring()
    if(!quiet)snd.update(p,true)
    if(p.t>=cut.until||p.status!=='go')nextCut()
 }
 requestAnimationFrame(frame)
}
async function init(){
 SnowBoot.update(65,'正在铺设雪道…')
 if(!await SnowBoot.physics)throw Error('physics')
 await SnowBoot.frame()
 resize()
 if(low)sun.shadow.mapSize.setScalar(1024)
 buildValley();streetLighting();if(photoSlopes)naturalSurface();else alpineStone();streetProbe(0,low?128:256)
 if(!await SnowBoot.roster)return
 SnowBoot.update(80,'正在准备装备…')
 await SnowBoot.frame()
 rides=league?[dog(false,false,wardrobe),dog(true,false,wardrobe)]:[dog(false),dog(true)]
 spray=powder();hoof=trailNo?()=>{}:cutSheep();blow=weather()
 contacts=new Contacts(RAPIER)
 scene.traverse(m=>{if(m.material?.isMeshStandardMaterial&&m.material.envMapIntensity===1)m.material.envMapIntensity=.31})
 if(pad){
   $('keys').textContent='长按加速　·　上下划跳键空翻'
   $('controls').textContent='左右转向，按刹减速。加速按满 0.6 秒，松开后 0.4 秒内点跳可腾跃。长按跳抓板，空中按左右转体，起跳时上划跳键前翻、下划后翻。落地前松手。'
   if(season8)$('controls').textContent+=' 长按刹车停稳。点右上角视角按钮切换头盔和跟拍。'
 }
 if(league){await loadPass();if(direct)loadDirect()}
 await SnowBoot.waitForMaps()
 SnowBoot.update(93,'即将到达起点…')
 await SnowBoot.frame()
 keep();preview();show('touch',pad)
 SnowBoot.enter(start)
 if(season8&&params.has('cast'))fitting(true)
 lastMS=performance.now();requestAnimationFrame(frame)
}
init().catch(e=>{SnowBoot.fail('engine');console.error(e)})

// A connected, shaded groove with a sunlit displaced rim on either side.
// Each rider has their own bounded strip buffer in world coordinates.
const grooves=new Map()
function cutRibbon(){
 const geo=new T.BufferGeometry(),capacity=1500
 const pos=new T.BufferAttribute(new Float32Array(capacity*18),3).setUsage(T.DynamicDrawUsage)
 const uv=new T.BufferAttribute(new Float32Array(capacity*12),2).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',pos);geo.setAttribute('uv',uv)
 const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
   polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
   vertexShader:`varying vec2 channel;
     void main(){channel=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 channel;
    void main(){
       float u=channel.x;
       float rim=smoothstep(.54,.79,abs(u));
       float edge=(1.-smoothstep(.81,1.,abs(u)));
       float shade=(.37+.31*exp(-38.*(u+.41)*(u+.41)))*channel.y;
       gl_FragColor=vec4(mix(vec3(.18,.32,.51),vec3(.97,.995,1.),rim),edge*mix(shade,.82,rim));
    }`})
 if(photoSlopes){
    // Apply the pressure groove to the lit pixels underneath, including
    // the coloured light in the shadow of a tree. No emissive white rails.
    mat.blending=T.CustomBlending
    mat.blendSrc=T.DstColorFactor
    mat.blendDst=T.ZeroFactor
    mat.fragmentShader=`varying vec2 channel;
    void main(){
       float u=channel.x;
       float bank=exp(-94.*(abs(u)-.73)*(abs(u)-.73));
       float base=1.-smoothstep(.26,.87,abs(u));
       float carve=exp(-43.*(u+.37)*(u+.37));
       vec3 gain=vec3(1.)+vec3(.14,.125,.097)*bank;
       gain-=vec3(.24,.16,.093)*(base+.66*carve)*channel.y;
       gl_FragColor=vec4(gain,1.);
    }`
 }
 const m=new T.Mesh(geo,mat);m.frustumCulled=false;m.renderOrder=1;scene.add(m)
 geo.setDrawRange(0,0)
 return {pos,uv,geo,i:0,last:null}
}
function etch(q,key){
 let strip=grooves.get(key)
 if(!strip){strip=cutRibbon();grooves.set(key,strip)}
 if(q.air||q.rail||q.stun||q.status!=='go'||northFace&&rockSkin(q.s,q.x-road(q.s))>.48){strip.last=null;return}
 const prev=strip.last
 const length=prev?hypot(q.x-prev.x,q.s-prev.s):0
 if(prev&&length<.16)return
 const drift=clamp(q.vx/Math.max(2,q.v),-1.8,1.8),dx=1/hypot(1,drift)
 const bite=.3*abs(q.lean)+.76*(q.brake||0),w=q.skis?.095+bite*.094:.18+bite*.235
 const row=(q.skis?[-.21,.21]:[0]).map(offset=>[-1,1].map(k=>{
    const lateral=(offset+w*k)*dx
    const x=q.x+lateral,s=q.s-lateral*drift
    return [x,snow(s,x)+.024,-s,k,.74+.29*bite]
 }))
 if(prev&&length<3.1&&prev.row.length===row.length){
   for(let j=0;j<row.length;j++){
      const [a,b]=prev.row[j],[c,d]=row[j]
      for(const v of [a,b,d,a,d,c]){
        strip.pos.setXYZ(strip.i,v[0],v[1],v[2]);strip.uv.setXY(strip.i,v[3],v[4])
        strip.i=(strip.i+1)%strip.pos.count
      }
   }
   strip.geo.setDrawRange(0,Math.min(strip.pos.count,strip.geo.drawRange.count+6*row.length))
   strip.uv.needsUpdate=strip.pos.needsUpdate=true
 }
 strip.last={x:q.x,s:q.s,row}
}
function clearGrooves(){
 for(const r of grooves.values()){r.last=null;r.i=0;r.geo.setDrawRange(0,0)}
}
// The practice riders are visible only in the open resort, never substituted
// for friends or ranked. Live contact uses timestamped rider motion, not a ghost.
const company=[]
function prepareRiders(q){
 clearGrooves()
 for(const r of company)discardRider(r.actor)
 company.length=0
 if(!activeEntry.live&&trailNo===0){
    for(const [i,[s,x,v,style]] of [[7,5,12.1,7],[15,-6,10.4,22],[30,2,11,5],[42,-10,13,15]].entries()){
       const actor=dog(i%2===0,false,style),state=new Journey(null,i%2===0)
       Object.assign(state,{s,x,v,y:snow(s,x),style})
       company.push({actor,state,id:-i-1,x,v})
    }
 }
 q.touchRiders=checkRiders
}
function resolveSkier(q,t,id,myId){
 if(q.frames-q.lastBump<43)return
 const impulse=freeridePush(q,t,id,myId)
 if(!impulse)return
 q.hitTape.push([q.frames,...impulse])
 return impulse
}
function checkRiders(q){
 if(liveRunning()&&direct){
   for(const r of live.rivals){
     if(r.status!=='go')continue
     const lag=q.t-dt*r.tick,d=r.data
     if(lag>.5||lag<-.15||!d)continue
     const s=d[0]+d[2]*lag,x=d[1]+d[3]*clamp(lag,-.1,.27)
     if(abs(s-q.s)>2||abs(x-q.x)>2)continue
     if(resolveSkier(q,{s,x,v:d[2],vx:d[3],y:snow(s,x)+d[5],stun:d[18],status:'go'},r.m.id,number))break
   }
 }
 for(const r of company){
   const a=r.state
   if(a.status!=='go')continue
   const aim=road(a.s)+mix(r.x+sin(a.s*.052+r.id)*4.6,Math.sign(r.x)*39,smooth(79,151,a.s))
   a.vx=damp(a.vx,clamp((aim-a.x)*2.15,-6,6),4,dt)
   a.v=damp(a.v,r.v,1.1,dt);a.x+=dt*a.vx;a.s+=dt*a.v;a.t+=dt
   a.y=snow(a.s,a.x);a.heading=-atan2(a.vx,a.v);a.lean=a.vx*.134
   if(a.s>163||a.s<q.s-23){a.status='out';continue}
   const hit=resolveSkier(q,a,r.id,0)
   if(hit){a.vx-=hit[0];a.v-=hit[1];a.impact=.84}
 }
}
function drawSnowLines(q,reset,intro){
 if(reset)clearGrooves()
 if(!intro)etch(q,'self')
 for(const r of company){
   const a=r.state
   r.actor.root.visible=mode==='run'&&a.status==='go'&&a.s-q.s<119
   if(!r.actor.root.visible)continue
   a.pitch=Math.atan(gs(a.s,a.x));a.roll=Math.atan(gx(a.s,a.x))
   r.actor(a,q.t,false);etch(a,r.id)
 }
}
function mountainHint(q,hint){
 const s=q.s
 if(q.stun||q.air&&!q.stepped)return hint
 if(q.v<.45&&q.brake>.36)return '已停稳　·　松开刹车起滑'
 if(q.frames-q.lastBump<83)return '碰到滑手　·　重新压刃'
 if(northFace){
   if(s<4)return '两侧临崖　·　点刹控速'
   if(s>171&&s<218||s>416&&s<459)return '绕过冰隙　·　提前向两边切入'
   if(s>5030)return '顺着林间开口滑向终点'
   if(s>678){
     const pass=trail.passes.find(([start])=>s>=start-20&&s<start+77)
     if(pass)return '前方分岔　·　沿岩石两侧绕行'
     if(s>4380&&s<4463)return '前方连续岩坎　·　找白色落点'
     if(s>760&&s<825)return '雪盆展开　·　加速穿过缓坡'
     return ''
   }
   if(s>18&&s<29||s>79&&s<90||s>311&&s<328)return '轻刹压板　·　落在积雪上'
   const i=bendAt(s)
   if(i<bends.length-1&&bends[i][0]-s<Math.max(7,q.v*1.38)){
      return (q.v>11?'刹车　·　':'')+(bends[i+1][1]>bends[i][1]?'准备向右横切　›':'‹　准备向左横切')
   }
   return ''
 }
 if(snowPark&&s<345)return s<56?'左右上墙回切　·　中线连跳':q.bankTime?'沿弧面回切':''
 if(trailNo===0&&s<40)return pad?'长按刹车可停　·　留意其他滑手':'↑ 加速　↓ 长按刹停　← → 选线'
 return hint
}
const lensKey='snow.summit.camera.1'
let helmet=false
try{helmet=localStorage.getItem(lensKey)==='head'}catch{}
function helmetActive(){return mode==='run'?helmet:mode==='film'&&cut?.shot?.line==='pov'}
{
 const sheet=document.createElement('style')
 sheet.textContent=`
 #lens{margin-left:auto;font-size:14px;white-space:nowrap;min-height:42px}
 #pauseBtn{white-space:nowrap}
 #hud #packStatus{top:calc(max(3%,env(safe-area-inset-top)) + 72px)}
 #hud.head #hint{font-size:14px;bottom:18%;padding:7px 13px;background:#142538bf}
 #hud.head #toast{font-size:clamp(17px,2.1vw,28px);top:21%}
 @media(max-width:540px){
   #hud .topline{gap:5px}
   #lens,#pauseBtn{font-size:13px;padding:9px 8px;min-height:42px}
   #meter{min-width:0;max-width:calc(94vw - 151px)}
   #hud.head #hint{font-size:12px;bottom:24%}
 }
 @media(max-width:360px){#lens,#pauseBtn{font-size:12px;padding:9px 6px}#meter{max-width:calc(94vw - 133px)}}
 @media(max-height:500px){#hud.head #hint{bottom:24%;font-size:12px}}
 `
 document.head.append(sheet)
 const lens=document.createElement('button')
 lens.id='lens'
 const update=()=>{
   lens.textContent=helmet?'跟拍视角':'头盔视角'
   lens.title='切换到'+lens.textContent+'（V）'
   lens.setAttribute('aria-label',lens.title)
   $('hud').classList.toggle('head',helmet)
 }
 $('pauseBtn').before(lens);update()
 lens.onclick=()=>{
   if(mode!=='run')return
   helmet=!helmet;update();lens.blur()
   try{localStorage.setItem(lensKey,helmet?'head':'chase')}catch{}
 }
 addEventListener('keydown',e=>{if(e.code==='KeyV'&&mode==='run'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)lens.click()})
}
function slopeLens(q,compact,steep){
 const {s,x,y,v,vx}=q,head=helmetActive(),speed=smooth(4,21,v)
 const turn=clamp(.41*vx/Math.max(5,v)-.27*Math.sin(q.heading)+.32*tangent(s+4),-.81,.81)
 const aim=head?10:6.3
 const grade=clamp((base(s+10)-base(s-3))/13,-1.51,-.08)
 const gap=Math.max(0,y-snow(s,x))
 // Lift the gaze when stopped to inspect the next rollover, especially in portrait.
 const survey=head?(1-smooth(.25,4.3,v))*q.brake:0
 const follow=head?-.28-.5*survey:compact?4.45:3.86
 const cx=x-turn*follow+(head?-.062*q.lean:.25)
 const eye=head?y+1.77+.19*survey-.29*q.crouch-.13*clamp(q.knee,0,1.3)+.018*Math.sin(q.t*14)*speed:
       Math.max(y+2.86-grade*follow,snow(s-follow,cx)+1.9)
 camera.position.set(cx,eye,-s+follow)
 const dive=head?.13+.168*steep+.045*smooth(0,.19,q.air):0
 const pitch=Math.atan(grade)-dive+survey*(compact?.34:.21)
 camera.lookAt(x+turn*aim,eye+Math.tan(pitch)*(aim+follow)-(head?0:1.82)-gap*.27,-s-aim)
 return [q.lean*(head?.14:.081)+turn*.057-q.roll*.067,(compact?76:head?75:61)+speed*11]
}
function buildNorthBasin(){
 // Steep downward angles need the lower part of the mountain panorama.
 const coords=sky.geometry.attributes.uv
 for(let i=0;i<coords.count;i++)if(coords.getY(i)<0)coords.setY(i,.018)
 coords.needsUpdate=true
 if(!photoSlopes)return
 // The normal rock map is small enough to disappear at the far lip. Add
 // broad beds in a fixed geological plane and blue skylight in deep shade.
 const previous=snowMat.onBeforeCompile
 snowMat.onBeforeCompile=shader=>{
   previous(shader)
   shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec2 strataUV=vec2(loc.x-.73*loc.z+.13*loc.y,loc.y+.32*loc.x+.16*loc.z);
     float foldRock=texture2D(rockH,strataUV*vec2(.019,.036)).r;
     float bedRock=texture2D(rockH,strataUV*vec2(.052,.193)+foldRock*.71).r;
     float northStone=rockMask*(1.-smoothstep(.45,.87,faceRock.y));
     vec3 mineral=mix(vec3(.46,.55,.69),vec3(1.57,1.43,1.26),smoothstep(.19,.76,.43*foldRock+.57*bedRock));
     diffuseColor.rgb*=mix(vec3(1.),mineral,northStone);
   `).replace('#include <opaque_fragment>',`
     outgoingLight+=vec3(.016,.025,.041)*northStone*mineral*(.5+foldRock);
     #include <opaque_fragment>
   `)
 }
}
// Sculpt the existing visible grid beyond the safety margin. There is no
// separate shell, so the ribs meet the valley floor at every camera angle.
function northEscarpment(a){
 if(a>=744&&a<4248||a>=4704)return
 const N=grid.length
 // streamValley adds the finished snow mesh before requesting its scenery.
 // Match the section by world coordinate, independently of prefetch order.
 const terrain=scene.children.find(o=>o.material===snowMat&&o.geometry.attributes.exposure&&
   o.geometry.attributes.position.count%N===0&&o.geometry.attributes.position.getZ(0)===-a)
 if(!terrain)return
 const {position,normal,color,exposure}=terrain.geometry.attributes
 const rows=position.count/N,step=24/(rows-1)
 const lift=new Float32Array((rows+2)*N)
 for(let j=-1;j<=rows;j++){
   const s=a+j*step,c=road(s),[left,,,right]=banks(s)
   const weight=1-smooth(575,735,s)+span(s,4250,4370,4560,4690)
   const breakaway=knife(s)
   for(let i=0;i<N;i++){
     const x=c+grid[i],d=Math.max(left-x,x-right)
     if(d<=1.5)continue
     const t=j*N+i
     const u=.91*x+.4*s,v=s-.39*x
     const warp=noise2(u*.039,v*.052)
     const rib=1-abs(noise2(u*.12+.72*warp,v*.047))
     const fault=abs(noise2(.264*u+.28*warp,.129*v+.21*rib))
     const chip=noise2(x*.58+s*.26,s*.41)
     const reach=weight*smooth(1.5,9,d)
     const relief=1.5+smooth(5,26,d)*5+smooth(20,60,d)*9
     // Narrow ribs, broad shoulders and eroded gullies. A little extra
     // headroom is left above the gorge floor to preserve the sheer drop.
     lift[t+N]=reach*relief*(.28+.77*warp+.99*rib-.75*fault+.19*chip)*(1-.34*breakaway)
     if(j<0||j>=rows)continue
     const y=position.getY(t)+lift[t+N]
     position.setY(t,y)
     const stripe=noise2(.094*u,.45*(y+.32*x-.16*s)+warp)
     const light=1+reach*(.27*stripe+.21*warp+.3*(rib-fault)-.12)
     color.setXYZ(t,color.getX(t)*light,color.getY(t)*light,color.getZ(t)*(.14+.86*light))
   }
 }
 // Extra samples keep the normal derivative continuous between chunks.
 for(let j=0;j<rows;j++){
   const s=a+j*step,c=road(s),[left,,,right]=banks(s),turn=tangent(s)
   for(let i=0;i<N;i++){
     const x=c+grid[i],d=Math.max(left-x,x-right)
     if(d<=1.5)continue
     const q=j*N+i,p=q+N,l=i?1:0,r=i<N-1?1:0
     const dx=(lift[p+r]-lift[p-l])/(grid[i+r]-grid[i-l])
     const ds=(lift[p+N]-lift[p-N])/(2*step)-turn*dx
     const old=normal.getY(q),nx=normal.getX(q)/old-dx,nz=normal.getZ(q)/old+ds
     const ny=1/sqrt(1+nx*nx+nz*nz)
     normal.setXYZ(q,nx*ny,ny,nz*ny)
     const y=position.getY(q)
     const pocket=noise2(.24*x+.089*s,y*.048+.042*s)
     const shelf=noise2(.085*x-.067*s,.34*(y+.32*x-.16*s))
     const snowline=smooth(.12,.57,ny+.23*pocket+.13*shelf)
     const rock=.88-.8*snowline+.14*shelf-.12*pocket
     const reach=smooth(1.5,6,d)*(1-smooth(575,735,s)+span(s,4250,4370,4560,4690))
     exposure.setX(q,mix(exposure.getX(q),rock,reach))
   }
 }
}
function northScarp(g,a){
 northEscarpment(a)
 const trees=[]
 function alpinePine(g,x,s,h,solid=false){
    if(photoSlopes)trees.push({x,s,h:h*1.39,solid,near:solid||Math.abs(x-road(s))<17})
    else plant(g,x,s,h)
 }
 const s=a+12
 // Exposed strata and streaks of lee snow follow the local geology.
 for(const k of [-1,1]){
   const [l,,,r]=banks(s),side=k<0?l:r
   const crag=k*wallSide(s)
   if(crag>.36&&s<590&&s>112)ridgeSpire(g,side+k*14,s,11,11+10*(.5+.5*sin(.131*s)),k)
   if(crag>.17&&s<480||s>4350&&s<4580&&k===1){
      // At the knife edge the wall can disappear in less than one chunk.
      // Sample each buttress individually and leave the downhill side open.
      for(let j=0;j<4;j++){
         const t=a+j*6+1+rand()*4,wall=banks(t)[k<0?0:3]
         if(t<480&&k*wallSide(t)<.59)continue
         const w=1.6+rand()*2.3
         ridgeSpire(g,wall+k*(w+.59),t,w,w*(.44+rand()*.83),k)
      }
   }
   if(s<635&&crag<.17)continue
   for(let j=0;j<(s<3110?4:2);j++){
      const t=a+j*5+rand()*3.8,distance=2.3+Math.pow(rand(),1.5)*32
      const x=banks(t)[k<0?0:3]+k*distance
      if(abs(gx(t,x))>.91)continue
      const w=.44+rand()*(distance<5?1.05:2.24)
      ridgeSpire(g,x,t,w,w*(.48+rand()*.66),k)
   }
 }
 if(s>770&&s<2990&&a%96===0){
    const k=sin(a)>.15?1:-1
    ridgeSpire(g,banks(s)[k<0?0:3]+k*27,s,15,22+rand()*25,k)
 }
 if(s>4350&&s<4580){
    for(let j=1;j<24;j+=4){let t=a+j;alpinePine(g,banks(t)[0]-.68,t,8.2+rand()*5.8)}
 }
 if(s>2840){
   const n=Math.round(3+smooth(3100,3710,s)*13)
   for(const k of [-1,1])for(let j=0;j<n;j++){
     const t=a+24*rand(),edge=banks(t)[k<0?0:3],x=edge+k*(1.3+rand()*29)
     if(abs(gx(t,x))<1.41&&noise2(x*.043,t*.053)>.05-.58*smooth(3180,3830,t))
        alpinePine(g,x,t,3.2+9.3*rand())
   }
   for(const t of forest)if(t.s>=a&&t.s<a+24)alpinePine(g,t.x,t.s,5+rand()*4.7,true)
 }
 for(const t of stones)if(t.s>=a&&t.s<a+24&&t.s>575){
   if(photoSlopes){granite(group(g,t.x,snow(t.s,t.x),-t.s),t);continue}
   const x=t.x,y=snow(t.s,x),r=mesh(g,boulder,0x584e47,x,y+.21*t.h,-t.s)
   r.scale.set(.56*t.w,.87*t.h,.61*t.d);r.rotation.z=.15*sin(x)
   const cap=mesh(g,boulder,snowWhite,x,y+.78*t.h,-t.s)
   cap.scale.set(.53*t.w,.36*t.h,.52*t.d)
 }
 for(const [t,k] of [[699,1],[1125,-1],[1412,1],[1850,-1],[2490,1],[2680,1],[3195,-1],[3710,-1],[3962,1],[4388,-1],[4810,1]]){
    if(t>=a&&t<a+24){
      const dir=Math.sign(road(t+55)-road(t))||k
      turnBoard(g,t,dir)
    }
 }
 if(a<=end&&a+24>end){
   for(const k of [-1,1]){const x=k*9;flag(g,x,end,-k,2.66,jade)}
 }
 const ready=bake(g)
 if(photoSlopes)mountainForest(ready,a,trees)
 return ready
}

// Geometry attached to the head rig provides peripheral scale over a blind lip.
// Board tips pitch away on a drop. Hands counterbalance the applied edge.
let headRig
function cameraGear(q){
 if(!helmetActive()){if(headRig)headRig.root.visible=false;return}
 if(!headRig){
    scene.add(camera)
    const root=group(camera),deck=group(root),single=group(deck),twins=group(deck),hands=[]
    root.scale.setScalar(.26)
    const suit=new T.MeshStandardMaterial({color:0x0080af,roughness:.76})
    const rubber=0x151a24,edge=0x293146
    function surface(parent,w,x,k){
       const b=group(parent,x,0,0)
       const shell=new T.Shape(),a=w*.5
       shell.moveTo(-a,-.42);shell.lineTo(-a,.23)
       shell.bezierCurveTo(-a,.42,-a*.7,.46,0,.46)
       shell.bezierCurveTo(a*.7,.46,a,.42,a,.23);shell.lineTo(a,-.42);shell.closePath()
       const geo=new T.ExtrudeGeometry(shell,{depth:.026,bevelThickness:.008,bevelSize:.006,bevelSegments:2})
       const pos=geo.attributes.position
       for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+.96*Math.max(0,pos.getY(i)-.15)**2)
       geo.computeVertexNormals()
       const m=mesh(b,geo,rubber);m.rotation.x=-PI/2
       mesh(b,geo,suit,0,.011,0).rotation.x=-PI/2
       for(const [z,c] of [[-.19,0xff6729],[-.132,0xffefc2],[-.09,rubber]]){
         const band=box(b,c,0,.048,z,w,.011,.026);band.rotation.y=.172*k
       }
       box(b,edge,0,.063,.09,w*.74,.055,.112)
       box(b,rubber,0,.12,.12,w*.59,.09,.15)
       return b
    }
    surface(single,.325,0,1)
    for(const k of [-1,1]){
      surface(twins,.117,.194*k,k)
      const h=group(root);hands.push(h)
      const sleeve=ball(h,suit,.078*k,-.094,.118,.106,.106,.246);sleeve.rotation.x=.59;sleeve.rotation.y=.41*k
      ball(h,rubber,.018*k,-.015,.023,.091,.083,.112)
      ball(h,edge,0,.014,-.044,.084,.078,.092)
      for(let j=0;j<4;j++)ball(h,rubber,k*(j-1.5)*.031,.005,-.095+.012*abs(j-1),.026,.056,.058)
      ball(h,rubber,-.061*k,.014,-.086,.043,.049,.063).rotation.y=.7*k
      box(h,0xf57d32,0,.078,-.028,.106,.01,.023)
    }
    root.traverse(o=>{o.castShadow=o.receiveShadow=false})
    headRig={root,deck,single,twins,hands,suit}
 }
 const {root,deck,single,twins,hands,suit}=headRig
 root.visible=true;single.visible=!q.skis;twins.visible=q.skis
 suit.color.setHex(suits[(q.style??0)%6][1])
 const amp=Math.tan(camera.fov*PI/360),lean=q.lean,air=smooth(0,.25,q.air),shock=clamp(q.knee,-.1,1)
 const z=1.07
 deck.position.set(-lean*.078,-amp*(z+.189)+.10+.053*air+.069*shock,-z)
 deck.rotation.set(-.072+.23*air+.06*shock,-.17*lean-.33*q.brake-.11*q.vx/9,.105*lean)
 hands.forEach((h,i)=>{
    const k=i?1:-1,dist=.625
    h.position.set(k*amp*dist*camera.aspect*.81-.048*lean,-amp*dist*(.928+.102*lean*k)+.043*air+.027*shock+.012*sin(q.t*6+k),-dist)
    h.rotation.set(-.23+.235*air,-.21*k+.16*lean,k*.41+.4*lean)
 })
}

// Orient portraits relative to the animated face. Keep room for raised ears
// above the hood, with the dressing controls on the left or below on mobile.
// The same actor is lit and viewed from either the fitting room or the
// start. Keep camera controls out of the simulation and all replay packets.
let fittingAngle=0,studioSky
function fittingLight(intro){
 const dress=intro&&!$('kitOptions').hidden
 if(dress&&!studioSky&&panorama.image){
    const skyMap=makeTex(1280,768,(ctx,w,h)=>{
       ctx.fillStyle='#91bfda';ctx.fillRect(0,0,w,h)
       const image=panorama.image
       ctx.filter='blur(10px)'
       ctx.drawImage(image,.16*image.width,0,image.width*.34,image.height,-40,-40,w+80,h+80)
       ctx.filter='none'
       const tint=pigment(ctx,[[0,'#254876b5'],[.43,'#6999b6a6'],[.723,'#d5dae5b9'],[1,'#e7f0fa']],0,0,0,h)
       ctx.fillStyle=tint;ctx.fillRect(0,0,w,h)
       airbrush(ctx,w*.854,h*.463,w*.42,h*.67,'#fff1d4b8')
       for(let i=0;i<160;i++)dab(ctx,(i*411.71)%w,(i*i*16.37)%h,1+i%6,1+i%6,'#fffff72b')
    })
    studioSky=mesh(scene,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:skyMap,fog:false}))
    studioSky.castShadow=studioSky.receiveShadow=false
 }
 if(studioSky)studioSky.visible=dress
}
function wardrobeView(q,compact){
 const actor=rides[Number(q.skis)],dress=!$('kitOptions').hidden,detail=dress&&!showSuit
 const portrait=(dress||innerWidth<=670)&&innerHeight>=innerWidth
 const focus=actor.head.getWorldPosition(V())
 fittingAngle=dress?mix(fittingAngle,wardrobeYaw,.173):0
 const theta=.62+.034*sin(clock*.61)+fittingAngle
 const dir=V(sin(theta),0,cos(theta)),right=V(dir.z,0,-dir.x)
 const fov=portrait?39:34,half=Math.tan(fov*PI/360)
 const animal=Math.floor(actor.style/6),high=[1.93,2,2.36,2.219,1.862,2.796][animal]
 const close=[1.415,1.716,1.56,1.614,1.578,1.763][animal]
 let span=detail?close:dress?high*1.344:animal===5?3.88:3.394
 if(detail)focus.y+=[.009,.195,.044,.101,.018,.184][animal]
 else {
    focus.set(q.x,q.y+high*.523,-q.s)
    if(!dress&&animal!==5)focus.y=q.y+1.172
 }
 if(portrait&&dress){
    const bottom=$('hero').getBoundingClientRect().top/innerHeight
    const available=Math.max(.29,bottom-.108)
    span=(detail?close*.756:high*1.082)/available
    focus.y-=(.5-(bottom+.092)*.5)*span
 }else if(portrait){
    span=4.895;focus.y=q.y+(animal===5?.729:.514)
 }
 const distance=span/(2*half)
 camera.position.copy(focus).addScaledVector(dir,distance)
 const floor=snow(-camera.position.z,camera.position.x)
 camera.position.y=Math.max(floor+.48,focus.y+(dress?detail?.043:.271:portrait?1.12:.418))
 if(!portrait)focus.addScaledVector(right,-span*Math.min(.475,.232*camera.aspect))
 camera.lookAt(focus)
 if(dress&&studioSky){
    const back=distance+1.62
    studioSky.position.copy(camera.position).addScaledVector(camera.getWorldDirection(V()),back)
    studioSky.quaternion.copy(camera.quaternion)
    studioSky.scale.set(2.035*half*back*Math.max(camera.aspect,1.45),2.035*half*back,1)
 }
 return fov
}

// Single trailing rig for every course. Its spring shortens under braking
// and opens for landings. Terrain clearance wins over the spring on impact.
const followState={range:0,yaw:0,air:0,turn:0,rise:0,grade:0,open:0}
function followRider(q,compact,reset,h){
 const {x,y,s,v,vx}=q,k=followState
 const fast=smooth(9,23,v),cut=abs(q.lean),steep=steepness(s)
 const formation=liveRunning()?1-smooth(1.5,24,s):0
 const above=clamp(y-snow(s,x),0,6)
 const glide=q.air?Math.max(smooth(0,.32,q.air),smooth(.1,1.4,above)):0
 const ease=(attr,val,rate)=>k[attr]=reset?val:damp(k[attr],val,rate,h)
 const airborne=ease('air',glide,glide>k.air?7:3.8)
 const speed=ease('turn',cut*(1-airborne),6)
 const action=fast*.75+q.drive*.26+airborne*1.43+.17*above
 // Hold the horizon below take-off and give large arcs room to rise.
 // Damping keeps the landing visible even after the board touches down.
 const room=smooth(1.35,5.3,above)*(1-steep)
 const vista=ease('open',room,room>k.open?5.6:2.9)
 const goal=(compact?4.56:3.79)+action+vista*6.35-.39*speed-.35*q.brake-.41*steep
 const distance=ease('range',mix(goal,Math.max(goal,(compact?3.02:1.78)*(live?.members.length||1)+1),formation),5.1)
 const direction=clamp(.38*tangent(s+5)+.50*vx/Math.max(8,v)-.12*q.lean,-.72,.72)
 const yaw=ease('yaw',direction,7.5)
 const side=(q.skis?.15:.41)*(1-steep)
 const cx=(x+side-yaw*distance)*(1-formation)
 const grade=ease('grade',clamp((base(s-3)-base(s+10))/13,.04,1.53),7)
 const ground=snow(s-distance,cx)
 const desired=2.18+(compact?.36:0)+grade*distance+airborne*.54+fast*.26-.18*speed+formation*.81
 const rise=ease('rise',desired,7.4)
 const eye=Math.max(y+rise-Math.min(4.6,above*.73)*vista,ground+1.18)
 camera.position.set(cx,eye,-s+distance)
 const lead=(4.7+fast*2.4+airborne*2)*(1-.4*steep)
 const aimY=y+.24-grade*lead-(.51-.11*vista)*above+.32*airborne+1.52*vista+steep*(.56+1.52*grade)
 camera.lookAt(x*(1-formation)+yaw*lead+.16*vx*(1-steep),aimY,-s-lead)
 return [q.lean*.072-q.roll*.067+.062*yaw,(compact?66:55)+4.8*fast+2*q.drive+3.2*airborne+5*steep]
}
function pigment(g,stops,x=0,y=-1,u=0,v=1){
 const layer=g.createLinearGradient(x,y,u,v)
 for(const [offset,colour] of stops)layer.addColorStop(offset,colour)
 return layer
}
function dab(g,x,y,w,h,fill,a=0){
 g.beginPath();g.ellipse(x,y,w,h,a,0,PI*2);g.fillStyle=fill;g.fill()
}
function airbrush(g,x,y,w,h,c){
 g.save();g.translate(x,y);g.scale(w,h)
 const glow=g.createRadialGradient(0,0,0,0,0,1)
 glow.addColorStop(0,c);glow.addColorStop(.65,c.slice(0,7)+'42');glow.addColorStop(1,c.slice(0,7)+'00')
 g.fillStyle=glow;g.fillRect(-1,-1,2,2);g.restore()
}

// Career UI and network adapter. Local files always keep their own save.
const params=new URLSearchParams(location.search)
skis=params.get('board')==='ski'
quiet=params.get('silent')==='1'
if(quiet)$('audio').textContent='声音 关'
const direct=!!document.querySelector('meta[name="snow-direct"]')
const online=location.protocol!=='file:'&&!direct&&!season8
const hosted=!!document.querySelector('meta[name="cup-service"]')
const fragment=new URLSearchParams(location.hash.slice(1))
let circuit=direct&&/^[a-f0-9]{64}$/.test(fragment.get('room')||'')?fragment.get('room'):hosted&&/^[a-f0-9]{24}$/.test(params.get('cup')||'')?params.get('cup'):'world'
let isCreator=false
if(direct)try{isCreator=circuit!=='world'&&sessionStorage.getItem('snow.host')===circuit}catch{}
let device
const saveKey=season8&&typeof labPass!=='undefined'&&labPass?'snow.summit.test':'snow.global-pass.1'
let profile=league.fresh(),number=0,joining=false,activeEntry=null,receipt=null,submitted=null,tabName='pass'
let ghost=null,ghostPose=[],storageFailure=false,loaded=false
if(hosted){
 try{
   const key='snow.cup.device.v2'
   device=localStorage.getItem(key)
   if(!device){device=crypto.randomUUID();localStorage.setItem(key,device)}
 }catch{device=crypto.randomUUID();storageFailure=true}
}
const price=n=>n.toLocaleString('zh-CN')
const timeText=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+String(Math.floor(ms%1000/10)).padStart(2,'0')
const km=t=>(t.length/1000).toFixed(2)
const stampCount=()=>profile.visits.filter(Boolean).length
const access=i=>league.unlocked(profile,i)
// A shared slope can be ridden as a practice run. Keep progression, prize
// settlement and real-time entry tied to the original passport checks.
const visiting=()=>direct&&circuit==='world'&&/^[0-9a-f]{32}$/.test(fragment.get('snow')||'')&&!access(trailNo)
async function api(action,data={}){
 const r=await fetch('/api/cup/'+action,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({...(hosted?{version:2,device,circuit}:{version:1}),stage:trailNo,...data}),signal:AbortSignal.timeout(10000)})
 const value=await r.json()
 if(!r.ok)throw Object.assign(Error(value.error),{status:r.status})
 return value
}
function savePass(next){
 profile=next
 if(!online)try{localStorage.setItem(saveKey,JSON.stringify(profile))}catch{storageFailure=true}
 refreshPass()
}
async function loadPass(){
 if(online){
   const state=await api('profile')
   profile=league.resume(state.profile);number=state.id
 }else try{
    const old=JSON.parse(localStorage.getItem(saveKey))
    if(old&&Array.isArray(old.visits)&&Number.isInteger(old.points))profile=league.resume(old)
 }catch{storageFailure=true}
 if(season8&&typeof labPass!=='undefined'&&labPass){
    profile.points=Math.max(profile.points,1780)
    for(let i=0;i<7;i++)profile.visits[i]=Math.max(profile.visits[i],1)
 }
 if(!access(trailNo)){
   if(visiting()){loaded=true;refreshPass();return}
   if(circuit!=='world')try{sessionStorage.setItem('snow.locked',trail.name)}catch{}
   goTrail(0);return
 }
 loaded=true
 refreshPass()
}
function goTrail(i){
 if(!access(i))return
 if(i===trailNo){$('atlas').close();return}
 const url=new URL(location.href)
 if(fragment.has('snow'))url.hash=''
 url.searchParams.set('trail',i)
 url.searchParams.set('board',skis?'ski':'board')
 url.searchParams.set('silent',Number(quiet))
 location.replace(url)
}
const seasonCSS=document.createElement('style')
seasonCSS.textContent=`
#hero{top:49%;max-width:89%}#hero h1{font-size:clamp(54px,6.65vw,106px);margin:.085em 0 .13em}
#hero .eyebrow{letter-spacing:.165em}#intro{font-size:clamp(14px,1.19vw,19px)}
#eventTag{display:flex;gap:11px;align-items:center;font-weight:750;margin:0 0 13px;font-size:15px}
#eventTag b{color:#ffd576}#riders{margin:1.15em 0 .85em}
#passKey{display:flex;margin-top:1em;gap:10px;padding:0;color:#ffdb83;background:none;box-shadow:none;backdrop-filter:none;font-size:15px}
#passKey span{color:white;font-size:.9em}
#invite input{border:1px solid #b2eaf66b;color:white;background:#071e30;border-radius:9px;font-size:16px;padding:12px;width:100%;user-select:text;touch-action:auto}
#invite .actions{flex-wrap:wrap}#invite h2{font-size:23px}
#invite small{font-size:13px;color:#ffdc7f;display:block;min-height:1.4em;margin:10px 0}
#friends,#inviteTab{color:#ffe19a}
#atlas{width:min(520px,94vw);padding:23px;overscroll-behavior:contain}#atlasHead{position:sticky;top:-1px;z-index:2;background:#10283b;border-radius:10px}
@media(max-width:545px){header .actions{gap:6px}header button{font-size:12px;padding:10px}header .brand{font-size:0;gap:0;letter-spacing:0}header .brand svg{width:36px}}#atlasHead{display:flex;align-items:center;justify-content:space-between}
#atlasHead h2{font-size:23px;margin:0}#atlasHead button{font-size:13px}
#passTabs{display:flex;gap:15px;margin:17px 0}#passTabs button{box-shadow:none;border-radius:0;padding:6px 0;font-size:15px;background:none;color:#c1d2df}
#passTabs button[aria-selected=true]{border-bottom:2px solid #ffcd59;color:#ffcd59}
#tripTicket{position:relative;display:grid;grid-template-columns:1fr auto;align-items:center;padding:15px 19px;background:#f0ead7;color:#112c42;overflow:hidden;border-radius:12px;gap:5px}
#tripTicket strong{color:#112c42;font-size:22px;letter-spacing:.035em}#tripTicket small{font-size:12px;color:#446079}
#tripTicket .punch{border-left:1.5px dashed #99a593;padding-left:15px;grid-area:1/2/3/3;text-align:center}
#tripTicket .punch b{display:block;font-size:26px}
#tripTicket:before,#tripTicket:after{content:"";position:absolute;top:43%;border-radius:100%;width:13px;height:13px;background:#122739}#tripTicket:before{left:-7px}#tripTicket:after{right:-7px}
#balance{font-size:14px;letter-spacing:.03em;margin:14px 0;color:#ffda78}
#passBody .stage{display:flex;align-items:center;justify-content:space-between;text-align:left;width:100%;gap:10px;padding:9px 12px;margin-top:7px;background:#1c394e}
.stage .code{color:#ffdc7f;display:grid;align-content:center;text-align:center;flex:none;width:43px;height:43px;font-size:15px;border:1px solid #eacd8790;border-radius:50%;transform:rotate(-10deg)}
.stage .code.done{color:#7eeacd;border:3px double #7eeacd}
.stage span:nth-child(2){flex:1;display:grid;gap:4px}.stage small{font-size:12px;color:#c0d6e6;font-weight:500}
#passBody .stage[aria-current=true]{box-shadow:inset 0 0 0 2px #ffcf6c}
#passBody .stage:disabled{cursor:default;opacity:.8}
#passBody .pay{color:#ffda78;font-size:13px;text-align:right}
#passBody p,#panel #rewards{font-size:14px;line-height:1.65;margin:12px 0}
#passBody .skill{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid #ffffff24;padding:10px 0}
.skill small{display:block;color:#c4d7e4;margin-top:5px;font-size:13px;font-weight:500}
.skill button,.skill strong{font-size:13px;white-space:nowrap}
#notification{color:#ffbc84;font-size:13px}#rewards{color:#ffda76}
#clockRace{position:absolute;left:3%;top:calc(max(3%,env(safe-area-inset-top)) + 91px);padding:7px 12px;border-radius:9px;font-size:13px;background:#0a2035c9;color:white}
#rivalTag{position:absolute;transform:translate(-50%,-100%);font-size:11px;background:#073b4de6;color:#90fff6;padding:4px 8px;border-radius:7px;white-space:nowrap}
 #rivalTag:after{content:"";position:absolute;top:100%;left:calc(50% - 5px);border:5px solid transparent;border-top-color:#073b4de6}
 #clockRace span{color:#97ffe7}#clockRace b{color:#ffda77}
#fieldList{font-size:13px;color:#e4edf5;margin-top:8px}
 #fieldList summary{cursor:pointer}#fieldList div{display:flex;justify-content:space-between;padding:5px 0;font-variant-numeric:tabular-nums}
 #fieldList div.me{color:#ffda78}#panel{width:min(476px,94vw)}#panel .actions{gap:7px}#panel button{font-size:14px}
@media(max-width:670px) and (orientation:portrait){
 #hero{top:auto;bottom:max(4.6%,env(safe-area-inset-bottom))}#hero h1{font-size:clamp(42px,11.8vw,54px)}
 #intro{font-size:13px}#eventTag{font-size:13px;margin-bottom:6px}#passKey{font-size:14px}
 #hero .eyebrow{font-size:11px}#riders{margin:10px 0}
 #begin{min-width:8em;font-size:16px}#hero .actions{gap:7px}#atlas{padding:17px}
 #tripTicket strong{font-size:20px}#passBody .stage{gap:7px;padding:10px 8px;font-size:14px}
 .stage .code{width:34px;height:34px;font-size:12px}#passBody .stage small{font-size:11px}
 #clockRace{top:calc(max(3%,env(safe-area-inset-top)) + 80px);font-size:12px}
 #heat{top:22%}
}
@media(max-height:560px){
 #hero{top:53%}#hero h1{font-size:36px}#riders{margin:7px 0}
 #eventTag,#passKey,#intro{font-size:12px}#eventTag{margin-bottom:5px}#passKey{margin-top:7px}
 #hero .eyebrow{font-size:10px}#keys,#best{display:none}
 #clockRace{top:calc(3% + 75px);font-size:11px}
 #passTabs{margin:8px 0}#passBody .stage{padding:8px}#atlas{padding:15px}
}
`
document.head.append(seasonCSS)
const hero=$('hero')
hero.querySelector('h1').textContent=trail.name
hero.querySelector('.eyebrow').textContent='0'+(trailNo+1)+'　/　'+trail.country+'　·　'+trail.local
$('intro').innerHTML=trailNo?trail.intro.join('<br>'):(pad?'左右键转弯，按「刹」减速。<br>轻点「跳」起跳，上划或下划「跳」空翻。':'按 ← → 转弯，↑ 加速，↓ 刹车。<br>空格起跳，腾空后按 W 或 S 空翻。')
$('intro').insertAdjacentHTML('beforebegin','<div id="eventTag">'+trail.cup+'　'+km(trail)+' km <b>冠军 '+price(trail.prize)+'</b></div>')
$('begin').innerHTML='参加比赛 <span>➜</span>'
$('how').textContent='比赛规则'
$('rank').textContent='回放'
hero.insertAdjacentHTML('beforeend','<button id="passKey" aria-label="打开全球雪票"></button>')
$('again').insertAdjacentHTML('afterend','<button hidden id="nextTrail">下一站 →</button><button id="afterPass">全球雪票</button>')
$('summary').insertAdjacentHTML('afterend','<div id="rewards"></div>')
$('hud').insertAdjacentHTML('beforeend','<div id="clockRace"></div><div id="rivalTag" hidden></div>')
document.title='与雪飞舞 · 全球雪票 · '+trail.name
$('loading').querySelector('b').textContent='全球雪票'
const formPanel=$('feedback')
$('guide').innerHTML='<h2>'+trail.cup+'</h2><p>'+trail.intro.join('')+' 左侧走'+trail.lines[0]+'，右侧走'+trail.lines[1]+'。提前避开沟谷，风雪里靠近橙色篝火回温。</p>'+
 '<p id="controls">← → 转向，↑ 加速，↓ 刹车。加速按满 0.6 秒，松开后 0.4 秒内按空格可腾跃。空格起跳，长按抓板。空中 A / D 转体，W / S 前后空翻。P 暂停。</p>'+
 '<p>每场五席，完赛才结算。每 500 动作分抵 1 秒，最多抵 12 秒。按折算用时排名。'+(online?'优先匹配本站其他滑手的最佳记录，空位由标准线补齐。完赛后以滑手编号公开成绩和路线回放。':'离线与四条标准用时线比拼。')+'</p>'+
 '<p>首次完赛盖章并加额外积分。积分自动解锁动作，集章和积分共同解锁下一站。奖金仅用于游戏内训练。地形按真实雪场改编，赛事与全球雪票为游戏设定。</p>'
if(season8){
   $('keys').textContent+='　 V 视角'
   $('controls').textContent+='　长按刹车直至停稳，松开后沿坡起滑。按 V 或点右上角按钮切换头盔和跟拍。'
   if(northFace){
     $('guide').querySelector('p').textContent=trail.intro.join('')+' 左侧走'+trail.lines[0]+'，右侧走'+trail.lines[1]+'。'
     $('guide').insertAdjacentHTML('beforeend','<p>地形数据 © swisstopo，swissALTI3D 2024。游戏雪线经调整，不能用于实地导航。</p>')
     $('guide').querySelector('p').textContent+=' 赛道落差约 '+Math.round(base(0)-base(end))+' 米。'
     $('intro').insertAdjacentHTML('beforeend','<br><small>地形 © swisstopo</small>')
   }
}
if(formPanel)$('guide').append(formPanel)
const atlas=document.createElement('dialog')
atlas.id='atlas'
atlas.innerHTML='<div id="atlasHead"><h2>我的雪季</h2><button id="atlasClose">返回</button></div>'+
 '<div id="passTabs"><button data-view="pass">全球雪票</button><button data-view="skills">动作与训练</button><button data-view="table">本站竞赛</button></div>'+
 '<div id="passBody"></div><div id="notification"></div>'
document.body.append(atlas)
function refreshPass(){
 const total=stampCount()
 if(hosted||direct){
   $('begin').innerHTML=(circuit==='world'?'开始滑行':'实时好友赛')+' <span>➜</span>'
   $('friends').textContent=circuit==='world'?'实时约赛':'好友房间'
 }
 $('passKey').innerHTML='全球雪票　'+total+'/'+trails.length+' <span>'+price(profile.points)+' 积分　'+price(profile.money)+' 奖金</span> ›'
 $('best').textContent=storageFailure?'存储空间不足，本次进度可能丢失':(online?'滑手 '+String(number).padStart(4,'0')+(circuit==='world'?'　·　异步公开赛':'　·　好友赛 '+circuit.slice(0,5)):'单机巡回赛')+'　 /　'+(profile.best[trailNo]?'本站最佳 '+timeText(profile.best[trailNo]):'首次完赛可盖章')
}
function openBook(view='pass'){
 if(!atlas.open)atlas.showModal()
 renderBook(view)
}
$('passKey').onclick=() =>openBook()
$('afterPass').onclick=()=>openBook()
$('nextTrail').onclick=()=>goTrail(trailNo+1)
$('atlasClose').onclick=()=>atlas.close()
for(const b of atlas.querySelectorAll('[data-view]'))b.onclick=()=>renderBook(b.dataset.view)
async function renderBook(view){
 atlas.scrollTop=0;tabName=view
 for(const b of atlas.querySelectorAll('[data-view]'))b.setAttribute('aria-selected',String(view===b.dataset.view))
 const body=$('passBody')
 body.replaceChildren();$('notification').textContent=''
 const balance='<div id="balance">'+profile.points+' 积分　·　可用奖金 '+price(profile.money)+'</div>'
 if(view==='pass'){
   body.innerHTML='<div id="tripTicket"><strong>全球雪票</strong><small>SNOW PASS　/　'+(online?'滑手 '+String(number).padStart(4,'0'):'单机雪季')+'</small><div class="punch"><b>'+stampCount()+'/'+trails.length+'</b><small>雪场打卡</small></div></div>'+balance
   trails.forEach((t,i)=>{
     const btn=document.createElement('button')
     btn.className='stage';btn.disabled=!access(i)
     btn.setAttribute('aria-current',String(i===trailNo))
     const status=profile.visits[i]?'已打卡 · '+profile.wins[i]+' 冠':access(i)?'已开放':(!profile.visits[i-1]?'上站盖章 · ':'')+t.need+' 分'
     btn.innerHTML='<span class="code '+(profile.visits[i]?'done':'')+'">'+t.iso+'</span><span><b>'+t.name+'　'+t.grade+'</b><small>'+t.summary+'</small><small>'+status+'</small></span><span class="pay">'+km(t)+' km<br>冠军 '+price(t.prize)+'</span>'
     btn.onclick=()=>{if(i===trailNo&&mode!=='home')preview();goTrail(i)}
     body.append(btn)
   })
   const next=trails.findIndex((_,i)=>!access(i))
   const more=next<0?'':Math.max(0,trails[next].need-profile.points)
   body.insertAdjacentHTML('beforeend','<p>'+(next<0?(stampCount()===trails.length?'环球打卡完成！重回各站，争取全部夺冠。':'所有雪场已开放，冲刺最后一枚雪场印章。'):
     '下一站 · '+trails[next].name+'　'+(!profile.visits[next-1]?'先完成'+trails[next-1].name+'站。':'')+(more?'还需 '+more+' 积分。':''))+'</p>')
 }else if(view==='skills'){
   body.innerHTML=balance
   for(const sk of league.skills){
     const row=document.createElement('div');row.className='skill'
     const owned=league.kit(profile)&sk.bit
     const detail=pad&&sk.pose?'加速蓄满后'+sk.touch+'落地加 '+sk.value+' 分。':sk.detail
     row.innerHTML='<span>'+sk.name+'<small>'+detail+'</small></span>'
     if(season8&&sk.need&&mode==='home'){
       const button=document.createElement('button')
       button.innerHTML='<span><strong>'+(owned?'已解锁':sk.need+' 积分')+'</strong><small>看示范 ▷</small></span>'
       button.setAttribute('aria-label','查看'+sk.name+'示范')
       button.onclick=()=>{
         const pos=atlas.scrollTop
         atlas.close()
         openLesson(trickBook.findIndex(item=>item[5]===sk.bit))
         lessonReturn=()=>{openBook('skills');atlas.scrollTop=pos;buttonForSkill(sk.bit)?.focus({preventScroll:true})}
       }
       button.dataset.skill=sk.bit
       row.append(button)
     }else if(owned||sk.need)row.insertAdjacentHTML('beforeend','<strong>'+(owned?'已激活':sk.need+' 积分')+'</strong>')
     else{
       const button=document.createElement('button')
       button.textContent='训练 '+price(sk.cost);button.disabled=profile.money<sk.cost
       button.onclick=async()=>{
         button.disabled=true
         try{savePass(online?(await api('train',{bit:sk.bit})).profile:league.train(profile,sk.bit))
           if(tabName==='skills'){renderBook('skills');$('notification').textContent=sk.name+'已激活，下次出发生效。'}
         }catch(e){$('notification').textContent=e.message;button.disabled=false}
       }
       row.append(button)
     }
     body.append(row)
   }
   body.insertAdjacentHTML('beforeend','<p>积分累计不消耗。训练使用虚拟奖金，且只需购买一次。</p>')
 }else{
   body.innerHTML='<h3>'+trail.cup+'</h3><p>冠军奖励 '+price(trail.prize)+'　·　个人最佳 '+(profile.best[trailNo]?timeText(profile.best[trailNo]):'尚未完赛')+'</p>'
   if(hosted){
     body.insertAdjacentHTML('afterbegin','<button id="inviteTab">'+(circuit==='world'?'邀请好友 · 新建好友赛':'好友赛 '+circuit.slice(0,5)+' · 邀请与退出')+'</button>')
     $('inviteTab').onclick=()=>inviteRoom()
     $('inviteTab').disabled=!!submitted||joining
   }
   try{
     const rows=online?(await api('standings')).rows:[]
     if(tabName!==view)return
     if(!rows.length)body.insertAdjacentHTML('beforeend','<p>'+(online?'本站还没有其他完赛记录，首场与标准线比赛。':'单机模式可挑战本站四条标准线。')+'</p>')
     for(let i=0;i<rows.length;i++){
        const r=rows[i],b=document.createElement('button')
        b.className='stage';b.textContent=(i+1)+'　'+r.name+(r.ref===number?' · 我':'')+'　'+timeText(r.ms)+'　看回放 ▷'
        b.onclick=async()=>{
          try{const d=await api('watch',{ref:r.ref}),q=simulate(d.data,contacts)
             if(q.status!=='win')throw Error('回放数据不完整')
             atlas.close();playClip(q,true)
          }catch(e){$('notification').textContent=e.message}
        }
        body.append(b)
     }
     body.insertAdjacentHTML('beforeend','<p>标准用时　'+trail.times.map(n=>timeText(n*1000).slice(0,4)).join('　')+'</p><p>按折算用时从短到长排位。每 500 动作分抵 1 秒，最多抵 12 秒。赛事名次按出发时的阵容结算。</p>')
   }catch(e){$('notification').textContent=e.message}
 }
}

function passportHome(){
 if(!loaded)return
 refreshPass()
 try{const locked=sessionStorage.getItem('snow.locked');if(locked){$('best').textContent=locked+'尚未解锁，请约朋友回到第一站';sessionStorage.removeItem('snow.locked')}}catch{}
}
function canStart(){
 if(live?.phase==='result'&&live.host)return false
 if(!loaded||joining||submitted||(!access(trailNo)&&!visiting())||!$('kitOptions').hidden)return false
 if(activeEntry?.ready){activeEntry.ready=false;return true}
 if(circuit!=='world'&&!raceSolo){if(mode==='result'){leaveRace();preview()}inviteRoom();return false}
 raceSolo=false
 if(live)leaveRace()
 setupAudio()
 joining=true
 $('begin').disabled=$('again').disabled=true
 const previous=mode
 const offer=online?api('enter'):Promise.resolve({grid:league.field(trailNo),kit:league.kit(profile)})
 offer.then(entry=>{
   if(mode!==previous||$('invite')?.open||atlas.open||$('popup').open)return
   receipt=null;activeEntry={...entry,ready:true}
   joining=false
   start()
 }).catch(()=>{ $('best').textContent='赛事连接中断，请重试';alert('未能连接比赛服务，请重试。') })
 .finally(()=>{joining=false;$('begin').disabled=$('again').disabled=false})
 return false
}
function startGhost(){
 ghost=null
 const ref=activeEntry.ghost
 if(!ref)return
 $('rivalTag').textContent=ref.name
 const d=ref.data,index=Number(d.skis)
 if(ghostPose[index]?.style!==league.look(d.style,d.skis)){
   discardRider(ghostPose[index])
   const actor=dog(d.skis,false,league.look(d.style,d.skis)),matte=new T.MeshBasicMaterial({color:0x62fced,opacity:.23,transparent:true,depthWrite:false})
   actor.root.traverse(obj=>{if(obj.isMesh){obj.material=matte;obj.castShadow=obj.receiveShadow=false}})
   ghostPose[index]=actor
 }
 ghost={q:startingLane(new Journey(contacts,d.skis,undefined,d.kit),d.lane),data:d,cursor:0,mask:0,pose:ghostPose[index]}
 ghost.q.bigAir=!!season8&&d.bigAir===true
 ghost.q.replaying=true
}
function stepGhost(){
 if(!ghost||ghost.q.status!=='go')return
 if(ghost.data.keys[ghost.cursor]?.[0]===ghost.q.frames)ghost.mask=ghost.data.keys[ghost.cursor++][1]
 ghost.q.advance(ghost.mask)
}
function drawGhost(p){
 $('rivalTag').hidden=true
 ghostPose.forEach(actor=>actor.root.visible=false)
 if(!ghost||mode!=='run')return
 const q=ghost.q
 if(q.status!=='go'||q.s-p.s>100||q.s-p.s< -3||hypot(q.x-p.x,q.s-p.s)<1.3)return
 ghost.pose.root.visible=true;ghost.pose(q,q.t,false)
 if(q.s<p.s+1)return
 camera.updateMatrixWorld()
 const head=V(q.x,q.y+2.14,-q.s).project(camera)
 if(abs(head.x)>.84||abs(head.y)>.86||head.z>=1)return
 const self=V(p.x,p.y+1.84,-p.s).project(camera)
 const y=abs(head.x-self.x)*innerWidth<186?Math.max(head.y,self.y):head.y
 const tag=$('rivalTag')
 tag.style.left=((head.x+1)*50)+'%'
 tag.style.top='calc('+((1-y)*50)+'% - 7px)'
 tag.hidden=false
}
function cupHud(q){
 if(liveRunning()){packHud(q);return}
 if(!activeEntry)return
 const t=league.result(q)
 const rival=ghost?ghost.q.s-q.s:null
 const caption=ghost?activeEntry.ghost.name+'　'+(ghost.q.status==='win'?'已冲线':abs(rival)<.5?'并行':(rival>0?'落后 ':'领先 ')+Math.round(abs(rival))+' m'):'标准线　'+timeText(activeEntry.grid[0].ms)
 $('clockRace').innerHTML='<b>'+timeText(t.raw)+'</b>'+(t.credit?'　−'+t.credit/1000+' s':'')+'　<span>'+caption+'</span>'
}
async function finishCup(q){
 if(visiting())return
 const entered=activeEntry
 const job={q,entered}
 submitted=job
 try{
    const result=online?await api('finish',{ticket:entered.ticket,skis:q.skis,keys:q.inputs,style:q.style})
                       :league.settle(profile,trailNo,q,entered.grid)
    receipt={...result,run:q,grid:entered.grid}
    savePass(result.profile)
 }catch(e){receipt={run:q,error:e.message}}
 finally{
   if(submitted===job)submitted=null
   if(mode==='result'&&finished===q&&!other)cupPanel(false,true,q)
 }
}
function cupPanel(paused,won,q){
 const el=$('rewards')
 el.replaceChildren()
 show('nextTrail',false)
 show('afterPass',!paused)
 if(paused||other)return
 if(q.liveRace){showLiveResults(q.liveRace);return}
 if(!won){el.textContent='未完赛，本场不扣积分和奖金。';return}
 if(visiting()){el.textContent='好友试玩 · 折算 '+timeText(league.result(q).ms)+'，仅计好友榜，不发雪季奖励。';return}
 if(receipt?.run!==q){el.textContent='正在核对完赛路线…';return}
 if(receipt.error){
   el.textContent='未收到结算结果。'
   const b=document.createElement('button');b.textContent='重试结算';b.onclick=()=>{b.disabled=true;finishCup(q)};el.append(b);return
 }
 const r=receipt
 const count=r.grid.filter(x=>!x.pace).length
 $('title').textContent='第 '+r.rank+' 名　·　'+(circuit!=='world'?'好友赛':count?'异步赛':'标准赛')
 $('summary').textContent='用时 '+timeText(r.raw)+'　·　动作 '+r.score+' 分　·　抵 '+r.credit/1000+' 秒'
 el.innerHTML='折算 '+timeText(r.ms)+'　·　+'+r.points+' 积分　·　+'+price(r.cash)+' 奖金'+
    (r.first?'<br>已盖章　'+trail.country+' · '+trail.name:'')+(r.opened.length?'<br>新解锁　'+r.opened.join(' · '):'')
 const standings=r.grid.slice()
 standings.splice(r.rank-1,0,{ms:r.ms,name:'我',me:true})
 const line=document.createElement('details')
 line.id='fieldList'
 const head=document.createElement('summary')
 head.textContent='本场排名　'+count+' 条对手记录 · '+(4-count)+' 条标准线'
 line.append(head)
 standings.forEach((r,i)=>{
   const row=document.createElement('div')
   if(r.me)row.className='me'
   const title=document.createElement('span'),time=document.createElement('span')
   title.textContent=(i+1)+'　'+r.name;time.textContent=timeText(r.ms)
   row.append(title,time);line.append(row)
 })
 if(!r.opened.length&&trailNo<trails.length-1&&!access(trailNo+1))el.innerHTML+='<br>还需 '+(trails[trailNo+1].need-profile.points)+' 积分前往下一站'
 el.append(line)
 show('nextTrail',trailNo<trails.length-1&&access(trailNo+1))
}

if(hosted||direct){
 $('audio').insertAdjacentHTML('beforebegin','<button id="friends">邀请好友</button>')
 $('friends').onclick=inviteRoom
 document.body.insertAdjacentHTML('beforeend','<dialog id="invite"><h2 id="roomName"></h2><p>2–5 人同场 · 分享链接，一起进入起点。所有人准备好后自动倒数，按冲线用时排名。</p>'+
 '<input aria-label="好友邀请链接" readonly id="roomURL"><small id="copied" role="status"></small>'+
 '<p id="roomTip"></p>'+
 '<div class="actions"><button id="copyRoom" class="sun">复制邀请链接</button><button id="roomDone">进入起点</button><button id="goWorld">返回公开赛</button></div></dialog>')
 $('roomURL').onclick=()=>$('roomURL').select()
 $('copyRoom').onclick=async()=>{
   try{
      await navigator.clipboard.writeText($('roomURL').value)
      $('copied').textContent='已复制，可以发给朋友了。'
   }catch{
      $('roomURL').select()
      $('copied').textContent='请长按或使用系统复制，发送选中的链接。'
   }
 }
 $('roomDone').onclick=()=>{$('invite').close();if(mode==='result')preview();enterGrid()}
 $('goWorld').onclick=()=>{setCircuit('world');$('invite').close();if(mode==='result')preview()}
}
function setCircuit(id){
 const url=new URL(location.href)
 if(direct){isCreator=id!=='world';url.hash=isCreator?'room='+id:'';try{sessionStorage.setItem('snow.host',id)}catch{}}
 else if(id==='world')url.searchParams.delete('cup')
 else url.searchParams.set('cup',id)
 history.replaceState(null,'',url)
 circuit=id
 refreshPass()
}
function inviteRoom(){
 if(!loaded||joining||submitted||mode!=='home'&&mode!=='result')return
 if(atlas.open)atlas.close()
 if(circuit==='world')setCircuit(direct?hexBytes(crypto.getRandomValues(new Uint8Array(32))):crypto.randomUUID().replaceAll('-','').slice(0,24))
 $('roomName').textContent='实时好友赛　·　'+circuit.slice(0,5)
 $('roomURL').value=joinLink()
 $('copied').textContent='同一链接、同一雪场。持链接的人都能加入。'
 $('invite').showModal()
 offerLobby()
}

const suits=[
 ['冰湖蓝',0x008aac,0x37374a,0x004661,0xf4f4e7],
 ['莓果红',0xdf385c,0xe9d5c4,0x942247,0xfff6eb],
 ['落日橙',0xff6825,0x263e51,0x303844,0xffb22e],
 ['冷杉绿',0x089f72,0x1d2b37,0xc9f2db,0xeee7c9],
 ['暮光紫',0x7851d8,0x302456,0xf392c6,0x26223d],
 ['柠檬黄',0xffd23c,0x194479,0x1b4a90,0x1d3351]
]
const mascots=['小狗','雪兔','棕熊','赤狐']
if(season8)mascots.push('熊猫','驯鹿')
const cuts=suits.map(s=>s[0])
let wardrobe=skis?7:0,showSuit=false,wardrobeYaw=0,manualSuit=false
const suitKey='snow.outfit.1'
try{
 const item=JSON.parse(localStorage.getItem(suitKey))
 if(item){manualSuit=item.custom!==false;wardrobe=league.look(item.style,skis);if(!params.has('board'))skis=!!item.skis}
}catch{}
function discardRider(actor){
 if(!actor)return
 actor.root.removeFromParent()
 actor.root.traverse(o=>{
   if(o.geometry&&!o.geometry.userData.coat&&![cube,tube,orb].includes(o.geometry))o.geometry.dispose()
 })
 actor.fabrics?.forEach(m=>m.dispose())
}
function wear(s,style){
 const idx=Number(s),code=league.look(style,s)
 if(rides[idx]?.style===code)return
 discardRider(rides[idx])
 rides[idx]=dog(s,false,code)
}
function saveSuit(){
 try{localStorage.setItem(suitKey,JSON.stringify({style:wardrobe,skis,...(season8?{custom:manualSuit}:{})}))}catch{}
}
function garmentName(style){return mascots[Math.floor(style/6)]+' · '+(season8?cuts[style%6]:suits[style%6][0])}
function tint(style){return '#'+suits[style%6][1].toString(16).padStart(6,'0')}
$('board').textContent='单板';$('ski').textContent='双板'
$('riders').insertAdjacentHTML('beforeend','<button id="locker" aria-expanded="false"></button>')
$('riders').insertAdjacentHTML('afterend','<div id="kitOptions" hidden><div id="models"></div><div id="suits"></div><button id="dressDone">完成换装　✓</button></div>')
if(season8){
 $('dressDone').insertAdjacentHTML('beforebegin','<div id="fitView"><button id="turnLeft" aria-label="向左转">↶</button><button id="fitZoom">查看全身</button><button id="turnRight" aria-label="向右转">↷</button></div>')
 $('fitZoom').onclick=()=>fitCamera(!showSuit)
 $('turnLeft').onclick=()=>wardrobeYaw-=Math.PI/3
 $('turnRight').onclick=()=>wardrobeYaw+=Math.PI/3
}
function fitCamera(full){
 showSuit=full
 if(season8)$('fitZoom').textContent=full?'近看表情':'查看全身'
}
const kitCSS=document.createElement('style')
kitCSS.textContent=`
#riders #locker{border-left:1px solid #ffffff32;margin-left:3px;color:#ffdd8d;padding-inline:12px}
#locker:before{content:"";background:var(--dye);width:13px;height:13px;border-radius:50%;margin-right:.5em;border:1px solid #ffffffac}
#kitOptions{width:max-content;max-width:92vw;padding:12px;border:1px solid #ffffff29;background:#102637ec;border-radius:16px;pointer-events:auto}
#models,#suits{display:flex;gap:7px;justify-content:space-between}
#models button,#dressDone{font-size:14px;padding:10px 13px}
#suits{margin:14px 3px}
#suits button{border:3px solid #12273a;width:34px;height:34px;padding:0;border-radius:50%;background:linear-gradient(135deg,var(--j) 0 68%,var(--t) 69%)}
#suits button[aria-pressed=true]{outline:2px solid #fff}
#models [aria-pressed=true],#dressDone{background:#ffcc55;color:#102637}
#dressDone{width:100%}
#hero.dressing #intro,#hero.dressing #eventTag,#hero.dressing .actions,#hero.dressing #passKey{display:none}
#hero.dressing h1{font-size:clamp(31px,4.6vw,60px)}
@media(max-height:520px){#hero.dressing h1,#hero.dressing .eyebrow{display:none}#kitOptions{padding:7px}#suits{margin:6px}}
@media(max-width:400px){#riders button,#riders #locker{font-size:13px;padding-inline:10px}#models button{padding:10px 11px}}
`
if(season8)kitCSS.textContent+=`
#models{display:grid;grid-template-columns:repeat(3,1fr)}
#models button{min-width:0;white-space:nowrap}
#kitOptions{width:min(322px,88vw)}
#suits{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:11px 0 9px;border-top:1px solid #ffffff26;padding-top:10px}
#suits button{border:1px solid #ffffff26;border-radius:10px;font-size:13px;min-width:0;width:auto;white-space:nowrap;gap:5px;display:flex;align-items:center;justify-content:center;background:#142e42;color:#ebf5fe}
#suits button:before{content:'';display:block;background:linear-gradient(145deg,var(--j) 0 63%,var(--t) 65%);border-radius:50%;width:14px;height:14px;box-shadow:inset 0 0 0 1px #ffffff60}
#suits button[aria-pressed=true]{outline:none;border-color:#ffcc55;color:#ffdc86;background:#344048}
#fitView{display:flex;gap:6px;margin:0 0 8px}
#fitView button{flex:1;padding:4px;font-size:20px}
#fitView #fitZoom{flex:3;font-size:13px}
@media(orientation:portrait) and (max-width:670px){
 #hero.dressing h1,#hero.dressing .eyebrow{display:none}
 #hero.dressing{left:50%;transform:translateX(-50%);bottom:max(2%,env(safe-area-inset-bottom))}
 #hero.dressing #riders{margin:0 0 8px}
 #kitOptions{padding:9px}
 #models button,#dressDone{padding:8px 6px}
}
@media(max-height:540px){
 #hero.dressing{top:53%;left:5%}
 #hero.dressing #riders{margin:0 0 4px}
 #kitOptions{padding:6px}#models button,#dressDone{padding:5px 7px}
 #suits{padding-top:5px;margin:6px 0;gap:4px}
 #suits button{height:28px}#fitView button{font-size:16px;padding:2px}
}
@media(max-width:350px){#suits button{font-size:12px;gap:2px}#riders button,#riders #locker{font-size:12px;padding-inline:6px}}
`
document.head.append(kitCSS)
function fitSuit(){
 $('locker').textContent=garmentName(wardrobe)+'  ›'
 $('locker').style.setProperty('--dye',tint(wardrobe))
 for(const [j,b] of [...$('models').children].entries())b.setAttribute('aria-pressed',String(j===Math.floor(wardrobe/6)))
 for(const [j,b] of [...$('suits').children].entries())b.setAttribute('aria-pressed',String(j===wardrobe%6))
}
function fitting(open){
 wardrobeYaw=0;fitCamera(false)
 $('hero').classList.toggle('dressing',open)
 $('locker').setAttribute('aria-expanded',String(open));show('kitOptions',open)
 if(season8)gallery(open,true)
}
for(const [j,name] of mascots.entries()){
 const b=document.createElement('button');b.textContent=name
 b.onclick=()=>{wardrobe=6*j+(season8&&!manualSuit?[0,1,5,2,4,3][j]:wardrobe%6);wardrobeYaw=0;fitCamera(false);fitSuit();saveSuit();if(season8)gallery(true,true);preview()}
 $('models').append(b)
}
for(const [j,[name,c,,t]] of suits.entries()){
 const b=document.createElement('button');b.title=name;b.setAttribute('aria-label',name)
 b.style.cssText='--j:'+tint(j)+';--t:#'+t.toString(16).padStart(6,'0')
 if(season8){b.textContent=cuts[j];b.title=name+'雪服';b.setAttribute('aria-label',b.title)}
 b.onclick=()=>{manualSuit=true;wardrobe=wardrobe-wardrobe%6+j;fitCamera(true);fitSuit();saveSuit();if(season8)gallery(true,false);preview()}
 $('suits').append(b)
}
$('locker').onclick=()=>fitting($('kitOptions').hidden)
$('dressDone').onclick=()=>fitting(false)
for(const el of ['board','ski'])$(el).addEventListener('click',saveSuit)
fitSuit()

// The board uses one image atlas. The outfit, turn and zoom controls still
// operate on the same WebGL actor used by the race, ghost and room clients.
const atlasFrames=[
 // top, height, face centre x/y, face crop (px in the source contact sheet)
 [0,497,255,84,193],[0,497,760,93,151],[0,497,1280,71,149],
 [498,526,209,564,145],[498,526,741,566,144],[498,526,1280,565,139]
]
const plate=document.createElement('style')
plate.textContent=`
#menu{
 --cast-image:url("snow.d8fb83f49017.webp");
 --sun:#ffcb50;--castInk:#122438;--frozen:#eef3fa;
}
#modelCredit{
 position:absolute;right:max(4.5%,env(safe-area-inset-right));bottom:calc(max(4%,env(safe-area-inset-bottom)) + 27px);
 background:#0d253cdb;color:#f4f9ff;font-weight:600;font-size:clamp(12px,1vw,15px);
 border-radius:7px;padding:5px 9px;line-height:1.3;pointer-events:none
}
#menu.teaching #modelCredit,#menu.inLocker #modelCredit{display:none}
@media(max-height:525px){#modelCredit{bottom:max(4%,env(safe-area-inset-bottom))}}
@media(max-width:670px) and (orientation:portrait){
 #modelCredit{bottom:max(1%,env(safe-area-inset-bottom))}
 #menu:not(.teaching) #hero:not(.dressing){bottom:calc(max(1%,env(safe-area-inset-bottom)) + 32px)}
}
#castStage{position:absolute;inset:0;isolation:isolate;overflow:hidden;
 background:linear-gradient(135deg,#d1e0ec 25%,#f9fafc 59%,#e9eff5);
 color:var(--castInk)}
#castStage:before{content:"";position:absolute;inset:0;
 background:linear-gradient(138deg,#1d435e,#10253c 47%,#0d1f33);
 clip-path:polygon(0 0,47% 0,37% 100%,0 100%)}
#castStage:after{content:"";position:absolute;inset:0;pointer-events:none;
 background:var(--sun);clip-path:polygon(45.2% 0,46.4% 0,43% 34%,41.8% 34%)}
#castPrint{position:absolute;left:70.4%;top:50%;transform:translate(-50%,-50%);
 width:min(85vh,56vw);background-image:var(--cast-image);background-size:300% auto;
 background-repeat:no-repeat;mix-blend-mode:multiply;filter:brightness(1.122);
 mask-image:linear-gradient(90deg,transparent,#000 6% 94%,transparent)}
#castLabel{position:absolute;right:4.5%;bottom:5%;letter-spacing:.15em;font-size:12px;
 display:flex;align-items:center;gap:9px;color:#41596f}
#castLabel:before{content:'';background:currentColor;width:32px;height:1px}
#menu.inLocker .bottom,#menu.inLocker header .actions,
#hero.dressing #riders #locker,#hero.dressing .eyebrow,#hero.dressing h1{display:none}
#castHeader{display:flex;align-items:flex-end;justify-content:space-between}
#castTitle{font-size:clamp(32px,5vh,58px);font-weight:900;line-height:1.2;letter-spacing:.04em;transform:skew(-7deg)}
#castCount{font-size:11px;color:var(--sun);letter-spacing:.16em;font-variant-numeric:tabular-nums;margin-bottom:3px}
#castToggle{background:#e7f4ff11;border:1px solid #d1edff49;color:#fff;font-size:14px;padding:9px 14px;gap:8px}
#castToggle svg{width:17px;height:17px}
#menu.inLocker #hero{width:min(34vw,428px);left:5.3%;top:52%;bottom:auto;transform:translateY(-50%)}
#menu.inLocker #riders{margin:.9em 0;display:flex;width:100%}
#menu.inLocker #riders button{flex:1}
#menu.inLocker #kitOptions{width:100%;max-width:none;border:0;padding:0;box-shadow:none;background:none}
#menu.inLocker #models button{display:flex;gap:6px;border-radius:11px;overflow:hidden;
 padding:5px;justify-content:start;min-height:49px;font-size:14px;background:#ffffff12}
#menu.inLocker #models button:hover{background:#ffffff25}
#menu.inLocker #models [aria-pressed=true],#menu.inLocker #models [aria-pressed=true]:hover{
 color:#15263a;background:var(--sun)}
.crest{display:block;width:clamp(36px,3.3vw,49px);aspect-ratio:1;
 background-image:var(--cast-image);background-repeat:no-repeat;flex-shrink:0;border-radius:8px}
#menu.inLocker #suits{gap:7px;padding-top:14px;margin:14px 0}
#menu.inLocker #suits button{border:none;min-height:37px;border-radius:9px;background:#ffffff10}
#menu.inLocker #suits button[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px var(--sun);background:#ffcb501c}
#menu.inLocker #dressDone{font-size:16px;font-weight:800;padding:13px}
#menu.inLocker #fitView button{background:#122739bf}
#menu.inLocker #fitView{margin-bottom:12px}
#menu.inLocker:not(.concept) #kitOptions{background:#10273bd9;padding:11px;border-radius:14px}
#menu.concept #fitView{display:none}
#menu.concept #hero #suits:before{content:"雪服试穿";font-size:12px;letter-spacing:.11em;grid-column:1/-1;color:#c7d7e7;margin-bottom:2px}
@media (max-width:880px) and (orientation:landscape){
 #menu.inLocker #hero{left:3.7%;width:min(35.4vw,322px)}
 #menu.inLocker #models button{font-size:12px;gap:4px;min-height:38px}
 .crest{width:29px}
 #menu.inLocker #suits button{font-size:12px;gap:3px}
 #menu.inLocker #suits button:before{width:10px;height:10px}
}
@media (max-height:655px) and (orientation:landscape){
 #menu.inLocker header{display:none}
 #menu.inLocker #hero{top:50%;width:min(34.5vw,355px)}
 #menu.inLocker #hero{left:3.8%}
 #castCount,#menu.concept #hero #suits:before{display:none}
 #castTitle{font-size:26px}
 #menu.inLocker #riders{margin:6px 0}
 #menu.inLocker #models button{min-height:34px;padding:3px}
 .crest{width:30px}#castToggle{font-size:12px;padding:7px}
 #menu.inLocker #suits{margin:7px 0;padding-top:7px}
 #menu.inLocker #suits button{min-height:28px}
 #menu.inLocker #dressDone{padding:7px;font-size:14px}
 #menu.inLocker #fitView{margin-bottom:6px}
 #menu.inLocker:not(.concept) #kitOptions{padding:6px}
}
@media (orientation:portrait){
 #castStage{background:radial-gradient(ellipse at 50% 25%,#fff,#dbe8f4 68%)}
 #castStage:before,#castStage:after,#menu.inLocker header{display:none}
 #castLabel{top:max(15px,env(safe-area-inset-top));bottom:auto;right:5%;font-size:11px}
 #castLabel:before{width:19px}
 #castPrint{left:50%;top:50%;width:min(95vw,var(--room));}
 #menu.inLocker #hero{width:100%;max-width:none;left:0;top:auto;bottom:0;transform:none;
  padding:14px max(5%,calc(50vw - 240px)) max(15px,env(safe-area-inset-bottom));
  border-radius:24px 24px 0 0;background:linear-gradient(132deg,#244762,#11263c 70%);box-shadow:0 -8px 30px #243c511f}
 #menu.inLocker #models{grid-template-columns:repeat(6,1fr);gap:5px}
 #menu.inLocker #models button{flex-direction:column;font-size:11px;gap:3px;padding:4px 1px 6px;min-height:0}
 .crest{width:min(9.6vw,5.4vh,50px)}
 #castHeader{align-items:center}#castTitle{font-size:25px}
 #castCount{display:none}
 #menu.inLocker #riders{margin:9px 0}
 #menu.inLocker #riders button{padding:6px}
 #menu.inLocker #suits{margin:9px 0;padding:0;border:0}
 #menu.inLocker #suits button{min-height:30px;height:32px}
 #menu.inLocker #dressDone{padding:9px}
 #menu.inLocker #fitView{margin:0 0 7px}
 #menu.inLocker:not(.concept) #kitOptions{padding:0;background:none}
 #menu.concept #hero #suits:before{display:none}
}
@media (max-height:700px) and (orientation:portrait){
 #menu.inLocker #hero{padding:9px 4% max(9px,env(safe-area-inset-bottom))}
 #menu.inLocker #riders{margin:6px 0}
 #menu.inLocker #suits{margin:7px 0;gap:4px}
 #menu.inLocker #suits button{min-height:26px;height:26px}
 #castToggle{padding:6px 10px}#castTitle{font-size:21px}
 #menu.inLocker #fitView button{padding:1px}
}
`
document.head.append(plate)
$('menu').insertAdjacentHTML('beforeend','<small id="modelCredit">部分角色模型由 AI 生成</small>')
$('menu').insertAdjacentHTML('afterbegin','<div id="castStage" hidden><div id="castPrint" role="img"></div><div id="castLabel">角色原画</div></div>')
$('riders').insertAdjacentHTML('beforebegin',`<div id="castHeader" hidden><div><div id="castCount"></div><div id="castTitle" aria-live="polite"></div></div>
<button id="castToggle"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M10 1 18 5.5V15L10 19 2 15V5.5ZM2 5.5 10 10l8-4.5M10 10v9"/></svg><span></span></button></div>`)
for(const [j,b] of [...$('models').children].entries()){
 const [,,x,y,size]=atlasFrames[j],tile=document.createElement('span')
 tile.className='crest'
 tile.style.backgroundSize=153600/size+'% auto'
 tile.style.backgroundPosition=100*(x-size*.5)/(1536-size)+'% '+100*Math.max(0,y-size*.5)/(1024-size)+'%'
 b.prepend(tile)
}
function sizePrint(){
 if($('castStage').hidden)return
 const mobile=innerHeight>=innerWidth,free=$('hero').getBoundingClientRect().top
 $('castPrint').style.setProperty('--room',Math.max(0,free-46)+'px')
 $('castPrint').style.top=mobile?(free+26)/2+'px':''
}
function gallery(open,artwork){
 const art=open&&artwork
 $('menu').classList.toggle('inLocker',open)
 $('menu').classList.toggle('concept',art)
 $('castHeader').hidden=!open
 $('castStage').hidden=!art
 if(!open)return
 const i=Math.floor(wardrobe/6)
 const [y,height]=atlasFrames[i]
 $('castCount').textContent='选手  0'+(i+1)+'  /  06'
 $('castTitle').textContent=mascots[i]
 $('castToggle').querySelector('span').textContent=art?'3D 试穿':'角色原画'
 const portrait=$('castPrint')
 portrait.setAttribute('aria-label',mascots[i]+' · '+cuts[[0,1,5,2,4,3][i]]+'原画')
 portrait.style.aspectRatio='512 / '+height
 portrait.style.backgroundPosition=(i%3)*50+'% '+(y?100:0)+'%'
 sizePrint()
}
$('castToggle').onclick=()=>{
 const to3d=!$('castStage').hidden
 if(to3d){wardrobeYaw=0;fitCamera(true)}
 gallery(true,!to3d)
 draw(0,true)
}
addEventListener('resize',sizePrint)

// A lesson is a private simulation on the current slope, never a race.
let trickLesson=null,lessonReturn=null
const buttonForSkill=bit=>document.querySelector('#passBody [data-skill="'+bit+'"]')
const trickBook=[
 // name, jump/hold mask, flip edge, desktop and touch instructions, required skill
 ['飞箭腾跃',0,0,'轻点空格，起跳后放开。','轻点「跳」，起跳后放开。'],
 ['弓身抓板',8,0,'按住空格抓板，到最高点松开。','按住「跳」抓板，到最高点松开。'],
 ['旋风转体',32,0,'点空格，腾空后按 A 或 D，转半圈前松开。','点「跳」，腾空后按左或右，转半圈前松开。'],
 ['侧倾抓板',40,0,'按住空格，腾空后按 A 或 D，到最高点一起松开。','按住「跳」，腾空后按左或右，到最高点一起松开。'],
 ['流星前翻',0,64,'点空格起跳，立刻按 W 前翻。','从「跳」键快速上划，松手前翻。'],
 ['新月后翻',0,128,'点空格起跳，立刻按 S 后翻。','从「跳」键快速下划，松手后翻。'],
 ['螺旋空翻',32,64,'点空格，立刻按 W 或 S，同时按 A 或 D，到最高点松开。','从「跳」键快速上划或下划，同时按左或右，到最高点松开。'],
 ['空中抓板',8,0,'按住空格起跳，到最高点松开。','按住「跳」起跳，到最高点松开。'],
 ['转体抓板',40,0,'按住空格，腾空后按 A 或 D，到最高点一起松开。','按住「跳」，腾空后按左或右，到最高点一起松开。'],
 ['前空翻',0,64,'点空格起跳，立刻点 W。','从「跳」键快速上划后松手。'],
 ['后空翻',0,128,'点空格起跳，立刻点 S。','从「跳」键快速下划后松手。'],
 ['飞燕展臂',4,0,'点空格放开，腾空后按住 ↓ 展臂，落地前放开。','点「跳」放开，腾空后按住「刹」展臂，落地前放开。',1],
 ['扭身抓板',12,0,'按住空格，腾空后同时按住 ↓，落地前放开。','按住「跳」，腾空后同时按住「刹」，落地前放开。',2]
]
const trickCSS=document.createElement('style')
trickCSS.textContent=`
#tricks{color:#a9f6ed;font-weight:700;padding:.93em 1.1em;background:#0a3946e6}
#menu.teaching header .actions,#menu.teaching .bottom,#menu.teaching #hero>:not(#lesson){display:none!important}
#lesson{width:min(376px,84vw);text-shadow:0 2px 10px #061b32}
#lesson h2{font-size:clamp(32px,4.2vw,61px);line-height:1.22;font-weight:900;transform:skewX(-8deg);letter-spacing:-.03em;margin:9px 0}
#lesson nav{display:flex;gap:6px}
#lesson nav button{font-size:14px;padding:9px 14px;color:#e3fafa}
#lesson nav button[aria-pressed=true]{background:#dcfafa;color:#0d3543}
#moveMeta{color:#ffdb82;font-weight:750;font-size:13px;margin-top:18px}
#lesson p{font-size:17px;line-height:1.65;font-weight:620;min-height:5em}
#lessonLead{color:#86f4e1;display:block}
#phase{color:#ffdb82;letter-spacing:.06em;margin:10px 0 16px;font-size:14px;font-weight:700}
#lesson .actions{gap:7px}
#lesson .actions button{font-size:15px;padding:12px 16px}
@media(max-width:720px),(max-height:560px){
 #hero #tricks,#hero #how{font-size:14px;padding:.88em .75em}
 #hero #begin{min-width:7.25em;padding-inline:.94em}
 #lesson p{font-size:15px}#lesson .actions button{padding:11px 13px;font-size:14px}
 #lesson h2{font-size:31px;margin:5px 0}#moveMeta{margin-top:11px}
 #phase{margin:5px 0 11px}
}
@media(max-width:381px){
 #hero #tricks,#hero #how{font-size:13px;padding:.84em .65em}
 #hero #begin{min-width:6.6em;font-size:14px}
}
@media(max-width:344px){
 #hero #tricks,#hero #how{padding-inline:.49em;font-size:12px}
 #hero #begin{min-width:6em}
}
@media(max-height:560px) and (orientation:landscape){
 #menu.teaching header{display:none}#lesson{width:min(340px,46vw)}#lesson p{font-size:14px}
 #lesson nav button{padding:7px 11px}#lesson .actions button{padding:9px 11px;font-size:13px}
}
`
document.head.append(trickCSS)
if(season8)for(const move of league.combos){
 trickBook.push([move.name,move.hold,move.flip,move.keys+'到最高点松手。',move.touch+'到最高点松手。',move.bit])
}
$('how').insertAdjacentHTML('beforebegin','<button id="tricks">动作教学</button>')
hero.insertAdjacentHTML('beforeend',`<div id="lesson" hidden>
 <nav aria-label="动作分类"><button>加速连招</button><button>基础</button><button>雪票</button></nav>
 <div id="moveMeta"></div><h2 id="moveTitle"></h2>
 <p><b id="lessonLead"></b><span id="moveSteps"></span></p>
 <div id="phase"></div>
 <div class="actions"><button id="prevMove">← 上一个</button><button id="nextMove" class="sun">下一个 →</button><button id="closeLesson">返回</button></div>
</div>`)
const groups=[0,7,11]
const tabs=[...$('lesson').querySelectorAll('nav button')]
tabs.forEach((b,i)=>b.onclick=()=>openLesson(groups[i]))
$('prevMove').onclick=()=>openLesson(trickLesson.index-1)
$('nextMove').onclick=()=>openLesson(trickLesson.index+1)
$('tricks').onclick=()=>openLesson(0)
$('closeLesson').onclick=closeLesson
function closeLesson(){
 trickLesson=null
 $('menu').classList.remove('teaching')
 show('lesson',false)
 preview()
 if(lessonReturn){const back=lessonReturn;lessonReturn=null;back();return}
 $('tricks').focus({preventScroll:true})
}
function openLesson(index){
 const n=trickBook.length
 index=(index+n)%n
 const [name,hold,flip,desktop,mobile,bit]=trickBook[index]
 const group=index<7?0:index<11?1:2
 const boost=group===0||bit>=32
 const locked=bit&&!(league.kit(profile)&bit)
 const label=locked?league.skills.find(x=>x.bit===bit).need+' 积分解锁　·　当前 '+profile.points:bit?'已解锁':'初始可用'
 $('menu').classList.add('teaching');show('lesson',true)
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)))
 $('moveMeta').textContent=(index-groups[group]+1)+' / '+((groups[group+1]||n)-groups[group])+'　·　'+label
 $('moveTitle').textContent=name
 $('lessonLead').textContent=boost?(pad?'按「加速」0.6 秒，蓄满马上松开。':'按住 ↑ 0.6 秒，蓄满马上松开。'):''
 $('moveSteps').textContent=pad?mobile:desktop
 trickLesson={index,hold,flip,boost,locked}
 restartLesson()
}
function restartLesson(){
 p=new Journey(contacts,skis,()=>{},season8?league.kit({points:Infinity}):3)
 if(trail.lessonStart){
   const s=trail.lessonStart,x=road(s)
   Object.assign(p,{s,x,y:snow(s,x),pitch:Math.atan(gs(s,x)),roll:Math.atan(gx(s,x)),v:11.6})
 }
 p.replaying=true
 trickLesson.acc=0
}
function stepLesson(h){
 const d=trickLesson
 d.acc+=h*(p.air?.36:.84)
 while(d.acc>=dt){
    const i=p.frames-96
    const {hold,flip}=d
    const keys=i<0?(d.boost&&i< -8?1024:0):
       (i===0?8:0)|(i<50?hold&8:0)|(i>=2&&i<(hold&8?43:52)?hold&36:0)|(i===10?flip:0)
    p.advance(keys)
    d.acc-=dt
    if(p.frames>302||p.status!=='go'){restartLesson();break}
 }
 const cue=p.peaks.length?(d.locked?'预览落地':'平稳落地')+'　+'+p.score:
    p.air?(p.air>p.flightT*.52?'松手，准备落地':trickBook[d.index][0]):
    p.grace?'蓄满，起跳':d.boost?'压低身体加速':'准备起跳'
 $('phase').textContent='慢动作演示　·　'+cue
}

// The public worker relays four snapshots/s. The portable build connects
// directly to the room host. Both use the same clock and rider poses.
let raceSolo=false,live=null,readyPlayer=false
const realTime=()=>performance.timeOrigin+performance.now()
const liveRunning=()=>!!live&&live.phase==='run'&&mode==='run'
const joinLink=()=>direct?location.origin+location.pathname+(trailNo?'?trail='+trailNo:'')+'#room='+circuit:location.origin+location.pathname+'?cup='+circuit+(trailNo?'&trail='+trailNo:'')
const riderName=m=>mascots[Math.floor(m.style/6)]+' '+String(m.id).padStart(2,'0')
const validMember=m=>m&&Number.isSafeInteger(m.id)&&m.id>0&&Number.isInteger(m.style)&&m.style>=0&&m.style<mascots.length*suits.length&&typeof m.skis==='boolean'
const trackFields=['s','x','v','vx','air','altitude','heading','pitch','roll','lean','flip','rotation','stance','crouch','hand','knee','grab','slide','stun','slam','poseId','poseLevel','balance','push']
function livePacket(p){p.altitude=Math.max(0,p.y-snow(p.s,p.x));return trackFields.map(k=>Math.round((p[k]||0)*1000)/1000)}
const liveCSS=document.createElement('style')
liveCSS.textContent=`
#gridRoom h2{font-size:23px;margin:0 0 6px}#gridRoom p,#invite p{font-size:14px}
#gridList{display:grid;gap:6px;margin:12px 0}
#gridList>div,.lineup{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:11px;background:#25425b;font-size:14px}
#gridList i,.lineup i{width:15px;height:15px;border:2px solid #fff9;border-radius:50%}
#gridList span,.lineup span{margin-left:auto;font-size:13px}
#gridList b{font-size:13px;color:#ffd16c}
#gridRoom .actions,#invite .actions{flex-wrap:wrap;gap:7px}
#gridRoom button,#invite button{font-size:14px;padding:12px 14px}
#gridRoom small{color:#ffda82;font-size:14px}#gridRoom .go{color:#9bfce0}
#raceStart{pointer-events:none;position:absolute;left:50%;top:24%;transform:translate(-50%,-50%);font-size:clamp(58px,10vw,115px);text-shadow:0 4px 24px #0525398f;-webkit-text-stroke:1px #33455a40;line-height:1;color:#ffdb7a;text-align:center;white-space:nowrap}
#raceStart small{font-size:14px;display:block;background:#0e263cc7;color:white;border-radius:20px;padding:8px 18px;margin-bottom:8px}
.packName{position:absolute;transform:translate(-50%,-100%);color:white;background:#081e32df;border-radius:7px;border-left:5px solid var(--dye);font-size:12px;line-height:1.2;padding:5px 8px;white-space:nowrap}
#packStatus{position:absolute;right:3%;top:calc(3% + 58px);font-size:12px;text-align:right}
#packStatus div{background:#0b233bd9;border-right:4px solid var(--dye);margin:3px 0;padding:5px 8px;border-radius:6px}
#packStatus .mine{color:#ffdc78}
#packStatus .off{opacity:.72}
.lineup{padding:7px 10px;margin-top:4px;color:white}
#copyGrid,#gridHome{padding:10px}
@media(max-width:570px){#gridRoom{padding:17px}#gridList>div{padding:9px;font-size:13px;gap:6px}
#packStatus{top:calc(3% + 48px);font-size:11px}#packStatus div{padding:4px 5px}
.packName{font-size:11px;padding:4px 5px}#raceStart{top:29%}#clockRace.live{max-width:58vw;font-size:11px;padding:7px 8px}}
`
document.head.append(liveCSS)
$('hud').insertAdjacentHTML('beforeend','<div id="packStatus" hidden></div><div id="raceStart" hidden></div>')
document.body.insertAdjacentHTML('beforeend','<dialog id="gridRoom"><h2 id="gridTitle"></h2><small id="gridHint"></small><div id="gridList"></div><p id="gridMsg"></p><div class="actions"><button id="readyBtn" class="sun">准备</button><button id="copyGrid">复制邀请</button><button id="gridHome">退出起点</button></div><input id="gridLink" hidden readonly style="width:100%;user-select:text;font-size:16px;margin-top:9px"></dialog>'+
 '<dialog id="retire"><h2>退出这场比赛？</h2><p>同场比赛会继续计时。中途退出不会扣积分。</p><div class="actions"><button id="keepGoing" class="sun">继续滑行</button><button id="quitNow">退出本场</button></div></dialog>')
$('keepGoing').onclick=()=>$('retire').close()
$('quitNow').onclick=()=>{$('retire').close();leaveRace();preview()}
function askRetire(){
 $('retire').querySelector('p').textContent=direct&&live?.host?'你是房主。退出会结束所有人的比赛，队友将无法结算。':'同场比赛会继续计时。中途退出不会扣积分。'
 if(!$('retire').open)$('retire').showModal()
}
if(hosted||direct){
 $('roomDone').className='sun';$('copyRoom').className=''
 $('goWorld').textContent=direct?'返回单人':'返回公开赛'
 $('goWorld').insertAdjacentHTML('beforebegin','<button id="soloMode">'+(direct?'单人练习':'异步追影')+'</button>')
 $('soloMode').onclick=()=>{$('invite').close();raceSolo=true;start()}
 $('gridRoom').oncancel=e=>{e.preventDefault();$('gridHome').click()}
 $('gridHome').onclick=()=>{leaveRace();$('gridRoom').close();preview()}
 $('copyGrid').onclick=async()=>{
   try{await navigator.clipboard.writeText(joinLink());$('copyGrid').textContent='已复制'}
   catch{$('gridLink').value=joinLink();show('gridLink',true);$('gridLink').select()}
 }
 $('readyBtn').onclick=()=>{
   if(!live||live.phase!=='lobby')return
   setupAudio();readyPlayer=!readyPlayer
   $('readyBtn').textContent=readyPlayer?'取消准备':'准备'
   live.next=0;syncGrid(live)
 }
}
function offerLobby(){
 fitting(false)
 $('roomTip').textContent=direct?'房主需保持页面打开。试玩通过 EMQX 公共测试服务转发加密的房间和滑行数据，仅限好友。雪票保存在本机。':'动作抵时计入异步榜。实时赛看谁先到终点，完赛才有积分和奖金。'
 $('roomName').textContent=trail.name+'　·　好友赛 '+circuit.slice(0,5)
 $('roomDone').textContent=direct&&isCreator?'主持比赛':'进入起点'
 $('roomDone').disabled=false
}
function enterGrid(){
 if(live)leaveRace()
 const a=live={slot:crypto.randomUUID(),phase:'lobby',members:[],rivals:[],offset:0,rtt:Infinity,next:0,seen:realTime(),seq:-1}
 readyPlayer=false
 $('gridList').replaceChildren();show('gridLink',false);$('copyGrid').textContent='复制邀请'
 $('gridTitle').textContent=trail.name+'　·　'+circuit.slice(0,5)
 $('gridHint').textContent=direct&&!isCreator?'正在等待房主进入起点…':'正在连接起点…'
 $('gridMsg').textContent='同一个房间最多 5 人。可以先复制邀请。'
 $('readyBtn').disabled=true;$('readyBtn').textContent='准备'
 $('gridRoom').showModal()
 if(direct)openPeer(a).catch(()=>statusFail(a,'无法连接，请检查网络'))
 else{syncGrid(a);a.timer=setInterval(()=>syncGrid(a),180)}
}
function statusFail(a,msg){
 if(live!==a)return
 $('gridHint').textContent=msg
 $('gridMsg').textContent='可退出后再进，或返回山顶重新选择。'
 $('readyBtn').disabled=true
}
async function syncGrid(a){
 if(live!==a||a.phase!=='lobby'||a.pending||a.next>realTime())return
 if(direct&&!a.send)return
 a.pending=true
 const sent=realTime(),ready=readyPlayer
 try{
    const msg={skis,style:wardrobe,ready,slot:a.slot}
    const data=direct?await a.send('lobby',msg):await api('liveLobby',msg)
    if(a!==live||a.phase!=='lobby')return
    const now=realTime(),rtt=now-sent
    if(rtt<a.rtt){a.offset=data.now-(sent+now)/2;a.rtt=rtt}
    a.seen=now;a.next=ready!==readyPlayer?0:now+(direct?740:730)
    if(!Array.isArray(data.members)||!data.members.every(validMember)||data.members.length>5)throw Error('名单无效')
    if(direct)number=data.me
    a.members=data.members
    a.heat=data.heat
    paintLobby(a)
    if(data.start&&Number.isSafeInteger(data.start)&&a.members.length>=2){
       const me=a.members.find(m=>m.id===number)
       if(!me||!a.members.every(m=>Number.isFinite(m.lane)&&Math.abs(m.lane)<=4.5))throw Error('起点无效')
       clearInterval(a.timer)
       a.start=data.start-a.offset
       $('gridRoom').close()
       a.phase='run'
       activeEntry={live:true,kit:me.kit,ready:true,lane:me.lane}
       receipt=null;start()
    }
 }catch(e){
    statusFail(a,e.status===400||direct?e.message:'连接中断，正在重连…')
    a.next=realTime()+1700
 }finally{a.pending=false}
}
function paintLobby(a){
 const n=a.members.length,waiting=a.members.filter(x=>!x.ready).length
 $('gridHint').textContent=n+' / 5 人　'+(n<2?'等一位朋友加入':waiting?'还有 '+waiting+' 人未准备':'即将出发')
 $('gridMsg').textContent=direct?(a.host?'你是房主，等所有人完赛后再退出。':'房主离开会结束本场，请保持页面打开。'):'全员准备后自动发车。中途无法暂停，掉崖或失温会退出本场。'
 $('readyBtn').disabled=false
 $('gridList').innerHTML=a.members.map(m=>'<div><i style="background:'+tint(m.style)+'"></i>'+riderName(m)+(m.id===number?'<b>我</b>':'')+' · '+(m.skis?'双板':'单板')+'<span class="'+(m.ready?'go':'')+'">'+(m.ready?'已准备':'等待中')+'</span></div>').join('')
}
function leaveRace(){
 const a=live
 if(!a)return
 live=null;clearInterval(a.timer);hidePack(a)
 if(direct){closePeer(a);return}
 const action=a.phase==='lobby'?'liveLobby':'liveQuit'
 if(a.phase!=='done'&&!a.finishing)api(action,{slot:a.slot,heat:a.heat,skis,ready:false,leave:true}).catch(()=>{})
}
function clearLiveView(){
 if(live)leaveRace()
 $('again').disabled=false
 $('pauseBtn').textContent='Ⅱ 暂停'
 $('clockRace').classList.remove('live')
 show('raceStart',false);show('packStatus',false)
 if($('retire').open)$('retire').close()
}
function stageStart(){
 const a=live
 startingLane(p,activeEntry.lane)
 a.rivals=a.members.filter(m=>m.id!==number).map(m=>{
    const actor=dog(m.skis,false,m.style),tag=document.createElement('div')
    tag.className='packName';tag.style.setProperty('--dye',tint(m.style))
    $('hud').append(tag)
    const state=startingLane(new Journey(contacts,m.skis,undefined,m.kit),m.lane)
    return {m,state,actor,tag,status:'go',tick:-1}
 })
 $('clockRace').classList.add('live')
 $('pauseBtn').textContent='退赛'
 $('hud').insertAdjacentHTML('beforeend','<div id="myLane" class="packName" style="color:#142336;background:#ffcf63;--dye:#ffcf63">我</div>')
 show('packStatus',true)
 a.timer=setInterval(()=>relay(a),season8&&direct?90:direct?240:255)
 a.flying=0;a.lastBoard=0;a.seen=realTime()
}
function hidePack(a){
 for(const r of a.rivals){discardRider(r.actor);r.tag.remove()}
 $('myLane')?.remove()
 a.rivals=[];show('packStatus',false);show('raceStart',false)
 if($('retire').open)$('retire').close()
}
function liveDelta(){
 const t=(realTime()-live.start)*.001
 // Use the agreed start clock even if one device draws fewer frames.
 return clamp(t-p.frames*dt,0,.38)
}
function acceptUpdates(a,rows){
 if(!Array.isArray(rows)||rows.length>5)return
 a.seen=realTime()
 for(const row of rows){
   const r=a.rivals.find(v=>v.m.id===row.id)
   if(!r||row.tick<r.tick||r.status!=='go')continue
   if(row.status==='out'||row.status==='win')r.status=row.status
   if(!Number.isInteger(row.tick)||row.tick<=r.tick||!Array.isArray(row.packet)||row.packet.length!==trackFields.length||!row.packet.every(n=>Number.isFinite(n)&&abs(n)<20000))continue
   r.tick=row.tick;r.data=row.packet
 }
}
async function relay(a){
 if(a!==live||a.phase!=='run'||!p.frames||a.flying>=3)return
 a.flying++
 try{
    const msg={slot:a.slot,heat:a.heat,tick:p.frames,packet:livePacket(p)}
    const res=direct?await a.send('pulse',msg):await api('pulse',msg)
    if(a!==live||a.phase!=='run')return
    acceptUpdates(a,res.updates)
    if(res.updates?.find(m=>m.id===number)?.status==='out'){
      leaveRace();preview();$('best').textContent='本场连接超时，已返回山顶。'
    }
 }catch{}finally{a.flying--}
}
function drawPack(q,h){
 if(!liveRunning())return
 const a=live,remain=a.start-realTime()
 show('raceStart',remain> -760)
 if(remain> -760){
    const count=remain>0?Math.ceil(remain/1000):'出发'
    if($('raceStart').dataset.count!==String(count)){
       $('raceStart').dataset.count=count
       $('raceStart').innerHTML='<small>'+trail.name+'　/　'+a.members.length+' 人同场</small>'+count
    }
 }
 camera.updateMatrixWorld()
 const mine=$('myLane')
 mine.hidden=q.s>20||season8&&helmetActive()
 const labels=[]
 function labelPoint(rider,actor,height){
    if(!season8||!actor.head)return V(rider.x,rider.y+height,-rider.s).project(camera)
    const location=actor.head.getWorldPosition(V())
    const species=Math.floor(actor.style/6)
    location.y+=([.54,1.01,.63,.73,.65,.86][species]||.68)
    location.y=Math.max(location.y,rider.y+1.72)
    return location.project(camera)
 }
 function floatLabel(el,pos){
    const x=(pos.x+1)*innerWidth/2
    let y=(1-pos.y)*innerHeight/2
    if(x>innerWidth-130&&y<(90+30*a.members.length))return false
    while(labels.some(v=>abs(x-v.x)<68&&abs(y-v.y)<24))y-=24
    if(y<28)return false
    labels.push({x,y});el.style.left=x+'px';el.style.top=y+'px'
    return true
 }
 if(!mine.hidden)mine.hidden=!floatLabel(mine,labelPoint(q,rides[Number(q.skis)],2.15))
 for(const r of a.rivals){
   const t=r.state,lag=q.t-r.tick*dt
   r.tag.hidden=true
   r.actor.root.visible=false
   if(r.status!=='go'||lag>3.8)continue
   if(r.data){
     const k=clamp(lag,0,.92),f=1-Math.exp(-Math.max(h,.005)*14)
     for(let j=2;j<trackFields.length;j++)t[trackFields[j]]=r.data[j]
     t.s=mix(t.s,r.data[0]+t.v*k,f)+Math.min(h,.06)*t.v*(lag<.92?1-f:0)
     t.x=mix(t.x,r.data[1]+t.vx*Math.min(k,.35),f)
   }else if(q.t>0){t.s=q.s;t.v=q.v}
   const dist=t.s-q.s
   if(dist<(season8?-10:-4.5)||dist>116||(!season8&&hypot(t.x-q.x,dist)<.82))continue
   t.y=snow(t.s,t.x)+(t.air?clamp(t.altitude||0,0,32):0)
   t.t=q.t
   if(season8)etch(t,r.m.id)
   r.actor.root.visible=true
   r.actor(t,q.t,false)
   const pos=labelPoint(t,r.actor,2.1)
   if(abs(pos.x)>.92||abs(pos.y)>.95||pos.z>=1)continue
   if(!floatLabel(r.tag,pos))continue
   r.tag.textContent=innerWidth<525&&a.members.length>3?String(r.m.id):riderName(r.m)
   r.tag.hidden=false
 }
}
function packHud(q){
 const a=live,now=realTime()
 if(now-a.lastBoard<100)return
 a.lastBoard=now
 const order=a.members.map(m=>{
   const r=a.rivals.find(v=>v.m===m)
   const distance=r?r.state.s-q.s:0
   const off=r&&(r.status==='out'||q.t-r.tick*dt>3.8&&r.status!=='win')
   return {m,r,distance,score:off?-1e5:r?.status==='win'?1e5:distance,off}
 }).sort((x,y)=>y.score-x.score)
 const index=order.findIndex(x=>!x.r)+1
 $('clockRace').innerHTML='<b>'+timeText(Math.round(q.t*1000))+'</b>　<span>'+(now-a.seen>3600&&q.t>3?'正在重连':q.t<.05?'同场竞速':'第 '+index+' / '+order.length+' 名')+'</span>'
 $('packStatus').innerHTML=order.map(({m,r,distance,off},i)=>'<div class="'+(off?'off':r?'':'mine')+'" style="--dye:'+tint(m.style)+'">'+(i+1)+'　'+(r?riderName(m):'我')+'　'+(!r?'◆':r.status==='out'?'退赛':r.status==='win'?'已冲线':off?'掉线':abs(distance)<.6?'并排':(distance>0?'+':'−')+Math.round(abs(distance))+' m')+'</div>').join('')
}

function finishLive(q){
 const a=live
 clearInterval(a.timer);a.phase='result';hidePack(a)
 a.run=q;q.liveRace=a
 a.finishing=true;a.resultStart=realTime()
 a.finishOp=q.status==='win'?'liveFinish':'liveQuit'
 pollTable(a)
}
async function pollTable(a){
 if(a.polling||a.phase==='done')return
 a.polling=true
 try{
    const msg={slot:a.slot,heat:a.heat}
    if(a.finishOp==='liveFinish'&&!direct)msg.keys=a.run.inputs
    if(a.finishOp==='liveFinish'&&direct)msg.raw=Math.round(a.run.t*1000)
    const res=direct?await a.send(a.finishOp,msg):await api(a.finishOp,msg)
    a.finishOp='liveTable'
    a.finishing=false
    a.error=''
    a.updates=res.updates
    if(a.updates.every(r=>r.status!=='go')){
       if(direct&&a.run.status==='win'&&!a.award){
          const grid=a.updates.filter(m=>m.id!==number).map(m=>({ms:m.ms??1e9}))
          const gain=league.settle(profile,trailNo,a.run,grid,true)
          a.award=gain;savePass(gain.profile)
       }
       if(!direct&&res.award){a.award=res.award;savePass(res.profile)}
       if(a.award||a.run.status!=='win'||a.updates.find(m=>m.id===number)?.status==='out')a.phase='done'
    }
 }catch(e){
    a.error=e.status===400?e.message:'正在重连…'
    if(e.status===400||realTime()-a.resultStart>1100000){a.phase='done';a.finishing=false}
 }finally{
    a.polling=false
    if(mode==='result'&&finished===a.run)showLiveResults(a)
    if(a.phase!=='done'&&live===a)setTimeout(()=>pollTable(a),1300)
 }
}
function showLiveResults(a){
 const el=$('rewards'),r=a.award,done=a.phase==='done'
 const won=a.run.status==='win'
 $('again').textContent='再约一场'
 $('again').disabled=!done
 if(won)$('title').textContent=r?'同场第 '+r.rank+' 名':done?'本场结束':'已冲线'
 const sorted=(a.updates||[]).slice().sort((x,y)=>(x.ms||1e9)-(y.ms||1e9))
 el.textContent=a.error||(r?'+'+r.points+' 积分　·　+'+price(r.cash)+' 奖金'+(r.opened.length?'　解锁 '+r.opened.join('、'):''):done?'本场未计奖':a.finishing?'正在确认成绩…':direct&&a.host?'等待队友冲线，请房主留在页面。':'等待其他选手冲线…')
 for(const row of sorted){
    const m=a.members.find(x=>x.id===row.id)
    if(!m)continue
    el.insertAdjacentHTML('beforeend','<div class="lineup"><i style="background:'+tint(m.style)+'"></i>'+riderName(m)+(m.id===number?' · 我':'')+'<span>'+(row.status==='out'?'未完赛':row.status==='win'?timeText(row.ms):'滑行中')+'</span></div>')
 }
 show('nextTrail',!!r&&trailNo<trails.length-1&&access(trailNo+1))
}
window.addEventListener('pagehide',()=>{
 if(!live)return
 const a=live
 if(direct){closePeer(a);return}
 if(a.phase!=='lobby'&&a.phase!=='run')return
 const data={slot:a.slot,heat:a.heat,skis,ready:false,leave:true,version:2,device,circuit,stage:trailNo}
 fetch('/api/cup/'+(a.phase==='run'?'liveQuit':'liveLobby'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),keepalive:true}).catch(()=>{})
})


// Static Pages builds use a short-lived encrypted practice room.
// Its invitation key stays in the URL fragment. The relay sees only
// an opaque topic, ephemeral sessions and non-retained encrypted packets.
const hexBytes=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
function loadDirect(){
 $('best').textContent='本机雪票　·　'+(circuit==='world'?'点实时约赛和朋友一起滑':(isCreator?'房主':'好友赛')+' '+circuit.slice(0,5))
}
function closePeer(a){
 clearInterval(a.timer);clearInterval(a.monitor);clearTimeout(a.deadline)
 if(a.phase==='run'&&a.channel?.connected&&a.notifyDrop){
    a.notifyDrop().catch(()=>{}).finally(()=>a.channel.end(false))
 }else a.channel?.end(true)
 for(const job of a.pendingRPC?.values()||[]){clearTimeout(job.timer);job.reject(Error('已离开'))}
 a.pendingRPC?.clear()
}
async function openPeer(a){
 await SnowBoot.relay();if(live!==a)return
 const roster=new Map(),heat=crypto.randomUUID()
 let idCount=0,startTime=0,seq=0
 a.host=isCreator
 function handle(client,action,b){
    const now=Math.round(realTime())
    for(const [who,m] of roster){
       if(m.status==='go'&&now-m.seen>(startTime?22000:14000)){
          if(startTime)m.status='out'
          else roster.delete(who)
       }
    }
    let m=roster.get(client)
    if(action==='lobby'){
       if(!m){
         if(startTime)throw Error('本场已经出发')
         if(roster.size>=5)throw Error('房间已满')
         m={id:++idCount,tick:-1,seen:now,status:'go'};roster.set(client,m)
       }
       if(!startTime){
          Object.assign(m,{skis:!!b.skis,style:league.look(b.style,b.skis),kit:Number.isInteger(b.kit)?(b.kit&(season8?1023:31)):0,ready:b.ready===true,seen:now})
          if(roster.size>=2&&[...roster.values()].every(r=>r.ready&&now-r.seen<5000)){
             startTime=now+5300
             ;[...roster.values()].forEach((r,i)=>r.lane=(i-(roster.size-1)/2)*2.05)
          }
       }
       return {now,start:startTime,heat,me:m.id,members:[...roster.values()].map(({id,skis,style,kit,ready,lane})=>({id,skis,style,kit,ready,lane}))}
    }
    if(!startTime||!m)throw Error('请先进入起点')
    if(m.status==='go'){
       m.seen=now
       if(action==='pulse'&&Array.isArray(b.packet)&&b.packet.length===24&&b.packet.every(n=>Number.isFinite(n)&&abs(n)<20000)&&Number.isInteger(b.tick)&&b.tick>m.tick){
         m.packet=b.packet;m.tick=b.tick
       }
       if(action==='liveQuit')m.status='out'
       if(action==='liveFinish'&&Number.isInteger(b.raw)&&b.raw>0&&b.raw<1100000&&b.raw<=now-startTime+1900&&b.raw>=end*1000/25){
          m.status='win';m.ms=b.raw
       }
    }
    return {updates:[...roster.values()].map(({id,tick,packet,status,ms})=>({id,tick,packet,status,ms}))}
 }

 const myID=crypto.randomUUID()
 const bytes=Uint8Array.from(circuit.match(/../g),s=>parseInt(s,16))
 const key=await crypto.subtle.importKey('raw',bytes,{name:'AES-GCM'},false,['encrypt','decrypt'])
 const topic=(season8?'snowcup/summit/':'snowcup/trial/')+hexBytes(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).slice(0,36)+'/'+trailNo
 const encoder=new TextEncoder(),decoder=new TextDecoder(),label=encoder.encode(topic)
 const pending=a.pendingRPC=new Map(),stale=new Set()
 if(live!==a)return
 const channel=a.channel=mqtt.connect('wss://broker.emqx.io:8084/mqtt',{
   clientId:'ski'+myID.slice(0,16),clean:true,connectTimeout:8500,reconnectPeriod:2300,keepalive:25,queueQoSZero:false,resubscribe:false
 })
 async function send(o){
    if(!channel.connected)return
    const iv=crypto.getRandomValues(new Uint8Array(12))
    const body=encoder.encode(JSON.stringify({from:myID,...o}))
    const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:label},key,body)
    const payload=new Uint8Array(ciphertext.byteLength+12)
    payload.set(iv);payload.set(new Uint8Array(ciphertext),12)
    if(channel.connected)channel.publish(topic,payload,{retain:false,qos:0})
 }
 function closed(){
    if(a!==live||a.phase==='done')return
    if(a.phase==='lobby')statusFail(a,'暂时断线，正在重连…')
 }
 channel.on('error',closed);channel.on('offline',closed)
 a.deadline=setTimeout(()=>{if(live===a&&!a.send)statusFail(a,'未连上试玩服务，请退出重试')},13000)
 const peers=new Map()
 a.lastContact=realTime()
 a.notifyDrop=()=>send({heat:a.heat,motion:{id:number,status:'out',tick:124999}})
 a.monitor=setInterval(()=>{
    if(a!==live||a.phase==='done'){clearInterval(a.monitor);return}
    if(a.phase!=='run'&&a.phase!=='result')return
    if(a.host){
       // A host that has finished stays in the room to settle every rider.
       send({heat,report:[...roster.values()].map(({id,status,ms,tick})=>({id,status,ms,tick}))}).catch(()=>{})
    }else if(realTime()-a.lastContact>24000){
       if(a.phase==='run'){leaveRace();preview();$('best').textContent='房主已离线，本场结束。'}
       else {a.phase='done';a.error='房主已离线，本场未结算。';if(mode==='result')showLiveResults(a)}
    }
 },1400)
 function keepRows(rows){
   for(const row of rows)peers.set(row.id,row)
   if(a.phase==='run')acceptUpdates(a,rows)
 }
 channel.on('message',async(topicName,payload)=>{
   if(live!==a||topicName!==topic||payload.length>4500||payload.length<29)return
   try{
     const iv=payload.slice(0,12),tag=hexBytes(iv)
     if(stale.has(tag))return
     const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:label},key,payload.slice(12))
     const o=JSON.parse(decoder.decode(raw))
     if(o.from===myID||typeof o.from!=='string'||o.from.length!==36)return
     stale.add(tag);if(stale.size>640)stale.delete(stale.values().next().value)
     if(!a.host&&o.heat===a.heat&&o.from===a.hostID&&Array.isArray(o.report)&&o.report.length<=5){
        a.lastContact=realTime()
        const ended=o.report.filter(r=>r.status==='win'||r.status==='out')
        keepRows(ended)
        if(ended.length===a.members.length&&ended.length>=2)a.finalTable={updates:ended}
        return
     }
     if(o.motion&&o.heat===a.heat&&a.phase!=='lobby'){
        if(a.host){
           const who=roster.get(o.from)
           if(!who||who.id!==o.motion.id)return
           handle(o.from,o.motion.status==='out'?'liveQuit':'pulse',o.motion)
        }
        keepRows([o.motion]);return
     }
     if(a.host&&o.request&&Number.isSafeInteger(o.seq)){
        const {action,b}=o.request
        if(!['lobby','liveFinish','liveQuit','liveTable'].includes(action)||!b)return
        if(action!=='lobby'&&o.heat!==heat)return
        try{
           const res=handle(o.from,action,b)
           await send({to:o.from,seq:o.seq,res})
           if(res.updates&&res.updates.every(m=>m.status!=='go'))await send({heat,report:res.updates})
        }catch{await send({to:o.from,seq:o.seq,error:true})}
     }else if(!a.host&&o.to===myID&&pending.has(o.seq)){
        a.hostID=o.from;a.lastContact=realTime()
        const job=pending.get(o.seq);clearTimeout(job.timer);pending.delete(o.seq)
        if(o.error)job.reject(Error('本场已开始或已满，请等待新一场'))
        else job.resolve(o.res)
     }
   }catch{}
 })
 channel.on('connect',()=>{
    if(a!==live)return
    channel.subscribe(topic,{qos:0},(err,granted)=>{
       if(err||granted?.[0]?.qos===128){closed();return}
       clearTimeout(a.deadline)
       if(a.send)return
       a.send=async(action,payload)=>{
          const {skis,style,ready,tick,packet,raw}=payload
          const b={skis,style,ready,tick,packet,raw,kit:league.kit(profile)}
          if(action==='pulse'){
             if(a.host)handle('self','pulse',b)
             await send({heat:a.heat,motion:{id:number,tick,packet,status:'go'}})
             return {updates:[...peers.values()]}
          }
          if(a.host){
             const response=handle('self',action,b)
             if(response.updates&&response.updates.every(m=>m.status!=='go'))await send({heat,report:response.updates})
             return response
          }
          if(a.finalTable&&action!=='lobby')return a.finalTable
          return new Promise((resolve,reject)=>{
             const n=++seq
             const timer=setTimeout(()=>{pending.delete(n);reject(Error('等待房主进入起点…'))},3100)
             pending.set(n,{resolve,reject,timer})
             send({heat:a.heat,seq:n,request:{action,b}}).catch(()=>{})
          })
       }
       a.timer=setInterval(()=>syncGrid(a),160);syncGrid(a)
    })
 })
}

//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));

// The URL fragment carries an invite, never a live race room or account id.
// Race times are informal, kept separate from the verified race and prize systems.
function snowCircle(){
 const field='snow.circle.v1.'+trailNo,local=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},
 save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
 const rnd=n=>hexBytes(crypto.getRandomValues(new Uint8Array(n)))
 const fromInvite=fragment.get('snow')||''
 const invited=/^[0-9a-f]{32}$/.test(fromInvite)
 // Opening a forwarded link in an existing tab may only change its fragment.
 // Never throw away a running descent when a browser restores a link.
 addEventListener('hashchange',()=>{
   const next=new URLSearchParams(location.hash.slice(1))
   if(mode==='home'&&/^[0-9a-f]{32}$/.test(next.get('snow')||'')&&next.toString()!==fragment.toString())location.reload()
 })
 const prev=local(field)
 const group=invited?fromInvite:/^[0-9a-f]{32}$/.test(prev)?prev:rnd(16)
 save(field,group)
 const key=field+'.'+group,own=key+'.self'
 const id=local(own)||rnd(10);save(own,id)
 const validMs=t=>Number.isInteger(t)&&t>10000&&t<1200000
 const clean=s=>typeof s==='string'?Array.from(s.replace(/[^\p{L}\p{N} ·_-]/gu,'').trim()).slice(0,8).join(''):''
 const face=s=>typeof s==='string'&&s.length<4800&&/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(s)?s:''
 const valid=row=>row&&/^[a-f0-9]{20}$/.test(row.id)&&validMs(row.ms)
 const book=new Map()
 function merge(list,external=false){
   if(!Array.isArray(list))return false
   let change=false
   for(const r of list.slice(0,20)){
      if(!valid(r)||typeof r.id!=='string'||external&&r.id===id)continue
      const old=book.get(r.id)
      if(old&&(r.ms>old.ms||r.ms===old.ms&&external&&(!face(r.photo)||old.photo)))continue
      book.set(r.id,{id:r.id,ms:r.ms,name:clean(r.name),photo:face(r.photo)})
      change=true
   }
   if(change){
      const top=rows().slice(0,20)
      if(book.has(id)&&!top.some(r=>r.id===id))top[19]=book.get(id)
      book.clear();for(const r of top)book.set(r.id,r)
      save(key,top)
   }
   return change
 }
 function rows(){return [...book.values()].sort((a,b)=>a.ms-b.ms||a.id.localeCompare(b.id))}
 merge(local(key))
 if(invited){
   const data=fragment.get('line')||''
   if(data.length<24000)try{merge(JSON.parse(data),true)}catch{}
   const brief=fragment.get('best')||''
   if(brief.length<=300)merge(brief.split('.').map(x=>({id:x.slice(0,20),ms:parseInt(x.slice(20),36)})),true)
 }
 function url(compact,run){
    const u=new URL('https://meandmedesign-oss.github.io/suikebeidanci/snow/')
    u.searchParams.set('trail',trailNo)
    u.searchParams.set('via','snow')
    const f=new URLSearchParams({snow:group})
    let take=rows()
    const me=take.find(r=>r.id===id)
    if(me)take=[me,...take.filter(r=>r!==me)]
    const target=run?.status==='win'?league.result(run).ms:0
    if(target)f.set('beat',target)
    if(compact){
       if(take.length)f.set('best',take.slice(0,4).map(r=>r.id+r.ms.toString(36)).join('.'))
    }else{
       const selected=[]
       for(const r of take.slice(0,10)){
         selected.push(r)
         if(encodeURIComponent(JSON.stringify(selected)).length>14000)selected[selected.length-1]={...r,photo:''}
       }
       if(selected.length)f.set('line',JSON.stringify(selected))
    }
    u.hash=f.toString()
    return u.href
 }
 let channel,onUpdate
 async function connect(update){
   onUpdate=update
   if(!direct||!globalThis.mqtt||!crypto.subtle||channel)return
   const bytes=Uint8Array.from(group.match(/../g),x=>parseInt(x,16))
   const secret=await crypto.subtle.importKey('raw',bytes,{name:'AES-GCM'},false,['encrypt','decrypt'])
   const topic='snowcup/circle/'+hexBytes(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).slice(0,36)+'/'+trailNo
   const label=new TextEncoder().encode(topic)
   if(channel||!onUpdate)return
   const handle=channel=mqtt.connect('wss://broker.emqx.io:8084/mqtt',{clean:true,connectTimeout:7200,reconnectPeriod:0,keepalive:25,queueQoSZero:false})
   async function send(hello){
     const mine=book.get(id)
     if(!handle.connected||handle!==channel||(!hello&&!mine))return
     const iv=crypto.getRandomValues(new Uint8Array(12))
     const encoded=new TextEncoder().encode(JSON.stringify({hello,row:mine}))
     const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:label},secret,encoded)
     const payload=new Uint8Array(12+data.byteLength)
     payload.set(iv);payload.set(new Uint8Array(data),12)
     if(handle.connected&&channel===handle)handle.publish(topic,payload,{qos:0,retain:false})
   }
   let sent=0
   handle.on('connect',()=>handle.subscribe(topic,{qos:0},e=>{if(!e){send(true).catch(()=>{});onUpdate?.('已连接，同步正在查看此榜的朋友。')}}))
   handle.on('message',async(name,data)=>{
     if(name!==topic||data.length<30||data.length>6000||handle!==channel)return
     try{
        const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12),additionalData:label},secret,data.slice(12))
        const m=JSON.parse(new TextDecoder().decode(bytes))
        if(handle!==channel||m.row?.id===id)return
        if(m.hello===true&&Date.now()-sent>650){sent=Date.now();send(false).catch(()=>{})}
        if(merge([m.row],true))onUpdate?.('好友成绩已更新')
     }catch{}
   })
   const offline=()=>{if(channel===handle)onUpdate?.('当前只显示本机和邀请链接中的成绩。可以转发最新榜单。')}
   handle.on('error',offline);handle.on('close',offline)
 }
 function close(){onUpdate=null;const c=channel;channel=null;c?.end(true)}
 const target=Number(fragment.get('beat'))
 return {rows,id,group,invited,url,connect,close,target:invited&&validMs(target)?target:0,
   enter(time,name,photo){
      if(!validMs(time))return false
      const previous=book.get(id)
      merge([{id,name,photo,ms:Math.min(time,previous?.ms||Infinity)}])
      return save(key,rows())
   },
   clear(){close();book.delete(id);save(key,rows())}
 }
}

function snowSharing({el,button,note,modal,body,focus,open,beginExport,frame}){
 const friends=snowCircle()
 let run,poster,movie,rec,clipUrl,working=false
 let headshot
 function refreshPhoto(){
   const photo=friends.rows().find(r=>r.id===friends.id)?.photo
   headshot=null
   if(photo){headshot=new Image();headshot.src=photo}
 }
 refreshPhoto()
 function prepare(q){
   run=q;poster=movie=null
   if(clipUrl)URL.revokeObjectURL(clipUrl)
   clipUrl=null
   if(!q.seeks.length)throw Error()
   const before={p,finished,mode,cut,other,lastBell}
   try{
     const moment=focus(q).t
     const at=clamp(moment-(q.peaks.length?2.15:0),.05,q.t-.1)
     finished=q;mode='film'
     const cuts=[[at,q.t,q.peaks.length?11:2]]
     cut={segments:cuts,no:-1}
     nextCut()
     if(q.peaks.length){
       let chosen=moment-.12,best=-Infinity
       while(p.status==='go'&&p.t<Math.min(q.t-.02,moment)){
         const score=(p.air?2:0)+Math.min(4,p.y-snow(p.s,p.x))+
           .85*Math.abs(Math.sin(p.flip*.5))+.55*p.grab-.52*(moment-p.t)
         if(score>best){best=score;chosen=p.t}
         tickClip()
       }
       cuts[0][0]=clamp(chosen,.05,q.t-.05);cut={segments:cuts,no:-1};nextCut()
     }
     const image=compose(q,1080)
     image.paint()
     poster=image.canvas.toDataURL('image/jpeg',.94)
   }finally{
     ;({p,finished,mode,cut,other,lastBell}=before)
     draw(0,true)
   }
 }
 function compose(q,w){
   const canvas=el('canvas')
   canvas.width=w;canvas.height=w*16/9
   const g=canvas.getContext('2d',{alpha:false})
   const code=qrcode(0,'M')
   code.addData(friends.url(true,q));code.make()
   const n=code.getModuleCount(),u=Math.floor(.335*w/(n+8)),side=u*(n+8)
   const stamp=el('canvas');stamp.width=stamp.height=side
   const ink=stamp.getContext('2d')
   ink.fillStyle='white';ink.fillRect(0,0,side,side);ink.fillStyle='#041d2a'
   for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x))ink.fillRect((x+4)*u,(y+4)*u,u,u)
   const win=q.status==='win',ms=win?league.result(q).ms:0
   const title=focus(q).name
   const owner=friends.rows().find(r=>r.id===friends.id)
   function type(str,x,y,size,color='#fff',limit=630){
     g.font='900 '+size+'px "PingFang SC","Microsoft YaHei",sans-serif';g.fillStyle=color;g.fillText(str,x,y,limit)
   }
   function paint(){
     g.setTransform(1,0,0,1,0,0)
     // Follow the rider's projected torso so landscape and portrait runs both fit.
     const cw=cvs.width,ch=cvs.height,sw=Math.min(cw,ch*9/16),sh=sw*16/9
     const head=season8&&helmetActive()?{x:0,y:0}:V(p.x,p.y+.88,-p.s).project(camera)
     const x=clamp((1+head.x)*cw/2-sw*.5,0,cw-sw)
     const y=clamp((1-head.y)*ch/2-sh*.49,0,ch-sh)
     g.drawImage(cvs,x,y,sw,sh,0,0,w,canvas.height)
     g.scale(w/720,w/720)
     const shade=g.createLinearGradient(0,0,0,1280)
     for(const [a,b] of [[0,.82],[.25,.01],[.55,0],[.8,.79],[1,.98]])shade.addColorStop(a,'rgba(3,25,48,'+b+')')
     g.fillStyle=shade;g.fillRect(0,0,720,1280)
     type('与雪飞舞   /   '+(q.skis?'双板':'单板'),44,75,29,'#ffe084')
     if(season8)type('部分角色模型由 AI 生成',329,74,22,'#fff',242)
     type(trail.name,40,158,70)
     type(trail.country+'   ·   '+trail.local,45,204,25)
     if(season8&&northFace)type('©swisstopo',45,238,23)
     if(owner){
        g.save()
        if(headshot?.naturalWidth){
           g.beginPath();g.arc(632,89,46,0,Math.PI*2);g.clip()
           g.drawImage(headshot,586,43,92,92)
        }
        g.restore()
        g.textAlign='right'
        type(owner.name||'滑手 '+owner.id.slice(0,4),678,173,26,'white',211)
        g.textAlign='left'
     }
     type(title,41,903,52,'#fff',642)
     type(win?'折算用时':'滑行距离',45,981,26,'#bfe9f4')
     type(win?timeText(ms):Math.floor(q.endS??q.s)+' m',40,1051,62,'#ffdb73',374)
     type('动作 '+q.score+' 分   /   '+q.tricks+' 招',45,1103,25)
     g.fillStyle='#ffdc75';g.fillRect(45,1148,60,6)
     type(win?'你能比我更快吗？':'换你来滑这一段',44,1207,34)
     type('长按识别或扫码，挑战同一雪道',45,1250,23,'#daf3ff',385)
     g.resetTransform()
     g.drawImage(stamp,Math.round(.786*w-side/2),Math.round(1.529*w-side/2))
   }
   return {canvas,paint}
 }
 function record(){
   let stream
   try{
     const out=compose(run,720)
     const mime=['video/mp4;codecs=avc1.42E01F','video/mp4','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t))
     if(!mime)throw Error()
     stream=out.canvas.captureStream(30)
     const parts=[],r=rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:5400000})
     working=true
     r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
     r.onstop=()=>{
        stream.getTracks().forEach(t=>t.stop())
        if(r!==rec)return
        rec=null
        if(!working)return
        working=false
        if(parts.length)movie=new Blob(parts,{type:mime.split(';')[0]})
        open('share')
        if(!movie)note('设备未能生成视频，可以长按保存海报。')
     }
     r.onerror=()=>{if(rec===r&&mode==='film')stopClip(false)}
     r.start(300)
     frame(out.paint);beginExport(run)
     out.paint()
     $('cut').textContent='取消生成'
   }catch{
     working=false;frame(null);rec=null;stream?.getTracks().forEach(t=>t.stop())
     note('当前浏览器不能录制竖屏视频，请长按海报保存。')
   }
 }
 function stop(done){
    $('cut').textContent='跳过 ›'
    working=done
    if(rec?.state==='recording')rec.stop()
    if(!done){open('share');note('已取消，海报仍可保存。')}
 }
 async function copy(url){
   try{await navigator.clipboard.writeText(url);note('已复制，发给朋友就能加入同一个挑战榜。')}
   catch{const input=el('input');input.value=url;input.readOnly=true;body.append(input);input.select();note('长按复制这条挑战链接。')}
 }
 function saveFile(video,share){
    const blob=video?movie:new Blob([Uint8Array.from(atob(poster.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'})
    const name='与雪飞舞-'+trail.name+'.'+(video?(movie.type==='video/mp4'?'mp4':'webm'):'jpg')
    const file=new File([blob],name,{type:blob.type})
    if(share&&navigator.canShare?.({files:[file]})){
       navigator.share({files:[file],title:'与雪飞舞 · '+trail.name}).catch(e=>{if(e.name!=='AbortError')note('系统未能分享，请先保存到相册。')})
    }else{
       download(blob,name)
       note(video&&movie.type==='video/webm'?'设备只支持 WebM。微信无法选中时，请改发海报。':'保存后打开微信「发现」里的朋友圈，从相册选择；也可以长按海报保存。')
    }
 }
 function sharePage(){
    if(!poster){open('album');return}
    const box=el('div',null,'snowShare'),ops=el('div'),image=el('img',null,'snowArt')
    image.alt='与雪飞舞 · '+trail.name+' 挑战海报';image.src=poster
    const v=el('video',null,'snowArt')
    if(movie){
       if(!clipUrl)clipUrl=URL.createObjectURL(movie)
       v.src=clipUrl;v.controls=true;v.playsInline=true;v.loop=true
    }
    box.append(movie?v:image,ops)
    ops.append(el('strong',movie?'竖屏短片已生成':'发到朋友圈'),el('p','长按海报保存，或用系统分享。朋友识别二维码就能来滑。'))
    if(movie){
       ops.append(button('保存视频 · '+(movie.type==='video/mp4'?'MP4':'WebM'),()=>saveFile(true,false),'sun'))
       if(navigator.share)ops.append(button('分享视频',()=>saveFile(true,true)))
       ops.append(button('切换海报',()=>{v.pause();v.hidden=!v.hidden;image.hidden=!v.hidden;box.prepend(image)}))
    }else if(globalThis.MediaRecorder&&cvs.captureStream)ops.append(button('生成竖屏短片',record,'sun'))
    ops.append(button('保存海报',()=>saveFile(false,false)))
    if(navigator.share)ops.append(button('分享海报',()=>saveFile(false,true)))
    ops.append(button('复制挑战链接',()=>copy(friends.url(false,run))),button('微信好友榜',()=>open('circle')))
    body.append(box)
    if(movie?.type==='video/webm')note('当前设备输出 WebM，微信无法选择时可发海报。')
 }
 function board(){
    const current=run?.status==='win'?league.result(run).ms:null
    const time=Math.min(current||Infinity,profile.best[trailNo]||Infinity)
    body.append(el('strong',trail.name+' · 好友榜 '+friends.group.slice(0,5)),
      el('p','按完赛折算用时排名，每人只留最快一趟。链接携带前十名，扫码带回前四名的匿名用时。仅供朋友比拼，不发奖金。'))
    if(friends.target)body.append(el('p','好友挑战目标　'+timeText(friends.target)+(current?'　·　'+(current===friends.target?'刚好追平':current<friends.target?'快了 ':'还差 ')+(current===friends.target?'':(Math.abs(current-friends.target)/1000).toFixed(2)+' 秒'):'')))
    const list=el('section'),status=el('p','正在连接同榜朋友…')
    const render=msg=>{
       list.replaceChildren()
       const all=friends.rows()
       all.forEach((r,i)=>{
         const me=r.id===friends.id
         const line=el('div',null,'snowRow'),face=el('div',null,'snowBadge'),label=el('span')
         if(r.photo){const img=el('img');img.alt='滑手头像';img.src=r.photo;face.append(img)}
         else face.textContent='❄'
         label.textContent=(r.name||'滑手 '+r.id.slice(0,4))+(me?'（我）':'')
         line.append(el('strong',String(i+1).padStart(2,'0')),face,label,el('strong',timeText(r.ms)))
         list.append(line)
       })
       if(!all.length)list.append(el('p','尚无人上榜。滑到山脚，留下你的第一条成绩。'))
       if(msg)status.textContent=msg
    }
    render();body.append(list,status)
    const invite=el('div',null,'snowOps')
    invite.append(button('复制本榜链接',()=>copy(friends.url(false,run))))
    if(run)invite.append(button('生成新海报',()=>{prepare(run);open('share')}))
    body.append(invite)
    const mine=friends.rows().find(r=>r.id===friends.id)
    if(Number.isFinite(time)){
       const bar=el('div',null,'snowRow'),face=el('div',null,'snowBadge')
       const name=el('input');name.placeholder='昵称（可选）';name.maxLength=8;name.value=mine?.name||''
       const input=el('input');input.type='file';input.accept='image/jpeg,image/png,image/webp';input.hidden=true
       let photo=mine?.photo||''
       function previewPhoto(){
         face.textContent='❄'
         if(photo){const img=el('img');img.src=photo;img.alt='我的头像';face.replaceChildren(img)}
       }
       previewPhoto()
       input.onchange=async()=>{
         const file=input.files[0]
         if(!file)return
         const url=URL.createObjectURL(file)
         try{
           if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>8388608)throw Error()
           const img=new Image();img.src=url;await img.decode()
           const d=Math.min(img.naturalWidth,img.naturalHeight)
           if(!d||img.naturalWidth*img.naturalHeight>36000000)throw Error()
           const c=el('canvas');c.width=c.height=48
           c.getContext('2d').drawImage(img,(img.naturalWidth-d)/2,(img.naturalHeight-d)/2,d,d,0,0,48,48)
           let data=c.toDataURL('image/webp',.65)
           if(!data.startsWith('data:image/webp'))data=c.toDataURL('image/jpeg',.52)
           if(data.length>=4800)throw Error()
           photo=data;previewPhoto();note('预览仅在本机。确认上榜后才会分享。')
         }catch{note('请选择 8 MB 以内的 JPG、PNG 或 WebP 头像。')}finally{URL.revokeObjectURL(url);input.value=''}
       }
       bar.append(face,name,button('选微信头像',()=>input.click()),input);body.append(bar)
       body.append(el('p','从相册选头像，可留空。确认后昵称、头像缩略图和成绩会出现在新海报、短片和榜单链接中，也会加密同步给同时看榜的人。已转发的副本无法撤回。'))
       const ops=el('div',null,'snowOps')
       ops.append(button('同意并上榜 · '+timeText(time),()=>{
          const ok=friends.enter(time,name.value,photo)
          refreshPhoto()
          open('circle');note(ok?'已加入本榜。复制链接邀请好友挑战。':'本次成绩未能持久保存。')
       },'sun'),button('不用头像',()=>{photo='';previewPhoto()}))
       if(mine)ops.append(button('移除本机记录',()=>{friends.clear();refreshPhoto();open('circle')}))
       body.append(ops)
    }else body.append(button('出发挑战',()=>{modal.close();start()},'sun'))
    if(direct)friends.connect(render).catch(()=>render('可以复制链接传递榜单。'))
    else status.textContent='通过链接传递榜单。'
 }
 return {tab:'circle',label:'好友榜',prepare,stop,close(){friends.close();body.querySelector('video')?.pause()},
    show(tab){friends.close();if(tab==='share')sharePage();else board()},
    home(){
       run=null
       if(!friends.invited||circuit!=='world')return
       $('begin').textContent='挑战好友'+(friends.target?' · '+timeText(friends.target):'')
       if(visiting()){
          $('friends').hidden=true
          $('eventTag').textContent='好友试玩 · 仅计好友榜，不影响雪票进度'
       }
       $('best').textContent='好友榜 '+friends.group.slice(0,5)+'　·　点高光册看排名'
       if(!$('challengeList')){
         const b=button('好友榜',()=>open('circle'));b.id='challengeList';$('begin').after(b)
       }
    }
 }
}

// Local inputs, not video blobs, keep a season of replays small.
const highlights=(()=>{
 const key=season8?'snow.summit.highlights.1.'+trailNo:'snow.highlights.v1'
 let items=[],latest,exporting=false,frameOut=null
 try{items=JSON.parse(localStorage.getItem(key)).filter(x=>x?.data?.v===2&&x.data.trail===trailNo&&Array.isArray(x.data.keys)&&Number.isFinite(x.time)).slice(0,12)}catch{}
 function persist(){
   try{localStorage.setItem(key,JSON.stringify(items));return true}catch{return false}
 }
 function focus(q){
   const peak=bestTrick(q)
   return {name:q.peaks.length?peak[1]:q.status==='win'?'山脚冲线':'雪线掠影',t:q.peaks.length?peak[0]:q.t-.45}
 }
 function collect(q){
   latest=null
   if(q.t<3)return
   latest={date:Date.now(),data:getData(q),score:q.score,time:q.t,win:q.status==='win',name:focus(q).name}
   const i=items.findLastIndex(x=>!x.star)
   if(items.length>=12&&i<0)return
   if(items.length>=12)items.splice(i,1)
   items.unshift(latest);persist()
 }
 const modal=document.createElement('dialog')
 modal.id='studio'
 modal.innerHTML='<div class="studioBar"><h2>我的高光</h2><button id="studioClose">返回</button></div><div id="studioTabs"></div><section id="studioBody"></section><div id="studioNote" role="status"></div>'
 document.body.append(modal)
 const body=$('studioBody'),tabs=$('studioTabs')
 const css=document.createElement('style')
 css.textContent=`
 #studio{width:min(530px,94vw);max-width:96vw;padding:21px;background:linear-gradient(150deg,#163b50f7,#08192cfb);color:#fffdf5}
 #studio h2{font-size:25px;margin:0}#studio button{padding:9px 13px;font-size:14px}
 #studio .studioBar,#studioTabs,.snowRow,.snowOps{display:flex;align-items:center;gap:8px}
 #studio .studioBar{justify-content:space-between}#studioTabs{margin:16px 0;flex-wrap:wrap}
 #studioTabs button[aria-pressed=true]{background:#ffe08d;color:#192736}
 #studioBody{overflow:auto;touch-action:pan-y;max-height:59dvh}
 #studioNote,#studioBody p{color:#c9e1ee;font-size:14px;line-height:1.58;margin:10px 0 0}
 #studioNote:empty{display:none}#studioNote{color:#ffdc7b;white-space:pre-line}
 .snowRow{border-bottom:1px solid #ffffff22;padding:11px 0}
 .snowRow>span{flex:1;min-width:0;overflow-wrap:anywhere}.snowRow b{font-size:16px;display:block}
 .snowRow small{color:#aed1df;display:block;font-size:13px;margin-top:4px}
 #studio .snowRow button{padding:10px;flex:none}
 #studio .snowBadge{width:44px;height:44px;flex:none;display:grid;place-items:center;background:#1f5465;color:#ffe291;border-radius:50%;font-variant-numeric:tabular-nums;overflow:hidden}
 #studio .snowBadge img{width:100%;height:100%;object-fit:cover}
 #studio input{font-size:16px;min-width:0;width:100%;color:white;user-select:text;-webkit-user-select:text;touch-action:auto;border-radius:9px;background:#081a2a;padding:9px;border:1px solid #466478}
 #studio .snowOps{flex-wrap:wrap;margin-top:12px}
 #studio .snowArt{display:block;max-width:100%;width:auto;height:min(43dvh,408px);margin:auto;border-radius:15px;user-select:auto;-webkit-user-select:auto;-webkit-touch-callout:default;touch-action:auto}
 #studio .snowShare{display:grid;grid-template-columns:minmax(0,46%) 1fr;gap:16px;align-items:center}
 #studio .snowShare .snowArt{width:100%;height:auto}
 #studio .snowShare button{width:100%;margin:4px 0}
 #studio .snowShare p{margin:5px 0 8px}
 @media(max-height:520px){#studio{padding:12px 18px}#studioTabs{margin:6px 0}#studioBody{max-height:51dvh}#studio .snowShare .snowArt{width:auto;max-height:48dvh}#studio .snowShare{grid-template-columns:32% 1fr}#studio .snowShare button{width:auto;margin-right:6px}}
 @media(max-width:420px){#studio{padding:16px}#studio .snowRow{gap:5px}#studio .snowRow button{padding:8px}#studio .snowShare{gap:10px}#studioTabs{gap:5px}#studioTabs button{padding:9px}}
 `
 document.head.append(css)
 function el(tag,txt,cls){
   const a=document.createElement(tag)
   if(txt!=null)a.textContent=txt
   if(cls)a.className=cls
   return a
 }
 function button(label,fn,cls){
    const b=el('button',label,cls);b.onclick=fn;return b
 }
 const note=s=>{$('studioNote').textContent=s||''}
 const media=snowSharing({el,button,note,modal,body,focus,open,beginExport,frame:fn=>{frameOut=fn}})
 $('studioClose').onclick=()=>modal.close()
 modal.addEventListener('close',()=>{if(!modal.open)media.close?.()})
 function open(tab='album'){
   tabs.replaceChildren();body.replaceChildren();note()
   const sections=[['album','高光册'],['routes','路线回放'],[media.tab,media.label]]
   if(tab==='share'&&media.tab!=='share')sections.push(['share','分享'])
   for(const [id,label] of sections){
     const b=button(label,()=>open(id));b.setAttribute('aria-pressed',id===tab);tabs.append(b)
   }
   if(tab==='routes'){modal.close();dialog(true);return}
   if(!modal.open)modal.showModal()
   if(tab!=='album'){media.show(tab);return}
   body.append(el('strong',trail.name+'　·　'+items.length+' / 12'))
   body.append(el('p','自动收录本站滑行满 3 秒的镜头。点星标保留，满册后只替换最早的未标星镜头。保存在本机。'))
   if(!items.length)body.append(el('p','第一趟从山顶出发。即使没能完赛，也能回看起跳和落地。'))
   for(const item of items){
     const row=el('div',null,'snowRow'),meta=el('span')
     const star=button(item.star?'★':'☆',()=>{
       item.star=!item.star
       if(!persist()){item.star=!item.star;note('本机空间不足，未能更新收藏。');return}
       open()
     },item.star?'sun':'')
     star.setAttribute('aria-label',item.star?'取消收藏':'收藏镜头')
     meta.append(el('b',item.name),el('small',(item.data.skis?'双板':'单板')+' · '+(item.win?timeText(item.time*1000):'未完赛')+' · '+item.score+' 分'),el('small',new Date(item.date).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})))
     function read(){
       const q=simulate(item.data,contacts)
       if((q.status==='win')!==item.win||Math.abs(q.t-item.time)>.05)throw Error()
       return q
     }
     row.append(star,meta,button('回看',()=>{try{const q=read();modal.close();playClip(q,true,true)}catch{note('这条记录与当前赛道不兼容。')}}),
       button('分享',()=>{try{media.prepare(read());open('share')}catch{note('镜头生成失败，请重新滑一趟。')}}))
     const del=button('×',()=>{
       if(del.textContent!=='删除'){del.textContent='删除';return}
       const pos=items.indexOf(item);items.splice(pos,1)
       if(!persist()){items.splice(pos,0,item);note('无法更新本地高光册。');return}
       open()
     });del.setAttribute('aria-label','删除镜头');row.append(del);body.append(row)
   }
 }
 function shortCuts(q){
   const focusTime=focus(q).t
   const a=Math.max(0,Math.min(q.t-2.6,focusTime-1.94))
   const cuts=[[a,Math.min(q.t,a+2.66),11,focusTime-.25]]
   if(q.t-a>4.95)cuts.push([q.t-2.22,q.t,2])
   else if(a>2.2)cuts.unshift([a-2.2,a,0])
   return cuts
 }
 function beginExport(q){
   exporting=true;modal.close()
   playClip(q,true,true)
 }
 function after(done){
    if(!exporting)return
    exporting=false;frameOut=null;media.stop(done)
 }
 $('rank').textContent='高光册'
 $('top').textContent='高光册'
 $('rank').onclick=$('top').onclick=()=>open()
 const share=button('分享高光',()=>{try{media.prepare(finished);open('share')}catch{open();note('无法生成分享卡，请重试。')}},'sun')
 share.id='highlightShare'
 $('again').insertAdjacentElement('afterend',share)
 return {get exporting(){return exporting},collect,shortCuts,after,draw:()=>frameOut?.(),home:()=>media.home?.(),
    present(paused,q){share.hidden=!!(paused||other||q.t<3);if(!paused&&!other&&latest&&!items.includes(latest))$('summary').textContent+=' · 高光册已满'}
 }
})()


function trailHint(p,w){
 const s=p.s
 if(s<34)return pad?'按左右转向　·　长按加速　·　点跳':'← → 转向　·　↑ 加速　·　↓ 刹车　·　空格起跳'
 if(extended&&s<79)return (canada||wyoming?'前方左弯':'前方右弯')+'　·　'+(canada?'注意树线':italy?'沿旗门换刃':wyoming?'进槽前压低重心':'留意蓝冰边缘')
 if(s<79)return temple?(league?'驶离山顶站，准备右转':'对准山门，过门后向右'):'前方左弯　·　提前压刃'
 const split=trail.passes.find(([a,b])=>s>a-64&&s<b+14)
 if(split)return '↙ '+trail.lines[0]+'　·　避开深沟　·　'+trail.lines[1]+' ↘'
 if(trail.squalls.some(([a])=>s>a-48&&s<a+62))return '风雪将至　·　沿缆线找暖灯'
 if(w>.42){
   const near=closestHut(s,p.x)
   if(p.toasty)return '靠近篝火，正在回温'
   if(p.warmth<66&&near.distance<39)return near.side<0?'◀ 左边有火光':'右边有火光 ▶'
   return p.x>guide(s)?'◀ 向左找缆线':'向右找缆线 ▶'
 }
 if(polar&&(s>805&&s<861||s>4680&&s<4730))return '冰面横滑　·　提前刹车'
 if(league&&temple&&s>316&&s<395)return '天际线入口较窄　·　提前减速'
 if(temple&&s>890&&s<950)return '前方连续短弯　·　出弯就换刃'
 if(trail.ramps.some(([a,,h])=>h>=2&&s>a-45&&s<a))return '对准蓝边跳台，飞越山石'
 if(fork(s))return ''
 const i=bendAt(s)
 return i<bends.length-1&&bends[i][0]-s<49&&bends[i][0]-s>3?(bends[i+1][1]>bends[i][1]?'前方右弯　❯❯':'❮❮　前方左弯'):''
}

})();