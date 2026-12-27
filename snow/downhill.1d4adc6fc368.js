;(()=>{
// Single source for the offline cup, the web client and authoritative replays.
// The passport is fictional. These are game race routes, not navigation data.
function winterLeague(){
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
 const kit=p=>p.training|(p.points>=100?1:0)|(p.points>=240?2:0)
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
 const look=(v,skis)=>Number.isInteger(v)&&v>=0&&v<24?v:skis?7:0
 function settle(profile,i,q,grid,live=false){
   if(!unlocked(profile,i)||q.status!=='win'||(live?grid.length<1||grid.length>4:grid.length!==4))throw Error('本趟不能结算')
   const p=structuredClone(profile),first=!p.visits[i],stat=result(q)
   const rank=1+grid.filter(f=>f.ms<(live?stat.raw:stat.ms)).length
   const points=[[90,70,55,40,30],[125,100,80,65,50],[180,150,120,95,70],
      [220,185,150,120,95],[285,240,190,155,120],[350,300,250,205,160],[440,380,320,270,210]][i][rank-1]+(first?70+10*i:0)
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

const tour=true,trailId=tour?Number(new URLSearchParams(location.search).get("trail")):0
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
    this.vy=this.v*clamp(slope,-.37,.03)+lift
    this.rotation=exit;this.omega=exit?-Math.sign(exit)*4.3:0
    this.flip=0;this.flipV=0;this.grabbed=0;this.cleared=0
    this.flightT=clamp(2*lift/12,.46,1.9)
    if(this.flipTap)this.flipV=this.flipTap*2*PI/this.flightT
    this.event('起跳',0)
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
    const flip=abs(this.flip)>PI*1.7
    this.air=0;this.grab=0;this.shake=clamp(impact/13,.13,.84);this.impact=1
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
    this.v=clamp(v+h*((this.air?.56:1.5-6.2*slope)-.00655*v*v-.29-.56*abs(this.lean)-this.brake*9+this.crouch*.42),7.5,24)
    this.s+=this.v*h
    if(this.rail){
       let r=this.rail
       this.balance+=h*(dir*1.63+this.balance*.62+sin(this.t*6)*.29)
       this.x=r.x+.14*this.balance;this.y=railY(r,this.s);this.onRail+=this.v*h
       this.slide=damp(this.slide,this.slideSign*PI*.49,10,h)
       if(abs(this.balance)>1.05){this.event('侧滑出杆',-1);this.combo=0;this.onRail=0;this.leave(false,Math.sign(this.balance))}
       else if(u.jump||this.s>=r.b)this.leave(u.jump,dir)
    }else{
       if(!this.air){
          const edge=dir*(1-.36*this.brake)
          const a=(this.skis?21:19.5)*edge-11.7*side-lateralDrag(s,x,this.vx,v,dir)
          this.vx+=clamp(a,-24,24)*h
          this.v-=h*Math.max(0,side*this.vx)*.59
          this.load=damp(this.load,abs(a)/17,9,h)
       }else this.vx+=h*(dir*1.9-this.vx*.16)
       this.x+=this.vx*h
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
          if(u.flip&&!this.flipV&&progress<.35){
             this.flipV=u.flip*2*PI/Math.max(.52,this.flightT-this.air)
          }
          if(this.flipV)this.flip=clamp(this.flip+h*this.flipV*(.79+.65*sin(this.flip*.5)**2),-2*PI,2*PI)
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
    else {if(this.carveTime>.31)this.award('手擦雪',135+this.carveTime*105);this.carveTime=0}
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
const league=typeof winterLeague==='function'?winterLeague():null
if(league)trails.push(...nextMountains())
if(league)trails.forEach((t,i)=>Object.assign(t,league.resorts[i]))
const trailNo=typeof trailId==='number'&&trails[trailId]?trailId:0
const trail=trails[trailNo],temple=trailNo===1,polar=trailNo===2
const extended=trailNo>=3,canada=trailNo===3,italy=trailNo===4,wyoming=trailNo===5,france=trailNo===6
const routePass=s=>trail.passes?.find(p=>s>p[0]&&s<p[5])
function splitWeight(s,gap){
 const p=routePass(s)
 return !p?0:gap?span(s,p[1],p[2],p[3],p[4]):span(s,p[0],p[1],p[4],p[5])
}
const gust=(s,haze=0)=>Math.max(...trail.squalls.map(([a,b,c,d])=>span(s,a-haze,b,c,d+haze)))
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

// s is downhill progress in metres. The relief, board contact and runout
// all sample this same continuous mountain, including the bottom of the gully.
const dt=1/120,end=trail.length,maxFrames=Math.ceil((end/7+10)/dt)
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
 const i=bendAt(s)
 if(!i||i===bends.length)return 0
 const [a,u]=bends[i-1],[b,v]=bends[i]
 return mix(u,v,.5-.5*cos(PI*(s-a)/(b-a)))
}
const tangent=s=>(road(s+1)-road(s-1))*.5
const lake=s=>extended?(france?span(s,2070,2160,3190,3290)+span(s,5340,5510,6070,6180):0):temple?0:polar?span(s,810,900,1220,1280)+smooth(4670,4750,s):span(s,1800,1940,2240,2360)
const ice=s=>extended?(france?.76+.24*cos(s/145):0):temple?0:polar?span(s,1720,1880,2220,2380)+span(s,4050,4170,4520,4660):span(s,1140,1250,1730,1860)
const cloud=s=>extended?(canada?span(s,1690,1820,2210,2350):span(s,4400,4530,4880,5010)):temple?span(s,1430,1590,1980,2170):polar?span(s,2200,2390,2720,2950):span(s,3370,3520,3910,4060)
const town=s=>trailNo?smooth(end-664,end-492,s):smooth(3940,4120,s)
const forestValley=s=>extended?(italy?span(s,2800,2930,3550,3770):0):temple?span(s,790,980,1480,1640)+span(s,2660,2800,3280,3450):polar?0:span(s,470,650,1090,1270)
const highPass=s=>trailNo?0:span(s,3540,3610,3730,3810)
const fork=s=>trailNo?splitWeight(s,true):span(s,174,214,294,337)+highPass(s)
const plain=s=>trailNo?gust(s,36):span(s,2920,3000,3320,3420)
const storm=s=>trailNo?gust(s)*(extended||polar?1:.81):span(s,2940,3030,3260,3355)
function base(s){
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
const rails=[],bank=()=>0
const jumps=(trailNo?trail.ramps.map(([s,x,h])=>({s,x,h,w:h>=2?5:4})):[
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
]).map(([x,s,w,h])=>({x:x+road(s),s,w,h,d:2.1,name:'山石'}))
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
 return {l,a,b,r,c,turn,j,f:fork(s),y:base(s),drift:plain(s),village,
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
 if(temple&&!league&&s>1630&&s<1960&&abs(u)>18){
    // Rise into the natural abutments on either side of each hanging bridge.
    const t=s<1790?1688:1902,d=abs(s-t)
    const v=abs(u)+noise2(x*.16,s*.08)*2.7
    const mass=smooth(21,39,v)*(1-smooth(53,91,v))*(1-smooth(4,54,d))
    const top=base(t)+11.54+1.8*noise2(x*.087,s*.09)+.45*ribs(s,x)
    y+=mass*Math.max(0,top-y)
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
    if(routePass(s)||plain(s)||jumps.some(j=>abs(j.s-s)<25))continue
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
for(const tree of forest)objects.push({...tree,w:.58,h:6,d:.58,name:'松树'})
function shepherds(){
 return Array.from({length:26},(_,i)=>{
   const x=(i%13-6)*1.55+sin(i)*.45,s=70+Math.floor(i/13)*4+sin(i*4.34)*2
   return {x,s,origin:x,home:s,side:0,speed:0,phase:i*3.21}
 })
}
function flockStep(herd,p,h){
 for(const a of herd){
   if(!a.side&&p.s>a.home-18-4*sin(a.phase)){
     a.side=a.origin<p.x+clamp(p.vx*.44,-3.2,3.2)?-1:1
     a.target=clamp(a.origin+a.side*(3.7+1.9*cos(a.phase)),-10,10)
     if(abs(a.target-p.x)<1.7)a.target=clamp(p.x+a.side*2.5,-10,10)
   }
   const dx=(a.side?a.target:a.origin+.43*sin(p.t*.91+a.phase))-a.x
   a.speed=damp(a.speed,clamp(dx*3,-5.1,5.1),8,h)
   a.x+=a.speed*h
   a.s=a.home+(a.side?1.3:0)*smooth(46,83,p.s)+.26*sin(a.phase+p.t)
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
function lateralDrag(s,x,vx,v,dir){
 const curve=trailNo?smooth(32,84,s):smooth(275,364,s)
 const glide=curve*tangent(s)*v*(extended?trail.glide:polar?.49:temple?.55:.59)
 const resistance=(dir?2.22:3.65)-curve*(dir?.55:1.03)-lake(s)*.42
 const curb=town(s)*Math.sign(x-road(s))*smooth(6.5,10.8,abs(x-road(s)))*34
 return (vx-glide)*resistance+curb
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
const powerPose=(flip,spin,grab)=>flip?(spin?9:flip<0?7:8):3+Number(grab)+2*Number(spin)
class Journey extends Run{
 constructor(contacts,skis,notify=()=>{},kit=0){
    super(contacts,notify)
    this.kit=league?kit:0;this.poseId=this.poseHeld=this.poseLevel=0
    this.drive=this.charge=this.grace=0;this.power=false
    this.skis=skis;this.slipping=this.frames=this.prev=0
    this.cross=this.push=0
    this.warmth=100;this.status='go';this.branch='';this.toasty=false;this.near=0;this.edgeBonus=false
    this.herd=shepherds();this.huts=0;this.peaks=[];this.inputs=[];this.moments=[];this.seeks=[]
    this.v=11.6;this.pitch=Math.atan(gs(0,0));this.roll=Math.atan(gx(0,0))
 }
 award(name,value){
    super.award(name,value)
    this.peaks.push([this.t,name,value*this.combo])
 }
 launch(lift,slope,exit=0){
    // Allow one thumb to leave the accelerator and press jump.
    this.power=this.grace>0
    this.charge=this.grace=this.drive=0
    super.launch(lift+(this.power?.98:0),slope,exit)
 }
 crash(reason){
    this.power=false
    this.drive=this.charge=this.grace=this.poseId=this.poseLevel=this.poseHeld=0
    super.crash(reason)
 }
 poweredTrick(labels,turns,flip){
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
    super.land(input,slope)
    this.power=false
    if(pose&&!this.stun)this.award(pose===2?'扭身抓板':'飞燕展臂',pose===2?460:260)
    this.poseId=this.poseHeld=this.poseLevel=0
 }
 advance(mask){
    if(this.status!=='go')return
    if(this.frames%240===0&&!this.replaying){
      const state={}
      for(const k in this)if(['number','boolean','string'].includes(typeof this[k]))state[k]=this[k]
      this.seeks.push({state,index:this.inputs.length,herd:this.s<125?this.herd.map(a=>({...a})):null})
    }
    if(mask!==this.prev)this.inputs.push([this.frames,mask])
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
      const pose=move.grab&&this.kit&2?2:1
      if(this.poseId!==pose)this.poseHeld=0
      this.poseId=pose;this.poseHeld+=dt
    }
    if(this.air&&this.power&&!this.poseHeld){
       const spin=abs(this.rotation)>.93||abs(this.omega)>4.5
       this.poseId=powerPose(this.flipV,spin,this.grab>.35||this.grabbed>.13)
       this.poseLevel=span(this.air/this.flightT,.025,.27,.64,.94)
    }else this.poseLevel=damp(this.poseLevel,this.air&&move.brake&&this.poseId?1:0,14,dt)
    if(!this.air&&move.brake&&this.kit&4)this.v=Math.max(7.5,this.v-dt*1.8*this.brake)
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
    this.v=Math.max(6,this.v-dt*(deep*6.9+(this.x<road(this.s)?fork(this.s)*.87:0)+.005*this.vx*this.vx))
    const from=this.s
    super.step(move)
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
 if(league&&(!Number.isInteger(data.kit)||data.kit<0||data.kit>31))throw Error('雪票版本不符')
 const p=startingLane(new Journey(contacts,data.skis,undefined,data.kit),data.lane)
 if(league)p.style=league.look(data.style,p.skis)
 let i=0,m=0
 for(let frame=0;frame<maxFrames&&p.status==='go';frame++){
    if(data.keys[i]?.[0]===frame)m=data.keys[i++][1]
    p.advance(m)
 }
 return p
}

const demos=Object.fromEntries(trail.lines.map((name,i)=>[name, {kit:0,...[[{"v":2,"skis":true,"keys":[[686,1],[700,0],[714,1],[728,0],[742,1],[756,0],[770,1],[784,0],[798,1],[826,0],[840,1],[868,0],[882,1],[910,0],[924,1],[952,0],[966,1],[980,0],[994,1],[1008,0],[1022,1],[1036,0],[1064,1],[1078,0],[1988,2],[2030,0],[2044,2],[2058,0],[2072,2],[2100,0],[2114,2],[2142,0],[2156,2],[2198,0],[2212,2],[2268,0],[2282,2],[2324,0],[2338,2],[2380,0],[2394,2],[2422,0],[2436,2],[2450,0],[2464,2],[2478,0],[2492,2],[2520,0],[2534,2],[2548,0],[2562,2],[2576,0],[2604,2],[2618,0],[2646,2],[2660,0],[2688,2],[2702,0],[2730,2],[2744,0],[3010,1],[3024,0],[3052,1],[3066,0],[3094,1],[3108,0],[3136,1],[3150,0],[3164,1],[3178,0],[3192,1],[3206,0],[3220,1],[3234,0],[3248,1],[3262,0],[3276,1],[3290,0],[3304,1],[3318,0],[3332,1],[3360,0],[3374,1],[3388,0],[3402,1],[3416,0],[3430,1],[3444,0],[3458,1],[3472,0],[3500,1],[3514,0],[3528,1],[3542,0],[3570,1],[3584,0],[3598,1],[3612,0],[3640,1],[3654,0],[3682,1],[3696,0],[3752,1],[3766,0],[3864,1],[3878,0],[4018,2],[4032,0],[4074,2],[4088,0],[4116,2],[4130,0],[4144,2],[4158,0],[4186,2],[4200,0],[4214,2],[4228,0],[4242,2],[4256,0],[4270,2],[4284,0],[4298,2],[4312,0],[4326,2],[4340,0],[4354,2],[4368,0],[4382,2],[4396,0],[4410,2],[4424,0],[4438,2],[4452,0],[4466,2],[4480,0],[4494,2],[4508,0],[4522,2],[4536,0],[4550,2],[4564,0],[4578,2],[4592,0],[4620,2],[4634,0],[4662,2],[4676,0],[4690,2],[4704,0],[4732,2],[4746,0],[4774,2],[4788,0],[4830,2],[4844,0],[4886,2],[4900,0],[4956,2],[4970,0],[5152,1],[5166,0],[5194,1],[5208,0],[5236,1],[5250,0],[5264,1],[5292,0],[5306,1],[5320,0],[5334,1],[5348,0],[5362,1],[5376,0],[5390,1],[5418,0],[5432,1],[5446,0],[5460,1],[5474,0],[5488,1],[5502,0],[5516,1],[5530,0],[5544,1],[5558,0],[5572,1],[5586,0],[5600,1],[5614,0],[5642,1],[5656,0],[5670,1],[5684,0],[5712,1],[5726,0],[5768,1],[5782,0],[6006,2],[6020,0],[6048,2],[6062,0],[6090,2],[6104,0],[6118,2],[6132,0],[6146,2],[6160,0],[6174,2],[6188,0],[6202,2],[6216,0],[6230,2],[6244,0],[6258,2],[6272,0],[6286,2],[6300,0],[6314,2],[6328,0],[6342,2],[6356,0],[6370,2],[6384,0],[6398,2],[6412,0],[6440,2],[6454,0],[6468,2],[6482,0],[6510,2],[6524,0],[6664,1],[6706,0],[6916,1],[6930,0],[6958,1],[6972,0],[6986,1],[7000,0],[7028,1],[7042,0],[7056,1],[7070,0],[7084,1],[7098,0],[7112,1],[7126,0],[7140,1],[7154,0],[7168,1],[7196,0],[7210,1],[7224,0],[7238,1],[7252,0],[7266,1],[7280,0],[7294,1],[7308,0],[7336,1],[7350,0],[7364,1],[7378,0],[7392,1],[7406,0],[7420,1],[7434,0],[7462,1],[7476,0],[7490,1],[7504,0],[7546,1],[7560,0],[7588,1],[7602,0],[7644,1],[7658,0],[7714,1],[7728,0],[7966,2],[7980,0],[8036,2],[8050,0],[8078,2],[8092,0],[8106,2],[8120,0],[8148,2],[8162,0],[8176,2],[8190,0],[8204,2],[8218,0],[8246,2],[8260,0],[8274,2],[8288,0],[8316,2],[8330,0],[8344,2],[8358,0],[8372,2],[8386,0],[8414,2],[8428,0],[8456,2],[8470,0],[8484,2],[8498,0],[8526,2],[8540,0],[8568,2],[8582,0],[8610,2],[8624,0],[8666,2],[8680,0],[8722,2],[8736,0],[8792,2],[8806,0],[9030,1],[9044,0],[9072,1],[9086,0],[9100,1],[9114,0],[9142,1],[9156,0],[9170,1],[9184,0],[9198,1],[9212,0],[9226,1],[9240,0],[9254,1],[9282,0],[9296,1],[9310,0],[9324,1],[9338,0],[9352,1],[9366,0],[9380,1],[9394,0],[9408,1],[9422,0],[9436,1],[9450,0],[9464,1],[9478,0],[9492,1],[9506,0],[9520,1],[9534,0],[9548,1],[9562,0],[9576,1],[9590,0],[9618,1],[9632,0],[9646,1],[9660,0],[9702,1],[9716,0],[9758,1],[9772,0],[9842,1],[9856,0],[10010,2],[10024,0],[10038,2],[10052,0],[10080,2],[10094,0],[10108,2],[10122,0],[10136,2],[10164,0],[10178,2],[10192,0],[10206,2],[10234,0],[10248,2],[10262,0],[10276,2],[10290,0],[10304,2],[10318,0],[10332,2],[10346,0],[10360,2],[10374,0],[10402,2],[10416,0],[10514,1],[10584,0],[10640,1],[10654,0],[10710,1],[10724,0],[10752,1],[10766,0],[10794,1],[10808,0],[10822,1],[10836,0],[10850,1],[10878,0],[10892,1],[10906,0],[10920,1],[10948,0],[10962,1],[10990,0],[11004,1],[11032,0],[11046,1],[11060,0],[11074,1],[11088,0],[11102,1],[11116,0],[11144,1],[11158,0],[11172,1],[11186,0],[11200,1],[11214,0],[11242,1],[11256,0],[11284,1],[11298,0],[11522,2],[11536,0],[11564,2],[11578,0],[11606,2],[11620,0],[11634,2],[11648,0],[11662,2],[11676,0],[11690,2],[11704,0],[11718,2],[11732,0],[11746,2],[11760,0],[11774,2],[11788,0],[11802,2],[11830,0],[11844,2],[11858,0],[11872,2],[11886,0],[11900,2],[11914,0],[11928,2],[11942,0],[11956,2],[11970,0],[11984,2],[11998,0],[12012,2],[12026,0],[12040,2],[12054,0],[12068,2],[12082,0],[12110,2],[12124,0],[12138,2],[12152,0],[12180,2],[12194,0],[12292,1],[12404,0],[12768,1],[12782,0],[12852,1],[12866,0],[12908,1],[12922,0],[12964,1],[12978,0],[13006,1],[13020,0],[13048,1],[13062,0],[13104,1],[13118,0],[13132,1],[13146,0],[13174,1],[13188,0],[13216,1],[13230,0],[13258,1],[13272,0],[13286,1],[13300,0],[13328,1],[13342,0],[13370,1],[13384,0],[13426,1],[13440,0],[13482,1],[13496,0],[13524,1],[13538,0],[13580,1],[13594,0],[13622,1],[13636,0],[13664,1],[13678,0],[13720,1],[13734,0],[13762,1],[13776,0],[13832,1],[13846,0],[13888,1],[13902,0],[13958,1],[13972,0],[14028,1],[14042,0],[14084,1],[14098,0],[14154,1],[14168,0],[14238,1],[14252,0],[14686,2],[14700,0],[14770,2],[14784,0],[14840,2],[14854,0],[14882,2],[14896,0],[14938,2],[14952,0],[14980,2],[14994,0],[15022,2],[15036,0],[15064,2],[15078,0],[15120,2],[15134,0],[15162,2],[15176,0],[15204,2],[15218,0],[15246,2],[15260,0],[15274,2],[15288,0],[15330,2],[15344,0],[15372,2],[15386,0],[15400,2],[15414,0],[15442,2],[15456,0],[15484,2],[15498,0],[15526,2],[15540,0],[15568,2],[15582,0],[15610,2],[15624,0],[15652,2],[15666,0],[15694,2],[15708,0],[15750,2],[15764,0],[15806,2],[15820,0],[15848,2],[15862,0],[15904,2],[15918,0],[15960,2],[15974,0],[16030,2],[16044,0],[16086,2],[16100,0],[16114,2],[16142,0],[16156,2],[16184,0],[16212,2],[16226,0],[16366,2],[16380,0],[16506,2],[16520,0],[16702,1],[16716,0],[16758,1],[16772,0],[16814,1],[16828,0],[16856,1],[16870,0],[16898,1],[16912,0],[16926,1],[16940,0],[16968,1],[16982,0],[16996,1],[17010,0],[17038,1],[17052,0],[17080,1],[17094,0],[17108,1],[17122,0],[17150,1],[17164,0],[17178,1],[17192,0],[17220,1],[17234,0],[17248,1],[17262,0],[17290,1],[17304,0],[17332,1],[17346,0],[17374,1],[17388,0],[17416,1],[17430,0],[17486,1],[17500,0],[17556,1],[17570,0],[17808,2],[17822,0],[17850,2],[17864,0],[17892,2],[17906,0],[17920,2],[17934,0],[17962,2],[17976,0],[17990,2],[18004,0],[18018,2],[18032,0],[18046,2],[18060,0],[18074,2],[18088,0],[18102,2],[18116,0],[18144,2],[18158,0],[18172,2],[18186,0],[18200,2],[18214,0],[18228,2],[18242,0],[18270,2],[18284,0],[18298,2],[18312,0],[18340,2],[18354,0],[18368,2],[18382,0],[18410,2],[18424,0],[18466,2],[18480,0],[18508,2],[18522,0],[18564,2],[18578,0],[18830,1],[18844,0],[18872,1],[18886,0],[18900,1],[18914,0],[18928,1],[18942,0],[18956,1],[18984,0],[18998,1],[19012,0],[19026,1],[19054,0],[19068,1],[19082,0],[19096,1],[19124,0],[19138,1],[19152,0],[19166,1],[19180,0],[19194,1],[19208,0],[19222,1],[19236,0],[19264,1],[19278,0],[19292,1],[19306,0],[19334,1],[19348,0],[19376,1],[19390,0],[19516,2],[19656,0],[19670,2],[19684,0],[19712,2],[19726,0],[19754,2],[19768,0],[19782,2],[19796,0],[19824,2],[19838,0],[19852,2],[19866,0],[19880,2],[19894,0],[19908,2],[19922,0],[19936,2],[19950,0],[19964,2],[19978,0],[20006,2],[20020,0],[20034,2],[20048,0],[20062,2],[20076,0],[20090,2],[20104,0],[20132,2],[20146,0],[20160,2],[20174,0],[20202,2],[20216,0],[20244,2],[20258,0],[20286,2],[20300,0],[20328,2],[20342,0],[20398,2],[20412,0],[20510,2],[20524,0],[20622,1],[20636,0],[20664,1],[20678,0],[20720,1],[20734,0],[20748,1],[20762,0],[20776,1],[20790,0],[20804,1],[20818,0],[20832,1],[21014,0],[21042,1],[21056,0],[21070,1],[21084,0],[21112,1],[21126,0],[21140,1],[21154,0],[21168,1],[21182,0],[21196,1],[21210,0],[21238,1],[21252,0],[21266,1],[21280,0],[21308,1],[21322,0],[21350,1],[21364,0],[21392,1],[21406,0],[21434,1],[21448,0],[21476,1],[21490,0],[21532,1],[21546,0],[21602,1],[21616,0],[21714,1],[21728,0],[21798,1],[21812,0],[21840,1],[21854,0],[21924,1],[21938,0],[21994,2],[22008,0],[22036,2],[22050,0],[22064,2],[22078,0],[22106,2],[22134,0],[22148,2],[22162,0],[22176,2],[22190,0],[22204,2],[22232,0],[22246,2],[22260,0],[22274,2],[22288,0],[22302,2],[22316,0],[22344,2],[22358,0],[22386,2],[22400,0],[22428,2],[22442,0],[22568,1],[22582,0],[22610,1],[22624,0],[22638,1],[22652,0],[22666,1],[22680,0],[22694,1],[22708,0],[22722,1],[22750,0],[22764,1],[22792,0],[22806,1],[22820,0],[22834,1],[22862,0],[22876,1],[22890,0],[22918,1],[22932,0],[22946,1],[22960,0],[23156,2],[23170,0],[23198,2],[23212,0],[23240,2],[23254,0],[23282,2],[23296,0],[23338,2],[23352,0],[23408,2],[23422,0],[23534,1],[23548,0],[23562,1],[23576,0],[23590,1],[23604,0],[23618,1],[23632,0],[23646,1],[23660,0],[23674,1],[23702,0],[23716,1],[23744,0],[23758,1],[23786,0],[23800,1],[23814,0],[23828,1],[23856,0],[23870,1],[23884,0],[23898,1],[23912,0],[23940,1],[23954,0],[23996,1],[24010,0],[24066,2],[24080,0],[24094,2],[24108,0],[24122,2],[24136,0],[24150,2],[24164,0],[24178,2],[24206,0],[24220,2],[24234,0],[24248,2],[24262,0],[24276,2],[24290,0],[24318,2],[24332,0],[24360,2],[24374,0],[24402,2],[24416,0],[24430,2],[24444,0],[24472,2],[24486,0],[24514,2],[24528,0],[24570,2],[24584,0],[24612,2],[24626,0],[24668,2],[24682,0],[24724,2],[24738,0],[24864,2],[24878,0],[25060,1],[25074,0],[25116,1],[25130,0],[25158,1],[25172,0],[25186,1],[25200,0],[25214,1],[25242,0],[25256,1],[25284,0],[25298,1],[25340,0],[25354,1],[25410,0],[25424,1],[25466,0],[25480,1],[25508,0],[25522,1],[25550,0],[25564,1],[25592,0],[25606,1],[25634,0],[25648,1],[25662,0],[25676,1],[25704,0],[25732,1],[25746,0],[25774,1],[25788,0],[25844,1],[25858,0],[26166,2],[26180,0],[26222,2],[26236,0],[26278,2],[26292,0],[26320,2],[26334,0],[26362,2],[26376,0],[26418,2],[26432,0],[26460,2],[26474,0],[26502,2],[26516,0],[26544,2],[26558,0],[26586,2],[26600,0],[26642,2],[26656,0],[26698,2],[26712,0],[26754,2],[26768,0],[26810,2],[26824,0],[26922,1],[26992,0],[27048,2],[27062,0],[27118,2],[27132,0],[27174,2],[27188,0],[27216,2],[27230,0],[27258,2],[27272,0],[27356,2],[27370,0],[27454,1],[27468,0],[27524,1],[27538,0],[27566,1],[27580,0],[27594,1],[27608,0],[27636,1],[27650,0],[27664,1],[27678,0],[27692,1],[27706,0],[27720,1],[27734,0],[27762,1],[27776,0],[27804,1],[27818,0],[27846,1],[27860,0],[27888,1],[27902,0],[28098,2],[28112,0],[28140,2],[28154,0],[28182,2],[28196,0],[28210,2],[28224,0],[28238,2],[28252,0],[28266,2],[28280,0],[28294,2],[28322,0],[28336,2],[28364,0],[28378,2],[28392,0],[28406,2],[28420,0],[28434,2],[28448,0],[28462,2],[28476,0],[28490,2],[28504,0],[28518,2],[28532,0],[28546,2],[28560,0],[28588,2],[28602,0],[28616,2],[28630,0],[28644,2],[28658,0],[28686,2],[28700,0],[28742,2],[28756,0],[28812,2],[28826,0],[29022,1],[29036,0],[29078,1],[29092,0],[29120,1],[29134,0],[29162,1],[29176,0],[29190,1],[29204,0],[29232,1],[29246,0],[29260,1],[29274,0],[29288,1],[29302,0],[29316,1],[29330,0],[29344,1],[29358,0],[29372,1],[29386,0],[29414,1],[29428,0],[29442,1],[29456,0],[29484,1],[29498,0],[29526,1],[29540,0],[29568,1],[29582,0],[29596,1],[29610,0],[29638,1],[29652,0],[29666,1],[29680,0],[29694,1],[29750,0],[29946,1],[29960,0],[30072,2],[30086,0],[30156,2],[30170,0],[30198,2],[30212,0],[30240,2],[30254,0],[30282,2],[30296,0],[30324,2],[30338,0],[30352,2],[30366,0],[30394,2],[30408,0],[30422,2],[30436,0],[30450,2],[30464,0],[30492,2],[30506,0],[30520,2],[30534,0],[30562,2],[30576,0],[30590,2],[30604,0],[30632,2],[30646,0],[30660,2],[30674,0],[30702,2],[30716,0],[30744,2],[30758,0],[30800,2],[30814,0],[30842,2],[30856,0],[30884,2],[30898,0],[30968,2],[30982,0],[31066,2],[31080,0],[31318,1],[31332,0],[31374,1],[31388,0],[31444,1],[31458,0],[31486,1],[31500,0],[31528,1],[31542,0],[31584,1],[31598,0],[31626,1],[31640,0],[31682,1],[31696,0],[31724,1],[31738,0],[31794,1],[31808,0],[31822,1],[31836,0],[31864,1],[31878,0],[32074,1],[32088,0],[32340,2],[32354,0],[32452,2],[32466,0],[32620,2],[32634,0]]},{"v":2,"skis":false,"keys":[[686,2],[700,0],[714,2],[728,0],[742,2],[756,0],[770,2],[798,0],[812,2],[854,0],[868,2],[910,0],[924,2],[938,0],[952,2],[980,0],[994,2],[1008,0],[1022,2],[1036,0],[1064,2],[1078,0],[1190,2],[1204,0],[2002,2],[2170,0],[2184,2],[2198,0],[2226,2],[2240,0],[2268,2],[2282,0],[2324,2],[2338,0],[2618,2],[2632,0],[2730,2],[2744,0],[2898,1],[2912,0],[2940,1],[2954,0],[2982,1],[2996,0],[3024,1],[3038,0],[3052,1],[3066,0],[3080,1],[3094,0],[3108,1],[3122,0],[3136,1],[3164,0],[3178,1],[3192,0],[3206,1],[3234,0],[3248,1],[3262,0],[3276,1],[3304,0],[3318,1],[3332,0],[3346,1],[3360,0],[3388,1],[3402,0],[3416,1],[3430,0],[3444,1],[3458,0],[3472,1],[3486,0],[3514,1],[3528,0],[3542,1],[3556,0],[3584,1],[3598,0],[3654,1],[3668,0],[3766,1],[3780,0],[3920,2],[3934,0],[3976,2],[3990,0],[4018,2],[4032,0],[4046,2],[4060,0],[4074,2],[4088,0],[4102,2],[4116,0],[4130,2],[4144,0],[4158,2],[4172,0],[4186,2],[4200,0],[4214,2],[4242,0],[4256,2],[4270,0],[4284,2],[4298,0],[4312,2],[4326,0],[4340,2],[4354,0],[4368,2],[4382,0],[4396,2],[4410,0],[4424,2],[4438,0],[4452,2],[4466,0],[4480,2],[4494,0],[4508,2],[4522,0],[4550,2],[4564,0],[4578,2],[4592,0],[4620,2],[4634,0],[4648,2],[4662,0],[4704,2],[4718,0],[4760,2],[4774,0],[4802,2],[4816,0],[5082,1],[5096,0],[5110,1],[5124,0],[5138,1],[5152,0],[5166,1],[5180,0],[5194,1],[5208,0],[5222,1],[5250,0],[5264,1],[5278,0],[5292,1],[5320,0],[5334,1],[5362,0],[5376,1],[5390,0],[5404,1],[5418,0],[5432,1],[5446,0],[5460,1],[5474,0],[5488,1],[5502,0],[5516,1],[5530,0],[5558,1],[5572,0],[5586,1],[5600,0],[5628,1],[5642,0],[5684,1],[5698,0],[5894,2],[5908,0],[5936,2],[5950,0],[5964,2],[5978,0],[5992,2],[6006,0],[6020,2],[6034,0],[6048,2],[6062,0],[6076,2],[6090,0],[6104,2],[6118,0],[6132,2],[6146,0],[6160,2],[6174,0],[6188,2],[6216,0],[6230,2],[6244,0],[6258,2],[6272,0],[6286,2],[6300,0],[6328,2],[6342,0],[6356,2],[6370,0],[6398,2],[6412,0],[6426,2],[6440,0],[6496,1],[6608,0],[6748,1],[6762,0],[6818,1],[6832,0],[6860,1],[6874,0],[6888,1],[6902,0],[6930,1],[6944,0],[6958,1],[6972,0],[6986,1],[7014,0],[7028,1],[7042,0],[7056,1],[7070,0],[7084,1],[7098,0],[7112,1],[7140,0],[7154,1],[7168,0],[7182,1],[7196,0],[7210,1],[7224,0],[7238,1],[7252,0],[7266,1],[7280,0],[7294,1],[7308,0],[7322,1],[7336,0],[7364,1],[7378,0],[7392,1],[7406,0],[7434,1],[7448,0],[7476,1],[7490,0],[7532,1],[7546,0],[7588,1],[7602,0],[7672,1],[7686,0],[7854,2],[7868,0],[7924,2],[7938,0],[7966,2],[7980,0],[8008,2],[8022,0],[8036,2],[8050,0],[8064,2],[8078,0],[8106,2],[8120,0],[8134,2],[8148,0],[8162,2],[8176,0],[8204,2],[8218,0],[8232,2],[8246,0],[8260,2],[8274,0],[8288,2],[8302,0],[8316,2],[8330,0],[8358,2],[8372,0],[8400,2],[8414,0],[8428,2],[8442,0],[8470,2],[8484,0],[8498,2],[8512,0],[8554,2],[8568,0],[8610,2],[8624,0],[8666,2],[8680,0],[8736,2],[8750,0],[8932,1],[8946,0],[8974,1],[8988,0],[9016,1],[9030,0],[9044,1],[9058,0],[9072,1],[9086,0],[9100,1],[9114,0],[9128,1],[9142,0],[9156,1],[9184,0],[9198,1],[9212,0],[9226,1],[9254,0],[9268,1],[9282,0],[9296,1],[9310,0],[9324,1],[9338,0],[9352,1],[9366,0],[9380,1],[9394,0],[9408,1],[9422,0],[9436,1],[9450,0],[9464,1],[9478,0],[9492,1],[9506,0],[9520,1],[9534,0],[9548,1],[9562,0],[9590,1],[9604,0],[9646,1],[9660,0],[9702,1],[9716,0],[9786,1],[9800,0],[9912,2],[9926,0],[9954,2],[9968,0],[9982,2],[9996,0],[10010,2],[10024,0],[10038,2],[10052,0],[10066,2],[10094,0],[10108,2],[10136,0],[10150,2],[10164,0],[10178,2],[10192,0],[10206,2],[10220,0],[10234,2],[10248,0],[10262,2],[10290,0],[10318,2],[10332,0],[10444,1],[10500,0],[10570,1],[10584,0],[10640,1],[10654,0],[10682,1],[10696,0],[10710,1],[10724,0],[10738,1],[10752,0],[10766,1],[10794,0],[10808,1],[10836,0],[10850,1],[10878,0],[10892,1],[10920,0],[10934,1],[10962,0],[10976,1],[10990,0],[11004,1],[11018,0],[11032,1],[11046,0],[11060,1],[11074,0],[11088,1],[11102,0],[11130,1],[11144,0],[11158,1],[11172,0],[11200,1],[11214,0],[11270,1],[11284,0],[11410,2],[11424,0],[11466,2],[11480,0],[11508,2],[11522,0],[11536,2],[11550,0],[11564,2],[11578,0],[11592,2],[11606,0],[11620,2],[11634,0],[11648,2],[11676,0],[11690,2],[11704,0],[11718,2],[11732,0],[11746,2],[11774,0],[11788,2],[11802,0],[11816,2],[11844,0],[11858,2],[11872,0],[11886,2],[11900,0],[11914,2],[11928,0],[11942,2],[11956,0],[11970,2],[11984,0],[11998,2],[12012,0],[12040,2],[12054,0],[12068,2],[12082,0],[12096,2],[12110,0],[12143,72],[12264,73],[12334,72],[12354,0],[12712,1],[12726,0],[12782,1],[12796,0],[12838,1],[12852,0],[12880,1],[12894,0],[12936,1],[12950,0],[12978,1],[12992,0],[13020,1],[13034,0],[13048,1],[13062,0],[13090,1],[13104,0],[13132,1],[13146,0],[13160,1],[13174,0],[13202,1],[13216,0],[13230,1],[13244,0],[13272,1],[13286,0],[13314,1],[13328,0],[13370,1],[13384,0],[13412,1],[13426,0],[13454,1],[13468,0],[13510,1],[13524,0],[13552,1],[13566,0],[13594,1],[13608,0],[13636,1],[13650,0],[13678,1],[13692,0],[13734,1],[13748,0],[13804,1],[13818,0],[13860,1],[13874,0],[13930,1],[13944,0],[13986,1],[14000,0],[14042,1],[14056,0],[14112,1],[14126,0],[14210,1],[14224,0],[14588,2],[14602,0],[14672,2],[14686,0],[14742,2],[14756,0],[14798,2],[14812,0],[14840,2],[14854,0],[14882,2],[14896,0],[14924,2],[14938,0],[14966,2],[14980,0],[15008,2],[15022,0],[15064,2],[15078,0],[15106,2],[15120,0],[15134,2],[15148,0],[15176,2],[15190,0],[15204,2],[15218,0],[15246,2],[15260,0],[15288,2],[15302,0],[15316,2],[15330,0],[15358,2],[15372,0],[15400,2],[15414,0],[15428,2],[15442,0],[15470,2],[15484,0],[15512,2],[15526,0],[15554,2],[15568,0],[15596,2],[15610,0],[15638,2],[15652,0],[15694,2],[15708,0],[15736,2],[15750,0],[15792,2],[15806,0],[15834,2],[15848,0],[15890,2],[15904,0],[15960,2],[15974,0],[16016,2],[16030,0],[16044,2],[16072,0],[16086,2],[16114,0],[16128,2],[16142,0],[16240,2],[16254,0],[16380,2],[16394,0],[16674,1],[16688,0],[16716,1],[16730,0],[16758,1],[16772,0],[16800,1],[16814,0],[16842,1],[16856,0],[16870,1],[16884,0],[16912,1],[16926,0],[16940,1],[16954,0],[16968,1],[16982,0],[17010,1],[17024,0],[17038,1],[17052,0],[17080,1],[17094,0],[17108,1],[17122,0],[17136,1],[17150,0],[17178,1],[17192,0],[17206,1],[17220,0],[17234,1],[17248,0],[17276,1],[17290,0],[17332,1],[17346,0],[17374,1],[17388,0],[17430,1],[17444,0],[17514,1],[17528,0],[17738,2],[17752,0],[17780,2],[17794,0],[17822,2],[17836,0],[17850,2],[17864,0],[17878,2],[17892,0],[17906,2],[17920,0],[17934,2],[17948,0],[17962,2],[17976,0],[17990,2],[18004,0],[18018,2],[18032,0],[18060,2],[18074,0],[18088,2],[18102,0],[18116,2],[18130,0],[18144,2],[18158,0],[18172,2],[18186,0],[18200,2],[18214,0],[18242,2],[18256,0],[18270,2],[18284,0],[18298,2],[18312,0],[18340,2],[18354,0],[18382,2],[18396,0],[18438,2],[18452,0],[18480,2],[18494,0],[18536,2],[18550,0],[18746,1],[18760,0],[18788,1],[18802,0],[18816,1],[18830,0],[18844,1],[18858,0],[18872,1],[18886,0],[18900,1],[18914,0],[18928,1],[18956,0],[18970,1],[18998,0],[19012,1],[19040,0],[19054,1],[19068,0],[19082,1],[19110,0],[19124,1],[19138,0],[19152,1],[19166,0],[19180,1],[19194,0],[19222,1],[19236,0],[19250,1],[19264,0],[19292,1],[19306,0],[19348,1],[19362,0],[19446,2],[19614,0],[19628,2],[19642,0],[19656,2],[19670,0],[19698,2],[19712,0],[19740,2],[19754,0],[19768,2],[19782,0],[19796,2],[19810,0],[19824,2],[19838,0],[19852,2],[19866,0],[19880,2],[19894,0],[19908,2],[19922,0],[19936,2],[19950,0],[19964,2],[19978,0],[19992,2],[20006,0],[20020,2],[20034,0],[20062,2],[20076,0],[20090,2],[20104,0],[20118,2],[20132,0],[20160,2],[20174,0],[20202,2],[20216,0],[20244,2],[20258,0],[20286,2],[20300,0],[20342,2],[20356,0],[20440,2],[20454,0],[20580,1],[20594,0],[20636,1],[20650,0],[20664,1],[20678,0],[20706,1],[20720,0],[20734,1],[20762,0],[20776,1],[20972,0],[20986,1],[21000,0],[21014,1],[21028,0],[21056,1],[21070,0],[21084,1],[21098,0],[21112,1],[21126,0],[21140,1],[21154,0],[21168,1],[21182,0],[21196,1],[21210,0],[21238,1],[21252,0],[21266,1],[21280,0],[21308,1],[21322,0],[21350,1],[21364,0],[21392,1],[21406,0],[21434,1],[21448,0],[21490,1],[21504,0],[21546,1],[21560,0],[21644,1],[21658,0],[21728,1],[21742,0],[21784,1],[21798,0],[21840,1],[21854,0],[21980,2],[21994,0],[22008,2],[22022,0],[22036,2],[22050,0],[22064,2],[22078,0],[22092,2],[22106,0],[22120,2],[22134,0],[22148,2],[22176,0],[22190,2],[22218,0],[22232,2],[22246,0],[22260,2],[22274,0],[22288,2],[22302,0],[22330,2],[22344,0],[22372,2],[22386,0],[22442,2],[22456,0],[22498,1],[22512,0],[22540,1],[22554,0],[22582,1],[22596,0],[22610,1],[22638,0],[22652,1],[22666,0],[22680,1],[22708,0],[22722,1],[22750,0],[22764,1],[22792,0],[22806,1],[22820,0],[22834,1],[22848,0],[22862,1],[22876,0],[22890,1],[22904,0],[22932,1],[22946,0],[23114,2],[23128,0],[23156,2],[23170,0],[23184,2],[23198,0],[23226,2],[23240,0],[23268,2],[23282,0],[23324,2],[23338,0],[23520,1],[23534,0],[23548,1],[23562,0],[23576,1],[23604,0],[23618,1],[23632,0],[23646,1],[23688,0],[23702,1],[23730,0],[23744,1],[23772,0],[23786,1],[23814,0],[23828,1],[23842,0],[23856,1],[23870,0],[23884,1],[23898,0],[23926,1],[23940,0],[24052,2],[24066,0],[24080,2],[24108,0],[24122,2],[24136,0],[24150,2],[24178,0],[24192,2],[24220,0],[24234,2],[24248,0],[24276,2],[24290,0],[24318,2],[24332,0],[24360,2],[24374,0],[24388,2],[24402,0],[24430,2],[24444,0],[24472,2],[24486,0],[24514,2],[24528,0],[24556,2],[24570,0],[24612,2],[24626,0],[24654,2],[24668,0],[24724,2],[24738,0],[25060,1],[25074,0],[25102,1],[25116,0],[25746,1],[25760,0],[25816,1],[25830,0],[26082,2],[26096,0],[26138,2],[26152,0],[26194,2],[26208,0],[26236,2],[26250,0],[26278,2],[26292,0],[26306,2],[26320,0],[26418,2],[26432,0],[26446,2],[26474,0],[26488,2],[26502,0],[26530,2],[26544,0],[26558,2],[26572,0],[26600,2],[26614,0],[26642,2],[26656,0],[26712,2],[26726,0],[26782,2],[26796,0],[26852,2],[26866,0],[26978,1],[26992,0],[27006,1],[27020,0],[27034,1],[27048,0],[27062,1],[27118,0],[27132,1],[27300,0],[27314,1],[27356,0],[27370,1],[27398,0],[27412,1],[27440,0],[27454,1],[27468,0],[27496,1],[27510,0],[27524,1],[27538,0],[27566,1],[27580,0],[27608,1],[27622,0],[27650,1],[27664,0],[27706,1],[27720,0],[27874,2],[27888,0],[27916,2],[27930,0],[27944,2],[27958,0],[27986,2],[28000,0],[28014,2],[28028,0],[28042,2],[28070,0],[28084,2],[28098,0],[28112,2],[28140,0],[28154,2],[28182,0],[28196,2],[28210,0],[28224,2],[28238,0],[28252,2],[28266,0],[28280,2],[28294,0],[28308,2],[28322,0],[28336,2],[28350,0],[28364,2],[28378,0],[28392,2],[28406,0],[28420,2],[28434,0],[28462,2],[28476,0],[28504,2],[28518,0],[28560,2],[28574,0],[28630,2],[28644,0],[28812,1],[28826,0],[28868,1],[28882,0],[28910,1],[28924,0],[28952,1],[28966,0],[28980,1],[28994,0],[29008,1],[29022,0],[29036,1],[29050,0],[29064,1],[29078,0],[29092,1],[29106,0],[29120,1],[29134,0],[29148,1],[29162,0],[29176,1],[29190,0],[29218,1],[29232,0],[29246,1],[29260,0],[29288,1],[29302,0],[29316,1],[29330,0],[29358,1],[29372,0],[29400,1],[29414,0],[29428,1],[29442,0],[29470,1],[29512,0],[29526,1],[29540,0],[29582,1],[29596,0],[29694,1],[29708,0],[29862,2],[29876,0],[29918,2],[29932,0],[29960,2],[29974,0],[30002,2],[30016,0],[30044,2],[30058,0],[30072,2],[30086,0],[30114,2],[30128,0],[30142,2],[30156,0],[30170,2],[30184,0],[30198,2],[30212,0],[30226,2],[30240,0],[30268,2],[30282,0],[30296,2],[30310,0],[30324,2],[30338,0],[30366,2],[30380,0],[30394,2],[30408,0],[30422,2],[30436,0],[30464,2],[30478,0],[30506,2],[30520,0],[30548,2],[30562,0],[30590,2],[30604,0],[30632,2],[30646,0],[30702,2],[30716,0],[30800,2],[30814,0],[31094,1],[31108,0],[31150,1],[31164,0],[31206,1],[31220,0],[31248,1],[31262,0],[31290,1],[31304,0],[31332,1],[31346,0],[31374,1],[31388,0],[31430,1],[31444,0],[31472,1],[31486,0],[31528,1],[31542,0],[31654,2],[31738,0],[32102,2],[32116,0],[32200,2],[32214,0],[32326,2],[32340,0]]}],[{"v":2,"trail":1,"skis":true,"keys":[[644,2],[658,0],[714,2],[728,0],[770,2],[784,0],[812,2],[826,0],[854,2],[868,0],[910,2],[924,0],[952,2],[966,0],[994,2],[1008,0],[1036,2],[1050,0],[1078,2],[1092,0],[1120,2],[1134,0],[1162,2],[1176,0],[1218,2],[1232,0],[1288,2],[1302,0],[1358,2],[1372,0],[1554,1],[1568,0],[1582,1],[1596,0],[1610,1],[1624,0],[1638,1],[1652,0],[1666,1],[1680,0],[1694,1],[1708,0],[1722,1],[1736,0],[1750,1],[1764,0],[1778,1],[1806,0],[1820,1],[1834,0],[1848,1],[1862,0],[1876,1],[1890,0],[1904,1],[1918,0],[1932,1],[1946,0],[1960,1],[1974,0],[1988,1],[2002,0],[2030,1],[2044,0],[2058,1],[2072,0],[2086,1],[2100,0],[2128,1],[2142,0],[2198,1],[2212,0],[2352,2],[2366,0],[2394,2],[2408,0],[2436,2],[2450,0],[2478,2],[2492,0],[2520,2],[2534,0],[2590,2],[2604,0],[2674,2],[2688,0],[3010,2],[3024,0],[3108,2],[3122,0],[3346,1],[3360,0],[3402,1],[3416,0],[3444,1],[3458,0],[3500,1],[3514,0],[3542,1],[3556,0],[3584,1],[3598,0],[3612,1],[3626,0],[3668,1],[3682,0],[3696,1],[3710,0],[3738,1],[3752,0],[3794,1],[3808,0],[3836,1],[3850,0],[3878,1],[3892,0],[3934,1],[3948,0],[3976,1],[3990,0],[4018,1],[4032,0],[4060,1],[4074,0],[4116,1],[4130,0],[4172,1],[4186,0],[4214,1],[4228,0],[4284,1],[4298,0],[4662,2],[4676,0],[4732,2],[4746,0],[4774,2],[4788,0],[4802,2],[4816,0],[4830,2],[4858,0],[4872,2],[4900,0],[4914,2],[4956,0],[4970,2],[4998,0],[5012,2],[5040,0],[5054,2],[5082,0],[5096,2],[5110,0],[5124,2],[5152,0],[5166,2],[5180,0],[5194,2],[5208,0],[5222,2],[5236,0],[5250,2],[5264,0],[5278,2],[5292,0],[5334,2],[5348,0],[5404,2],[5418,0],[5642,1],[5656,0],[5684,1],[5698,0],[5712,1],[5726,0],[5740,1],[5754,0],[5768,1],[5782,0],[5796,1],[5810,0],[5824,1],[5838,0],[5852,1],[5866,0],[5894,1],[5908,0],[5964,1],[5978,0],[5992,1],[6006,0],[6034,1],[6048,0],[6062,1],[6076,0],[6090,1],[6104,0],[6132,1],[6146,0],[6160,1],[6174,0],[6202,1],[6216,0],[6244,1],[6258,0],[6300,1],[6314,0],[6566,2],[6580,0],[6608,2],[6622,0],[6650,2],[6664,0],[6678,2],[6692,0],[6706,2],[6720,0],[6734,2],[6748,0],[6776,2],[6790,0],[6804,2],[6818,0],[6832,2],[6860,0],[6874,2],[6888,0],[6902,2],[6916,0],[6930,2],[6944,0],[6958,2],[6972,0],[6986,2],[7000,0],[7014,2],[7028,0],[7042,2],[7056,0],[7070,2],[7084,0],[7112,2],[7126,0],[7140,2],[7154,0],[7182,2],[7196,0],[7224,2],[7238,0],[7266,2],[7280,0],[7336,2],[7350,0],[7588,1],[7602,0],[7616,1],[7630,0],[7644,1],[7658,0],[7672,1],[7686,0],[7700,1],[7714,0],[7728,1],[7742,0],[7756,1],[7770,0],[7784,1],[7798,0],[7812,1],[7826,0],[7840,1],[7868,0],[7882,1],[7896,0],[7910,1],[7924,0],[7938,1],[7952,0],[7966,1],[7980,0],[7994,1],[8008,0],[8036,1],[8050,0],[8092,1],[8106,0],[8302,2],[8316,0],[8344,2],[8358,0],[8372,2],[8386,0],[8400,2],[8414,0],[8428,2],[8442,0],[8456,2],[8470,0],[8484,2],[8498,0],[8512,2],[8526,0],[8568,2],[8582,0],[8596,2],[8610,0],[8624,2],[8638,0],[8652,2],[8666,0],[8680,2],[8694,0],[8708,2],[8722,0],[8736,2],[8750,0],[8778,2],[8792,0],[8820,2],[8834,0],[8890,2],[8904,0],[9016,1],[9030,0],[9058,1],[9072,0],[9100,1],[9114,0],[9128,1],[9156,0],[9170,1],[9184,0],[9198,1],[9212,0],[9226,1],[9254,0],[9268,1],[9282,0],[9296,1],[9324,0],[9338,1],[9366,0],[9380,1],[9394,0],[9408,1],[9422,0],[9436,1],[9450,0],[9464,1],[9478,0],[9506,1],[9520,0],[9534,1],[9548,0],[9576,1],[9590,0],[9618,1],[9632,0],[9688,1],[9702,0],[9786,2],[9800,0],[9828,2],[9842,0],[9870,2],[9884,0],[9898,2],[9912,0],[9926,2],[9940,0],[9954,2],[9968,0],[9982,2],[9996,0],[10010,2],[10024,0],[10038,2],[10066,0],[10080,2],[10094,0],[10108,2],[10122,0],[10136,2],[10150,0],[10164,2],[10178,0],[10192,2],[10206,0],[10220,2],[10234,0],[10248,2],[10262,0],[10276,2],[10304,0],[10318,2],[10346,0],[10388,2],[10402,0],[10458,2],[10472,0],[10570,1],[10584,0],[10626,1],[10640,0],[10668,1],[10682,0],[10710,1],[10724,0],[10752,1],[10766,0],[10780,1],[10794,0],[10808,1],[10822,0],[10836,1],[10864,0],[10878,1],[10892,0],[10906,1],[10920,0],[10934,1],[10948,0],[10962,1],[10976,0],[10990,1],[11004,0],[11018,1],[11032,0],[11046,1],[11060,0],[11074,1],[11088,0],[11116,1],[11130,0],[11158,1],[11172,0],[11200,1],[11214,0],[11242,1],[11256,0],[11312,1],[11326,0],[11494,2],[11508,0],[11550,2],[11564,0],[11592,2],[11606,0],[11620,2],[11634,0],[11648,2],[11662,0],[11690,2],[11718,0],[11732,2],[11746,0],[11760,2],[11774,0],[11788,2],[11802,0],[11816,2],[11844,0],[11858,2],[11872,0],[11886,2],[11900,0],[11914,2],[11942,0],[11956,2],[11970,0],[11984,2],[11998,0],[12236,2],[12250,0],[12278,2],[12292,0],[12334,2],[12348,0],[12586,1],[12600,0],[12614,1],[12628,0],[12656,1],[12684,0],[12698,1],[12712,0],[12726,1],[12754,0],[12768,1],[12782,0],[12796,1],[12824,0],[12838,1],[12866,0],[12880,1],[12908,0],[12922,1],[12936,0],[12950,1],[12964,0],[12978,1],[12992,0],[13006,1],[13020,0],[13034,1],[13048,0],[13076,1],[13090,0],[13104,1],[13118,0],[13160,1],[13174,0],[13384,1],[13398,0],[13426,1],[13440,0],[13454,1],[13468,0],[13482,1],[13496,0],[13510,1],[13524,0],[13552,1],[13566,0],[13580,1],[13594,0],[13650,1],[13664,0],[13678,1],[13706,0],[13720,1],[13734,0],[13748,1],[13762,0],[13776,1],[13790,0],[13804,1],[13818,0],[13832,1],[13846,0],[13860,1],[13874,0],[13888,1],[13902,0],[13930,1],[13944,0],[13958,1],[13972,0],[14000,1],[14014,0],[14028,1],[14042,0],[14070,1],[14084,0],[14112,1],[14126,0],[14168,1],[14182,0],[14448,2],[14462,0],[14490,2],[14504,0],[14518,2],[14532,0],[14546,2],[14560,0],[14588,2],[14602,0],[14672,2],[14686,0],[14700,2],[14728,0],[14742,2],[14756,0],[14770,2],[14784,0],[14798,2],[14812,0],[14826,2],[14840,0],[14854,2],[14868,0],[14882,2],[14896,0],[14910,2],[14924,0],[14938,2],[14952,0],[14966,2],[14980,0],[14994,2],[15008,0],[15036,2],[15050,0],[15064,2],[15078,0],[15106,2],[15120,0],[15148,2],[15162,0],[15218,2],[15232,0],[15288,2],[15302,0],[15596,1],[15610,0],[15722,1],[15736,0],[15778,1],[15792,0],[15820,1],[15834,0],[15862,1],[15876,0],[15890,1],[15904,0],[15918,1],[15932,0],[15946,1],[15960,0],[15974,1],[16002,0],[16016,1],[16030,0],[16044,1],[16058,0],[16072,1],[16086,0],[16114,1],[16128,0],[16142,1],[16156,0],[16212,1],[16226,0],[16436,2],[16450,0],[16492,2],[16506,0],[16534,2],[16548,0],[16576,2],[16590,0],[16618,2],[16632,0],[16674,2],[16688,0],[16716,2],[16730,0],[16772,2],[16786,0],[17024,1],[17038,0],[17080,1],[17094,0],[17136,1],[17150,0],[17192,1],[17206,0],[17262,1],[17276,0],[17318,1],[17332,0],[17374,1],[17388,0],[17430,1],[17444,0],[17472,1],[17486,0],[17528,1],[17542,0],[17584,1],[17598,0],[17626,1],[17640,0],[17668,1],[17682,0],[17710,1],[17724,0],[17738,1],[17752,0],[17780,1],[17794,0],[17808,1],[17822,0],[17836,1],[17850,0],[17864,1],[17878,0],[17906,1],[17920,0],[17948,1],[17962,0],[17990,1],[18004,0],[18032,1],[18046,0],[18088,1],[18102,0],[18340,2],[18354,0],[18382,2],[18396,0],[18410,2],[18424,0],[18438,2],[18452,0],[18466,2],[18480,0],[18494,2],[18508,0],[18522,2],[18536,0],[18550,2],[18564,0],[18578,2],[18606,0],[18620,2],[18634,0],[18648,2],[18662,0],[18676,2],[18704,0],[18718,2],[18732,0],[18746,2],[18760,0],[18788,2],[18802,0],[18816,2],[18830,0],[18844,2],[18858,0],[18872,2],[18886,0],[18900,2],[18928,0],[18956,2],[18970,0],[19012,2],[19026,0],[19264,1],[19278,0],[19306,1],[19320,0],[19334,1],[19348,0],[19362,1],[19376,0],[19390,1],[19404,0],[19418,1],[19432,0],[19446,1],[19460,0],[19474,1],[19502,0],[19516,1],[19530,0],[19544,1],[19572,0],[19586,1],[19600,0],[19614,1],[19628,0],[19656,1],[19670,0],[19684,1],[19698,0],[19726,1],[19740,0],[19768,1],[19782,0],[19824,1],[19838,0],[20020,2],[20034,0],[20076,2],[20090,0],[20104,2],[20118,0],[20146,2],[20160,0],[20174,2],[20188,0],[20202,2],[20216,0],[20230,2],[20258,0],[20300,2],[20398,0],[20426,2],[20440,0],[20454,2],[20468,0],[20482,2],[20496,0],[20538,2],[20552,0],[20580,2],[20594,0],[20622,2],[20636,0],[20846,1],[20860,0],[20888,1],[20902,0],[20930,1],[20944,0],[20958,1],[20972,0],[20986,1],[21000,0],[21014,1],[21028,0],[21042,1],[21056,0],[21070,1],[21084,0],[21098,1],[21112,0],[21126,1],[21154,0],[21168,1],[21182,0],[21196,1],[21210,0],[21238,1],[21252,0],[21266,1],[21280,0],[21294,1],[21308,0],[21322,1],[21336,0],[21350,1],[21364,0],[21378,1],[21392,0],[21406,1],[21420,0],[21434,1],[21462,0],[21476,1],[21490,0],[21504,1],[21518,0],[21532,1],[21546,0],[21574,1],[21588,0],[21602,1],[21616,0],[21644,1],[21658,0],[21686,1],[21700,0],[21742,1],[21756,0],[21882,2],[21896,0],[21910,2],[21924,0],[21952,2],[21966,0],[21980,2],[21994,0],[22022,2],[22036,0],[22050,2],[22064,0],[22078,2],[22092,0],[22120,2],[22134,0],[22148,2],[22162,0],[22176,2],[22190,0],[22204,2],[22218,0],[22246,2],[22260,0],[22274,2],[22288,0],[22316,2],[22330,0],[22358,2],[22372,0],[22386,2],[22400,0],[22428,2],[22442,0],[22484,2],[22498,0],[22554,2],[22568,0],[22666,2],[22680,0],[22820,1],[22834,0],[22904,1],[22918,0],[22974,1],[22988,0],[23016,1],[23030,0],[23058,1],[23072,0],[23114,1],[23128,0],[23142,1],[23156,0],[23184,1],[23198,0],[23226,1],[23240,0],[23268,1],[23282,0],[23464,1],[23478,0],[23520,1],[23534,0],[23576,1],[23590,0],[23646,1],[23660,0],[23702,1],[23716,0],[23772,1],[23786,0],[23828,1],[23842,0],[23912,1],[23926,0],[23996,1],[24010,0],[24122,2],[24136,0],[24164,2],[24178,0],[24192,2],[24220,0],[24234,2],[24262,0],[24276,2],[24318,0],[24332,2],[24374,0],[24388,2],[24430,0],[24444,2],[24472,0],[24486,2],[24514,0],[24528,2],[24542,0],[24556,2],[24570,0],[24584,2],[24598,0],[24612,2],[24626,0],[24640,2],[24654,0],[24682,2],[24696,0],[24724,2],[24738,0],[24752,2],[24766,0],[24794,2],[24808,0],[24822,2],[24836,0],[24864,2],[24878,0],[24920,2],[24934,0],[24990,2],[25004,0],[25130,1],[25228,0],[25242,1],[25256,0],[25284,1],[25298,0],[25326,1],[25340,0],[25354,1],[25368,0],[25382,1],[25396,0],[25410,1],[25424,0],[25438,1],[25452,0],[25466,1],[25480,0],[25494,1],[25508,0],[25522,1],[25536,0],[25550,1],[25564,0],[25578,1],[25592,0],[25606,1],[25620,0],[25634,1],[25648,0],[25662,1],[25676,0],[25690,1],[25704,0],[25718,1],[25732,0],[25760,1],[25774,0],[25802,1],[25816,0],[25844,1],[25858,0],[25914,1],[25928,0],[26166,2],[26180,0],[26194,2],[26208,0],[26236,2],[26264,0],[26278,2],[26292,0],[26306,2],[26320,0],[26334,2],[26362,0],[26376,2],[26390,0],[26404,2],[26418,0],[26432,2],[26446,0],[26460,2],[26474,0],[26488,2],[26502,0],[26516,2],[26530,0],[26544,2],[26558,0],[26586,2],[26600,0],[26614,2],[26628,0],[26656,2],[26670,0],[26698,2],[26712,0],[26796,2],[26810,0],[26922,1],[26936,0],[26964,1],[26978,0],[27006,1],[27020,0],[27034,1],[27048,0],[27062,1],[27090,0],[27104,1],[27118,0],[27132,1],[27146,0],[27160,1],[27188,0],[27202,1],[27230,0],[27244,1],[27258,0],[27272,1],[27300,0],[27314,1],[27328,0],[27342,1],[27356,0],[27384,1],[27398,0],[27412,1],[27426,0],[27468,1],[27482,0],[27538,2],[27552,0],[27636,2],[27650,0],[27678,2],[27692,0],[27720,2],[27734,0],[27748,2],[27762,0],[27776,2],[27804,0],[27818,2],[27832,0],[27846,2],[27874,0],[27888,2],[27916,0],[27930,2],[27944,0],[27958,2],[27972,0],[27986,2],[28014,0],[28028,2],[28042,0],[28070,2],[28084,0],[28098,2],[28112,0],[28140,2],[28154,0],[28196,2],[28210,0],[28350,1],[28364,0],[28392,1],[28406,0],[28420,1],[28434,0],[28448,1],[28462,0],[28476,1],[28490,0],[28504,1],[28532,0],[28546,1],[28560,0],[28574,1],[28602,0],[28616,1],[28630,0],[28644,1],[28672,0],[28686,1],[28700,0],[28728,1],[28742,0],[28756,1],[28770,0],[28798,1],[28812,0],[28854,1],[28868,0],[28910,1],[28924,0],[29106,2],[29120,0],[29148,2],[29162,0],[29176,2],[29190,0],[29204,2],[29218,0],[29232,2],[29246,0],[29260,2],[29288,0],[29302,2],[29316,0],[29330,2],[29358,0],[29372,2],[29386,0],[29400,2],[29414,0],[29428,2],[29442,0],[29456,2],[29470,0],[29484,2],[29498,0],[29512,2],[29526,0],[29554,2],[29568,0],[29582,2],[29596,0],[29624,2],[29638,0],[29708,2],[29722,0],[29834,1],[29848,0],[29890,1],[29904,0],[29932,1],[29946,0],[29974,1],[29988,0],[30002,1],[30016,0],[30030,1],[30044,0],[30058,1],[30072,0],[30086,1],[30114,0],[30128,1],[30142,0],[30156,1],[30170,0],[30184,1],[30310,0],[30324,1],[30338,0],[30366,1],[30380,0],[30408,1],[30422,0],[30450,1],[30464,0],[30492,1],[30506,0],[30548,1],[30562,0],[30730,2],[30744,0],[30786,2],[30800,0],[30828,2],[30842,0],[30870,2],[30884,0],[30912,2],[30926,0],[30940,2],[30954,0],[30968,2],[30982,0],[30996,2],[31010,0],[31024,2],[31038,0],[31052,2],[31066,0],[31080,2],[31094,0],[31108,2],[31122,0],[31150,2],[31164,0],[31178,2],[31192,0],[31206,2],[31220,0],[31234,2],[31248,0],[31262,2],[31276,0],[31304,2],[31318,0],[31332,2],[31346,0],[31374,2],[31388,0],[31416,2],[31430,0],[31486,2],[31500,0],[31584,2],[31598,0],[31710,1],[31724,0],[31752,1],[31766,0],[31794,1],[31808,0],[31822,1],[31836,0],[31850,1],[31864,0],[31878,1],[31892,0],[31906,1],[31920,0],[31934,1],[31948,0],[31962,1],[31976,0],[31990,1],[32004,0],[32018,1],[32032,0],[32046,1],[32060,0],[32074,1],[32088,0],[32102,1],[32116,0],[32130,1],[32144,0],[32158,1],[32172,0],[32200,1],[32214,0],[32242,1],[32256,0],[32284,1],[32298,0],[32340,1],[32354,0],[32396,1],[32410,0],[32494,2],[32564,0],[32648,2],[32662,0],[32732,2],[32746,0],[32788,2],[32802,0],[32830,2],[32844,0],[32858,2],[32872,0],[32900,2],[32914,0],[32928,2],[32942,0],[32956,2],[32970,0],[32998,2],[33012,0],[33026,2],[33040,0],[33068,2],[33082,0],[33096,2],[33110,0],[33138,2],[33152,0],[33166,2],[33180,0],[33194,2],[33208,0],[33236,2],[33250,0],[33278,2],[33292,0],[33320,2],[33334,0],[33362,2],[33376,0],[33404,2],[33418,0],[33460,2],[33474,0],[33544,2],[33558,0],[33642,2],[33656,0],[33782,1],[33796,0],[33838,1],[33852,0],[33880,1],[33894,0],[33922,1],[33936,0],[33964,1],[33978,0],[33992,1],[34006,0],[34034,1],[34048,0],[34062,1],[34076,0],[34090,1],[34104,0],[34132,1],[34146,0],[34160,1],[34174,0],[34202,1],[34216,0],[34230,1],[34244,0],[34272,1],[34286,0],[34454,2],[34482,0],[34538,1],[34552,0],[34650,1],[34664,0],[34888,2],[34902,0],[34958,2],[34972,0],[35014,2],[35028,0],[35056,2],[35070,0],[35112,2],[35126,0],[35154,2],[35168,0],[35210,2],[35224,0],[35252,2],[35266,0],[35308,2],[35322,0],[35364,2],[35378,0]]},{"v":2,"trail":1,"skis":false,"keys":[[644,2],[658,0],[714,2],[728,0],[756,2],[770,0],[812,2],[826,0],[854,2],[868,0],[896,2],[910,0],[938,2],[952,0],[980,2],[994,0],[1022,2],[1036,0],[1064,2],[1078,0],[1092,2],[1106,0],[1134,2],[1148,0],[1176,2],[1190,0],[1232,2],[1246,0],[1302,2],[1316,0],[1372,2],[1386,0],[1554,1],[1568,0],[1582,1],[1596,0],[1610,1],[1624,0],[1638,1],[1652,0],[1666,1],[1680,0],[1694,1],[1708,0],[1722,1],[1750,0],[1764,1],[1778,0],[1792,1],[1820,0],[1834,1],[1848,0],[1862,1],[1890,0],[1904,1],[1918,0],[1932,1],[1946,0],[1960,1],[1974,0],[1988,1],[2002,0],[2030,1],[2044,0],[2058,1],[2072,0],[2086,1],[2100,0],[2128,1],[2142,0],[2170,1],[2184,0],[2380,2],[2394,0],[2408,2],[2422,0],[2450,2],[2464,0],[2478,2],[2492,0],[2506,2],[2520,0],[2534,2],[2562,0],[2576,2],[2632,0],[2646,2],[2716,0],[2730,2],[2786,0],[2800,2],[2856,0],[2870,2],[2898,0],[2912,2],[2940,0],[2954,2],[2982,0],[2996,2],[3010,0],[3024,2],[3038,0],[3066,2],[3080,0],[3094,2],[3108,0],[3150,2],[3164,0],[3430,1],[3444,0],[3500,1],[3514,0],[3542,1],[3556,0],[3598,1],[3612,0],[3640,1],[3654,0],[3668,1],[3682,0],[3710,1],[3724,0],[3738,1],[3752,0],[3766,1],[3780,0],[3808,1],[3822,0],[3836,1],[3850,0],[3864,1],[3878,0],[3892,1],[3906,0],[3934,1],[3948,0],[3962,1],[3976,0],[4088,2],[4144,0],[4186,1],[4200,0],[4242,1],[4256,0],[4312,1],[4326,0],[4396,1],[4410,0],[4620,2],[4634,0],[4648,2],[4662,0],[4676,2],[4690,0],[4718,2],[4732,0],[4760,2],[4774,0],[4942,2],[4956,0],[5068,2],[5082,0],[5138,2],[5152,0],[5208,2],[5222,0],[5390,1],[5404,0],[5418,1],[5432,0],[5446,1],[5460,0],[5474,1],[5488,0],[5502,1],[5516,0],[5530,1],[5558,0],[5572,1],[5586,0],[5600,1],[5614,0],[5628,1],[5642,0],[5796,1],[5810,0],[5824,1],[5838,0],[5866,1],[5880,0],[5894,1],[5908,0],[5936,1],[5950,0],[5978,1],[5992,0],[6020,1],[6034,0],[6076,1],[6090,0],[6286,2],[6300,0],[6328,2],[6342,0],[6370,2],[6384,0],[6398,2],[6412,0],[6426,2],[6440,0],[6454,2],[6468,0],[6482,2],[6496,0],[6524,2],[6538,0],[6552,2],[6580,0],[6594,2],[6608,0],[6622,2],[6650,0],[6664,2],[6678,0],[6692,2],[6706,0],[6720,2],[6734,0],[6748,2],[6762,0],[6776,2],[6790,0],[6804,2],[6818,0],[6832,2],[6846,0],[6860,2],[6874,0],[6902,2],[6916,0],[6930,2],[6944,0],[6972,2],[6986,0],[7028,2],[7042,0],[7098,2],[7112,0],[7336,1],[7350,0],[7364,1],[7378,0],[7392,1],[7406,0],[7420,1],[7434,0],[7448,1],[7476,0],[7490,1],[7504,0],[7518,1],[7532,0],[7546,1],[7574,0],[7588,1],[7602,0],[7616,1],[7630,0],[7644,1],[7658,0],[7672,1],[7700,0],[7714,1],[7728,0],[7742,1],[7756,0],[7784,1],[7798,0],[7840,1],[7854,0],[8064,2],[8078,0],[8092,2],[8106,0],[8120,2],[8134,0],[8148,2],[8162,0],[8176,2],[8190,0],[8204,2],[8232,0],[8246,2],[8260,0],[8316,2],[8344,0],[8358,2],[8372,0],[8386,2],[8414,0],[8428,2],[8442,0],[8456,2],[8470,0],[8498,2],[8512,0],[8526,2],[8540,0],[8568,2],[8582,0],[8666,2],[8680,0],[8750,1],[8764,0],[8806,1],[8820,0],[8834,1],[8848,0],[8862,1],[8876,0],[8890,1],[8904,0],[8918,1],[8946,0],[8960,1],[8988,0],[9002,1],[9030,0],[9044,1],[9072,0],[9086,1],[9114,0],[9128,1],[9142,0],[9156,1],[9170,0],[9184,1],[9198,0],[9212,1],[9226,0],[9240,1],[9254,0],[9268,1],[9282,0],[9310,1],[9324,0],[9352,1],[9366,0],[9394,1],[9408,0],[9562,2],[9576,0],[9604,2],[9618,0],[9632,2],[9646,0],[9660,2],[9674,0],[9688,2],[9702,0],[9716,2],[9730,0],[9744,2],[9758,0],[9772,2],[9800,0],[9814,2],[9842,0],[9856,2],[9870,0],[9884,2],[9898,0],[9912,2],[9926,0],[9940,2],[9954,0],[9968,2],[9996,0],[10010,2],[10024,0],[10038,2],[10080,0],[10108,2],[10122,0],[10150,2],[10164,0],[10360,1],[10374,0],[10402,1],[10416,0],[10444,1],[10458,0],[10472,1],[10486,0],[10500,1],[10514,0],[10528,1],[10542,0],[10556,1],[10570,0],[10584,1],[10598,0],[10612,1],[10640,0],[10654,1],[10668,0],[10682,1],[10710,0],[10724,1],[10738,0],[10752,1],[10766,0],[10780,1],[10794,0],[10808,1],[10822,0],[10850,1],[10864,0],[10878,1],[10892,0],[10920,1],[10934,0],[10962,1],[10976,0],[11018,1],[11032,0],[11088,1],[11102,0],[11228,2],[11242,0],[11284,2],[11298,0],[11326,2],[11340,0],[11354,2],[11368,0],[11396,2],[11410,0],[11424,2],[11452,0],[11466,2],[11480,0],[11494,2],[11508,0],[11522,2],[11550,0],[11564,2],[11578,0],[11592,2],[11620,0],[11634,2],[11662,0],[11676,2],[11690,0],[11704,2],[11732,0],[11746,2],[11760,0],[11998,2],[12012,0],[12026,2],[12040,0],[12082,2],[12096,0],[12334,1],[12348,0],[12376,1],[12390,0],[12404,1],[12432,0],[12446,1],[12460,0],[12474,1],[12502,0],[12516,1],[12544,0],[12558,1],[12600,0],[12614,1],[12642,0],[12656,1],[12684,0],[12698,1],[12712,0],[12726,1],[12740,0],[12754,1],[12768,0],[12782,1],[12796,0],[12824,1],[12838,0],[12852,1],[12866,0],[12894,1],[12908,0],[13118,1],[13132,0],[13160,1],[13174,0],[13202,1],[13216,0],[13230,1],[13244,0],[13258,1],[13272,0],[13286,1],[13300,0],[13314,1],[13328,0],[13342,1],[13356,0],[13454,1],[13510,0],[13524,1],[13538,0],[13552,1],[13566,0],[13580,1],[13594,0],[13608,1],[13622,0],[13636,1],[13650,0],[13678,1],[13692,0],[13706,1],[13720,0],[13748,1],[13762,0],[13776,1],[13790,0],[13804,1],[13818,0],[13846,1],[13860,0],[13888,1],[13902,0],[13930,1],[13944,0],[14000,1],[14014,0],[14252,2],[14266,0],[14294,2],[14308,0],[14322,2],[14336,0],[14350,2],[14364,0],[14378,2],[14392,0],[14420,2],[14434,0],[14490,2],[14504,0],[14518,2],[14532,0],[14546,2],[14574,0],[14588,2],[14602,0],[14616,2],[14630,0],[14644,2],[14672,0],[14686,2],[14700,0],[14714,2],[14728,0],[14742,2],[14756,0],[14770,2],[14784,0],[14798,2],[14812,0],[14840,2],[14854,0],[14868,2],[14882,0],[14896,2],[14910,0],[14938,2],[14952,0],[14994,2],[15008,0],[15050,2],[15064,0],[15120,2],[15134,0],[15400,1],[15414,0],[15526,1],[15540,0],[15582,1],[15596,0],[15638,1],[15652,0],[15666,1],[15680,0],[15694,1],[15708,0],[15722,1],[15736,0],[15750,1],[15764,0],[15778,1],[15792,0],[15806,1],[15834,0],[15848,1],[15862,0],[15876,1],[15890,0],[15904,1],[15918,0],[15932,1],[15946,0],[15974,1],[15988,0],[16016,1],[16030,0],[16282,2],[16296,0],[16324,2],[16338,0],[16366,2],[16380,0],[16408,2],[16422,0],[16450,2],[16464,0],[16492,2],[16506,0],[16534,2],[16548,0],[16590,2],[16604,0],[16856,1],[16870,0],[16912,1],[16926,0],[16954,1],[16968,0],[17010,1],[17024,0],[17080,1],[17094,0],[17136,1],[17150,0],[17192,1],[17206,0],[17234,1],[17248,0],[17276,1],[17290,0],[17318,1],[17332,0],[17374,1],[17388,0],[17416,1],[17430,0],[17458,1],[17472,0],[17500,1],[17514,0],[17528,1],[17542,0],[17570,1],[17584,0],[17598,1],[17612,0],[17626,1],[17640,0],[17654,1],[17668,0],[17682,1],[17696,0],[17724,1],[17738,0],[17766,1],[17780,0],[17794,1],[17808,0],[17836,1],[17850,0],[17892,1],[17906,0],[17962,1],[17976,0],[18158,2],[18172,0],[18200,2],[18214,0],[18228,2],[18242,0],[18256,2],[18270,0],[18284,2],[18298,0],[18312,2],[18340,0],[18354,2],[18368,0],[18382,2],[18396,0],[18410,2],[18438,0],[18452,2],[18466,0],[18480,2],[18508,0],[18522,2],[18536,0],[18550,2],[18564,0],[18578,2],[18592,0],[18606,2],[18620,0],[18634,2],[18648,0],[18662,2],[18676,0],[18690,2],[18704,0],[18718,2],[18746,0],[18760,2],[18774,0],[18816,2],[18830,0],[18872,2],[18886,0],[19082,1],[19096,0],[19124,1],[19138,0],[19152,1],[19166,0],[19180,1],[19194,0],[19208,1],[19222,0],[19236,1],[19250,0],[19264,1],[19292,0],[19306,1],[19334,0],[19348,1],[19362,0],[19376,1],[19404,0],[19418,1],[19432,0],[19446,1],[19460,0],[19474,1],[19488,0],[19516,1],[19530,0],[19544,1],[19558,0],[19586,1],[19600,0],[19628,1],[19642,0],[19698,1],[19712,0],[19838,2],[19852,0],[19880,2],[19894,0],[19922,2],[19936,0],[19950,2],[19964,0],[19978,2],[19992,0],[20006,2],[20020,0],[20034,2],[20048,0],[20062,2],[20076,0],[20090,2],[20272,0],[20286,2],[20300,0],[20314,2],[20328,0],[20356,2],[20370,0],[20398,2],[20412,0],[20454,2],[20468,0],[20496,2],[20510,0],[20664,1],[20678,0],[20720,1],[20734,0],[20748,1],[20762,0],[20790,1],[20804,0],[20818,1],[20832,0],[20846,1],[20860,0],[20874,1],[20888,0],[20902,1],[20930,0],[20944,1],[20958,0],[20972,1],[21000,0],[21014,1],[21028,0],[21042,1],[21056,0],[21070,1],[21084,0],[21098,1],[21112,0],[21140,1],[21154,0],[21196,1],[21210,0],[21350,2],[21364,0],[21392,2],[21406,0],[21420,2],[21434,0],[21448,2],[21462,0],[21476,2],[21504,0],[21518,2],[21546,0],[21560,2],[21574,0],[21588,2],[21616,0],[21630,2],[21644,0],[21658,2],[21686,0],[21700,2],[21714,0],[21728,2],[21742,0],[21770,2],[21784,0],[21798,2],[21812,0],[21826,2],[21840,0],[21854,2],[21868,0],[21882,2],[21896,0],[21910,2],[21924,0],[21938,2],[21966,0],[21980,2],[21994,0],[22022,2],[22036,0],[22050,2],[22064,0],[22078,2],[22092,0],[22106,2],[22120,0],[22134,2],[22148,0],[22176,2],[22190,0],[22204,2],[22218,0],[22246,2],[22260,0],[22288,2],[22302,0],[22344,2],[22358,0],[22400,2],[22414,0],[22638,1],[22722,0],[22778,1],[22792,0],[22834,1],[22848,0],[22890,1],[22904,0],[22932,1],[22946,0],[22974,1],[22988,0],[23016,1],[23030,0],[23058,1],[23072,0],[23086,1],[23100,0],[23128,1],[23142,0],[23156,1],[23170,0],[23184,1],[23198,0],[23226,1],[23240,0],[23254,1],[23268,0],[23296,1],[23310,0],[23338,1],[23352,0],[23380,1],[23394,0],[23436,1],[23450,0],[23506,1],[23520,0],[23688,1],[23702,0],[23772,1],[23786,0],[23996,2],[24010,0],[24038,2],[24052,0],[24080,2],[24108,0],[24122,2],[24136,0],[24150,2],[24178,0],[24206,2],[24220,0],[24234,2],[24248,0],[24262,2],[24276,0],[24290,2],[24304,0],[24332,2],[24346,0],[24374,2],[24388,0],[24430,2],[24444,0],[24584,1],[24710,0],[24738,1],[24752,0],[24766,1],[24780,0],[24794,1],[24808,0],[24822,1],[24836,0],[24850,1],[24878,0],[24892,1],[24906,0],[24920,1],[24934,0],[24948,1],[24962,0],[24976,1],[24990,0],[25004,1],[25018,0],[25032,1],[25046,0],[25060,1],[25074,0],[25088,1],[25116,0],[25130,1],[25144,0],[25158,1],[25172,0],[25200,1],[25214,0],[25242,1],[25256,0],[25298,1],[25312,0],[25382,1],[25396,0],[25564,2],[25578,0],[25606,2],[25620,0],[25634,2],[25648,0],[25662,2],[25676,0],[25690,2],[25718,0],[25732,2],[25760,0],[25774,2],[25788,0],[25802,2],[25816,0],[25830,2],[25844,0],[25858,2],[25886,0],[25900,2],[25914,0],[25928,2],[25942,0],[25956,2],[25970,0],[25998,2],[26012,0],[26026,2],[26040,0],[26054,2],[26068,0],[26096,2],[26110,0],[26152,2],[26166,0],[26362,1],[26376,0],[26404,1],[26418,0],[26432,1],[26460,0],[26474,1],[26488,0],[26502,1],[26516,0],[26530,1],[26558,0],[26572,1],[26600,0],[26614,1],[26642,0],[26656,1],[26684,0],[26698,1],[26712,0],[26726,1],[26754,0],[26768,1],[26782,0],[26810,1],[26824,0],[26852,1],[26866,0],[26894,1],[26908,0],[26950,2],[26964,0],[27048,2],[27062,0],[27090,2],[27104,0],[27118,2],[27132,0],[27146,2],[27160,0],[27174,2],[27188,0],[27202,2],[27230,0],[27244,2],[27272,0],[27286,2],[27314,0],[27328,2],[27342,0],[27356,2],[27384,0],[27398,2],[27412,0],[27426,2],[27454,0],[27482,2],[27496,0],[27510,2],[27524,0],[27552,2],[27566,0],[27594,2],[27608,0],[27776,1],[27790,0],[27818,1],[27832,0],[27846,1],[27874,0],[27888,1],[27902,0],[27916,1],[27930,0],[27944,1],[27972,0],[27986,1],[28014,0],[28028,1],[28056,0],[28070,1],[28084,0],[28098,1],[28112,0],[28126,1],[28140,0],[28154,1],[28168,0],[28196,1],[28210,0],[28238,1],[28252,0],[28280,1],[28294,0],[28336,1],[28350,0],[28518,2],[28532,0],[28560,2],[28574,0],[28588,2],[28602,0],[28616,2],[28630,0],[28644,2],[28658,0],[28672,2],[28700,0],[28714,2],[28742,0],[28756,2],[28784,0],[28798,2],[28812,0],[28826,2],[28840,0],[28854,2],[28882,0],[28896,2],[28910,0],[28924,2],[28938,0],[28966,2],[28980,0],[28994,2],[29008,0],[29036,2],[29050,0],[29092,2],[29106,0],[29274,1],[29288,0],[29330,1],[29344,0],[29358,1],[29372,0],[29386,1],[29400,0],[29428,1],[29456,0],[29470,1],[29484,0],[29498,1],[29512,0],[29526,1],[29554,0],[29568,1],[29596,0],[29750,1],[29764,0],[29792,1],[29806,0],[29820,1],[29834,0],[29862,1],[29876,0],[29904,1],[29918,0],[29960,1],[29974,0],[30156,2],[30170,0],[30198,2],[30212,0],[30240,2],[30254,0],[30282,2],[30296,0],[30310,2],[30324,0],[30352,2],[30380,0],[30394,2],[30408,0],[30422,2],[30436,0],[30450,2],[30464,0],[30478,2],[30492,0],[30506,2],[30520,0],[30534,2],[30548,0],[30562,2],[30576,0],[30590,2],[30604,0],[30618,2],[30632,0],[30646,2],[30660,0],[30674,2],[30688,0],[30716,2],[30730,0],[30744,2],[30758,0],[30786,2],[30800,0],[30828,2],[30842,0],[30870,2],[30884,0],[30954,2],[30968,0],[31150,1],[31164,0],[31178,1],[31192,0],[31206,1],[31220,0],[31234,1],[31248,0],[31276,1],[31290,0],[31304,1],[31332,0],[31346,1],[31360,0],[31374,1],[31388,0],[31402,1],[31416,0],[31430,1],[31444,0],[31458,1],[31486,0],[31500,1],[31514,0],[31528,1],[31542,0],[31556,1],[31570,0],[31584,1],[31598,0],[31626,1],[31640,0],[31668,1],[31682,0],[31710,1],[31724,0],[31766,1],[31780,0],[31920,2],[31976,0],[32088,2],[32102,0],[32158,2],[32172,0],[32200,2],[32214,0],[32242,2],[32256,0],[32270,2],[32284,0],[32312,2],[32326,0],[32340,2],[32354,0],[32368,2],[32382,0],[32396,2],[32410,0],[32438,2],[32452,0],[32466,2],[32480,0],[32494,2],[32508,0],[32522,2],[32536,0],[32564,2],[32578,0],[32592,2],[32606,0],[32620,2],[32634,0],[32662,2],[32676,0],[32704,2],[32718,0],[32746,2],[32760,0],[32774,2],[32788,0],[32816,2],[32830,0],[32872,2],[32886,0],[32956,2],[32970,0],[33040,2],[33054,0],[33222,1],[33236,0],[33264,1],[33278,0],[33306,1],[33320,0],[33348,1],[33362,0],[33376,1],[33390,0],[33404,1],[33418,0],[33446,1],[33460,0],[33474,1],[33488,0],[33502,1],[33516,0],[33530,1],[33544,0],[33558,1],[33572,0],[33600,1],[33614,0],[33628,1],[33642,0],[33670,1],[33684,0],[33712,1],[33754,0],[33908,1],[33922,0],[33964,1],[33978,0],[34062,1],[34076,0],[34314,2],[34328,0],[34384,2],[34398,0],[34426,2],[34440,0],[34468,2],[34482,0],[34524,2],[34538,0],[34566,2],[34580,0],[34622,2],[34636,0],[34664,2],[34678,0],[34706,2],[34720,0],[34762,2],[34776,0],[34846,2],[34860,0]]}],[{"v":2,"trail":2,"skis":true,"keys":[[504,1],[518,0],[546,1],[560,0],[574,1],[588,0],[602,1],[616,0],[630,1],[644,0],[658,1],[686,0],[700,1],[714,0],[728,1],[756,0],[770,1],[798,0],[812,1],[826,0],[840,1],[910,0],[924,1],[938,0],[952,1],[980,0],[994,1],[1008,0],[1022,1],[1036,0],[1050,1],[1064,0],[1078,1],[1092,0],[1106,1],[1120,0],[1162,1],[1176,0],[1204,1],[1218,0],[1414,2],[1428,0],[1456,2],[1470,0],[1484,2],[1498,0],[1512,2],[1540,0],[1554,2],[1568,0],[1582,2],[1610,0],[1624,2],[1638,0],[1652,2],[1680,0],[1694,2],[1722,0],[1736,2],[1764,0],[1778,2],[1792,0],[1806,2],[1834,0],[1848,2],[1862,0],[1876,2],[1890,0],[1904,2],[1932,0],[1946,2],[1960,0],[1974,2],[1988,0],[2016,2],[2030,0],[2044,2],[2058,0],[2198,1],[2212,0],[2226,1],[2240,0],[2254,1],[2282,0],[2296,1],[2324,0],[2338,1],[2366,0],[2380,1],[2422,0],[2436,1],[2464,0],[2478,1],[2520,0],[2534,1],[2548,0],[2562,1],[2576,0],[2590,1],[2604,0],[2618,1],[2632,0],[2646,1],[2660,0],[2674,1],[2688,0],[2702,1],[2716,0],[2730,1],[2744,0],[2758,1],[2772,0],[2786,1],[2800,0],[2814,1],[2828,0],[2842,1],[2856,0],[2884,1],[2898,0],[2912,1],[2926,0],[2940,1],[2954,0],[2982,1],[2996,0],[3024,1],[3038,0],[3080,1],[3094,0],[3150,1],[3164,0],[3388,2],[3402,0],[3430,2],[3444,0],[3472,2],[3486,0],[3514,2],[3528,0],[3542,2],[3556,0],[3584,2],[3598,0],[3612,2],[3626,0],[3640,2],[3654,0],[3668,2],[3682,0],[3710,2],[3724,0],[3738,2],[3752,0],[3766,2],[3780,0],[3794,2],[3808,0],[3822,2],[3836,0],[3864,2],[3878,0],[3892,2],[3906,0],[4060,2],[4074,0],[4116,2],[4130,0],[4172,2],[4186,0],[4242,2],[4256,0],[4438,2],[4452,0],[4676,1],[4690,0],[4732,1],[4746,0],[4774,1],[4788,0],[4802,1],[4816,0],[4830,1],[4844,0],[4858,1],[4872,0],[4886,1],[4900,0],[4914,1],[4928,0],[4942,1],[4956,0],[4970,1],[4984,0],[4998,1],[5012,0],[5026,1],[5040,0],[5054,1],[5068,0],[5096,1],[5110,0],[5138,1],[5152,0],[5180,1],[5194,0],[5264,1],[5278,0],[5348,2],[5362,0],[5404,2],[5418,0],[5446,2],[5460,0],[5474,2],[5488,0],[5516,2],[5530,0],[5544,2],[5558,0],[5572,2],[5586,0],[5600,2],[5628,0],[5642,2],[5810,0],[5824,2],[5838,0],[5866,2],[5880,0],[5894,2],[5908,0],[5922,2],[5936,0],[5964,2],[5978,0],[5992,2],[6006,0],[6034,2],[6048,0],[6076,2],[6090,0],[6146,2],[6160,0],[6384,2],[6398,0],[6426,2],[6440,0],[6482,2],[6496,0],[6524,2],[6538,0],[6566,2],[6580,0],[6608,2],[6622,0],[6636,2],[6650,0],[6678,2],[6692,0],[6706,2],[6720,0],[6748,2],[6762,0],[6776,2],[6790,0],[6818,2],[6832,0],[6846,2],[6860,0],[6888,2],[6902,0],[6916,2],[6930,0],[6958,2],[6972,0],[6986,2],[7000,0],[7028,2],[7042,0],[7056,2],[7070,0],[7098,2],[7112,0],[7140,2],[7154,0],[7168,2],[7182,0],[7210,2],[7224,0],[7252,2],[7266,0],[7308,2],[7322,0],[7350,2],[7364,0],[7406,2],[7420,0],[7462,2],[7476,0],[7602,2],[7616,0],[7658,1],[7812,0],[7910,1],[7924,0],[7994,1],[8008,0],[8050,1],[8064,0],[8106,1],[8120,0],[8162,1],[8176,0],[8204,1],[8218,0],[8246,1],[8260,0],[8302,1],[8316,0],[8330,1],[8344,0],[8372,1],[8386,0],[8414,1],[8428,0],[8442,1],[8456,0],[8470,1],[8484,0],[8512,1],[8526,0],[8540,1],[8554,0],[8568,1],[8582,0],[8610,1],[8624,0],[8652,1],[8666,0],[8680,1],[8694,0],[8722,1],[8736,0],[8764,1],[8778,0],[8792,1],[8806,0],[8834,1],[8848,0],[8876,1],[8890,0],[8918,1],[8932,0],[8960,1],[8974,0],[9016,1],[9030,0],[9100,1],[9114,0],[9184,1],[9198,0],[9296,1],[9310,0],[9534,2],[9548,0],[9590,2],[9604,0],[9632,2],[9646,0],[9674,2],[9688,0],[9702,2],[9716,0],[9744,2],[9758,0],[9786,2],[9800,0],[9814,2],[9828,0],[9856,2],[9870,0],[9884,2],[9898,0],[9912,2],[9926,0],[9940,2],[9954,0],[9982,2],[9996,0],[10024,2],[10038,0],[10066,2],[10080,0],[10094,2],[10108,0],[10122,2],[10136,0],[10164,2],[10178,0],[10192,2],[10206,0],[10234,2],[10248,0],[10290,2],[10304,0],[10332,2],[10346,0],[10402,2],[10416,0],[10556,1],[10570,0],[10598,1],[10612,0],[10654,1],[10668,0],[10696,1],[10710,0],[10724,1],[10738,0],[10752,1],[10766,0],[10780,1],[10794,0],[10808,1],[10822,0],[10836,1],[10850,0],[10864,1],[10878,0],[10892,1],[10906,0],[10920,1],[10948,0],[10962,1],[10976,0],[10990,1],[11018,0],[11032,1],[11060,0],[11074,1],[11102,0],[11116,1],[11144,0],[11158,1],[11186,0],[11200,1],[11214,0],[11228,1],[11242,0],[11256,1],[11270,0],[11284,1],[11298,0],[11340,1],[11354,0],[11494,2],[11508,0],[11564,2],[11578,0],[11620,2],[11634,0],[11676,2],[11690,0],[11718,2],[11732,0],[11774,2],[11788,0],[11816,2],[11830,0],[11858,2],[11872,0],[11886,2],[11900,0],[11928,2],[11942,0],[11984,2],[11998,0],[12040,2],[12054,0],[12082,2],[12096,0],[12264,1],[12278,0],[12306,1],[12320,0],[12348,1],[12362,0],[12376,1],[12404,0],[12418,1],[12446,0],[12460,1],[12502,0],[12516,1],[12572,0],[12586,1],[12628,0],[12642,1],[12670,0],[12684,1],[12698,0],[12712,1],[12726,0],[12740,1],[12754,0],[12768,1],[12782,0],[12824,1],[12838,0],[13146,1],[13160,0],[13188,1],[13202,0],[13230,1],[13244,0],[13300,1],[13314,0],[13398,2],[13412,0],[13440,2],[13454,0],[13468,2],[13496,0],[13510,2],[13524,0],[13538,2],[13566,0],[13580,2],[13608,0],[13622,2],[13636,0],[13650,2],[13678,0],[13692,2],[13706,0],[13720,2],[13734,0],[13748,2],[13762,0],[13776,2],[13790,0],[13818,2],[13832,0],[13860,2],[13874,0],[13916,2],[13930,0],[14084,1],[14098,0],[14112,1],[14126,0],[14140,1],[14154,0],[14168,1],[14182,0],[14196,1],[14224,0],[14238,1],[14266,0],[14280,1],[14322,0],[14336,1],[14434,0],[14504,1],[14518,0],[14532,1],[14546,0],[14560,1],[14574,0],[14602,1],[14616,0],[14644,1],[14658,0],[14700,1],[14714,0],[14826,2],[14840,0],[14868,2],[14882,0],[14910,2],[14924,0],[14938,2],[14952,0],[14966,2],[14980,0],[14994,2],[15022,0],[15036,2],[15050,0],[15064,2],[15092,0],[15106,2],[15120,0],[15134,2],[15162,0],[15176,2],[15204,0],[15218,2],[15232,0],[15246,2],[15260,0],[15274,2],[15302,0],[15330,2],[15344,0],[15358,2],[15372,0],[15400,2],[15414,0],[15442,2],[15456,0],[15582,1],[15596,0],[15610,1],[15624,0],[15638,1],[15652,0],[15666,1],[15680,0],[15694,1],[15722,0],[15736,1],[15778,0],[15792,1],[15834,0],[15848,1],[15876,0],[15890,1],[15918,0],[15932,1],[15946,0],[15960,1],[15974,0],[15988,1],[16002,0],[16016,1],[16044,0],[16114,2],[16268,0],[16282,2],[16296,0],[16324,2],[16338,0],[16366,2],[16380,0],[16394,2],[16408,0],[16422,2],[16436,0],[16450,2],[16464,0],[16478,2],[16506,0],[16520,2],[16548,0],[16562,2],[16590,0],[16604,2],[16618,0],[16632,2],[16660,0],[16674,2],[16688,0],[16702,2],[16716,0],[16730,2],[16758,0],[16772,2],[16786,0],[16814,2],[16828,0],[16842,2],[16856,0],[16898,2],[16912,0],[16954,2],[16968,0],[17080,1],[17094,0],[17122,1],[17136,0],[17150,1],[17178,0],[17192,1],[17206,0],[17220,1],[17248,0],[17262,1],[17290,0],[17304,1],[17332,0],[17346,1],[17374,0],[17388,1],[17402,0],[17500,1],[17542,0],[17556,1],[17570,0],[17584,1],[17598,0],[17612,1],[17626,0],[17640,1],[17654,0],[17668,1],[17682,0],[17696,1],[17710,0],[17724,1],[17738,0],[17752,1],[17766,0],[17780,1],[17794,0],[17808,1],[17822,0],[17836,1],[17850,0],[17864,1],[17878,0],[17906,1],[17920,0],[17948,1],[17962,0],[18018,1],[18032,0],[18130,2],[18144,0],[18172,2],[18186,0],[18214,2],[18228,0],[18242,2],[18256,0],[18270,2],[18284,0],[18298,2],[18312,0],[18326,2],[18340,0],[18354,2],[18368,0],[18382,2],[18396,0],[18410,2],[18424,0],[18438,2],[18452,0],[18466,2],[18480,0],[18494,2],[18508,0],[18522,2],[18536,0],[18550,2],[18564,0],[18578,2],[18592,0],[18606,2],[18620,0],[18634,2],[18648,0],[18662,2],[18676,0],[18690,2],[18704,0],[18718,2],[18732,0],[18760,2],[18774,0],[18788,2],[18802,0],[18830,2],[18844,0],[18872,2],[18886,0],[18914,2],[18928,0],[18970,2],[18984,0],[19040,2],[19054,0],[19138,2],[19152,0],[19320,1],[19334,0],[19376,1],[19390,0],[19432,1],[19446,0],[19474,1],[19488,0],[19516,1],[19670,0],[19684,1],[19698,0],[19726,1],[19740,0],[19754,1],[19768,0],[19782,1],[19796,0],[19810,1],[19824,0],[19838,1],[19852,0],[19866,1],[19880,0],[19894,1],[19908,0],[19936,1],[19950,0],[19964,1],[19978,0],[19992,1],[20006,0],[20048,1],[20062,0],[20370,2],[20384,0],[20636,2],[20650,0],[20664,2],[20678,0],[20692,2],[20706,0],[20720,2],[20734,0],[20748,2],[20776,0],[20790,2],[20804,0],[20818,2],[20846,0],[20860,2],[20888,0],[20902,2],[20930,0],[20944,2],[20958,0],[20972,2],[20986,0],[21000,2],[21014,0],[21028,2],[21042,0],[21056,2],[21070,0],[21084,2],[21098,0],[21112,2],[21126,0],[21154,2],[21168,0],[21238,2],[21252,0],[21364,1],[21378,0],[21406,1],[21644,0],[21658,1],[21672,0],[21686,1],[21700,0],[21714,1],[21728,0],[21742,1],[21756,0],[21770,1],[21784,0],[21798,1],[21812,0],[21826,1],[21840,0],[21854,1],[21868,0],[21882,1],[21896,0],[21924,1],[21938,0],[21966,1],[21980,0],[21994,1],[22008,0],[22050,1],[22064,0],[22106,1],[22120,0],[22260,2],[22274,0],[22302,2],[22316,0],[22344,2],[22358,0],[22372,2],[22400,0],[22414,2],[22428,0],[22442,2],[22470,0],[22484,2],[22512,0],[22526,2],[22554,0],[22568,2],[22582,0],[22596,2],[22624,0],[22638,2],[22652,0],[22666,2],[22680,0],[22694,2],[22708,0],[22736,2],[22750,0],[22764,2],[22778,0],[22806,2],[22820,0],[22876,2],[22890,0],[23030,1],[23044,0],[23058,1],[23072,0],[23100,1],[23114,0],[23128,1],[23156,0],[23170,1],[23184,0],[23198,1],[23226,0],[23240,1],[23282,0],[23296,1],[23324,0],[23338,1],[23366,0],[23380,1],[23394,0],[23408,1],[23422,0],[23436,1],[23450,0],[23464,1],[23478,0],[23492,1],[23506,0],[23520,1],[23534,0],[23562,1],[23576,0],[23618,1],[23632,0],[23800,2],[23814,0],[23828,2],[23842,0],[23856,2],[23870,0],[23884,2],[23912,0],[23926,2],[23954,0],[23968,2],[24010,0],[24024,2],[24052,0],[24066,2],[24080,0],[24094,2],[24122,0],[24136,2],[24150,0],[24164,2],[24192,0],[24206,2],[24220,0],[24248,2],[24262,0],[24290,2],[24304,0],[24458,1],[24472,0],[24486,1],[24500,0],[24514,1],[24542,0],[24556,1],[24598,0],[24612,1],[24654,0],[24668,1],[24710,0],[24724,1],[24752,0],[24766,1],[24780,0],[24794,1],[24822,0],[24836,1],[24850,0],[24864,1],[24878,0],[24892,1],[24906,0],[24934,1],[24948,0],[25074,2],[25298,0],[25312,2],[25340,0],[25354,2],[25368,0],[25382,2],[25410,0],[25424,2],[25438,0],[25452,2],[25466,0],[25480,2],[25508,0],[25522,2],[25536,0],[25550,2],[25564,0],[25578,2],[25592,0],[25620,2],[25634,0],[25648,2],[25662,0],[25690,2],[25704,0],[25760,2],[25774,0],[25914,1],[25928,0],[25942,1],[25956,0],[25970,1],[25984,0],[25998,1],[26012,0],[26026,1],[26040,0],[26054,1],[26264,0],[26278,1],[26292,0],[26306,1],[26320,0],[26334,1],[26362,0],[26376,1],[26390,0],[26418,1],[26432,0],[26446,1],[26460,0],[26488,1],[26502,0],[26544,1],[26558,0],[26978,2],[26992,0],[27440,2],[27454,0],[27496,2],[27510,0],[27538,2],[27552,0],[27580,2],[27594,0],[27608,2],[27622,0],[27650,2],[27664,0],[27678,2],[27692,0],[27846,1],[27860,0],[27874,1],[27888,0],[27902,1],[27916,0],[27930,1],[27986,0],[28000,1],[28154,0],[28168,1],[28224,0],[28238,1],[28266,0],[28280,1],[28308,0],[28322,1],[28336,0],[28364,1],[28378,0],[28518,2],[28532,0],[28560,2],[28574,0],[28588,2],[28602,0],[28616,2],[28630,0],[28644,2],[28658,0],[28672,2],[28686,0],[28714,2],[28728,0],[28742,2],[28756,0],[28784,2],[28798,0],[29078,1],[29092,0],[29134,1],[29148,0],[29232,1],[29246,0],[29568,1],[29582,0],[29596,1],[29610,0],[29624,1],[29652,0],[29666,1],[29694,0],[29708,1],[29736,0],[29750,1],[29792,0],[29806,1],[29834,0],[29848,1],[29862,0],[29876,1],[29904,0],[29918,1],[29932,0],[29946,1],[29960,0],[29974,1],[29988,0],[30016,1],[30030,0],[30044,1],[30058,0],[30086,1],[30100,0],[30254,2],[30268,0],[30296,2],[30478,0],[30520,2],[30534,0],[30660,2],[30674,0],[30814,2],[30828,0],[30870,2],[30884,0],[30926,2],[30940,0],[30982,2],[30996,0],[31052,2],[31066,0],[31248,1],[31262,0],[31290,1],[31304,0],[31332,1],[31346,0],[31360,1],[31374,0],[31402,1],[31416,0],[31430,1],[31444,0],[31458,1],[31472,0],[31486,1],[31500,0],[31514,1],[31528,0],[31542,1],[31556,0],[31570,1],[31584,0],[31598,1],[31612,0],[31640,1],[31654,0],[31668,1],[31682,0],[31696,1],[31710,0],[31724,1],[31738,0],[31752,1],[31766,0],[31780,1],[31794,0],[31808,1],[31822,0],[31836,1],[31850,0],[31864,1],[31878,0],[31892,1],[31906,0],[31920,1],[31934,0],[31962,1],[31976,0],[31990,1],[32004,0],[32032,1],[32046,0],[32074,1],[32088,0],[32116,1],[32130,0],[32158,1],[32172,0],[32214,1],[32228,0],[32270,1],[32284,0],[32340,1],[32354,0],[32410,2],[32522,0],[32550,2],[32564,0],[32634,2],[32648,0],[32690,2],[32704,0],[32732,2],[32746,0],[32774,2],[32788,0],[32802,2],[32816,0],[32844,2],[32858,0],[32886,2],[32900,0],[32914,2],[32928,0],[32956,2],[32970,0],[32984,2],[32998,0],[33012,2],[33026,0],[33040,2],[33054,0],[33068,2],[33082,0],[33110,2],[33124,0],[33138,2],[33152,0],[33166,2],[33194,0],[33208,2],[33222,0],[33236,2],[33264,0],[33278,2],[33292,0],[33306,2],[33334,0],[33348,2],[33362,0],[33376,2],[33404,0],[33418,2],[33432,0],[33446,2],[33474,0],[33488,2],[33502,0],[33516,2],[33530,0],[33558,2],[33572,0],[33586,2],[33600,0],[33628,2],[33642,0],[33670,2],[33684,0],[33782,1],[33796,0],[33824,1],[33838,0],[33852,1],[33866,0],[33880,1],[33894,0],[33908,1],[33936,0],[33950,1],[33964,0],[33978,1],[34006,0],[34034,1],[34048,0],[34104,1],[34118,0],[34132,1],[34146,0],[34160,1],[34174,0],[34188,1],[34216,0],[34230,1],[34244,0],[34258,1],[34272,0],[34300,1],[34314,0],[34328,1],[34342,0],[34370,1],[34384,0],[34412,1],[34426,0],[34468,1],[34482,0],[34552,1],[34566,0],[34650,2],[34664,0],[34692,2],[34706,0],[34720,2],[34734,0],[34748,2],[34762,0],[34776,2],[34790,0],[34804,2],[34832,0],[34846,2],[34860,0],[34874,2],[34902,0],[34916,2],[34944,0],[34958,2],[34972,0],[34986,2],[35000,0],[35014,2],[35028,0],[35042,2],[35056,0],[35070,2],[35084,0],[35098,2],[35112,0],[35126,2],[35140,0],[35168,2],[35182,0],[35210,2],[35224,0],[35280,2],[35294,0],[35504,1],[35518,0],[35546,1],[35560,0],[35588,1],[35602,0],[35630,1],[35644,0],[35658,1],[35672,0],[35686,1],[35700,0],[35728,1],[35742,0],[35756,1],[35770,0],[35784,1],[35798,0],[35812,1],[35826,0],[35854,1],[35868,0],[35882,1],[35896,0],[35910,1],[35924,0],[35938,1],[35952,0],[35980,1],[35994,0],[36008,1],[36022,0],[36064,1],[36078,0],[36106,1],[36120,0],[36148,1],[36162,0],[36190,1],[36204,0],[36232,1],[36246,0],[36330,2],[36400,0],[36708,2],[36722,0],[36792,2],[36806,0],[36848,2],[36862,0],[36904,2],[36918,0],[36946,2],[36960,0],[36988,2],[37002,0],[37030,2],[37044,0],[37058,2],[37072,0],[37100,2],[37114,0],[37128,2],[37142,0],[37170,2],[37184,0],[37212,2],[37226,0],[37240,2],[37254,0],[37282,2],[37296,0],[37310,2],[37324,0],[37352,2],[37366,0],[37394,2],[37408,0],[37450,2],[37464,0],[37492,2],[37506,0],[37534,2],[37548,0],[37576,2],[37590,0],[37632,2],[37646,0],[37688,2],[37702,0],[37744,2],[37758,0],[37814,2],[37828,0],[37884,2],[37898,0],[38122,1],[38136,0],[38220,1],[38234,0],[38290,1],[38304,0],[38346,1],[38360,0],[38388,1],[38402,0],[38444,1],[38458,0],[38472,1],[38486,0],[38514,1],[38528,0],[38556,1],[38570,0],[38598,1],[38612,0],[38626,1],[38640,0],[38668,1],[38682,0],[38724,1],[38738,0],[38766,1],[38780,0],[38836,1],[38850,0],[38892,1],[38906,0],[38948,1],[38962,0],[39004,1],[39018,0],[39074,1],[39088,0],[39144,1],[39158,0],[39256,1],[39270,0],[39410,2],[39704,0],[39718,2],[39732,0],[39760,2],[39774,0],[39802,2],[39816,0],[39844,2],[39858,0],[39886,2],[39900,0],[39928,2],[39942,0],[39984,2],[39998,0],[40082,2],[40096,0]]},{"v":2,"trail":2,"skis":false,"keys":[[504,1],[518,0],[546,1],[560,0],[574,1],[588,0],[602,1],[616,0],[630,1],[658,0],[672,1],[700,0],[714,1],[742,0],[756,1],[784,0],[798,1],[826,0],[840,1],[924,0],[938,1],[952,0],[966,1],[994,0],[1008,1],[1022,0],[1036,1],[1050,0],[1064,1],[1078,0],[1092,1],[1106,0],[1120,1],[1134,0],[1176,1],[1190,0],[1232,1],[1246,0],[1414,2],[1428,0],[1442,2],[1456,0],[1470,2],[1484,0],[1498,2],[1512,0],[1526,2],[1540,0],[1554,2],[1582,0],[1596,2],[1624,0],[1638,2],[1666,0],[1680,2],[1708,0],[1722,2],[1750,0],[1764,2],[1792,0],[1806,2],[1834,0],[1848,2],[1862,0],[1876,2],[1904,0],[1918,2],[1932,0],[1946,2],[1960,0],[1974,2],[1988,0],[2002,2],[2016,0],[2030,2],[2044,0],[2058,2],[2072,0],[2086,2],[2100,0],[2128,2],[2142,0],[2156,2],[2170,0],[2184,2],[2198,0],[2226,2],[2240,0],[2268,2],[2282,0],[2296,2],[2310,0],[2338,2],[2352,0],[2408,2],[2422,0],[2534,1],[2548,0],[2562,1],[2576,0],[2590,1],[2604,0],[2618,1],[2632,0],[2646,1],[2660,0],[2674,1],[2688,0],[2702,1],[2716,0],[2730,1],[2744,0],[2758,1],[2772,0],[2786,1],[2800,0],[2814,1],[2828,0],[2842,1],[2856,0],[2870,1],[2884,0],[2898,1],[2912,0],[2940,1],[2954,0],[2968,1],[2982,0],[2996,1],[3010,0],[3024,1],[3038,0],[3066,1],[3080,0],[3122,1],[3136,0],[3220,1],[3234,0],[3318,2],[3332,0],[3374,2],[3388,0],[3416,2],[3430,0],[3458,2],[3640,0],[3654,2],[3668,0],[3682,2],[3696,0],[3710,2],[3724,0],[3738,2],[3752,0],[3766,2],[3780,0],[3794,2],[3808,0],[3822,2],[3836,0],[3850,2],[3864,0],[3878,2],[3892,0],[3906,2],[3920,0],[3948,2],[3962,0],[3976,2],[3990,0],[4018,2],[4032,0],[4074,2],[4088,0],[4214,1],[4228,0],[4242,1],[4256,0],[4270,1],[4312,0],[4326,1],[4396,0],[4410,1],[4508,0],[4522,1],[4564,0],[4578,1],[4620,0],[4634,1],[4676,0],[4690,1],[4704,0],[4718,1],[4732,0],[4746,1],[4760,0],[4774,1],[4788,0],[4802,1],[4816,0],[4830,1],[4844,0],[4858,1],[4872,0],[4900,1],[4914,0],[4928,1],[4942,0],[4970,1],[4984,0],[5012,1],[5026,0],[5096,1],[5110,0],[5208,2],[5222,0],[5264,2],[5278,0],[5292,2],[5306,0],[5334,2],[5348,0],[5362,2],[5376,0],[5390,2],[5404,0],[5418,2],[5446,0],[5460,2],[5474,0],[5488,2],[5670,0],[5684,2],[5698,0],[5712,2],[5726,0],[5740,2],[5754,0],[5768,2],[5782,0],[5796,2],[5810,0],[5838,2],[5852,0],[5866,2],[5880,0],[5908,2],[5922,0],[5950,2],[5964,0],[6034,2],[6048,0],[6258,2],[6272,0],[6300,2],[6314,0],[6342,2],[6356,0],[6384,2],[6398,0],[6426,2],[6440,0],[6454,2],[6468,0],[6496,2],[6510,0],[6524,2],[6538,0],[6566,2],[6580,0],[6594,2],[6608,0],[6622,2],[6636,0],[6664,2],[6678,0],[6692,2],[6706,0],[6734,2],[6748,0],[6762,2],[6776,0],[6790,2],[6804,0],[6832,2],[6846,0],[6860,2],[6874,0],[6888,2],[6902,0],[6930,2],[6944,0],[6958,2],[6972,0],[7000,2],[7014,0],[7028,2],[7042,0],[7070,2],[7084,0],[7112,2],[7126,0],[7154,2],[7168,0],[7196,2],[7210,0],[7252,2],[7266,0],[7294,2],[7308,0],[7364,2],[7378,0],[7532,1],[7672,0],[7728,1],[7742,0],[7826,1],[7840,0],[7896,1],[7910,0],[7952,1],[7966,0],[8008,1],[8022,0],[8050,1],[8064,0],[8092,1],[8106,0],[8134,1],[8148,0],[8176,1],[8190,0],[8218,1],[8232,0],[8246,1],[8260,0],[8288,1],[8302,0],[8316,1],[8330,0],[8344,1],[8358,0],[8372,1],[8386,0],[8414,1],[8428,0],[8442,1],[8456,0],[8470,1],[8484,0],[8512,1],[8526,0],[8540,1],[8554,0],[8582,1],[8596,0],[8610,1],[8624,0],[8652,1],[8666,0],[8680,1],[8694,0],[8722,1],[8736,0],[8764,1],[8778,0],[8792,1],[8806,0],[8848,1],[8862,0],[8890,1],[8904,0],[8960,1],[8974,0],[9044,1],[9058,0],[9142,1],[9156,0],[9436,2],[9450,0],[9478,2],[9492,0],[9520,2],[9534,0],[9562,2],[9576,0],[9590,2],[9604,0],[9632,2],[9646,0],[9660,2],[9674,0],[9688,2],[9702,0],[9730,2],[9744,0],[9758,2],[9772,0],[9786,2],[9800,0],[9814,2],[9828,0],[9842,2],[9856,0],[9870,2],[9884,0],[9912,2],[9926,0],[9940,2],[9954,0],[9968,2],[9982,0],[9996,2],[10010,0],[10038,2],[10052,0],[10066,2],[10080,0],[10108,2],[10122,0],[10150,2],[10164,0],[10192,2],[10206,0],[10248,2],[10262,0],[10458,1],[10472,0],[10500,1],[10514,0],[10542,1],[10556,0],[10570,1],[10584,0],[10612,1],[10626,0],[10640,1],[10654,0],[10668,1],[10682,0],[10696,1],[10724,0],[10738,1],[10752,0],[10766,1],[10794,0],[10808,1],[10822,0],[10836,1],[10864,0],[10878,1],[10920,0],[10934,1],[10962,0],[10976,1],[11018,0],[11032,1],[11060,0],[11074,1],[11088,0],[11102,1],[11116,0],[11130,1],[11144,0],[11158,1],[11172,0],[11200,1],[11214,0],[11382,2],[11396,0],[11438,2],[11452,0],[11494,2],[11508,0],[11550,2],[11564,0],[11592,2],[11606,0],[11634,2],[11648,0],[11676,2],[11690,0],[11718,2],[11732,0],[11746,2],[11760,0],[11788,2],[11802,0],[11844,2],[11858,0],[11886,2],[11900,0],[11928,2],[11942,0],[11984,2],[11998,0],[12124,1],[12138,0],[12166,1],[12180,0],[12208,1],[12222,0],[12236,1],[12250,0],[12264,1],[12306,0],[12320,1],[12376,0],[12390,1],[12460,0],[12474,1],[12530,0],[12544,1],[12572,0],[12586,1],[12600,0],[12614,1],[12628,0],[12656,1],[12670,0],[12726,1],[12740,0],[13020,1],[13034,0],[13076,1],[13090,0],[13104,1],[13118,0],[13160,1],[13174,0],[13286,2],[13300,0],[13314,2],[13328,0],[13342,2],[13356,0],[13370,2],[13398,0],[13412,2],[13440,0],[13454,2],[13482,0],[13496,2],[13524,0],[13538,2],[13566,0],[13580,2],[13594,0],[13608,2],[13622,0],[13636,2],[13650,0],[13664,2],[13678,0],[13706,2],[13720,0],[13748,2],[13762,0],[13818,2],[13832,0],[13958,1],[13972,0],[13986,1],[14000,0],[14014,1],[14028,0],[14042,1],[14056,0],[14070,1],[14098,0],[14112,1],[14154,0],[14168,1],[14210,0],[14224,1],[14378,0],[14392,1],[14406,0],[14420,1],[14434,0],[14448,1],[14462,0],[14490,1],[14504,0],[14518,1],[14532,0],[14574,1],[14588,0],[14714,2],[14728,0],[14756,2],[14770,0],[14784,2],[14798,0],[14812,2],[14826,0],[14840,2],[14854,0],[14868,2],[14882,0],[14896,2],[14924,0],[14938,2],[14966,0],[14980,2],[15008,0],[15022,2],[15050,0],[15064,2],[15078,0],[15092,2],[15120,0],[15134,2],[15162,0],[15176,2],[15190,0],[15204,2],[15218,0],[15246,2],[15260,0],[15274,2],[15288,0],[15316,2],[15330,0],[15484,1],[15498,0],[15512,1],[15526,0],[15540,1],[15568,0],[15582,1],[15610,0],[15624,1],[15680,0],[15694,1],[15736,0],[15750,1],[15792,0],[15806,1],[15820,0],[15834,1],[15862,0],[15876,1],[15890,0],[15904,1],[15918,0],[15988,2],[16156,0],[16170,2],[16184,0],[16212,2],[16226,0],[16254,2],[16268,0],[16282,2],[16296,0],[16310,2],[16338,0],[16352,2],[16366,0],[16380,2],[16408,0],[16422,2],[16450,0],[16464,2],[16506,0],[16520,2],[16534,0],[16548,2],[16576,0],[16590,2],[16604,0],[16618,2],[16646,0],[16660,2],[16674,0],[16688,2],[16702,0],[16730,2],[16744,0],[16772,2],[16786,0],[16828,2],[16842,0],[16982,1],[16996,0],[17010,1],[17024,0],[17038,1],[17052,0],[17066,1],[17094,0],[17108,1],[17136,0],[17150,1],[17178,0],[17192,1],[17220,0],[17234,1],[17262,0],[17276,1],[17304,0],[17416,2],[17458,0],[17612,2],[17626,0],[17654,2],[17668,0],[17682,2],[17696,0],[17710,2],[17724,0],[17738,2],[17766,0],[17780,2],[17794,0],[17808,2],[17836,0],[17850,2],[17864,0],[17878,2],[17892,0],[17906,2],[17920,0],[17934,2],[17948,0],[17962,2],[17976,0],[17990,2],[18004,0],[18018,2],[18032,0],[18046,2],[18060,0],[18074,2],[18088,0],[18102,2],[18116,0],[18130,2],[18158,0],[18172,2],[18186,0],[18200,2],[18228,0],[18242,2],[18256,0],[18270,2],[18298,0],[18312,2],[18326,0],[18340,2],[18368,0],[18382,2],[18396,0],[18410,2],[18424,0],[18438,2],[18466,0],[18480,2],[18494,0],[18508,2],[18536,0],[18550,2],[18564,0],[18592,2],[18606,0],[18620,2],[18634,0],[18648,2],[18662,0],[18676,2],[18690,0],[18718,2],[18732,0],[18760,2],[18774,0],[18914,1],[18956,0],[19054,1],[19068,0],[19110,1],[19124,0],[19166,1],[19180,0],[19208,1],[19222,0],[19236,1],[19250,0],[19264,1],[19278,0],[19292,1],[19306,0],[19320,1],[19334,0],[19348,1],[19362,0],[19376,1],[19390,0],[19404,1],[19432,0],[19446,1],[19460,0],[19474,1],[19488,0],[19502,1],[19530,0],[19544,1],[19558,0],[19572,1],[19586,0],[19600,1],[19614,0],[19628,1],[19642,0],[19656,1],[19684,0],[19698,1],[19740,0],[19754,1],[19796,0],[19810,1],[19852,0],[19866,1],[19894,0],[19908,1],[19950,0],[19964,1],[19992,0],[20006,1],[20034,0],[20048,1],[20062,0],[20076,1],[20090,0],[20104,1],[20118,0],[20146,1],[20160,0],[20356,2],[20370,0],[20384,2],[20398,0],[20412,2],[20426,0],[20440,2],[20454,0],[20468,2],[20496,0],[20510,2],[20524,0],[20538,2],[20566,0],[20580,2],[20608,0],[20622,2],[20650,0],[20664,2],[20692,0],[20706,2],[20720,0],[20734,2],[20748,0],[20762,2],[20776,0],[20790,2],[20804,0],[20818,2],[20832,0],[20846,2],[20860,0],[20888,2],[20902,0],[20958,2],[20972,0],[21112,1],[21126,0],[21154,1],[21378,0],[21392,1],[21420,0],[21434,1],[21448,0],[21462,1],[21476,0],[21490,1],[21504,0],[21518,1],[21546,0],[21560,1],[21574,0],[21588,1],[21602,0],[21616,1],[21630,0],[21658,1],[21672,0],[21686,1],[21700,0],[21728,1],[21742,0],[21770,1],[21784,0],[21812,1],[21826,0],[21882,1],[21896,0],[21994,2],[22008,0],[22036,2],[22050,0],[22078,2],[22092,0],[22106,2],[22120,0],[22134,2],[22162,0],[22176,2],[22204,0],[22218,2],[22260,0],[22274,2],[22288,0],[22302,2],[22330,0],[22344,2],[22372,0],[22386,2],[22400,0],[22414,2],[22428,0],[22442,2],[22456,0],[22470,2],[22484,0],[22498,2],[22512,0],[22540,2],[22554,0],[22582,2],[22596,0],[22792,1],[22806,0],[22820,1],[22834,0],[22848,1],[22862,0],[22876,1],[22890,0],[22904,1],[22932,0],[22946,1],[22974,0],[22988,1],[23030,0],[23044,1],[23086,0],[23100,1],[23128,0],[23142,1],[23156,0],[23170,1],[23184,0],[23198,1],[23212,0],[23226,1],[23240,0],[23254,1],[23268,0],[23282,1],[23296,0],[23324,1],[23338,0],[23366,1],[23380,0],[23548,2],[23562,0],[23576,2],[23590,0],[23604,2],[23632,0],[23646,2],[23674,0],[23688,2],[23716,0],[23730,2],[23772,0],[23786,2],[23814,0],[23828,2],[23856,0],[23870,2],[23898,0],[23912,2],[23940,0],[23954,2],[23968,0],[23996,2],[24010,0],[24038,2],[24052,0],[24080,2],[24094,0],[24192,1],[24206,0],[24220,1],[24234,0],[24248,1],[24262,0],[24276,1],[24318,0],[24332,1],[24388,0],[24402,1],[24458,0],[24472,1],[24500,0],[24514,1],[24542,0],[24556,1],[24570,0],[24584,1],[24612,0],[24626,1],[24640,0],[24654,1],[24668,0],[24696,1],[24710,0],[24822,2],[25074,0],[25088,2],[25102,0],[25116,2],[25144,0],[25158,2],[25186,0],[25200,2],[25214,0],[25228,2],[25256,0],[25270,2],[25284,0],[25298,2],[25312,0],[25326,2],[25340,0],[25354,2],[25368,0],[25382,2],[25396,0],[25410,2],[25424,0],[25466,2],[25480,0],[25522,2],[25536,0],[25676,1],[25690,0],[25704,1],[25718,0],[25732,1],[25746,0],[25760,1],[25788,0],[25802,1],[25816,0],[25830,1],[26068,0],[26082,1],[26096,0],[26110,1],[26124,0],[26138,1],[26152,0],[26166,1],[26180,0],[26194,1],[26208,0],[26236,1],[26250,0],[26278,1],[26292,0],[26334,1],[26348,0],[26698,2],[26712,0],[27188,2],[27202,0],[27244,2],[27258,0],[27286,2],[27300,0],[27328,2],[27342,0],[27370,2],[27384,0],[27398,2],[27412,0],[27426,2],[27440,0],[27468,2],[27482,0],[27608,1],[27622,0],[27636,1],[27650,0],[27664,1],[27678,0],[27692,1],[27776,0],[27790,1],[28000,0],[28014,1],[28042,0],[28056,1],[28084,0],[28098,1],[28112,0],[28140,1],[28154,0],[28294,2],[28308,0],[28322,2],[28336,0],[28350,2],[28364,0],[28378,2],[28392,0],[28406,2],[28420,0],[28434,2],[28448,0],[28476,2],[28490,0],[28504,2],[28518,0],[28532,2],[28546,0],[28588,2],[28602,0],[28826,1],[28840,0],[28882,1],[28896,0],[28952,1],[28966,0],[29316,1],[29330,0],[29344,1],[29358,0],[29372,1],[29386,0],[29400,1],[29428,0],[29442,1],[29484,0],[29498,1],[29540,0],[29554,1],[29582,0],[29596,1],[29638,0],[29652,1],[29666,0],[29680,1],[29694,0],[29708,1],[29722,0],[29736,1],[29750,0],[29764,1],[29778,0],[29792,1],[29806,0],[29820,1],[29834,0],[29862,1],[29876,0],[30044,2],[30058,0],[30086,2],[30520,0],[30534,2],[30576,0],[30590,2],[30618,0],[30632,2],[30660,0],[30674,2],[30688,0],[30702,2],[30716,0],[30744,2],[30758,0],[30786,2],[30800,0],[30828,2],[30842,0],[30884,2],[30898,0],[31094,1],[31108,0],[31150,1],[31164,0],[31192,1],[31206,0],[31234,1],[31248,0],[31262,1],[31276,0],[31290,1],[31304,0],[31318,1],[31332,0],[31346,1],[31360,0],[31374,1],[31402,0],[31416,1],[31444,0],[31458,1],[31472,0],[31486,1],[31514,0],[31528,1],[31542,0],[31556,1],[31570,0],[31584,1],[31598,0],[31612,1],[31626,0],[31640,1],[31696,0],[31864,1],[31878,0],[31892,1],[31906,0],[31934,1],[31948,0],[31976,1],[31990,0],[32018,1],[32032,0],[32074,1],[32088,0],[32172,1],[32186,0],[32326,2],[32340,0],[32368,2],[32382,0],[32410,2],[32424,0],[32438,2],[32452,0],[32466,2],[32494,0],[32508,2],[32522,0],[32536,2],[32550,0],[32564,2],[32592,0],[32606,2],[32634,0],[32648,2],[32676,0],[32690,2],[32704,0],[32718,2],[32746,0],[32760,2],[32774,0],[32788,2],[32802,0],[32816,2],[32830,0],[32858,2],[32872,0],[33096,1],[33110,0],[33152,1],[33166,0],[33194,1],[33208,0],[33236,1],[33250,0],[33278,1],[33292,0],[33306,1],[33320,0],[33334,1],[33348,0],[33362,1],[33390,0],[33404,1],[33446,0],[33460,1],[33488,0],[33502,1],[33516,0],[33572,1],[33586,0],[33600,1],[33628,0],[33642,1],[33656,0],[33670,1],[33698,0],[33712,1],[33726,0],[33740,1],[33754,0],[33768,1],[33782,0],[33810,1],[33824,0],[33838,1],[33852,0],[33880,1],[33894,0],[33936,1],[33950,0],[34132,2],[34146,0],[34160,2],[34174,0],[34188,2],[34202,0],[34216,2],[34230,0],[34244,2],[34272,0],[34286,2],[34328,0],[34342,2],[34370,0],[34384,2],[34398,0],[34412,2],[34440,0],[34454,2],[34468,0],[34482,2],[34496,0],[34510,2],[34524,0],[34538,2],[34552,0],[34566,2],[34580,0],[34594,2],[34608,0],[34636,2],[34650,0],[34692,2],[34706,0],[34790,2],[34804,0],[34902,1],[34916,0],[34972,1],[34986,0],[35014,1],[35028,0],[35042,1],[35056,0],[35084,1],[35098,0],[35112,1],[35126,0],[35140,1],[35154,0],[35168,1],[35182,0],[35196,1],[35210,0],[35224,1],[35238,0],[35266,1],[35294,0],[35322,1],[35336,0],[35350,1],[35364,0],[35378,1],[35392,0],[35406,1],[35420,0],[35448,1],[35462,0],[35476,1],[35490,0],[35518,1],[35532,0],[35560,1],[35574,0],[35602,1],[35616,0],[35644,1],[35658,0],[35686,1],[35700,0],[35812,2],[35854,0],[35924,1],[35938,0],[36120,2],[36134,0],[36218,2],[36232,0],[36274,2],[36288,0],[36330,2],[36344,0],[36372,2],[36386,0],[36414,2],[36428,0],[36442,2],[36456,0],[36484,2],[36498,0],[36512,2],[36526,0],[36554,2],[36568,0],[36582,2],[36596,0],[36610,2],[36624,0],[36652,2],[36666,0],[36694,2],[36708,0],[36722,2],[36736,0],[36750,2],[36764,0],[36792,2],[36806,0],[36834,2],[36848,0],[36876,2],[36890,0],[36918,2],[36932,0],[36960,2],[36974,0],[36988,2],[37002,0],[37044,2],[37058,0],[37100,2],[37114,0],[37156,2],[37170,0],[37212,2],[37226,0],[37268,2],[37282,0],[37338,2],[37352,0],[37576,1],[37590,0],[37674,1],[37688,0],[37730,1],[37744,0],[37786,1],[37800,0],[37828,1],[37842,0],[37870,1],[37884,0],[37912,1],[37926,0],[37954,1],[37968,0],[37996,1],[38010,0],[38024,1],[38038,0],[38066,1],[38080,0],[38094,1],[38108,0],[38136,1],[38150,0],[38178,1],[38192,0],[38234,1],[38248,0],[38290,1],[38304,0],[38346,1],[38360,0],[38402,1],[38416,0],[38458,1],[38472,0],[38514,1],[38528,0],[38584,1],[38598,0],[38682,1],[38696,0],[38878,2],[39172,0],[39200,2],[39214,0],[39242,2],[39256,0],[39270,2],[39284,0],[39312,2],[39326,0],[39354,2],[39368,0],[39396,2],[39410,0],[39452,2],[39466,0],[39844,2],[39858,0]]}],[{"v":2,"trail":3,"kit":0,"skis":true,"keys":[[546,1],[560,0],[574,1],[588,0],[616,1],[630,0],[644,1],[658,0],[672,1],[700,0],[714,1],[728,0],[742,1],[770,0],[784,1],[798,0],[812,1],[840,0],[854,1],[882,0],[896,1],[910,0],[924,1],[938,0],[952,1],[966,0],[980,1],[1008,0],[1022,1],[1036,0],[1050,1],[1064,0],[1092,1],[1106,0],[1120,1],[1134,0],[1162,1],[1176,0],[1232,1],[1246,0],[1344,2],[1358,0],[1400,2],[1414,0],[1428,2],[1442,0],[1456,2],[1680,0],[1694,2],[1708,0],[1722,2],[1750,0],[1764,2],[1778,0],[1792,2],[1806,0],[1820,2],[1848,0],[1862,2],[1876,0],[1890,2],[1904,0],[1918,2],[1932,0],[1946,2],[1960,0],[1974,2],[1988,0],[2002,2],[2016,0],[2030,2],[2044,0],[2058,2],[2072,0],[2086,2],[2100,0],[2128,2],[2142,0],[2170,2],[2184,0],[2226,2],[2240,0],[2436,1],[2450,0],[2464,1],[2478,0],[2492,1],[2506,0],[2520,1],[2548,0],[2562,1],[2576,0],[2590,1],[2618,0],[2632,1],[2646,0],[2660,1],[2688,0],[2702,1],[2716,0],[2730,1],[2758,0],[2772,1],[2786,0],[2800,1],[2828,0],[2842,1],[2856,0],[2870,1],[2884,0],[2898,1],[2912,0],[2940,1],[2954,0],[3010,1],[3024,0],[3150,2],[3164,0],[3178,2],[3192,0],[3206,2],[3220,0],[3234,2],[3248,0],[3276,2],[3290,0],[3304,2],[3318,0],[3332,2],[3346,0],[3388,2],[3402,0],[3458,2],[3472,0],[3528,2],[3542,0],[3626,2],[3640,0],[3696,2],[3710,0],[3822,1],[3836,0],[3850,1],[3864,0],[3878,1],[3892,0],[3906,1],[3934,0],[3948,1],[3976,0],[3990,1],[4032,0],[4046,1],[4074,0],[4088,1],[4130,0],[4144,1],[4158,0],[4172,1],[4186,0],[4200,1],[4214,0],[4228,1],[4242,0],[4256,1],[4270,0],[4284,1],[4298,0],[4312,1],[4326,0],[4354,1],[4368,0],[4438,1],[4452,0],[4550,2],[4564,0],[4620,2],[4634,0],[4732,2],[4788,0],[4802,2],[4816,0],[4844,2],[4858,0],[4872,2],[4886,0],[4914,2],[4928,0],[4942,2],[4956,0],[4984,2],[4998,0],[5012,2],[5026,0],[5040,2],[5054,0],[5082,2],[5096,0],[5110,2],[5124,0],[5138,2],[5152,0],[5166,2],[5180,0],[5208,2],[5222,0],[5236,2],[5250,0],[5264,2],[5278,0],[5306,2],[5320,0],[5334,2],[5348,0],[5362,2],[5390,0],[5404,2],[5418,0],[5432,2],[5446,0],[5460,2],[5474,0],[5488,2],[5502,0],[5516,2],[5530,0],[5544,2],[5558,0],[5572,2],[5586,0],[5600,2],[5614,0],[5628,2],[5642,0],[5656,2],[5670,0],[5698,2],[5712,0],[5740,2],[5754,0],[5796,2],[5810,0],[5894,1],[5908,0],[5936,1],[5950,0],[5964,1],[5978,0],[5992,1],[6006,0],[6020,1],[6034,0],[6048,1],[6076,0],[6090,1],[6104,0],[6118,1],[6146,0],[6160,1],[6188,0],[6202,1],[6216,0],[6230,1],[6258,0],[6272,1],[6286,0],[6300,1],[6314,0],[6328,1],[6342,0],[6356,1],[6370,0],[6384,1],[6398,0],[6412,1],[6426,0],[6454,1],[6468,0],[6580,2],[6734,0],[6790,2],[6804,0],[6832,2],[6846,0],[6874,2],[6888,0],[6916,2],[6930,0],[6944,2],[6958,0],[6972,2],[6986,0],[7000,2],[7014,0],[7028,2],[7042,0],[7056,2],[7070,0],[7084,2],[7098,0],[7112,2],[7126,0],[7140,2],[7168,0],[7182,2],[7196,0],[7210,2],[7224,0],[7238,2],[7252,0],[7266,2],[7280,0],[7294,2],[7308,0],[7322,2],[7336,0],[7350,2],[7364,0],[7378,2],[7392,0],[7420,2],[7434,0],[7448,2],[7462,0],[7490,2],[7504,0],[7532,2],[7546,0],[7630,2],[7644,0],[7770,1],[7784,0],[7826,1],[7840,0],[7868,1],[7882,0],[7896,1],[7910,0],[7924,1],[7938,0],[7952,1],[7980,0],[7994,1],[8008,0],[8022,1],[8036,0],[8050,1],[8078,0],[8092,1],[8106,0],[8120,1],[8134,0],[8148,1],[8176,0],[8190,1],[8204,0],[8218,1],[8232,0],[8246,1],[8260,0],[8274,1],[8288,0],[8302,1],[8316,0],[8344,1],[8358,0],[8386,1],[8400,0],[8428,1],[8442,0],[8498,1],[8512,0],[8666,2],[8680,0],[8708,2],[8722,0],[8736,2],[8750,0],[8764,2],[8778,0],[8792,2],[8820,0],[8834,2],[8862,0],[8876,2],[8904,0],[8918,2],[8932,0],[8946,2],[8974,0],[8988,2],[9016,0],[9030,2],[9044,0],[9058,2],[9072,0],[9086,2],[9100,0],[9114,2],[9142,0],[9156,2],[9184,0],[9198,2],[9212,0],[9240,2],[9254,0],[9296,2],[9310,0],[9506,1],[9520,0],[9534,1],[9548,0],[9562,1],[9576,0],[9590,1],[9604,0],[9618,1],[9632,0],[9646,1],[9660,0],[9674,1],[9688,0],[9702,1],[9730,0],[9744,1],[9758,0],[9772,1],[9786,0],[9800,1],[9828,0],[9842,1],[9856,0],[9870,1],[9898,0],[9912,1],[9926,0],[9940,1],[9954,0],[9982,1],[9996,0],[10010,1],[10024,0],[10052,1],[10066,0],[10108,1],[10122,0],[10318,2],[10332,0],[10360,2],[10374,0],[10388,2],[10402,0],[10430,2],[10458,0],[10472,2],[10486,0],[10500,2],[10514,0],[10528,2],[10542,0],[10570,2],[10584,0],[10598,2],[10612,0],[10626,2],[10640,0],[10654,2],[10682,0],[10696,2],[10710,0],[10724,2],[10752,0],[10766,2],[10780,0],[10794,2],[10822,0],[10836,2],[10850,0],[10864,2],[10892,0],[10906,2],[10934,0],[10948,2],[10962,0],[10976,2],[11004,0],[11018,2],[11032,0],[11046,2],[11060,0],[11074,2],[11088,0],[11116,2],[11130,0],[11256,1],[11270,0],[11284,1],[11298,0],[11312,1],[11704,0],[11718,1],[11746,0],[11760,1],[11774,0],[11788,1],[11802,0],[11830,1],[11844,0],[11886,1],[11900,0],[11984,2],[11998,0],[12026,2],[12040,0],[12054,2],[12068,0],[12082,2],[12096,0],[12110,2],[12124,0],[12138,2],[12152,0],[12166,2],[12194,0],[12208,2],[12222,0],[12236,2],[12250,0],[12264,2],[12278,0],[12292,2],[12306,0],[12320,2],[12334,0],[12362,2],[12376,0],[12404,2],[12418,0],[12460,2],[12474,0],[12726,1],[12740,0],[12796,1],[12810,0],[12852,1],[12866,0],[12908,1],[12922,0],[12936,1],[12950,0],[12978,1],[12992,0],[13006,1],[13020,0],[13034,1],[13048,0],[13062,1],[13076,0],[13090,1],[13104,0],[13118,1],[13146,0],[13160,1],[13174,0],[13188,1],[13202,0],[13216,1],[13230,0],[13244,1],[13258,0],[13272,1],[13286,0],[13300,1],[13314,0],[13342,1],[13356,0],[13384,1],[13398,0],[13552,2],[13566,0],[13594,2],[13608,0],[13636,2],[13650,0],[13664,2],[13678,0],[13692,2],[13706,0],[13720,2],[13748,0],[13762,2],[13776,0],[13790,2],[13818,0],[13832,2],[13860,0],[13874,2],[13902,0],[13916,2],[13930,0],[13944,2],[13958,0],[13972,2],[14000,0],[14014,2],[14028,0],[14042,2],[14056,0],[14070,2],[14084,0],[14098,2],[14112,0],[14126,2],[14140,0],[14168,2],[14182,0],[14196,2],[14210,0],[14238,2],[14252,0],[14280,2],[14294,0],[14336,2],[14350,0],[14546,1],[14560,0],[14574,1],[14588,0],[14602,1],[14644,0],[14658,1],[14868,0],[14882,1],[14896,0],[14910,1],[14938,0],[14952,1],[14966,0],[14994,1],[15008,0],[15022,1],[15036,0],[15064,1],[15078,0],[15092,1],[15106,0],[15134,1],[15148,0],[15176,1],[15190,0],[15414,2],[15428,0],[15470,2],[15484,0],[15512,2],[15526,0],[15540,2],[15554,0],[15568,2],[15582,0],[15596,2],[15610,0],[15624,2],[15638,0],[15652,2],[15666,0],[15680,2],[15708,0],[15722,2],[15736,0],[15750,2],[15764,0],[15778,2],[15792,0],[15806,2],[15820,0],[15834,2],[15862,0],[15876,2],[15890,0],[15918,2],[15932,0],[15946,2],[15960,0],[15974,2],[15988,0],[16016,2],[16030,0],[16086,2],[16100,0],[16156,1],[16170,0],[16198,1],[16212,0],[16240,1],[16254,0],[16268,1],[16282,0],[16296,1],[16310,0],[16324,1],[16338,0],[16352,1],[16366,0],[16380,1],[16408,0],[16422,1],[16450,0],[16464,1],[16478,0],[16492,1],[16520,0],[16534,1],[16548,0],[16562,1],[16590,0],[16604,1],[16632,0],[16646,1],[16674,0],[16688,1],[16716,0],[16730,1],[16758,0],[16772,1],[16786,0],[16800,1],[16814,0],[16828,1],[16842,0],[16856,1],[16870,0],[16884,1],[16898,0],[16912,1],[16926,0],[16940,1],[16954,0],[16968,1],[16982,0],[17010,1],[17024,0],[17052,1],[17066,0],[17122,1],[17136,0],[17290,2],[17304,0],[17332,2],[17346,0],[17360,2],[17374,0],[17402,2],[17416,0],[17430,2],[17444,0],[17458,2],[17472,0],[17486,2],[17500,0],[17514,2],[17528,0],[17542,2],[17570,0],[17584,2],[17626,0],[17654,2],[17668,0],[17738,2],[17752,0],[17766,2],[17780,0],[17794,2],[17808,0],[17822,2],[17836,0],[17864,2],[17878,0],[17906,2],[17920,0],[17948,2],[17962,0],[18004,2],[18018,0],[18060,2],[18074,0],[18326,1],[18340,0],[18354,1],[18368,0],[18396,1],[18410,0],[18424,1],[18438,0],[18452,1],[18466,0],[18494,1],[18508,0],[18536,1],[18550,0],[18578,1],[18592,0],[18620,1],[18634,0],[18662,1],[18676,0],[18718,1],[18732,0],[18760,1],[18774,0],[18802,1],[18816,0],[18844,1],[18858,0],[18886,1],[18900,0],[18928,1],[18942,0],[18970,1],[18984,0],[19040,1],[19054,0],[19208,2],[19222,0],[19250,2],[19264,0],[19292,2],[19306,0],[19320,2],[19334,0],[19362,2],[19376,0],[19390,2],[19404,0],[19418,2],[19432,0],[19446,2],[19460,0],[19474,2],[19502,0],[19516,2],[19530,0],[19544,2],[19572,0],[19586,2],[19600,0],[19614,2],[19628,0],[19642,2],[19656,0],[19670,2],[19684,0],[19698,2],[19712,0],[19726,2],[19740,0],[19754,2],[19768,0],[19782,2],[19796,0],[19810,2],[19824,0],[19852,2],[19866,0],[19894,2],[19908,0],[19950,1],[20146,0],[20230,1],[20244,0],[20272,1],[20286,0],[20314,1],[20328,0],[20342,1],[20356,0],[20370,1],[20384,0],[20398,1],[20412,0],[20426,1],[20440,0],[20454,1],[20482,0],[20496,1],[20524,0],[20538,1],[20566,0],[20580,1],[20594,0],[20608,1],[20622,0],[20636,1],[20650,0],[20664,1],[20678,0],[20692,1],[20706,0],[20720,1],[20734,0],[20762,1],[20776,0],[20790,1],[20804,0],[20832,1],[20846,0],[20874,1],[20888,0],[21084,2],[21098,0],[21126,2],[21140,0],[21168,2],[21182,0],[21252,2],[21266,0],[21280,2],[21294,0],[21308,2],[21336,0],[21350,2],[21364,0],[21378,2],[21406,0],[21420,2],[21434,0],[21448,2],[21462,0],[21476,2],[21490,0],[21504,2],[21518,0],[21532,2],[21546,0],[21560,2],[21574,0],[21588,2],[21602,0],[21616,2],[21630,0],[21658,2],[21672,0],[21714,2],[21728,0],[21868,1],[21882,0],[21910,1],[21924,0],[21938,1],[21952,0],[21966,1],[21980,0],[21994,1],[22008,0],[22022,1],[22036,0],[22050,1],[22064,0],[22078,1],[22106,0],[22120,1],[22134,0],[22148,1],[22162,0],[22176,1],[22190,0],[22204,1],[22218,0],[22232,1],[22246,0],[22274,1],[22288,0],[22302,1],[22316,0],[22330,1],[22344,0],[22372,1],[22386,0],[22400,1],[22414,0],[22428,1],[22442,0],[22456,1],[22470,0],[22484,1],[22498,0],[22526,1],[22540,0],[22554,1],[22568,0],[22582,1],[22596,0],[22624,1],[22638,0],[22652,1],[22666,0],[22680,1],[22694,0],[22722,1],[22736,0],[22778,1],[22792,0],[22890,2],[22904,0],[22932,2],[22946,0],[22960,2],[22974,0],[22988,2],[23016,0],[23030,2],[23058,0],[23072,2],[23128,0],[23142,2],[23198,0],[23212,2],[23254,0],[23268,2],[23296,0],[23310,2],[23324,0],[23338,2],[23366,0],[23394,2],[23408,0],[23450,2],[23464,0],[23562,1],[23576,0],[23590,1],[23604,0],[23618,1],[23982,0],[23996,1],[24038,0],[24052,1],[24080,0],[24094,1],[24108,0],[24122,1],[24136,0],[24150,1],[24164,0],[24178,1],[24192,0],[24206,1],[24220,0],[24248,1],[24262,0],[24276,1],[24290,0],[24332,1],[24346,0],[24556,2],[24570,0],[24626,2],[24640,0],[24682,2],[24696,0],[24724,2],[24738,0],[24766,2],[24780,0],[24808,2],[24822,0],[24850,2],[24864,0],[24878,2],[24892,0],[24920,2],[24934,0],[24948,2],[24962,0],[24976,2],[24990,0],[25004,2],[25018,0],[25046,2],[25060,0],[25074,2],[25088,0],[25102,2],[25116,0],[25144,2],[25158,0],[25172,2],[25186,0],[25214,2],[25228,0],[25270,2],[25284,0],[25340,2],[25354,0],[25452,1],[25466,0],[25494,1],[25508,0],[25522,1],[25536,0],[25550,1],[25578,0],[25592,1],[25606,0],[25620,1],[25648,0],[25662,1],[25676,0],[25690,1],[25718,0],[25732,1],[25746,0],[25760,1],[25788,0],[25802,1],[25830,0],[25844,1],[25858,0],[25872,1],[25886,0],[25900,1],[25928,0],[25956,1],[25970,0],[25984,1],[25998,0],[26012,1],[26026,0],[26054,1],[26068,0],[26082,1],[26096,0],[26124,1],[26138,0],[26180,1],[26194,0],[26376,2],[26390,0],[26418,2],[26432,0],[26460,2],[26474,0],[26488,2],[26502,0],[26516,2],[26530,0],[26544,2],[26572,0],[26586,2],[26782,0],[26796,2],[26810,0],[26838,2],[26852,0],[26866,2],[26880,0],[26922,2],[26936,0],[26978,2],[26992,0],[27034,2],[27048,0],[27202,1],[27216,0],[27244,1],[27258,0],[27272,1],[27286,0],[27300,1],[27328,0],[27342,1],[27356,0],[27370,1],[27398,0],[27412,1],[27440,0],[27454,1],[27482,0],[27496,1],[27524,0],[27538,1],[27552,0],[27566,1],[27580,0],[27594,1],[27622,0],[27636,1],[27650,0],[27664,1],[27678,0],[27692,1],[27706,0],[27720,1],[27734,0],[27762,1],[27776,0],[27818,1],[27832,0],[28014,2],[28028,0],[28056,2],[28070,0],[28084,2],[28098,0],[28112,2],[28140,0],[28154,2],[28168,0],[28182,2],[28210,0],[28224,2],[28238,0],[28252,2],[28280,0],[28294,2],[28322,0],[28336,2],[28364,0],[28378,2],[28392,0],[28406,2],[28434,0],[28448,2],[28462,0],[28476,2],[28504,0],[28518,2],[28532,0],[28546,2],[28560,0],[28588,2],[28602,0],[28616,2],[28630,0],[28658,2],[28672,0],[28700,2],[28714,0],[28770,2],[28784,0],[28910,1],[29232,0],[29246,1],[29260,0],[29274,1],[29288,0],[29302,1],[29330,0],[29344,1],[29358,0],[29372,1],[29386,0],[29414,1],[29428,0],[29442,1],[29456,0],[29498,1],[29512,0],[29554,1],[29568,0],[29722,2],[29736,0],[29764,2],[29778,0],[29792,2],[29806,0],[29820,2],[29848,0],[29862,2],[29876,0],[29890,2],[29918,0],[29932,2],[29960,0],[29974,2],[30002,0],[30016,2],[30030,0],[30044,2],[30072,0],[30086,2],[30100,0],[30114,2],[30128,0],[30142,2],[30156,0],[30170,2],[30184,0],[30212,2],[30226,0],[30240,2],[30254,0],[30478,1],[30492,0],[30506,1],[30520,0],[30548,1],[30562,0],[30590,1],[30604,0],[30632,1],[30646,0],[30660,1],[30674,0],[30688,1],[30716,0],[30730,1],[30744,0],[30758,1],[30786,0],[30800,1],[30828,0],[30842,1],[30856,0],[30870,1],[30884,0],[30898,1],[30912,0],[30940,1],[30954,0],[30968,1],[30982,0],[31010,1],[31024,0],[31066,1],[31080,0],[31276,2],[31290,0],[31318,2],[31332,0],[31360,2],[31374,0],[31388,2],[31402,0],[31416,2],[31430,0],[31444,2],[31458,0],[31472,2],[31500,0],[31514,2],[31528,0],[31542,2],[31556,0],[31570,2],[31584,0],[31598,2],[31612,0],[31626,2],[31654,0],[31668,2],[31682,0],[31696,2],[31724,0],[31752,2],[31766,0],[31780,2],[31794,0],[31808,2],[31822,0],[31864,2],[31878,0],[32018,1],[32032,0],[32088,1],[32102,0],[32130,1],[32144,0],[32172,1],[32186,0],[32214,1],[32228,0],[32256,1],[32270,0],[32298,1],[32312,0],[32326,1],[32340,0],[32354,1],[32368,0],[32382,1],[32396,0],[32410,1],[32438,0],[32452,1],[32466,0],[32480,1],[32508,0],[32522,1],[32536,0],[32550,1],[32578,0],[32592,1],[32606,0],[32620,1],[32648,0],[32662,1],[32676,0],[32690,1],[32704,0],[32718,1],[32732,0],[32746,1],[32760,0],[32774,1],[32788,0],[32802,1],[32816,0],[32844,1],[32858,0],[32900,1],[32914,0],[33110,2],[33124,0],[33166,2],[33180,0],[33208,2],[33222,0],[33236,2],[33250,0],[33278,2],[33292,0],[33306,2],[33460,0],[33474,2],[33488,0],[33502,2],[33516,0],[33530,2],[33544,0],[33558,2],[33572,0],[33586,2],[33600,0],[33614,2],[33628,0],[33656,2],[33670,0],[33684,2],[33698,0],[33712,2],[33726,0],[33740,2],[33754,0],[33768,2],[33782,0],[33810,2],[33824,0],[33838,2],[33852,0],[33880,2],[33894,0],[33908,2],[33922,0],[33936,2],[33950,0],[33978,2],[33992,0],[34020,2],[34034,0],[34048,2],[34062,0],[34090,2],[34104,0],[34118,2],[34132,0],[34160,2],[34174,0],[34188,2],[34202,0],[34230,2],[34244,0],[34272,2],[34286,0],[34314,2],[34328,0],[34384,2],[34398,0],[34510,1],[34524,0],[34552,1],[34566,0],[34580,1],[34594,0],[34608,1],[34636,0],[34650,1],[34664,0],[34678,1],[34706,0],[34720,1],[34748,0],[34762,1],[34776,0],[34790,1],[34804,0],[34818,1],[34832,0],[34846,1],[34860,0],[34874,1],[34888,0],[34902,1],[34916,0],[34930,1],[34944,0],[34958,1],[34972,0],[34986,1],[35000,0],[35028,1],[35042,0],[35098,1],[35112,0],[35224,2],[35238,0],[35266,2],[35280,0],[35308,2],[35322,0],[35336,2],[35350,0],[35364,2],[35378,0],[35392,2],[35406,0],[35420,2],[35434,0],[35448,2],[35462,0],[35476,2],[35504,0],[35518,2],[35532,0],[35546,2],[35560,0],[35574,2],[35602,0],[35616,2],[35630,0],[35644,2],[35658,0],[35672,2],[35686,0],[35714,2],[35728,0],[35742,2],[35756,0],[35784,2],[35798,0],[35826,2],[35840,0],[35910,2],[35924,0],[35980,1],[36176,0],[36190,1],[36204,0],[36218,1],[36232,0],[36246,1],[36260,0],[36274,1],[36288,0],[36302,1],[36316,0],[36330,1],[36358,0],[36372,1],[36386,0],[36400,1],[36414,0],[36428,1],[36456,0],[36470,1],[36484,0],[36498,1],[36512,0],[36526,1],[36554,0],[36568,1],[36582,0],[36596,1],[36610,0],[36624,1],[36638,0],[36666,1],[36680,0],[36694,1],[36708,0],[36736,1],[36750,0],[36778,1],[36792,0],[36834,1],[36848,0],[37058,2],[37072,0],[37100,2],[37114,0],[37128,2],[37142,0],[37170,2],[37184,0],[37198,2],[37212,0],[37226,2],[37240,0],[37254,2],[37282,0],[37296,2],[37310,0],[37324,2],[37338,0],[37352,2],[37366,0],[37380,2],[37394,0],[37408,2],[37422,0],[37436,2],[37450,0],[37464,2],[37478,0],[37492,2],[37506,0],[37520,2],[37534,0],[37548,2],[37562,0],[37590,2],[37604,0],[37618,2],[37632,0],[37646,2],[37660,0],[37688,2],[37702,0],[37730,2],[37744,0],[37800,2],[37814,0],[37912,1],[38024,0],[38080,1],[38094,0],[38122,1],[38136,0],[38164,1],[38178,0],[38192,1],[38206,0],[38220,1],[38234,0],[38248,1],[38262,0],[38276,1],[38290,0],[38304,1],[38318,0],[38332,1],[38346,0],[38360,1],[38374,0],[38388,1],[38402,0],[38416,1],[38430,0],[38444,1],[38458,0],[38472,1],[38486,0],[38500,1],[38514,0],[38528,1],[38542,0],[38556,1],[38570,0],[38584,1],[38598,0],[38612,1],[38626,0],[38640,1],[38654,0],[38682,1],[38696,0],[38724,1],[38738,0],[38766,1],[38780,0],[38808,1],[38822,0],[38864,1],[38878,0],[38934,1],[38948,0],[39074,2],[39088,0],[39144,2],[39158,0],[39186,2],[39200,0],[39214,2],[39228,0],[39242,2],[39256,0],[39284,2],[39298,0],[39312,2],[39326,0],[39340,2],[39354,0],[39368,2],[39382,0],[39396,2],[39410,0],[39438,2],[39452,0],[39466,2],[39480,0],[39494,2],[39508,0],[39536,2],[39550,0],[39564,2],[39578,0],[39606,2],[39620,0],[39662,2],[39676,0],[39732,2],[39746,0],[39802,2],[39816,0],[40012,1],[40026,0],[40082,1],[40096,0],[40152,1],[40166,0],[40208,1],[40222,0],[40250,1],[40264,0],[40306,1],[40320,0],[40348,1],[40362,0],[40390,1],[40404,0],[40432,1],[40446,0],[40474,1],[40488,0],[40516,1],[40530,0],[40544,1],[40572,0],[40586,1],[40600,0],[40642,1],[40656,0],[40698,1],[40712,0],[40782,1],[40796,0],[40908,1],[40922,0]]},{"v":2,"trail":3,"kit":0,"skis":false,"keys":[[546,1],[560,0],[574,1],[588,0],[616,1],[644,0],[658,1],[672,0],[686,1],[714,0],[728,1],[756,0],[770,1],[784,0],[798,1],[826,0],[840,1],[868,0],[882,1],[910,0],[924,1],[938,0],[952,1],[980,0],[994,1],[1008,0],[1022,1],[1036,0],[1050,1],[1064,0],[1078,1],[1092,0],[1106,1],[1120,0],[1148,1],[1162,0],[1190,1],[1204,0],[1386,2],[1400,0],[1414,2],[1428,0],[1442,2],[1456,0],[1470,2],[1722,0],[1736,2],[1764,0],[1778,2],[1806,0],[1820,2],[1834,0],[1848,2],[1876,0],[1890,2],[1904,0],[1918,2],[1932,0],[1946,2],[1960,0],[1974,2],[1988,0],[2002,2],[2016,0],[2030,2],[2058,0],[2086,2],[2100,0],[2114,2],[2128,0],[2156,2],[2170,0],[2212,2],[2226,0],[2268,2],[2282,0],[2422,1],[2436,0],[2450,1],[2464,0],[2478,1],[2492,0],[2506,1],[2520,0],[2534,1],[2562,0],[2576,1],[2604,0],[2618,1],[2646,0],[2660,1],[2674,0],[2688,1],[2716,0],[2730,1],[2758,0],[2772,1],[2800,0],[2814,1],[2828,0],[2842,1],[2856,0],[2870,1],[2884,0],[2898,1],[2912,0],[2926,1],[2940,0],[2968,1],[2982,0],[3052,1],[3066,0],[3150,2],[3164,0],[3178,2],[3192,0],[3206,2],[3220,0],[3234,2],[3584,0],[3598,2],[3626,0],[3640,2],[3668,0],[3682,2],[3696,0],[3710,2],[3724,0],[3738,2],[3752,0],[3822,2],[3836,0],[3920,1],[3934,0],[3962,1],[3976,0],[3990,1],[4018,0],[4032,1],[4060,0],[4074,1],[4102,0],[4116,1],[4158,0],[4172,1],[4214,0],[4228,1],[4256,0],[4270,1],[4298,0],[4410,2],[4466,0],[4690,2],[4704,0],[4732,2],[4746,0],[4760,2],[4774,0],[4788,2],[4802,0],[4816,2],[4830,0],[4844,2],[4858,0],[4872,2],[4886,0],[4900,2],[4914,0],[4928,2],[4956,0],[4970,2],[4984,0],[4998,2],[5026,0],[5040,2],[5068,0],[5082,2],[5096,0],[5110,2],[5138,0],[5152,2],[5166,0],[5180,2],[5208,0],[5236,2],[5250,0],[5278,2],[5292,0],[5432,1],[5446,0],[5488,1],[5502,0],[5530,1],[5544,0],[5572,1],[5586,0],[5600,1],[5614,0],[5628,1],[5642,0],[5656,1],[5670,0],[5684,1],[5698,0],[5712,1],[5726,0],[5740,1],[5754,0],[5768,1],[5782,0],[5796,1],[5824,0],[5838,1],[5866,0],[5880,1],[5908,0],[5922,1],[5950,0],[5964,1],[6006,0],[6020,1],[6034,0],[6048,1],[6076,0],[6090,1],[6104,0],[6118,1],[6132,0],[6146,1],[6160,0],[6174,1],[6188,0],[6202,1],[6216,0],[6244,1],[6258,0],[6328,2],[6524,0],[6552,2],[6566,0],[6594,2],[6608,0],[6636,2],[6650,0],[6678,2],[6692,0],[6706,2],[6720,0],[6734,2],[6748,0],[6762,2],[6776,0],[6790,2],[6804,0],[6818,2],[6846,0],[6860,2],[6874,0],[6888,2],[6902,0],[6916,2],[6944,0],[6958,2],[6972,0],[6986,2],[7000,0],[7014,2],[7042,0],[7056,2],[7070,0],[7084,2],[7098,0],[7112,2],[7126,0],[7140,2],[7154,0],[7182,2],[7196,0],[7210,2],[7224,0],[7238,2],[7252,0],[7280,2],[7294,0],[7336,2],[7350,0],[7588,1],[7602,0],[7630,1],[7644,0],[7658,1],[7672,0],[7686,1],[7700,0],[7714,1],[7742,0],[7756,1],[7770,0],[7784,1],[7812,0],[7826,1],[7840,0],[7854,1],[7882,0],[7896,1],[7910,0],[7924,1],[7952,0],[7966,1],[7994,0],[8008,1],[8022,0],[8036,1],[8050,0],[8064,1],[8078,0],[8106,1],[8120,0],[8148,1],[8162,0],[8190,1],[8204,0],[8232,1],[8246,0],[8456,2],[8470,0],[8484,2],[8498,0],[8512,2],[8526,0],[8540,2],[8554,0],[8568,2],[8596,0],[8610,2],[8652,0],[8666,2],[8680,0],[8694,2],[8722,0],[8736,2],[8764,0],[8778,2],[8806,0],[8820,2],[8848,0],[8862,2],[8876,0],[8890,2],[8904,0],[8918,2],[8960,0],[8974,2],[8988,0],[9016,2],[9030,0],[9072,2],[9086,0],[9268,1],[9282,0],[9310,1],[9324,0],[9338,1],[9366,0],[9380,1],[9394,0],[9408,1],[9422,0],[9436,1],[9464,0],[9478,1],[9492,0],[9506,1],[9534,0],[9548,1],[9562,0],[9576,1],[9604,0],[9618,1],[9646,0],[9660,1],[9674,0],[9688,1],[9702,0],[9716,1],[9730,0],[9744,1],[9758,0],[9772,1],[9786,0],[9814,1],[9828,0],[9856,1],[9870,0],[9926,1],[9940,0],[10080,2],[10094,0],[10122,2],[10136,0],[10150,2],[10164,0],[10178,2],[10192,0],[10206,2],[10220,0],[10234,2],[10248,0],[10262,2],[10276,0],[10290,2],[10304,0],[10318,2],[10332,0],[10346,2],[10360,0],[10374,2],[10388,0],[10402,2],[10430,0],[10444,2],[10458,0],[10472,2],[10500,0],[10514,2],[10528,0],[10542,2],[10570,0],[10584,2],[10612,0],[10626,2],[10654,0],[10668,2],[10696,0],[10710,2],[10738,0],[10752,2],[10766,0],[10780,2],[10808,0],[10822,2],[10836,0],[10850,2],[10864,0],[10892,2],[10906,0],[11046,1],[11060,0],[11074,1],[11116,0],[11130,1],[11564,0],[11578,1],[11592,0],[11620,1],[11634,0],[11690,1],[11704,0],[11774,2],[11788,0],[11802,2],[11816,0],[11830,2],[11844,0],[11858,2],[11872,0],[11886,2],[11900,0],[11914,2],[11928,0],[11942,2],[11970,0],[11984,2],[11998,0],[12012,2],[12040,0],[12054,2],[12068,0],[12082,2],[12096,0],[12124,2],[12138,0],[12166,2],[12180,0],[12208,2],[12222,0],[12264,2],[12278,0],[12516,1],[12530,0],[12572,1],[12586,0],[12628,1],[12642,0],[12684,1],[12698,0],[12712,1],[12726,0],[12754,1],[12768,0],[12782,1],[12796,0],[12810,1],[12824,0],[12838,1],[12852,0],[12866,1],[12894,0],[12908,1],[12922,0],[12936,1],[12964,0],[12978,1],[12992,0],[13006,1],[13020,0],[13034,1],[13048,0],[13062,1],[13076,0],[13090,1],[13104,0],[13118,1],[13132,0],[13160,1],[13174,0],[13370,2],[13384,0],[13398,2],[13412,0],[13440,2],[13468,0],[13482,2],[13496,0],[13510,2],[13538,0],[13552,2],[13566,0],[13580,2],[13608,0],[13622,2],[13664,0],[13678,2],[13706,0],[13720,2],[13734,0],[13748,2],[13776,0],[13790,2],[13804,0],[13818,2],[13832,0],[13846,2],[13874,0],[13888,2],[13902,0],[13930,2],[13944,0],[13958,2],[13972,0],[13986,2],[14000,0],[14028,2],[14042,0],[14056,2],[14070,0],[14112,2],[14126,0],[14210,2],[14224,0],[14308,1],[14322,0],[14350,1],[14364,0],[14378,1],[14406,0],[14420,1],[14686,0],[14700,1],[14728,0],[14742,1],[14756,0],[14770,1],[14784,0],[14812,1],[14826,0],[14840,1],[14854,0],[14868,1],[14882,0],[14910,1],[14924,0],[14938,1],[14952,0],[14994,1],[15008,0],[15204,2],[15218,0],[15260,2],[15274,0],[15302,2],[15316,0],[15330,2],[15344,0],[15358,2],[15372,0],[15386,2],[15400,0],[15414,2],[15428,0],[15442,2],[15470,0],[15484,2],[15498,0],[15512,2],[15540,0],[15554,2],[15568,0],[15582,2],[15596,0],[15610,2],[15638,0],[15652,2],[15666,0],[15680,2],[15694,0],[15708,2],[15722,0],[15736,2],[15750,0],[15764,2],[15778,0],[15792,2],[15806,0],[15820,2],[15834,0],[15848,2],[15862,0],[15876,2],[15890,0],[15904,2],[15918,0],[15932,2],[15960,0],[15974,2],[15988,0],[16002,2],[16030,0],[16044,2],[16072,0],[16086,2],[16100,0],[16128,2],[16142,0],[16156,2],[16170,0],[16198,2],[16212,0],[16352,1],[16366,0],[16380,1],[16394,0],[16408,1],[16422,0],[16436,1],[16464,0],[16478,1],[16492,0],[16506,1],[16534,0],[16548,1],[16576,0],[16590,1],[16618,0],[16632,1],[16660,0],[16674,1],[16688,0],[16702,1],[16716,0],[16730,1],[16744,0],[16758,1],[16772,0],[16786,1],[16800,0],[16814,1],[16828,0],[16856,1],[16870,0],[16898,1],[16912,0],[16954,1],[16968,0],[17038,2],[17206,0],[17220,2],[17234,0],[17248,2],[17262,0],[17276,2],[17290,0],[17304,2],[17332,0],[17346,2],[17360,0],[17374,2],[17402,0],[17416,2],[17444,0],[17458,2],[17472,0],[17486,2],[17514,0],[17528,2],[17542,0],[17556,2],[17584,0],[17598,2],[17612,0],[17626,2],[17640,0],[17654,2],[17668,0],[17682,2],[17696,0],[17724,2],[17738,0],[17766,2],[17780,0],[17948,1],[17962,0],[17990,1],[18004,0],[18018,1],[18032,0],[18046,1],[18060,0],[18074,1],[18116,0],[18130,1],[18242,0],[18256,1],[18326,0],[18340,1],[18410,0],[18424,1],[18452,0],[18466,1],[18494,0],[18508,1],[18536,0],[18550,1],[18578,0],[18592,1],[18606,0],[18620,1],[18634,0],[18648,1],[18662,0],[18690,1],[18704,0],[18760,1],[18774,0],[18956,2],[18970,0],[18998,2],[19012,0],[19040,2],[19054,0],[19068,2],[19082,0],[19110,2],[19124,0],[19138,2],[19152,0],[19166,2],[19180,0],[19194,2],[19222,0],[19236,2],[19250,0],[19264,2],[19278,0],[19292,2],[19320,0],[19334,2],[19348,0],[19362,2],[19390,0],[19404,2],[19418,0],[19432,2],[19446,0],[19460,2],[19474,0],[19488,2],[19502,0],[19516,2],[19530,0],[19544,2],[19558,0],[19572,2],[19586,0],[19614,2],[19628,0],[19656,2],[19670,0],[19740,1],[19894,0],[19922,1],[19936,0],[20006,1],[20020,0],[20048,1],[20062,0],[20076,1],[20090,0],[20118,1],[20132,0],[20146,1],[20174,0],[20188,1],[20202,0],[20216,1],[20244,0],[20258,1],[20286,0],[20300,1],[20328,0],[20342,1],[20370,0],[20384,1],[20398,0],[20412,1],[20426,0],[20440,1],[20454,0],[20468,1],[20482,0],[20496,1],[20510,0],[20524,1],[20538,0],[20566,1],[20580,0],[20594,1],[20608,0],[20636,1],[20650,0],[20706,1],[20720,0],[20818,2],[20832,0],[20874,2],[20888,0],[20902,2],[20916,0],[20944,2],[20958,0],[21028,2],[21042,0],[21056,2],[21070,0],[21084,2],[21112,0],[21126,2],[21154,0],[21168,2],[21182,0],[21196,2],[21224,0],[21238,2],[21252,0],[21266,2],[21280,0],[21294,2],[21322,0],[21336,2],[21350,0],[21378,2],[21392,0],[21406,2],[21420,0],[21448,2],[21462,0],[21504,2],[21518,0],[21644,1],[21658,0],[21686,1],[21700,0],[21714,1],[21728,0],[21742,1],[21756,0],[21770,1],[21784,0],[21798,1],[21812,0],[21826,1],[21854,0],[21868,1],[21896,0],[21910,1],[21924,0],[21938,1],[21952,0],[21966,1],[21980,0],[21994,1],[22008,0],[22022,1],[22036,0],[22050,1],[22064,0],[22092,1],[22106,0],[22120,1],[22134,0],[22148,1],[22162,0],[22176,1],[22190,0],[22204,1],[22218,0],[22232,1],[22246,0],[22260,1],[22274,0],[22288,1],[22302,0],[22316,1],[22330,0],[22358,1],[22372,0],[22386,1],[22400,0],[22414,1],[22428,0],[22442,1],[22456,0],[22470,1],[22484,0],[22512,1],[22526,0],[22582,1],[22596,0],[22680,2],[22694,0],[22708,2],[22722,0],[22736,2],[22750,0],[22764,2],[22792,0],[22806,2],[22834,0],[22848,2],[22918,0],[22932,2],[22988,0],[23002,2],[23058,0],[23072,2],[23100,0],[23114,2],[23128,0],[23142,2],[23156,0],[23170,2],[23184,0],[23198,2],[23212,0],[23366,1],[23380,0],[23394,1],[23856,0],[23870,1],[23884,0],[23898,1],[23912,0],[23926,1],[23940,0],[23954,1],[23968,0],[23982,1],[23996,0],[24010,1],[24024,0],[24038,1],[24052,0],[24080,1],[24094,0],[24136,1],[24150,0],[24346,2],[24360,0],[24402,2],[24416,0],[24458,2],[24472,0],[24514,2],[24528,0],[24556,2],[24570,0],[24584,2],[24598,0],[24626,2],[24640,0],[24654,2],[24668,0],[24696,2],[24710,0],[24724,2],[24738,0],[24752,2],[24766,0],[24780,2],[24794,0],[24808,2],[24822,0],[24836,2],[24850,0],[24864,2],[24878,0],[24906,2],[24920,0],[24934,2],[24948,0],[24962,2],[24976,0],[25004,2],[25018,0],[25046,2],[25060,0],[25102,2],[25116,0],[25256,1],[25270,0],[25284,1],[25298,0],[25312,1],[25326,0],[25340,1],[25368,0],[25382,1],[25396,0],[25410,1],[25438,0],[25452,1],[25480,0],[25494,1],[25522,0],[25536,1],[25550,0],[25564,1],[25592,0],[25606,1],[25634,0],[25648,1],[25676,0],[25690,1],[25704,0],[25718,1],[25732,0],[25746,1],[25760,0],[25774,1],[25788,0],[25802,1],[25816,0],[25844,1],[25858,0],[25872,1],[25886,0],[25914,1],[25928,0],[25956,1],[25970,0],[26180,2],[26194,0],[26222,2],[26236,0],[26250,2],[26264,0],[26278,2],[26292,0],[26306,2],[26320,0],[26334,2],[26348,0],[26362,2],[26446,0],[26460,2],[26474,0],[26488,2],[26502,0],[26516,2],[26530,0],[26544,2],[26558,0],[26572,2],[26586,0],[26600,2],[26614,0],[26628,2],[26642,0],[26670,2],[26684,0],[26726,2],[26740,0],[26782,2],[26796,0],[26950,1],[26964,0],[26978,1],[26992,0],[27006,1],[27020,0],[27034,1],[27062,0],[27076,1],[27104,0],[27118,1],[27146,0],[27160,1],[27202,0],[27216,1],[27244,0],[27258,1],[27272,0],[27286,1],[27314,0],[27328,1],[27356,0],[27370,1],[27384,0],[27398,1],[27412,0],[27426,1],[27440,0],[27454,1],[27468,0],[27482,1],[27496,0],[27538,1],[27552,0],[27608,1],[27622,0],[27720,2],[27734,0],[27762,2],[27776,0],[27790,2],[27804,0],[27818,2],[27832,0],[27846,2],[27860,0],[27874,2],[27902,0],[27916,2],[27944,0],[27958,2],[27972,0],[27986,2],[28028,0],[28042,2],[28070,0],[28084,2],[28112,0],[28126,2],[28154,0],[28168,2],[28196,0],[28210,2],[28224,0],[28238,2],[28252,0],[28266,2],[28280,0],[28294,2],[28308,0],[28322,2],[28336,0],[28350,2],[28364,0],[28392,2],[28406,0],[28434,2],[28448,0],[28490,2],[28504,0],[28658,1],[28994,0],[29008,1],[29022,0],[29036,1],[29050,0],[29064,1],[29092,0],[29106,1],[29120,0],[29134,1],[29148,0],[29176,1],[29190,0],[29218,1],[29232,0],[29274,1],[29288,0],[29470,2],[29484,0],[29498,2],[29512,0],[29526,2],[29540,0],[29554,2],[29582,0],[29596,2],[29624,0],[29638,2],[29666,0],[29680,2],[29708,0],[29722,2],[29750,0],[29764,2],[29792,0],[29806,2],[29834,0],[29848,2],[29862,0],[29876,2],[29890,0],[29918,2],[29932,0],[29946,2],[29960,0],[29974,2],[29988,0],[30058,2],[30072,0],[30170,1],[30184,0],[30212,1],[30226,0],[30254,1],[30268,0],[30282,1],[30296,0],[30324,1],[30338,0],[30380,1],[30408,0],[30422,1],[30450,0],[30464,1],[30492,0],[30506,1],[30520,0],[30534,1],[30562,0],[30576,1],[30604,0],[30618,1],[30632,0],[30646,1],[30660,0],[30688,1],[30702,0],[30716,1],[30730,0],[30758,1],[30772,0],[30814,1],[30828,0],[31024,2],[31038,0],[31066,2],[31080,0],[31094,2],[31108,0],[31122,2],[31136,0],[31150,2],[31164,0],[31178,2],[31192,0],[31206,2],[31234,0],[31248,2],[31262,0],[31276,2],[31290,0],[31304,2],[31332,0],[31346,2],[31360,0],[31374,2],[31402,0],[31416,2],[31430,0],[31444,2],[31472,0],[31486,2],[31500,0],[31514,2],[31542,0],[31556,2],[31598,0],[31612,2],[31654,0],[31668,2],[31710,0],[31724,2],[31766,0],[31780,2],[31808,0],[31822,2],[31850,0],[31864,2],[31878,0],[31892,2],[31906,0],[31920,2],[31934,0],[31948,2],[31962,0],[31976,2],[31990,0],[32116,1],[32130,0],[32144,1],[32158,0],[32186,1],[32200,0],[32214,1],[32242,0],[32256,1],[32270,0],[32284,1],[32312,0],[32326,1],[32354,0],[32368,1],[32396,0],[32410,1],[32424,0],[32438,1],[32466,0],[32480,1],[32494,0],[32508,1],[32536,0],[32550,1],[32564,0],[32578,1],[32592,0],[32620,1],[32634,0],[32648,1],[32662,0],[32774,2],[32858,0],[32872,2],[32886,0],[32928,2],[32942,0],[32970,2],[32984,0],[33012,2],[33026,0],[33040,2],[33054,0],[33068,2],[33082,0],[33096,2],[33110,0],[33124,2],[33152,0],[33166,2],[33180,0],[33194,2],[33222,0],[33236,2],[33250,0],[33264,2],[33292,0],[33306,2],[33334,0],[33348,2],[33376,0],[33390,2],[33404,0],[33418,2],[33446,0],[33460,2],[33474,0],[33488,2],[33516,0],[33530,2],[33544,0],[33558,2],[33572,0],[33586,2],[33600,0],[33614,2],[33628,0],[33670,2],[33684,0],[33782,1],[33796,0],[33824,1],[33838,0],[33852,1],[33880,0],[33894,1],[33908,0],[33922,1],[33950,0],[33964,1],[34006,0],[34020,1],[34062,0],[34076,1],[34104,0],[34118,1],[34146,0],[34160,1],[34188,0],[34202,1],[34230,0],[34244,1],[34272,0],[34286,1],[34300,0],[34314,1],[34342,0],[34356,1],[34370,0],[34384,1],[34398,0],[34412,1],[34426,0],[34440,1],[34454,0],[34468,1],[34482,0],[34496,1],[34510,0],[34524,1],[34538,0],[34552,1],[34566,0],[34594,1],[34608,0],[34650,1],[34664,0],[34790,2],[34804,0],[34832,2],[34846,0],[34874,2],[34888,0],[34902,2],[34916,0],[34930,2],[34944,0],[34958,2],[34972,0],[34986,2],[35014,0],[35028,2],[35042,0],[35056,2],[35084,0],[35098,2],[35126,0],[35140,2],[35154,0],[35168,2],[35182,0],[35196,2],[35210,0],[35224,2],[35238,0],[35252,2],[35266,0],[35280,2],[35294,0],[35308,2],[35322,0],[35336,2],[35350,0],[35392,2],[35406,0],[35448,2],[35462,0],[35546,1],[35728,0],[35742,1],[35756,0],[35770,1],[35784,0],[35798,1],[35812,0],[35826,1],[35854,0],[35868,1],[35882,0],[35896,1],[35924,0],[35938,1],[35952,0],[35966,1],[35994,0],[36008,1],[36022,0],[36036,1],[36064,0],[36078,1],[36106,0],[36120,1],[36134,0],[36148,1],[36162,0],[36176,1],[36190,0],[36204,1],[36218,0],[36246,1],[36260,0],[36274,1],[36288,0],[36316,1],[36330,0],[36358,1],[36372,0],[36400,1],[36414,0],[36610,2],[36624,0],[36652,2],[36666,0],[36694,2],[36708,0],[36722,2],[36736,0],[36750,2],[36764,0],[36778,2],[36792,0],[36806,2],[36834,0],[36848,2],[36862,0],[36876,2],[36890,0],[36904,2],[36918,0],[36932,2],[36946,0],[36960,2],[36974,0],[36988,2],[37016,0],[37030,2],[37044,0],[37058,2],[37072,0],[37086,2],[37100,0],[37114,2],[37128,0],[37142,2],[37156,0],[37170,2],[37184,0],[37212,2],[37226,0],[37240,2],[37254,0],[37282,2],[37296,0],[37324,2],[37338,0],[37464,1],[37590,0],[37646,1],[37660,0],[37688,1],[37702,0],[37716,1],[37730,0],[37744,1],[37758,0],[37772,1],[37786,0],[37800,1],[37814,0],[37828,1],[37842,0],[37856,1],[37870,0],[37884,1],[37898,0],[37912,1],[37926,0],[37940,1],[37954,0],[37968,1],[37982,0],[37996,1],[38024,0],[38038,1],[38052,0],[38066,1],[38080,0],[38094,1],[38108,0],[38122,1],[38150,0],[38164,1],[38178,0],[38206,1],[38220,0],[38234,1],[38248,0],[38276,1],[38290,0],[38304,1],[38318,0],[38346,1],[38360,0],[38388,1],[38402,0],[38444,1],[38458,0],[38710,2],[38724,0],[38752,2],[38766,0],[38780,2],[38794,0],[38808,2],[38822,0],[38836,2],[38850,0],[38864,2],[38878,0],[38892,2],[38906,0],[38920,2],[38934,0],[38948,2],[38962,0],[38976,2],[38990,0],[39018,2],[39032,0],[39046,2],[39060,0],[39074,2],[39088,0],[39102,2],[39116,0],[39144,2],[39158,0],[39186,2],[39200,0],[39228,2],[39242,0],[39298,2],[39312,0],[39354,2],[39368,0],[39606,1],[39620,0],[39676,1],[39690,0],[39732,1],[39746,0],[39774,1],[39788,0],[39830,1],[39844,0],[39872,1],[39886,0],[39914,1],[39928,0],[39956,1],[39970,0],[39998,1],[40012,0],[40040,1],[40054,0],[40082,1],[40096,0],[40110,1],[40138,0],[40152,1],[40166,0],[40194,1],[40208,0],[40250,1],[40264,0],[40334,1],[40348,0],[40432,1],[40446,0]]}],[{"v":2,"trail":4,"kit":0,"skis":true,"keys":[[546,2],[560,0],[574,2],[588,0],[602,2],[616,0],[630,2],[644,0],[658,2],[672,0],[686,2],[714,0],[728,2],[756,0],[770,2],[784,0],[798,2],[826,0],[840,2],[868,0],[882,2],[910,0],[924,2],[952,0],[966,2],[980,0],[994,2],[1008,0],[1022,2],[1036,0],[1050,2],[1064,0],[1078,2],[1092,0],[1106,2],[1120,0],[1148,2],[1162,0],[1190,2],[1204,0],[1246,2],[1260,0],[1344,1],[1358,0],[1372,1],[1386,0],[1414,1],[1442,0],[1456,1],[1470,0],[1484,1],[1512,0],[1526,1],[1568,0],[1582,1],[1610,0],[1624,1],[1652,0],[1666,1],[1694,0],[1708,1],[1736,0],[1750,1],[1778,0],[1792,1],[1806,0],[1820,1],[1834,0],[1848,1],[1862,0],[1876,1],[1890,0],[1918,1],[1932,0],[1960,1],[1974,0],[2170,2],[2184,0],[2212,2],[2226,0],[2240,2],[2254,0],[2268,2],[2282,0],[2296,2],[2310,0],[2338,2],[2352,0],[2380,2],[2394,0],[2436,2],[2450,0],[2520,2],[2534,0],[2590,2],[2604,0],[2660,2],[2674,0],[2716,2],[2730,0],[2758,2],[2772,0],[2800,2],[2814,0],[2842,2],[2856,0],[2954,2],[2968,0],[3038,1],[3052,0],[3080,1],[3094,0],[3108,1],[3122,0],[3136,1],[3150,0],[3164,1],[3178,0],[3192,1],[3234,0],[3248,1],[3276,0],[3290,1],[3318,0],[3332,1],[3374,0],[3388,1],[3402,0],[3416,1],[3444,0],[3458,1],[3472,0],[3486,1],[3500,0],[3514,1],[3528,0],[3542,1],[3556,0],[3570,1],[3584,0],[3598,1],[3612,0],[3626,1],[3640,0],[3668,1],[3682,0],[3710,1],[3724,0],[3878,2],[3976,0],[4004,2],[4018,0],[4046,2],[4060,0],[4088,2],[4102,0],[4130,2],[4144,0],[4172,2],[4186,0],[4214,2],[4228,0],[4242,2],[4256,0],[4284,2],[4298,0],[4312,2],[4326,0],[4340,2],[4354,0],[4368,2],[4382,0],[4396,2],[4410,0],[4424,2],[4438,0],[4452,2],[4466,0],[4480,2],[4494,0],[4508,2],[4522,0],[4536,2],[4550,0],[4564,2],[4592,0],[4606,2],[4620,0],[4634,2],[4648,0],[4662,2],[4690,0],[4704,2],[4718,0],[4732,2],[4746,0],[4760,2],[4788,0],[4802,2],[4816,0],[4830,2],[4844,0],[4872,2],[4886,0],[4900,2],[4914,0],[4928,2],[4942,0],[4970,2],[4984,0],[5096,1],[5110,0],[5124,1],[5138,0],[5152,1],[5166,0],[5180,1],[5208,0],[5222,1],[5264,0],[5278,1],[5306,0],[5320,1],[5348,0],[5362,1],[5390,0],[5404,1],[5432,0],[5446,1],[5460,0],[5474,1],[5502,0],[5516,1],[5530,0],[5544,1],[5558,0],[5586,1],[5600,0],[5628,1],[5642,0],[5684,1],[5698,0],[5894,2],[5908,0],[5936,2],[5950,0],[5964,2],[5978,0],[5992,2],[6020,0],[6034,2],[6048,0],[6062,2],[6090,0],[6104,2],[6118,0],[6132,2],[6160,0],[6174,2],[6188,0],[6202,2],[6230,0],[6244,2],[6258,0],[6272,2],[6286,0],[6300,2],[6314,0],[6342,2],[6356,0],[6384,2],[6398,0],[6426,2],[6440,0],[6580,1],[6594,0],[6622,1],[6636,0],[6650,1],[6944,0],[6958,1],[6972,0],[6986,1],[7000,0],[7014,1],[7028,0],[7042,1],[7056,0],[7070,1],[7084,0],[7098,1],[7112,0],[7126,1],[7140,0],[7154,1],[7168,0],[7182,1],[7196,0],[7210,1],[7224,0],[7238,1],[7252,0],[7280,1],[7294,0],[7322,1],[7336,0],[7518,2],[7532,0],[7546,2],[7574,0],[7588,2],[7630,0],[7644,2],[7700,0],[7714,2],[7882,0],[7966,1],[8008,0],[8036,2],[8050,0],[8092,2],[8106,0],[8218,1],[8232,0],[8260,1],[8274,0],[8288,1],[8302,0],[8316,1],[8330,0],[8344,1],[8372,0],[8386,1],[8414,0],[8428,1],[8456,0],[8470,1],[8498,0],[8512,1],[8540,0],[8554,1],[8568,0],[8582,1],[8610,0],[8624,1],[8638,0],[8652,1],[8666,0],[8680,1],[8708,0],[8722,1],[8736,0],[8750,1],[8764,0],[8778,1],[8792,0],[8820,1],[8834,0],[8862,1],[8876,0],[8904,1],[8918,0],[9100,2],[9114,0],[9142,2],[9156,0],[9170,2],[9184,0],[9198,2],[9212,0],[9226,2],[9254,0],[9268,2],[9296,0],[9310,2],[9324,0],[9338,2],[9366,0],[9380,2],[9408,0],[9422,2],[9450,0],[9464,2],[9478,0],[9492,2],[9506,0],[9520,2],[9534,0],[9548,2],[9562,0],[9576,2],[9590,0],[9604,2],[9618,0],[9646,2],[9660,0],[9688,2],[9702,0],[9772,2],[9786,0],[9870,1],[9884,0],[9898,1],[9912,0],[9926,1],[10136,0],[10150,1],[10164,0],[10178,1],[10192,0],[10206,1],[10220,0],[10234,1],[10248,0],[10262,1],[10276,0],[10290,1],[10304,0],[10318,1],[10332,0],[10346,1],[10360,0],[10374,1],[10388,0],[10402,1],[10416,0],[10430,1],[10444,0],[10472,1],[10486,0],[10514,1],[10528,0],[10598,1],[10612,0],[10738,2],[10752,0],[10794,2],[10808,0],[10822,2],[10836,0],[10864,2],[10878,0],[10892,2],[10906,0],[10920,2],[10948,0],[10962,2],[10976,0],[10990,2],[11004,0],[11018,2],[11032,0],[11046,2],[11074,0],[11088,2],[11116,0],[11130,2],[11158,0],[11172,2],[11186,0],[11200,2],[11228,0],[11270,2],[11284,0],[11410,2],[11424,0],[11438,2],[11452,0],[11466,2],[11480,0],[11508,2],[11522,0],[11550,2],[11564,0],[11592,2],[11606,0],[11634,2],[11648,0],[11718,2],[11732,0],[11830,1],[11844,0],[11872,1],[11886,0],[11900,1],[11914,0],[11928,1],[11956,0],[11970,1],[11998,0],[12012,1],[12054,0],[12068,1],[12110,0],[12124,1],[12138,0],[12152,1],[12180,0],[12194,1],[12208,0],[12222,1],[12236,0],[12250,1],[12264,0],[12278,1],[12292,0],[12320,1],[12334,0],[12348,1],[12362,0],[12390,1],[12404,0],[12432,1],[12446,0],[12474,1],[12488,0],[12530,1],[12544,0],[12586,1],[12600,0],[12642,1],[12656,0],[12740,1],[12754,0],[12852,2],[12866,0],[12894,2],[12908,0],[12922,2],[12936,0],[12950,2],[12964,0],[12978,2],[13006,0],[13020,2],[13034,0],[13048,2],[13076,0],[13090,2],[13104,0],[13118,2],[13146,0],[13160,2],[13174,0],[13188,2],[13202,0],[13216,2],[13230,0],[13258,2],[13272,0],[13300,2],[13314,0],[13356,2],[13370,0],[13496,1],[13510,0],[13524,1],[13538,0],[13552,1],[13580,0],[13594,1],[13622,0],[13636,1],[13692,0],[13706,1],[13776,0],[13790,1],[13860,0],[13874,1],[13916,0],[13930,1],[13986,0],[14000,1],[14028,0],[14042,1],[14070,0],[14084,1],[14112,0],[14126,1],[14140,0],[14154,1],[14168,0],[14182,1],[14196,0],[14210,1],[14224,0],[14238,1],[14252,0],[14392,2],[14406,0],[14420,2],[14434,0],[14448,2],[14476,0],[14490,2],[14518,0],[14532,2],[14574,0],[14588,2],[14616,0],[14630,2],[14658,0],[14672,2],[14700,0],[14714,2],[14728,0],[14742,2],[14756,0],[14784,2],[14798,0],[14826,2],[14840,0],[14868,2],[14882,0],[15008,1],[15022,0],[15050,1],[15064,0],[15078,1],[15092,0],[15106,1],[15120,0],[15134,1],[15162,0],[15176,1],[15190,0],[15204,1],[15232,0],[15246,1],[15274,0],[15288,1],[15316,0],[15330,1],[15358,0],[15372,1],[15386,0],[15400,1],[15428,0],[15442,1],[15456,0],[15470,1],[15498,0],[15512,1],[15526,0],[15540,1],[15554,0],[15568,1],[15582,0],[15596,1],[15610,0],[15638,1],[15652,0],[15680,1],[15694,0],[15722,1],[15736,0],[15778,1],[15792,0],[15876,1],[15890,0],[16002,1],[16016,0],[16170,2],[16184,0],[16212,2],[16226,0],[16254,2],[16268,0],[16296,2],[16310,0],[16338,2],[16352,0],[16366,2],[16380,0],[16394,2],[16408,0],[16422,2],[16436,0],[16450,2],[16464,0],[16478,2],[16492,0],[16520,2],[16534,0],[16576,2],[16590,0],[16632,2],[16646,0],[16744,1],[16758,0],[16786,1],[16800,0],[16814,1],[16828,0],[16842,1],[16856,0],[16870,1],[16898,0],[16912,1],[16926,0],[16940,1],[16968,0],[16982,1],[17010,0],[17024,1],[17052,0],[17066,1],[17080,0],[17094,1],[17122,0],[17136,1],[17150,0],[17164,1],[17192,0],[17206,1],[17220,0],[17234,1],[17248,0],[17262,1],[17276,0],[17290,1],[17304,0],[17318,1],[17332,0],[17360,1],[17374,0],[17472,2],[17570,0],[17682,2],[17696,0],[17738,2],[17752,0],[17780,2],[17794,0],[17808,2],[17822,0],[17836,2],[17864,0],[17878,2],[17892,0],[17906,2],[17934,0],[17948,2],[17962,0],[17976,2],[18004,0],[18018,2],[18060,0],[18074,2],[18116,0],[18130,2],[18172,0],[18186,2],[18228,0],[18242,2],[18270,0],[18284,2],[18312,0],[18326,2],[18340,0],[18354,2],[18382,0],[18410,2],[18424,0],[18438,2],[18452,0],[18480,2],[18494,0],[18606,1],[18620,0],[18634,1],[18648,0],[18662,1],[18676,0],[18690,1],[18704,0],[18718,1],[18746,0],[18760,1],[18774,0],[18788,1],[18816,0],[18830,1],[18858,0],[18872,1],[18886,0],[18900,1],[18928,0],[18942,1],[18956,0],[18970,1],[18984,0],[18998,1],[19012,0],[19026,1],[19040,0],[19068,1],[19082,0],[19110,1],[19124,0],[19166,1],[19180,0],[19348,2],[19362,0],[19390,2],[19404,0],[19432,2],[19446,0],[19488,2],[19502,0],[19516,2],[19544,0],[19558,2],[19586,0],[19600,2],[19614,0],[19628,2],[19656,0],[19670,2],[19698,0],[19712,2],[19740,0],[19754,2],[19768,0],[19782,2],[19810,0],[19824,2],[19838,0],[19852,2],[19866,0],[19880,2],[19908,0],[19922,2],[19936,0],[19964,2],[19978,0],[19992,2],[20006,0],[20020,2],[20034,0],[20062,2],[20076,0],[20104,2],[20118,0],[20188,2],[20202,0],[20314,1],[20328,0],[20356,1],[20370,0],[20384,1],[20398,0],[20412,1],[20426,0],[20440,1],[20454,0],[20468,1],[20496,0],[20510,1],[20538,0],[20552,1],[20580,0],[20594,1],[20608,0],[20622,1],[20636,0],[20762,1],[20776,0],[20790,1],[20804,0],[20832,1],[20846,0],[20860,1],[20874,0],[20902,1],[20916,0],[20944,1],[20958,0],[21000,1],[21014,0],[21238,2],[21252,0],[21280,2],[21294,0],[21308,2],[21322,0],[21336,2],[21350,0],[21364,2],[21378,0],[21392,2],[21420,0],[21434,2],[21448,0],[21462,2],[21476,0],[21490,2],[21518,0],[21532,2],[21546,0],[21560,2],[21588,0],[21602,2],[21616,0],[21630,2],[21658,0],[21672,2],[21686,0],[21700,2],[21714,0],[21728,2],[21742,0],[21756,2],[21770,0],[21784,2],[21798,0],[21812,2],[21826,0],[21854,2],[21868,0],[21910,2],[21924,0],[21980,2],[21994,0],[22120,1],[22134,0],[22148,1],[22162,0],[22176,1],[22190,0],[22218,1],[22470,0],[22484,1],[22498,0],[22512,1],[22526,0],[22540,1],[22568,0],[22582,1],[22596,0],[22610,1],[22624,0],[22638,1],[22652,0],[22666,1],[22680,0],[22694,1],[22708,0],[22736,1],[22750,0],[22778,1],[22792,0],[22834,1],[22848,0],[23002,2],[23016,0],[23044,2],[23058,0],[23086,2],[23100,0],[23114,2],[23128,0],[23142,2],[23156,0],[23170,2],[23184,0],[23198,2],[23212,0],[23226,2],[23254,0],[23268,2],[23282,0],[23296,2],[23324,0],[23338,2],[23352,0],[23366,2],[23394,0],[23408,2],[23436,0],[23450,2],[23464,0],[23478,2],[23492,0],[23506,2],[23520,0],[23534,2],[23548,0],[23562,2],[23576,0],[23604,2],[23618,0],[23730,1],[23744,0],[23758,1],[23786,0],[23800,1],[24206,0],[24220,1],[24248,0],[24262,1],[24276,0],[24290,1],[24304,0],[24318,1],[24332,0],[24346,1],[24360,0],[24388,1],[24402,0],[24598,2],[24612,0],[24626,2],[24640,0],[24654,2],[24668,0],[24682,2],[24696,0],[24710,2],[24724,0],[24738,2],[24752,0],[24780,2],[24794,0],[24808,2],[24822,0],[24836,2],[24850,0],[24878,2],[24892,0],[24906,2],[24920,0],[24934,2],[24948,0],[24976,2],[24990,0],[25018,2],[25032,0],[25060,2],[25074,0],[25102,2],[25116,0],[25172,2],[25186,0],[25256,2],[25270,0],[25438,1],[25452,0],[25480,1],[25494,0],[25508,1],[25522,0],[25536,1],[25564,0],[25578,1],[25592,0],[25606,1],[25634,0],[25648,1],[25676,0],[25690,1],[25718,0],[25732,1],[25746,0],[25760,1],[25788,0],[25802,1],[25830,0],[25844,1],[25872,0],[25886,1],[25900,0],[25914,1],[25928,0],[25942,1],[25956,0],[25970,1],[25984,0],[26012,1],[26026,0],[26054,1],[26068,0],[26096,1],[26110,0],[26180,1],[26194,0],[26292,2],[26306,0],[26334,2],[26348,0],[26362,2],[26376,0],[26390,2],[26404,0],[26418,2],[26432,0],[26446,2],[26474,0],[26488,2],[26516,0],[26530,2],[26558,0],[26572,2],[26586,0],[26600,2],[26628,0],[26642,2],[26656,0],[26670,2],[26684,0],[26712,2],[26726,0],[26796,2],[26810,0],[26908,1],[26922,0],[26950,1],[26964,0],[26992,1],[27006,0],[27020,1],[27034,0],[27048,1],[27062,0],[27076,1],[27090,0],[27104,1],[27118,0],[27132,1],[27160,0],[27174,1],[27188,0],[27202,1],[27216,0],[27230,1],[27272,0],[27286,1],[27328,0],[27342,1],[27370,0],[27384,1],[27412,0],[27426,1],[27454,0],[27468,1],[27496,0],[27510,1],[27538,0],[27552,1],[27566,0],[27580,1],[27594,0],[27608,1],[27622,0],[27636,1],[27650,0],[27664,1],[27678,0],[27706,1],[27720,0],[27762,1],[27776,0],[28028,2],[28042,0],[28070,2],[28084,0],[28098,2],[28112,0],[28126,2],[28140,0],[28154,2],[28168,0],[28182,2],[28196,0],[28210,2],[28364,0],[28378,2],[28392,0],[28406,2],[28420,0],[28434,2],[28448,0],[28462,2],[28476,0],[28490,2],[28504,0],[28518,2],[28532,0],[28546,2],[28560,0],[28574,2],[28588,0],[28602,2],[28616,0],[28644,2],[28658,0],[28672,2],[28686,0],[28700,2],[28714,0],[28742,2],[28756,0],[28784,2],[28798,0],[28826,2],[28840,0],[28868,2],[28882,0],[28910,2],[28924,0],[28952,2],[28966,0],[28994,2],[29008,0],[29036,2],[29050,0],[29092,2],[29106,0],[29134,2],[29148,0],[29176,2],[29190,0],[29358,1],[29372,0],[29386,1],[29400,0],[29414,1],[29428,0],[29442,1],[29456,0],[29470,1],[29498,0],[29512,1],[29540,0],[29554,1],[29568,0],[29582,1],[29610,0],[29624,1],[29638,0],[29652,1],[29666,0],[29680,1],[29694,0],[29708,1],[29722,0],[29750,1],[29764,0],[29890,2],[30142,0],[30156,2],[30184,0],[30198,2],[30212,0],[30226,2],[30254,0],[30268,2],[30296,0],[30310,2],[30338,0],[30352,2],[30366,0],[30380,2],[30408,0],[30422,2],[30450,0],[30464,2],[30478,0],[30492,2],[30506,0],[30520,2],[30534,0],[30548,2],[30562,0],[30590,2],[30604,0],[30632,2],[30646,0],[30674,2],[30688,0],[30898,1],[30912,0],[30926,1],[30940,0],[30954,1],[31178,0],[31192,1],[31206,0],[31220,1],[31248,0],[31262,1],[31276,0],[31290,1],[31304,0],[31318,1],[31332,0],[31346,1],[31360,0],[31374,1],[31388,0],[31416,1],[31430,0],[31472,1],[31486,0],[31682,2],[31696,0],[31710,2],[31724,0],[31738,2],[31752,0],[31766,2],[31794,0],[31808,2],[31836,0],[31850,2],[31878,0],[31892,2],[31906,0],[31920,2],[31934,0],[31948,2],[31976,0],[31990,2],[32004,0],[32018,2],[32074,0],[32298,2],[32312,0],[32466,1],[32480,0],[32508,1],[32522,0],[32550,1],[32564,0],[32578,1],[32592,0],[32606,1],[32620,0],[32634,1],[32648,0],[32662,1],[32690,0],[32704,1],[32732,0],[32746,1],[32774,0],[32788,1],[32816,0],[32830,1],[32844,0],[32858,1],[32886,0],[32900,1],[32914,0],[32928,1],[32942,0],[32956,1],[32970,0],[32984,1],[32998,0],[33012,1],[33026,0],[33040,1],[33054,0],[33068,1],[33082,0],[33110,1],[33124,0],[33152,1],[33166,0],[33222,1],[33236,0],[33348,2],[33362,0],[33390,2],[33404,0],[33432,2],[33446,0],[33460,2],[33474,0],[33488,2],[33502,0],[33516,2],[33544,0],[33558,2],[33572,0],[33600,2],[33614,0],[33656,2],[33670,0],[33684,2],[33712,0],[33726,2],[33740,0],[33754,2],[33768,0],[33782,2],[33796,0],[33810,2],[33824,0],[33838,2],[33852,0],[33866,2],[33880,0],[33908,2],[33922,0],[33950,2],[33964,0],[33992,2],[34006,0],[34062,2],[34076,0],[34174,1],[34188,0],[34216,1],[34230,0],[34258,1],[34272,0],[34286,1],[34300,0],[34314,1],[34342,0],[34356,1],[34384,0],[34398,1],[34426,0],[34440,1],[34468,0],[34482,1],[34496,0],[34510,1],[34538,0],[34552,1],[34580,0],[34594,1],[34622,0],[34636,1],[34650,0],[34664,1],[34678,0],[34692,1],[34706,0],[34720,1],[34734,0],[34748,1],[34762,0],[34776,1],[34790,0],[34818,1],[34832,0],[34860,1],[34874,0],[34902,1],[34916,0],[34972,1],[34986,0],[35098,2],[35112,0],[35140,2],[35154,0],[35182,2],[35196,0],[35210,2],[35224,0],[35238,2],[35252,0],[35266,2],[35280,0],[35294,2],[35308,0],[35336,2],[35350,0],[35378,2],[35392,0],[35448,2],[35462,0],[35504,2],[35518,0],[35574,2],[35588,0],[35700,2],[35714,0],[35756,2],[35770,0],[35910,1],[35924,0],[35952,1],[35980,0],[35994,1],[36008,0],[36022,1],[36050,0],[36064,1],[36106,0],[36120,1],[36148,0],[36162,1],[36190,0],[36204,1],[36232,0],[36246,1],[36260,0],[36274,1],[36302,0],[36316,1],[36330,0],[36344,1],[36372,0],[36386,1],[36400,0],[36414,1],[36428,0],[36456,1],[36470,0],[36498,1],[36512,0],[36750,2],[36764,0],[36820,2],[36918,0],[36932,2],[36946,0],[36960,2],[36974,0],[37002,2],[37016,0],[37044,2],[37058,0],[37072,2],[37086,0],[37100,2],[37114,0],[37128,2],[37142,0],[37156,2],[37170,0],[37198,2],[37212,0],[37226,2],[37240,0],[37254,2],[37268,0],[37282,2],[37296,0],[37310,2],[37324,0],[37352,2],[37366,0],[37380,2],[37394,0],[37408,2],[37422,0],[37436,2],[37450,0],[37464,2],[37478,0],[37506,2],[37520,0],[37548,2],[37562,0],[37576,2],[37590,0],[37604,2],[37618,0],[37632,2],[37646,0],[37660,2],[37674,0],[37688,2],[37702,0],[37716,2],[37730,0],[37744,2],[37758,0],[37772,2],[37786,0],[37800,2],[37814,0],[37828,2],[37842,0],[37856,2],[37870,0],[37884,2],[37898,0],[37926,2],[37940,0],[38038,1],[38052,0],[38066,1],[38080,0],[38094,1],[38150,0],[38164,1],[38234,0],[38248,1],[38290,0],[38304,1],[38318,0],[38332,1],[38360,0],[38374,1],[38388,0],[38402,1],[38416,0],[38430,1],[38444,0],[38472,1],[38486,0],[38654,2],[38668,0],[38682,2],[38696,0],[38710,2],[38724,0],[38738,2],[38752,0],[38766,2],[38780,0],[38794,2],[38808,0],[38822,2],[38836,0],[38850,2],[39060,0],[39074,2],[39088,0],[39102,2],[39116,0],[39130,2],[39144,0],[39158,2],[39172,0],[39186,2],[39200,0],[39214,2],[39228,0],[39242,2],[39256,0],[39284,2],[39298,0],[39312,2],[39326,0],[39354,2],[39368,0],[39410,2],[39424,0],[39620,1],[39634,0],[39662,1],[39676,0],[39690,1],[39704,0],[39718,1],[39732,0],[39746,1],[39760,0],[39774,1],[39788,0],[39802,1],[39830,0],[39844,1],[39858,0],[39872,1],[39900,0],[39914,1],[39942,0],[39956,1],[39970,0],[39984,1],[39998,0],[40012,1],[40054,0],[40264,1],[40278,0],[40334,1],[40348,0],[40502,2],[40516,0],[40544,2],[40558,0],[40572,2],[40586,0],[40600,2],[40614,0],[40628,2],[40656,0],[40670,2],[40684,0],[40698,2],[40726,0],[40740,2],[40768,0],[40782,2],[40796,0],[40810,2],[40824,0],[40838,2],[40866,0],[40880,2],[40894,0],[40908,2],[40922,0],[40936,2],[40950,0],[40978,2],[40992,0],[41020,2],[41034,0],[41062,2],[41076,0],[41132,2],[41146,0],[41230,1],[41244,0],[41272,1],[41286,0],[41314,1],[41328,0],[41356,1],[41370,0],[41384,1],[41412,0],[41426,1],[41440,0],[41454,1],[41468,0],[41482,1],[41510,0],[41524,1],[41538,0],[41552,1],[41580,0],[41594,1],[41608,0],[41622,1],[41636,0],[41650,1],[41664,0],[41678,1],[41692,0],[41706,1],[41734,0],[41748,1],[41762,0],[41776,1],[41790,0],[41804,1],[41818,0],[41832,1],[41846,0],[41874,1],[41888,0],[41916,1],[41930,0],[41972,1],[41986,0],[42028,1],[42042,0],[42266,2],[42280,0],[42308,2],[42322,0],[42350,2],[42364,0],[42378,2],[42392,0],[42406,2],[42420,0],[42434,2],[42462,0],[42476,2],[42490,0],[42504,2],[42518,0],[42532,2],[42546,0],[42560,2],[42588,0],[42602,2],[42616,0],[42630,2],[42644,0],[42658,2],[42672,0],[42686,2],[42714,0],[42742,2],[42756,0],[42770,2],[42784,0],[42798,2],[42812,0],[42826,2],[42840,0],[42868,2],[42882,0],[42910,2],[42924,0],[42952,2],[42966,0],[43008,2],[43022,0],[43064,2],[43078,0],[43274,1],[43288,0],[43400,2],[43414,0],[43568,1],[43582,0],[43624,1],[43638,0],[43666,1],[43680,0],[43708,1],[43722,0],[43750,1],[43764,0],[43792,1],[43806,0],[43834,1],[43848,0],[43876,1],[43890,0],[43918,1],[43932,0],[43960,1],[43974,0],[44016,1],[44030,0],[44086,1],[44100,0],[44156,1],[44170,0]]},{"v":2,"trail":4,"kit":0,"skis":false,"keys":[[546,2],[560,0],[574,2],[588,0],[602,2],[616,0],[630,2],[644,0],[658,2],[686,0],[700,2],[728,0],[742,2],[770,0],[784,2],[812,0],[826,2],[868,0],[882,2],[910,0],[924,2],[952,0],[966,2],[980,0],[994,2],[1022,0],[1036,2],[1050,0],[1064,2],[1078,0],[1092,2],[1106,0],[1134,2],[1148,0],[1162,2],[1176,0],[1218,2],[1232,0],[1372,1],[1386,0],[1400,1],[1414,0],[1428,1],[1456,0],[1470,1],[1498,0],[1512,1],[1554,0],[1568,1],[1596,0],[1610,1],[1652,0],[1666,1],[1708,0],[1722,1],[1750,0],[1764,1],[1792,0],[1806,1],[1820,0],[1834,1],[1848,0],[1862,1],[1876,0],[1890,1],[1904,0],[1932,1],[1946,0],[1974,1],[1988,0],[2170,2],[2184,0],[2198,2],[2212,0],[2226,2],[2240,0],[2254,2],[2282,0],[2296,2],[2436,0],[2450,2],[2590,0],[2604,2],[2660,0],[2674,2],[2716,0],[2730,2],[2744,0],[2758,2],[2786,0],[2800,2],[2814,0],[2842,2],[2856,0],[2884,2],[2898,0],[2926,2],[2940,0],[2982,2],[2996,0],[3150,1],[3164,0],[3178,1],[3192,0],[3206,1],[3220,0],[3234,1],[3276,0],[3290,1],[3332,0],[3346,1],[3388,0],[3402,1],[3444,0],[3458,1],[3500,0],[3598,1],[3612,0],[3626,1],[3640,0],[3654,1],[3668,0],[3682,1],[3696,0],[3710,1],[3724,0],[3752,1],[3766,0],[3794,1],[3808,0],[3878,1],[3892,0],[3962,2],[3976,0],[4018,2],[4032,0],[4060,2],[4074,0],[4088,2],[4102,0],[4116,2],[4130,0],[4144,2],[4158,0],[4172,2],[4200,0],[4214,2],[4228,0],[4242,2],[4270,0],[4284,2],[4312,0],[4326,2],[4354,0],[4368,2],[4382,0],[4396,2],[4410,0],[4424,2],[4438,0],[4466,2],[4480,0],[4648,1],[4662,0],[4690,1],[4704,0],[4732,1],[4746,0],[4760,1],[4774,0],[4802,1],[4816,0],[4830,1],[4844,0],[4858,1],[4872,0],[4886,1],[4914,0],[4928,1],[4970,0],[4984,1],[5040,0],[5054,1],[5096,0],[5110,1],[5152,0],[5166,1],[5194,0],[5208,1],[5236,0],[5250,1],[5278,0],[5306,1],[5320,0],[5334,1],[5348,0],[5376,1],[5390,0],[5418,1],[5432,0],[5474,1],[5488,0],[5600,2],[5614,0],[5642,2],[5656,0],[5684,2],[5698,0],[5712,2],[5740,0],[5754,2],[5782,0],[5796,2],[5824,0],[5838,2],[5866,0],[5880,2],[5894,0],[5908,2],[5936,0],[5950,2],[5978,0],[5992,2],[6006,0],[6020,2],[6034,0],[6048,2],[6062,0],[6090,2],[6104,0],[6118,2],[6132,0],[6174,2],[6188,0],[6328,1],[6342,0],[6356,1],[6370,0],[6398,1],[6706,0],[6720,1],[6734,0],[6748,1],[6762,0],[6776,1],[6790,0],[6804,1],[6832,0],[6846,1],[6860,0],[6874,1],[6888,0],[6902,1],[6916,0],[6930,1],[6944,0],[6958,1],[6972,0],[6986,1],[7000,0],[7014,1],[7028,0],[7070,1],[7084,0],[7252,2],[7266,0],[7280,2],[7294,0],[7308,2],[7364,0],[7378,2],[7448,0],[7462,2],[7602,0],[7616,2],[7644,0],[7658,2],[7672,0],[7686,2],[7700,0],[7714,2],[7728,0],[7756,2],[7770,0],[7882,1],[7896,0],[7910,1],[7924,0],[7938,1],[7966,0],[7980,1],[8008,0],[8022,1],[8078,0],[8092,1],[8148,0],[8162,1],[8190,0],[8204,1],[8232,0],[8246,1],[8260,0],[8274,1],[8302,0],[8316,1],[8330,0],[8344,1],[8372,0],[8386,1],[8400,0],[8414,1],[8428,0],[8456,1],[8470,0],[8498,1],[8512,0],[8582,1],[8596,0],[8680,2],[8694,0],[8722,2],[8736,0],[8750,2],[8764,0],[8778,2],[8792,0],[8806,2],[8834,0],[8848,2],[8876,0],[8890,2],[8918,0],[8932,2],[8960,0],[8974,2],[9016,0],[9030,2],[9044,0],[9058,2],[9086,0],[9100,2],[9114,0],[9128,2],[9142,0],[9156,2],[9170,0],[9184,2],[9198,0],[9212,2],[9226,0],[9240,2],[9254,0],[9296,2],[9310,0],[9366,2],[9380,0],[9478,1],[9492,0],[9506,1],[9786,0],[9800,1],[9814,0],[9828,1],[9842,0],[9856,1],[9870,0],[9884,1],[9898,0],[9912,1],[9926,0],[9940,1],[9954,0],[9968,1],[9982,0],[9996,1],[10010,0],[10024,1],[10038,0],[10052,1],[10066,0],[10094,1],[10108,0],[10150,1],[10164,0],[10374,2],[10388,0],[10416,2],[10430,0],[10444,2],[10458,0],[10472,2],[10486,0],[10500,2],[10514,0],[10528,2],[10542,0],[10556,2],[10584,0],[10598,2],[10612,0],[10626,2],[10654,0],[10668,2],[10696,0],[10710,2],[10738,0],[10752,2],[10766,0],[10780,2],[10808,0],[11046,2],[11060,0],[11074,2],[11088,0],[11102,2],[11116,0],[11144,2],[11158,0],[11186,2],[11200,0],[11228,2],[11242,0],[11270,2],[11284,0],[11466,1],[11480,0],[11494,1],[11522,0],[11536,1],[11550,0],[11564,1],[11620,0],[11634,1],[11676,0],[11690,1],[11732,0],[11746,1],[11774,0],[11788,1],[11802,0],[11816,1],[11830,0],[11844,1],[11858,0],[11872,1],[11886,0],[11900,1],[11914,0],[11928,1],[11942,0],[11970,1],[11984,0],[11998,1],[12012,0],[12040,1],[12054,0],[12082,1],[12096,0],[12138,1],[12152,0],[12194,1],[12208,0],[12236,1],[12250,0],[12306,1],[12320,0],[12460,2],[12474,0],[12502,2],[12516,0],[12530,2],[12544,0],[12558,2],[12586,0],[12600,2],[12628,0],[12642,2],[12670,0],[12684,2],[12698,0],[12712,2],[12740,0],[12754,2],[12768,0],[12782,2],[12810,0],[12838,2],[12852,0],[12866,2],[12880,0],[12908,2],[12922,0],[12978,2],[12992,0],[13090,1],[13104,0],[13118,1],[13132,0],[13146,1],[13160,0],[13174,1],[13202,0],[13216,1],[13286,0],[13300,1],[13412,0],[13426,1],[13496,0],[13510,1],[13566,0],[13580,1],[13636,0],[13650,1],[13678,0],[13692,1],[13720,0],[13734,1],[13762,0],[13776,1],[13790,0],[13804,1],[13818,0],[13832,1],[13846,0],[13888,1],[13902,0],[13972,2],[13986,0],[14014,2],[14042,0],[14056,2],[14070,0],[14084,2],[14126,0],[14140,2],[14182,0],[14196,2],[14238,0],[14252,2],[14280,0],[14294,2],[14322,0],[14336,2],[14350,0],[14378,2],[14392,0],[14406,2],[14420,0],[14448,2],[14462,0],[14504,2],[14518,0],[14602,1],[14616,0],[14644,1],[14658,0],[14686,1],[14700,0],[14714,1],[14742,0],[14756,1],[14784,0],[14798,1],[14826,0],[14840,1],[14868,0],[14882,1],[14924,0],[14938,1],[14952,0],[14966,1],[14994,0],[15008,1],[15036,0],[15050,1],[15078,0],[15092,1],[15106,0],[15120,1],[15148,0],[15162,1],[15176,0],[15190,1],[15204,0],[15218,1],[15232,0],[15260,1],[15274,0],[15302,1],[15316,0],[15344,1],[15358,0],[15400,1],[15414,0],[15512,2],[15526,0],[15540,2],[15568,0],[15582,2],[15694,0],[15708,2],[15848,0],[15862,2],[15918,0],[15932,2],[15960,0],[15974,2],[16002,0],[16016,2],[16030,0],[16044,2],[16058,0],[16072,2],[16086,0],[16100,2],[16114,0],[16128,2],[16142,0],[16156,2],[16170,0],[16198,2],[16212,0],[16240,2],[16254,0],[16436,1],[16450,0],[16478,1],[16492,0],[16506,1],[16520,0],[16534,1],[16548,0],[16562,1],[16590,0],[16604,1],[16646,0],[16674,1],[16786,0],[16800,1],[16814,0],[16828,1],[16856,0],[16870,1],[16884,0],[16898,1],[16926,0],[16940,1],[16954,0],[16968,1],[16996,0],[17010,1],[17024,0],[17052,1],[17066,0],[17080,1],[17094,0],[17136,1],[17150,0],[17262,2],[17276,0],[17290,2],[17304,0],[17318,2],[17346,0],[17360,2],[17388,0],[17402,2],[17458,0],[17472,2],[17570,0],[17584,2],[17612,0],[17626,2],[17640,0],[17654,2],[17668,0],[17724,2],[17738,0],[17794,1],[17808,0],[17836,1],[17850,0],[17878,1],[17892,0],[17906,1],[17920,0],[17934,1],[17948,0],[17962,1],[17976,0],[17990,1],[18004,0],[18018,1],[18046,0],[18060,1],[18088,0],[18102,1],[18130,0],[18144,1],[18186,0],[18200,1],[18228,0],[18242,1],[18270,0],[18284,1],[18312,0],[18326,1],[18354,0],[18368,1],[18382,0],[18396,1],[18410,0],[18424,1],[18438,0],[18466,1],[18480,0],[18508,1],[18522,0],[18564,1],[18578,0],[18704,2],[18718,0],[18746,2],[18760,0],[18788,2],[18802,0],[18844,2],[18858,0],[18872,2],[18900,0],[18914,2],[18928,0],[18942,2],[18970,0],[18984,2],[19012,0],[19026,2],[19068,0],[19082,2],[19110,0],[19124,2],[19152,0],[19166,2],[19180,0],[19194,2],[19222,0],[19236,2],[19250,0],[19264,2],[19292,0],[19306,2],[19320,0],[19348,2],[19362,0],[19376,2],[19390,0],[19404,2],[19418,0],[19446,2],[19460,0],[19488,2],[19502,0],[19600,2],[19614,0],[19684,1],[19698,0],[19726,1],[19740,0],[19754,1],[19768,0],[19782,1],[19810,0],[19824,1],[19852,0],[19866,1],[19894,0],[19908,1],[19936,0],[19950,1],[19978,0],[19992,1],[20006,0],[20174,1],[20188,0],[20202,1],[20216,0],[20230,1],[20244,0],[20272,1],[20286,0],[20314,1],[20328,0],[20370,1],[20384,0],[20426,1],[20440,0],[20566,2],[20580,0],[20622,2],[20636,0],[20650,2],[20664,0],[20678,2],[20692,0],[20706,2],[20720,0],[20734,2],[20748,0],[20762,2],[20790,0],[20804,2],[20818,0],[20832,2],[20860,0],[20874,2],[20888,0],[20902,2],[20930,0],[20944,2],[20972,0],[20986,2],[21014,0],[21028,2],[21042,0],[21056,2],[21070,0],[21084,2],[21112,0],[21126,2],[21140,0],[21154,2],[21168,0],[21182,2],[21196,0],[21224,2],[21238,0],[21266,2],[21280,0],[21322,2],[21336,0],[21504,1],[21518,0],[21532,1],[21546,0],[21560,1],[21574,0],[21588,1],[21868,0],[21882,1],[21896,0],[21910,1],[21924,0],[21938,1],[21966,0],[21980,1],[21994,0],[22008,1],[22022,0],[22036,1],[22050,0],[22064,1],[22078,0],[22092,1],[22106,0],[22120,1],[22134,0],[22176,1],[22190,0],[22274,1],[22288,0],[22358,2],[22372,0],[22414,2],[22428,0],[22442,2],[22456,0],[22484,2],[22498,0],[22512,2],[22540,0],[22554,2],[22568,0],[22582,2],[22596,0],[22610,2],[22638,0],[22652,2],[22666,0],[22680,2],[22708,0],[22722,2],[22750,0],[22764,2],[22792,0],[22806,2],[22834,0],[22848,2],[22862,0],[22876,2],[22890,0],[22904,2],[22932,0],[22960,2],[22974,0],[23002,2],[23016,0],[23100,1],[23114,0],[23128,1],[23142,0],[23156,1],[23646,0],[23660,1],[23674,0],[23688,1],[23702,0],[23716,1],[23730,0],[23744,1],[23758,0],[23800,1],[23814,0],[23968,2],[23982,0],[24010,2],[24024,0],[24038,2],[24052,0],[24066,2],[24080,0],[24094,2],[24108,0],[24122,2],[24136,0],[24150,2],[24164,0],[24178,2],[24192,0],[24206,2],[24220,0],[24234,2],[24248,0],[24262,2],[24276,0],[24304,2],[24318,0],[24332,2],[24346,0],[24374,2],[24388,0],[24416,2],[24430,0],[24444,2],[24458,0],[24500,2],[24514,0],[24542,2],[24556,0],[24626,2],[24640,0],[24836,1],[24850,0],[24864,1],[24878,0],[24892,1],[24906,0],[24920,1],[24934,0],[24948,1],[24962,0],[24976,1],[25004,0],[25018,1],[25060,0],[25074,1],[25102,0],[25116,1],[25144,0],[25158,1],[25186,0],[25200,1],[25228,0],[25242,1],[25270,0],[25284,1],[25298,0],[25312,1],[25326,0],[25340,1],[25354,0],[25368,1],[25382,0],[25396,1],[25410,0],[25438,1],[25452,0],[25480,1],[25494,0],[25536,1],[25550,0],[25690,2],[25704,0],[25732,2],[25746,0],[25760,2],[25774,0],[25788,2],[25802,0],[25816,2],[25844,0],[25858,2],[25886,0],[25900,2],[25942,0],[25956,2],[25970,0],[25984,2],[26012,0],[26026,2],[26082,0],[26096,2],[26138,0],[26152,2],[26208,0],[26222,2],[26264,0],[26278,2],[26306,0],[26320,2],[26348,0],[26362,2],[26376,0],[26390,2],[26404,0],[26418,2],[26432,0],[26446,2],[26460,0],[26614,1],[26628,0],[26642,1],[26656,0],[26670,1],[26684,0],[26698,1],[26726,0],[26740,1],[26768,0],[26782,1],[26824,0],[26838,1],[26880,0],[26894,1],[26922,0],[26936,1],[26964,0],[26978,1],[27006,0],[27020,1],[27048,0],[27062,1],[27076,0],[27090,1],[27104,0],[27118,1],[27132,0],[27160,1],[27174,0],[27216,1],[27230,0],[27258,2],[27468,0],[27496,2],[27510,0],[27524,2],[27538,0],[27552,2],[27566,0],[27580,2],[27594,0],[27608,2],[27622,0],[27636,2],[27650,0],[27664,2],[27692,0],[27706,2],[27734,0],[27748,2],[27776,0],[27790,2],[27818,0],[27832,2],[27846,0],[27860,2],[27888,0],[27902,2],[27930,0],[27944,2],[27972,0],[27986,2],[28000,0],[28014,2],[28028,0],[28042,2],[28056,0],[28070,2],[28098,0],[28112,2],[28126,0],[28154,2],[28168,0],[28196,2],[28210,0],[28322,1],[28336,0],[28364,1],[28378,0],[28392,1],[28420,0],[28434,1],[28462,0],[28476,1],[28532,0],[28546,1],[28616,0],[28630,1],[28700,0],[28714,1],[28742,0],[28756,1],[28784,0],[28798,1],[28812,0],[28826,1],[28854,0],[28868,1],[28882,0],[28896,1],[28924,0],[28938,1],[28952,0],[28980,1],[28994,0],[29022,1],[29036,0],[29134,2],[29414,0],[29428,2],[29442,0],[29456,2],[29484,0],[29498,2],[29526,0],[29540,2],[29568,0],[29582,2],[29610,0],[29624,2],[29652,0],[29666,2],[29694,0],[29708,2],[29722,0],[29736,2],[29764,0],[29778,2],[29792,0],[29806,2],[29820,0],[29848,2],[29862,0],[29876,2],[29890,0],[29918,2],[29932,0],[29974,2],[29988,0],[30142,1],[30156,0],[30184,1],[30198,0],[30212,1],[30450,0],[30464,1],[30492,0],[30506,1],[30520,0],[30534,1],[30548,0],[30562,1],[30590,0],[30604,1],[30618,0],[30632,1],[30646,0],[30674,1],[30688,0],[30716,1],[30730,0],[30772,1],[30786,0],[30940,2],[30954,0],[30968,2],[30982,0],[30996,2],[31010,0],[31024,2],[31038,0],[31052,2],[31094,0],[31108,2],[31136,0],[31150,2],[31164,0],[31178,2],[31206,0],[31220,2],[31248,0],[31262,2],[31276,0],[31290,2],[31374,0],[31570,2],[31584,0],[31752,1],[31766,0],[31794,1],[31808,0],[31822,1],[31836,0],[31850,1],[31864,0],[31878,1],[31892,0],[31906,1],[31920,0],[31934,1],[31962,0],[31976,1],[32004,0],[32018,1],[32046,0],[32060,1],[32088,0],[32102,1],[32130,0],[32144,1],[32172,0],[32186,1],[32200,0],[32214,1],[32228,0],[32242,1],[32256,0],[32270,1],[32298,0],[32312,1],[32326,0],[32354,1],[32368,0],[32382,1],[32396,0],[32424,1],[32438,0],[32466,1],[32480,0],[32648,2],[32662,0],[32690,2],[32704,0],[32718,2],[32732,0],[32746,2],[32760,0],[32774,2],[32788,0],[32802,2],[32830,0],[32844,2],[32858,0],[32872,2],[32886,0],[32928,2],[32942,0],[32956,2],[32970,0],[32984,2],[33012,0],[33026,2],[33040,0],[33054,2],[33068,0],[33082,2],[33096,0],[33110,2],[33124,0],[33138,2],[33152,0],[33166,2],[33180,0],[33194,2],[33208,0],[33236,2],[33250,0],[33278,2],[33292,0],[33362,2],[33376,0],[33460,1],[33474,0],[33502,1],[33516,0],[33530,1],[33544,0],[33558,1],[33572,0],[33586,1],[33614,0],[33628,1],[33656,0],[33670,1],[33698,0],[33712,1],[33740,0],[33754,1],[33782,0],[33796,1],[33824,0],[33838,1],[33866,0],[33880,1],[33908,0],[33922,1],[33950,0],[33964,1],[33978,0],[33992,1],[34006,0],[34020,1],[34034,0],[34048,1],[34062,0],[34076,1],[34090,0],[34118,1],[34132,0],[34146,1],[34160,0],[34202,1],[34216,0],[34426,2],[34440,0],[34454,2],[34468,0],[34482,2],[34496,0],[34510,2],[34580,0],[34594,2],[34846,0],[34860,2],[34902,0],[34916,2],[34958,0],[34972,2],[34986,0],[35000,2],[35014,0],[35028,2],[35042,0],[35056,2],[35070,0],[35140,2],[35154,0],[35266,1],[35280,0],[35308,1],[35322,0],[35350,1],[35364,0],[35378,1],[35406,0],[35420,1],[35448,0],[35462,1],[35504,0],[35518,1],[35560,0],[35574,1],[35602,0],[35616,1],[35644,0],[35658,1],[35686,0],[35700,1],[35728,0],[35826,2],[35840,0],[35896,1],[35910,0],[36120,2],[36134,0],[36176,2],[36190,0],[36218,2],[36232,0],[36246,2],[36260,0],[36274,2],[36288,0],[36302,2],[36316,0],[36330,2],[36344,0],[36358,2],[36386,0],[36400,2],[36414,0],[36428,2],[36456,0],[36470,2],[36498,0],[36512,2],[36526,0],[36540,2],[36568,0],[36582,2],[36610,0],[36624,2],[36638,0],[36652,2],[36680,0],[36694,2],[36708,0],[36722,2],[36736,0],[36750,2],[36764,0],[36932,1],[36946,0],[36974,1],[36988,0],[37002,1],[37016,0],[37030,1],[37044,0],[37058,1],[37100,0],[37114,1],[37184,0],[37198,1],[37254,0],[37268,1],[37352,0],[37366,1],[37408,0],[37422,1],[37450,0],[37464,1],[37492,0],[37506,1],[37520,0],[37534,1],[37548,0],[37576,1],[37590,0],[37758,2],[37772,0],[37786,2],[37800,0],[37814,2],[37828,0],[37842,2],[37856,0],[37870,2],[37884,0],[37898,2],[37926,0],[37940,2],[37954,0],[37968,2],[38192,0],[38206,2],[38220,0],[38234,2],[38248,0],[38262,2],[38290,0],[38304,2],[38318,0],[38346,2],[38360,0],[38374,2],[38388,0],[38402,2],[38416,0],[38444,2],[38458,0],[38486,2],[38500,0],[38542,2],[38556,0],[38724,1],[38738,0],[38766,1],[38780,0],[38794,1],[38808,0],[38822,1],[38836,0],[38850,1],[38864,0],[38878,1],[38906,0],[38920,1],[38948,0],[38962,1],[38990,0],[39004,1],[39032,0],[39046,1],[39060,0],[39074,1],[39102,0],[39116,1],[39130,0],[39368,1],[39382,0],[39424,1],[39438,0],[39620,2],[39634,0],[39648,2],[39662,0],[39676,2],[39690,0],[39704,2],[39718,0],[39732,2],[39746,0],[39760,2],[39788,0],[39802,2],[39830,0],[39844,2],[39872,0],[39886,2],[39914,0],[39928,2],[39942,0],[39956,2],[39984,0],[39998,2],[40012,0],[40026,2],[40040,0],[40054,2],[40068,0],[40096,2],[40110,0],[40138,2],[40152,0],[40180,2],[40194,0],[40236,2],[40250,0],[40348,1],[40362,0],[40390,1],[40404,0],[40432,1],[40446,0],[40460,1],[40474,0],[40488,1],[40502,0],[40516,1],[40544,0],[40558,1],[40572,0],[40586,1],[40614,0],[40628,1],[40656,0],[40670,1],[40684,0],[40698,1],[40712,0],[40726,1],[40754,0],[40768,1],[40782,0],[40796,1],[40824,0],[40838,1],[40852,0],[40866,1],[40880,0],[40894,1],[40908,0],[40922,1],[40936,0],[40950,1],[40964,0],[40978,1],[40992,0],[41020,1],[41034,0],[41062,1],[41076,0],[41118,1],[41132,0],[41202,1],[41216,0],[41370,2],[41384,0],[41412,2],[41426,0],[41440,2],[41454,0],[41468,2],[41482,0],[41496,2],[41510,0],[41524,2],[41538,0],[41552,2],[41566,0],[41580,2],[41608,0],[41622,2],[41636,0],[41650,2],[41678,0],[41692,2],[41706,0],[41720,2],[41748,0],[41762,2],[41776,0],[41790,2],[41804,0],[41818,2],[41832,0],[41846,2],[41860,0],[41874,2],[41888,0],[41902,2],[41916,0],[41930,2],[41944,0],[41958,2],[41972,0],[41986,2],[42000,0],[42028,2],[42042,0],[42084,2],[42098,0],[42126,2],[42140,0],[42182,2],[42196,0],[42406,1],[42420,0],[42532,2],[42546,0],[42686,1],[42700,0],[42742,1],[42756,0],[42784,1],[42798,0],[42812,1],[42826,0],[42854,1],[42868,0],[42896,1],[42910,0],[42938,1],[42952,0],[42980,1],[42994,0],[43008,1],[43022,0],[43064,1],[43078,0],[43106,1],[43120,0],[43162,1],[43176,0],[43218,1],[43232,0],[43302,1],[43316,0]]}],[{"v":2,"trail":5,"kit":0,"skis":true,"keys":[[532,1],[546,0],[560,1],[574,0],[588,1],[602,0],[616,1],[644,0],[658,1],[686,0],[700,1],[742,0],[756,1],[784,0],[798,1],[826,0],[840,1],[854,0],[868,1],[882,0],[896,1],[910,0],[924,1],[952,0],[1036,2],[1092,0],[1232,2],[1246,0],[1274,2],[1288,0],[1302,2],[1316,0],[1330,2],[1344,0],[1358,2],[1386,0],[1400,2],[1428,0],[1442,2],[1498,0],[1512,2],[1554,0],[1568,2],[1596,0],[1610,2],[1652,0],[1666,2],[1694,0],[1708,2],[1722,0],[1736,2],[1764,0],[1778,2],[1792,0],[1806,2],[1820,0],[1834,2],[1848,0],[1890,2],[1904,0],[2002,1],[2016,0],[2030,1],[2044,0],[2058,1],[2072,0],[2086,1],[2114,0],[2128,1],[2156,0],[2170,1],[2212,0],[2226,1],[2254,0],[2268,1],[2310,0],[2324,1],[2352,0],[2366,1],[2380,0],[2394,1],[2422,0],[2436,1],[2450,0],[2464,1],[2478,0],[2492,1],[2506,0],[2520,1],[2534,0],[2548,1],[2562,0],[2590,1],[2604,0],[2632,1],[2646,0],[2800,2],[2814,0],[2842,2],[2856,0],[2884,2],[2898,0],[2912,2],[2926,0],[2940,2],[2954,0],[2968,2],[2982,0],[2996,2],[3010,0],[3024,2],[3038,0],[3052,2],[3066,0],[3080,2],[3094,0],[3108,2],[3122,0],[3136,2],[3150,0],[3164,2],[3178,0],[3192,2],[3206,0],[3332,1],[3360,0],[3514,1],[3528,0],[3570,1],[3584,0],[3612,1],[3626,0],[3654,1],[3668,0],[3682,1],[3696,0],[3710,1],[3724,0],[3738,1],[3752,0],[3766,1],[3780,0],[3808,1],[3822,0],[3850,1],[3864,0],[3920,1],[3934,0],[4354,2],[4368,0],[4382,2],[4396,0],[4410,2],[4424,0],[4438,2],[4452,0],[4466,2],[4494,0],[4508,2],[4536,0],[4550,2],[4592,0],[4606,2],[4634,0],[4648,2],[4676,0],[4690,2],[4718,0],[4732,2],[4746,0],[4760,2],[4774,0],[4788,2],[4816,0],[4830,2],[4844,0],[4872,2],[4886,0],[4928,2],[4942,0],[5096,1],[5110,0],[5138,1],[5446,0],[5460,1],[5474,0],[5488,1],[5502,0],[5516,1],[5544,0],[5558,1],[5572,0],[5586,1],[5600,0],[5614,1],[5628,0],[5642,1],[5656,0],[5684,1],[5698,0],[5726,1],[5740,0],[5768,1],[5782,0],[5824,1],[5838,0],[5978,2],[5992,0],[6020,2],[6034,0],[6048,2],[6076,0],[6090,2],[6118,0],[6132,2],[6160,0],[6174,2],[6202,0],[6216,2],[6244,0],[6258,2],[6286,0],[6300,2],[6328,0],[6342,2],[6356,0],[6370,2],[6384,0],[6398,2],[6412,0],[6440,2],[6454,0],[6468,2],[6482,0],[6650,1],[6664,0],[6692,1],[6706,0],[6720,1],[6748,0],[6762,1],[6776,0],[6790,1],[6818,0],[6832,1],[6874,0],[6888,1],[6916,0],[6930,1],[6958,0],[6972,1],[7000,0],[7014,1],[7028,0],[7042,1],[7056,0],[7070,1],[7084,0],[7098,1],[7112,0],[7126,1],[7140,0],[7168,1],[7182,0],[7210,1],[7224,0],[7378,2],[7392,0],[7406,2],[7420,0],[7434,2],[7462,0],[7476,2],[7504,0],[7518,2],[7574,0],[7588,2],[7630,0],[7644,2],[7686,0],[7700,2],[7714,0],[7756,1],[7882,0],[7896,2],[7910,0],[7924,2],[7938,0],[7966,2],[7980,0],[8008,2],[8022,0],[8050,2],[8064,0],[8106,2],[8120,0],[8260,1],[8274,0],[8302,1],[8316,0],[8330,1],[8344,0],[8358,1],[8386,0],[8400,1],[8442,0],[8456,1],[8498,0],[8512,1],[8540,0],[8554,1],[8568,0],[8582,1],[8610,0],[8792,1],[8806,0],[8848,1],[8862,0],[9002,2],[9016,0],[9044,2],[9058,0],[9086,2],[9100,0],[9114,2],[9128,0],[9142,2],[9156,0],[9170,2],[9184,0],[9198,2],[9212,0],[9226,2],[9240,0],[9254,2],[9282,0],[9296,2],[9310,0],[9324,2],[9352,0],[9366,2],[9394,0],[9408,2],[9436,0],[9450,2],[9478,0],[9492,2],[9506,0],[9520,2],[9548,0],[9562,2],[9576,0],[9604,2],[9618,0],[9632,2],[9646,0],[9688,2],[9702,0],[9786,1],[9800,0],[9828,1],[9842,0],[9856,1],[9898,0],[9912,1],[10010,0],[10024,1],[10248,0],[10262,1],[10318,0],[10332,1],[10346,0],[10360,1],[10388,0],[10416,1],[10430,0],[10458,1],[10472,0],[10584,2],[10598,0],[10626,2],[10640,0],[10654,2],[10668,0],[10682,2],[10710,0],[10724,2],[10752,0],[10766,2],[10794,0],[10808,2],[10822,0],[10836,2],[10850,0],[10864,2],[10878,0],[10892,2],[10906,0],[10934,2],[10948,0],[10990,2],[11004,0],[11158,1],[11172,0],[11200,1],[11214,0],[11242,1],[11256,0],[11284,1],[11298,0],[11312,1],[11326,0],[11354,1],[11368,0],[11382,1],[11396,0],[11438,1],[11452,0],[11480,1],[11494,0],[11536,1],[11550,0],[11578,1],[11592,0],[11620,1],[11634,0],[11648,1],[11676,0],[11690,1],[11704,0],[11718,1],[11746,0],[11760,1],[11802,0],[11816,1],[11858,0],[11872,1],[11900,0],[11914,1],[11956,0],[11970,1],[11984,0],[11998,1],[12012,0],[12026,1],[12040,0],[12054,1],[12068,0],[12236,2],[12250,0],[12264,2],[12292,0],[12306,2],[12320,0],[12334,2],[12362,0],[12376,2],[12404,0],[12418,2],[12460,0],[12474,2],[12502,0],[12516,2],[12544,0],[12558,2],[12572,0],[12586,2],[12600,0],[12614,2],[12642,0],[12656,2],[12670,0],[12698,2],[12712,0],[12726,2],[12740,0],[12768,2],[12782,0],[12810,2],[12824,0],[12978,1],[12992,0],[13006,1],[13020,0],[13048,1],[13076,0],[13090,1],[13118,0],[13132,1],[13160,0],[13174,1],[13216,0],[13230,1],[13272,0],[13286,1],[13300,0],[13314,1],[13342,0],[13356,1],[13384,0],[13398,1],[13412,0],[13426,1],[13440,0],[13454,1],[13468,0],[13482,1],[13496,0],[13510,1],[13524,0],[13538,1],[13552,0],[13580,1],[13594,0],[13622,1],[13636,0],[13664,1],[13678,0],[13720,1],[13734,0],[13776,1],[13790,0],[13916,2],[13930,0],[13958,2],[13972,0],[13986,2],[14000,0],[14014,2],[14028,0],[14042,2],[14056,0],[14070,2],[14084,0],[14098,2],[14126,0],[14140,2],[14154,0],[14168,2],[14182,0],[14196,2],[14210,0],[14238,2],[14252,0],[14266,2],[14280,0],[14322,2],[14336,0],[14462,1],[14476,0],[14518,1],[14532,0],[14574,1],[14588,0],[14602,1],[14616,0],[14644,1],[14658,0],[14672,1],[14686,0],[14714,1],[14728,0],[14742,1],[14756,0],[14770,1],[14784,0],[14812,1],[14826,0],[14840,1],[14854,0],[14868,1],[14882,0],[14910,1],[14924,0],[14938,1],[14952,0],[14980,1],[14994,0],[15022,1],[15036,0],[15302,1],[15316,0],[15554,2],[15568,0],[15610,2],[15624,0],[15666,2],[15680,0],[15708,2],[15722,0],[15750,2],[15764,0],[15778,2],[15792,0],[15806,2],[15820,0],[15834,2],[15848,0],[15862,2],[15876,0],[15890,2],[15918,0],[15932,2],[15960,0],[15974,2],[15988,0],[16002,2],[16030,0],[16044,2],[16072,0],[16086,2],[16100,0],[16114,2],[16128,0],[16142,2],[16170,0],[16184,2],[16198,0],[16226,2],[16240,0],[16254,2],[16268,0],[16422,1],[16436,0],[16464,1],[16478,0],[16492,1],[16520,0],[16534,1],[16548,0],[16562,1],[16590,0],[16604,1],[16632,0],[16646,1],[16674,0],[16688,1],[16716,0],[16730,1],[16744,0],[16758,1],[16772,0],[16786,1],[16800,0],[16814,1],[16828,0],[16842,1],[16856,0],[16884,1],[16898,0],[16926,1],[16940,0],[16982,1],[16996,0],[17108,2],[17122,0],[17150,2],[17164,0],[17178,2],[17206,0],[17220,2],[17248,0],[17262,2],[17290,0],[17304,2],[17332,0],[17346,2],[17388,0],[17402,2],[17430,0],[17444,2],[17472,0],[17486,2],[17514,0],[17528,2],[17542,0],[17556,2],[17570,0],[17584,2],[17598,0],[17612,2],[17626,0],[17640,2],[17654,0],[17682,2],[17696,0],[17724,2],[17738,0],[17780,2],[17794,0],[17906,1],[17920,0],[17948,1],[17962,0],[17990,1],[18004,0],[18018,1],[18032,0],[18046,1],[18074,0],[18088,1],[18102,0],[18116,1],[18144,0],[18158,1],[18186,0],[18200,1],[18214,0],[18396,1],[18410,0],[18424,1],[18438,0],[18452,1],[18466,0],[18494,1],[18508,0],[18522,1],[18536,0],[18578,1],[18592,0],[18788,2],[18802,0],[18830,2],[18844,0],[18858,2],[18886,0],[18900,2],[18914,0],[18928,2],[18956,0],[18970,2],[18998,0],[19012,2],[19054,0],[19068,2],[19096,0],[19110,2],[19138,0],[19152,2],[19180,0],[19194,2],[19222,0],[19236,2],[19250,0],[19264,2],[19278,0],[19292,2],[19306,0],[19320,2],[19334,0],[19362,2],[19376,0],[19404,2],[19418,0],[19572,1],[19586,0],[19614,1],[19628,0],[19656,1],[19670,0],[19684,1],[19698,0],[19712,1],[19726,0],[19740,1],[19754,0],[19768,1],[19782,0],[19796,1],[19810,0],[19824,1],[19866,0],[19880,1],[19950,0],[19964,1],[20034,0],[20048,1],[20104,0],[20118,1],[20146,0],[20160,1],[20174,0],[20188,1],[20216,0],[20244,1],[20258,0],[20384,2],[20398,0],[20426,2],[20440,0],[20454,2],[20468,0],[20496,2],[20510,0],[20524,2],[20538,0],[20552,2],[20566,0],[20580,2],[20594,0],[20608,2],[20622,0],[20636,2],[20664,0],[20678,2],[20692,0],[20706,2],[20720,0],[20748,2],[20762,0],[20776,2],[20790,0],[20818,2],[20832,0],[20874,2],[20888,0],[21070,1],[21084,0],[21098,1],[21112,0],[21140,1],[21154,0],[21168,1],[21182,0],[21196,1],[21350,0],[21364,1],[21378,0],[21392,1],[21406,0],[21420,1],[21434,0],[21448,1],[21462,0],[21490,1],[21504,0],[21518,1],[21532,0],[21560,1],[21574,0],[21602,1],[21616,0],[21644,1],[21658,0],[21700,1],[21714,0],[21770,1],[21784,0],[21840,2],[21854,0],[21882,2],[21910,0],[21924,2],[21966,0],[21980,2],[22106,0],[22120,2],[22176,0],[22190,2],[22232,0],[22246,2],[22274,0],[22288,2],[22302,0],[22316,2],[22344,0],[22372,2],[22386,0],[22400,2],[22414,0],[22442,2],[22456,0],[22498,2],[22512,0],[22638,1],[22652,0],[22694,1],[22708,0],[22736,1],[22750,0],[22764,1],[22778,0],[22792,1],[22806,0],[22820,1],[22834,0],[22848,1],[22862,0],[22876,1],[22890,0],[22904,1],[22918,0],[22932,1],[22946,0],[22960,1],[22988,0],[23002,1],[23016,0],[23030,1],[23044,0],[23058,1],[23072,0],[23086,1],[23100,0],[23114,1],[23142,0],[23156,1],[23184,0],[23198,1],[23240,0],[23254,1],[23282,0],[23296,1],[23338,0],[23352,1],[23366,0],[23380,1],[23408,0],[23422,1],[23436,0],[23450,1],[23464,0],[23492,1],[23506,0],[23534,1],[23548,0],[23632,2],[23646,0],[23660,2],[23674,0],[23688,2],[23702,0],[23716,2],[23730,0],[23744,2],[23800,0],[23814,2],[23856,0],[23870,2],[23898,0],[23912,2],[23954,0],[23968,2],[23982,0],[23996,2],[24010,0],[24024,2],[24038,0],[24052,2],[24066,0],[24080,2],[24094,0],[24122,2],[24136,0],[24150,2],[24164,0],[24206,2],[24220,0],[24276,2],[24290,0],[24388,1],[24402,0],[24430,1],[24444,0],[24458,1],[24472,0],[24486,1],[24500,0],[24514,1],[24542,0],[24556,1],[24668,0],[24682,1],[24836,0],[24850,1],[24906,0],[24920,1],[24948,0],[24962,1],[24990,0],[25004,1],[25018,0],[25060,1],[25074,0],[25130,2],[25144,0],[25172,2],[25186,0],[25200,2],[25214,0],[25228,2],[25242,0],[25256,2],[25270,0],[25284,2],[25298,0],[25312,2],[25340,0],[25354,2],[25382,0],[25396,2],[25424,0],[25438,2],[25452,0],[25466,2],[25494,0],[25508,2],[25522,0],[25536,2],[25564,0],[25578,2],[25592,0],[25606,2],[25620,0],[25634,2],[25662,0],[25676,2],[25690,0],[25718,2],[25732,0],[25746,2],[25760,0],[25788,2],[25802,0],[25816,2],[25830,0],[25858,2],[25872,0],[26054,1],[26068,0],[26082,1],[26096,0],[26124,1],[26152,0],[26166,1],[26180,0],[26194,1],[26222,0],[26236,1],[26278,0],[26292,1],[26320,0],[26334,1],[26376,0],[26390,1],[26404,0],[26418,1],[26446,0],[26460,1],[26474,0],[26488,1],[26502,0],[26516,1],[26530,0],[26544,1],[26558,0],[26572,1],[26586,0],[26600,1],[26614,0],[26628,1],[26642,0],[26684,1],[26698,0],[26838,1],[26852,0],[27104,2],[27118,0],[27174,2],[27188,0],[27216,2],[27230,0],[27244,2],[27258,0],[27286,2],[27300,0],[27314,2],[27328,0],[27384,2],[27398,0],[27510,1],[27524,0],[27566,1],[27580,0],[27622,1],[27636,0],[27650,1],[27664,0],[27692,1],[27706,0],[27720,1],[27734,0],[27748,1],[27762,0],[27776,1],[27790,0],[27804,1],[27818,0],[27832,1],[27846,0],[27860,1],[27874,0],[27888,1],[27902,0],[27916,1],[27930,0],[27958,1],[27972,0],[27986,1],[28000,0],[28014,1],[28028,0],[28056,1],[28070,0],[28098,1],[28112,0],[28182,2],[28294,0],[28308,2],[28322,0],[28378,2],[28392,0],[28420,2],[28434,0],[28462,2],[28476,0],[28504,2],[28518,0],[28532,2],[28546,0],[28574,2],[28588,0],[28602,2],[28616,0],[28630,2],[28644,0],[28658,2],[28672,0],[28686,2],[28700,0],[28714,2],[28728,0],[28742,2],[28756,0],[28770,2],[28784,0],[28798,2],[28812,0],[28826,2],[28840,0],[28854,2],[28882,0],[28896,2],[28910,0],[28924,2],[28938,0],[28952,2],[28966,0],[28994,2],[29008,0],[29022,2],[29036,0],[29064,2],[29078,0],[29204,1],[29218,0],[29232,1],[29246,0],[29260,1],[29288,0],[29302,1],[29330,0],[29344,1],[29372,0],[29386,1],[29414,0],[29428,1],[29442,0],[29456,1],[29484,0],[29498,1],[29512,0],[29526,1],[29540,0],[29554,1],[29568,0],[29582,1],[29596,0],[29624,1],[29638,0],[29680,1],[29694,0],[29806,2],[29820,0],[29848,2],[29862,0],[29876,2],[29890,0],[29904,2],[29932,0],[29946,2],[30240,0],[30254,2],[30268,0],[30282,2],[30296,0],[30310,2],[30324,0],[30338,2],[30352,0],[30366,2],[30380,0],[30408,2],[30422,0],[30450,2],[30464,0],[30492,2],[30506,0],[30688,1],[30702,0],[30730,1],[30744,0],[30758,1],[30772,0],[30786,1],[30800,0],[30814,1],[30828,0],[30842,1],[30856,0],[30870,1],[30898,0],[30912,1],[30940,0],[30954,1],[30968,0],[30982,1],[31010,0],[31024,1],[31038,0],[31052,1],[31066,0],[31080,1],[31094,0],[31108,1],[31122,0],[31248,2],[31276,0],[31304,1],[31318,0],[31346,1],[31360,0],[31388,1],[31402,0],[31444,1],[31458,0],[31514,1],[31528,0],[31668,2],[31682,0],[31710,2],[31724,0],[31738,2],[31752,0],[31766,2],[31780,0],[31794,2],[31808,0],[31822,2],[31850,0],[31864,2],[31892,0],[31906,2],[31920,0],[31934,2],[31962,0],[31976,2],[32004,0],[32018,2],[32046,0],[32060,2],[32074,0],[32088,2],[32116,0],[32130,2],[32144,0],[32158,2],[32172,0],[32186,2],[32200,0],[32214,2],[32228,0],[32242,2],[32256,0],[32284,2],[32298,0],[32312,2],[32326,0],[32368,2],[32382,0],[32522,1],[32536,0],[32564,1],[32578,0],[32592,1],[32606,0],[32620,1],[32634,0],[32648,1],[32676,0],[32690,1],[32718,0],[32732,1],[32760,0],[32774,1],[32802,0],[32816,1],[32830,0],[32844,1],[32872,0],[32886,1],[32900,0],[32914,1],[32928,0],[32956,1],[32970,0],[32984,1],[32998,0],[33026,1],[33040,0],[33054,1],[33068,0],[33124,1],[33138,0],[33208,2],[33222,0],[33250,2],[33264,0],[33278,2],[33292,0],[33306,2],[33320,0],[33334,2],[33362,0],[33376,2],[33418,0],[33432,2],[33460,0],[33474,2],[33502,0],[33516,2],[33558,0],[33572,2],[33586,0],[33600,2],[33628,0],[33642,2],[33656,0],[33670,2],[33698,0],[33712,2],[33726,0],[33740,2],[33754,0],[33768,2],[33782,0],[33824,2],[33838,0],[33894,2],[33908,0],[33964,1],[33978,0],[34006,1],[34020,0],[34034,1],[34048,0],[34062,1],[34090,0],[34104,1],[34160,0],[34174,1],[34216,0],[34230,1],[34286,0],[34300,1],[34328,0],[34342,1],[34370,0],[34384,1],[34398,0],[34412,1],[34426,0],[34454,2],[34776,0],[34790,2],[34818,0],[34832,2],[34860,0],[34874,2],[34902,0],[34916,2],[34930,0],[34944,2],[34972,0],[34986,2],[35014,0],[35028,2],[35042,0],[35056,2],[35070,0],[35084,2],[35098,0],[35112,2],[35126,0],[35140,2],[35154,0],[35168,2],[35182,0],[35224,2],[35238,0],[35434,1],[35448,0],[35476,1],[35490,0],[35504,1],[35518,0],[35532,1],[35546,0],[35560,1],[35574,0],[35588,1],[35616,0],[35630,1],[35714,0],[35728,1],[35756,0],[35770,1],[35798,0],[35812,1],[35826,0],[35840,1],[35854,0],[35868,1],[35896,0],[35910,1],[35924,0],[35938,1],[35952,0],[35966,1],[35980,0],[35994,1],[36008,0],[36036,1],[36050,0],[36064,1],[36078,0],[36120,1],[36134,0],[36302,2],[36316,0],[36330,2],[36344,0],[36358,2],[36372,0],[36386,2],[36400,0],[36414,2],[36428,0],[36442,2],[36456,0],[36470,2],[36498,0],[36512,2],[36554,0],[36568,2],[36596,0],[36610,2],[36638,0],[36652,2],[36666,0],[36680,2],[36694,0],[36708,2],[36722,0],[36750,2],[36764,0],[36946,1],[36960,0],[36988,1],[37002,0],[37016,1],[37030,0],[37044,1],[37072,0],[37086,1],[37100,0],[37114,1],[37128,0],[37142,1],[37156,0],[37170,1],[37184,0],[37198,1],[37212,0],[37226,1],[37240,0],[37254,1],[37268,0],[37282,1],[37310,0],[37324,1],[37338,0],[37352,1],[37366,0],[37380,1],[37394,0],[37408,1],[37422,0],[37436,1],[37450,0],[37464,1],[37478,0],[37492,1],[37506,0],[37520,1],[37534,0],[37548,1],[37562,0],[37590,1],[37604,0],[37632,1],[37646,0],[37842,2],[37856,0],[37884,2],[37898,0],[37912,2],[37926,0],[37940,2],[37954,0],[37968,2],[37996,0],[38010,2],[38024,0],[38038,2],[38066,0],[38080,2],[38108,0],[38122,2],[38136,0],[38150,2],[38164,0],[38318,2],[38332,0],[38346,2],[38360,0],[38388,2],[38402,0],[38444,2],[38458,0],[38542,2],[38556,0],[38668,1],[38682,0],[38710,1],[38724,0],[38752,1],[38766,0],[38794,1],[38808,0],[38822,1],[38836,0],[38850,1],[38864,0],[38892,1],[38906,0],[38934,1],[38948,0],[38976,1],[38990,0],[39018,1],[39032,0],[39060,1],[39074,0],[39116,1],[39130,0],[39158,1],[39172,0],[39200,1],[39214,0],[39242,1],[39256,0],[39284,1],[39298,0],[39312,1],[39326,0],[39354,1],[39368,0],[39382,1],[39396,0],[39438,1],[39452,0],[39634,2],[39648,0],[39662,2],[39676,0],[39690,2],[39704,0],[39718,2],[39746,0],[39760,2],[39774,0],[39788,2],[39830,0],[39844,2],[39900,0],[39914,2],[39956,0],[39970,2],[39998,0],[40012,2],[40040,0],[40054,2],[40082,0],[40096,2],[40110,0],[40124,2],[40138,0],[40166,2],[40180,0],[40208,2],[40222,0],[40334,1],[40348,0],[40362,1],[40376,0],[40390,1],[40418,0],[40432,1],[40614,0],[40628,1],[40712,0],[40726,1],[40754,0],[40768,1],[40782,0],[40796,1],[40810,0],[40838,1],[40852,0],[40908,1],[40922,0],[41020,2],[41034,0],[41076,2],[41090,0],[41118,2],[41132,0],[41160,2],[41174,0],[41216,2],[41230,0],[41300,2],[41314,0],[41440,2],[41454,0],[41552,2],[41566,0],[41622,2],[41636,0],[41664,2],[41678,0],[41706,2],[41720,0],[41748,2],[41762,0],[41776,2],[41790,0],[41818,2],[41832,0],[41846,2],[41860,0],[41888,2],[41902,0],[42042,1],[42056,0],[42070,1],[42084,0],[42098,1],[42112,0],[42126,1],[42154,0],[42168,1],[42196,0],[42210,1],[42238,0],[42252,1],[42280,0],[42294,1],[42322,0],[42336,1],[42350,0],[42364,1],[42392,0],[42406,1],[42420,0],[42448,1],[42462,0],[42476,1],[42490,0],[42518,1],[42532,0],[42560,1],[42574,0],[42616,1],[42630,0],[42770,2],[42784,0],[42812,2],[42826,0],[42840,2],[42854,0],[42868,2],[42882,0],[42896,2],[42910,0],[42924,2],[42938,0],[42952,2],[42980,0],[42994,2],[43008,0],[43022,2],[43036,0],[43050,2],[43078,0],[43092,2],[43106,0],[43120,2],[43134,0],[43148,2],[43162,0],[43176,2],[43190,0],[43204,2],[43218,0],[43232,2],[43246,0],[43274,2],[43288,0],[43302,2],[43316,0],[43344,2],[43358,0],[43386,2],[43400,0],[43442,2],[43456,0],[43498,2],[43512,0],[43750,1],[43764,0],[43904,1],[43918,0],[44002,1],[44016,0],[44100,1],[44114,0],[44184,1],[44198,0],[44254,1],[44268,0],[44338,1],[44352,0],[44408,1],[44422,0],[44492,1],[44506,0],[44576,1],[44590,0],[44786,2],[44800,0],[45038,1],[45052,0]]},{"v":2,"trail":5,"kit":0,"skis":false,"keys":[[532,1],[546,0],[560,1],[574,0],[588,1],[616,0],[630,1],[658,0],[672,1],[714,0],[728,1],[770,0],[784,1],[812,0],[826,1],[854,0],[868,1],[882,0],[896,1],[910,0],[924,1],[966,0],[1036,2],[1092,0],[1232,2],[1246,0],[1274,2],[1288,0],[1302,2],[1316,0],[1330,2],[1358,0],[1372,2],[1400,0],[1414,2],[1456,0],[1470,2],[1526,0],[1540,2],[1596,0],[1610,2],[1652,0],[1666,2],[1694,0],[1708,2],[1736,0],[1750,2],[1778,0],[1792,2],[1806,0],[1820,2],[1848,0],[1862,2],[1876,0],[1890,2],[1904,0],[1918,2],[1946,0],[1960,2],[1974,0],[1988,2],[2002,0],[2016,2],[2030,0],[2044,2],[2058,0],[2086,2],[2100,0],[2128,2],[2142,0],[2198,2],[2212,0],[2282,1],[2296,0],[2310,1],[2324,0],[2338,1],[2352,0],[2366,1],[2380,0],[2394,1],[2422,0],[2436,1],[2464,0],[2478,1],[2492,0],[2506,1],[2520,0],[2534,1],[2548,0],[2562,1],[2576,0],[2590,1],[2604,0],[2646,1],[2660,0],[2828,2],[2842,0],[2856,2],[2870,0],[2884,2],[3122,0],[3136,2],[3150,0],[3164,2],[3178,0],[3206,2],[3220,0],[3234,2],[3248,0],[3276,2],[3290,0],[3318,2],[3332,0],[3500,1],[3514,0],[3542,1],[3556,0],[3570,1],[3584,0],[3612,1],[3626,0],[3640,1],[3668,0],[3682,1],[3696,0],[3710,1],[3766,0],[3780,1],[3864,0],[3878,1],[3934,0],[3948,1],[3990,0],[4004,1],[4046,0],[4060,1],[4074,0],[4088,1],[4116,0],[4144,1],[4158,0],[4200,1],[4214,0],[4312,2],[4326,0],[4354,2],[4368,0],[4382,2],[4396,0],[4410,2],[4438,0],[4452,2],[4480,0],[4494,2],[4522,0],[4536,2],[4578,0],[4592,2],[4620,0],[4634,2],[4662,0],[4676,2],[4704,0],[4718,2],[4732,0],[4746,2],[4774,0],[4788,2],[4802,0],[4816,2],[4830,0],[4858,2],[4872,0],[4900,2],[4914,0],[4984,2],[4998,0],[5068,1],[5082,0],[5110,1],[5124,0],[5138,1],[5418,0],[5432,1],[5460,0],[5474,1],[5488,0],[5502,1],[5516,0],[5530,1],[5558,0],[5572,1],[5586,0],[5600,1],[5614,0],[5628,1],[5642,0],[5656,1],[5670,0],[5698,1],[5712,0],[5726,1],[5740,0],[5782,1],[5796,0],[5838,1],[5852,0],[5978,2],[5992,0],[6020,2],[6034,0],[6048,2],[6076,0],[6090,2],[6132,0],[6146,2],[6188,0],[6202,2],[6230,0],[6244,2],[6272,0],[6286,2],[6328,0],[6342,2],[6356,0],[6370,2],[6384,0],[6398,2],[6412,0],[6426,2],[6440,0],[6468,2],[6482,0],[6636,1],[6650,0],[6678,1],[6692,0],[6706,1],[6720,0],[6734,1],[6762,0],[6776,1],[6804,0],[6818,1],[6860,0],[6874,1],[6916,0],[6930,1],[6958,0],[6972,1],[7000,0],[7014,1],[7028,0],[7042,1],[7070,0],[7084,1],[7098,0],[7112,1],[7126,0],[7140,1],[7154,0],[7182,1],[7196,0],[7238,1],[7252,0],[7378,2],[7392,0],[7406,2],[7420,0],[7434,2],[7462,0],[7476,2],[7504,0],[7518,2],[7602,0],[7616,2],[7658,0],[7672,2],[7714,0],[7812,1],[7882,0],[7910,2],[7924,0],[7952,2],[7966,0],[7980,2],[7994,0],[8022,2],[8036,0],[8064,2],[8078,0],[8120,2],[8134,0],[8274,1],[8288,0],[8302,1],[8316,0],[8330,1],[8344,0],[8358,1],[8386,0],[8400,1],[8442,0],[8456,1],[8512,0],[8526,1],[8554,0],[8568,1],[8652,0],[8806,1],[8820,0],[8862,1],[8876,0],[9016,2],[9030,0],[9058,2],[9072,0],[9100,2],[9114,0],[9128,2],[9142,0],[9156,2],[9170,0],[9184,2],[9198,0],[9212,2],[9240,0],[9254,2],[9268,0],[9282,2],[9310,0],[9324,2],[9366,0],[9380,2],[9408,0],[9422,2],[9450,0],[9464,2],[9492,0],[9506,2],[9534,0],[9548,2],[9562,0],[9576,2],[9590,0],[9604,2],[9618,0],[9646,2],[9660,0],[9688,2],[9702,0],[9814,1],[9828,0],[9842,1],[9856,0],[9870,1],[9898,0],[9912,1],[10290,0],[10304,1],[10346,0],[10360,1],[10388,0],[10402,1],[10416,0],[10430,1],[10444,0],[10486,1],[10500,0],[10598,2],[10612,0],[10640,2],[10654,0],[10668,2],[10696,0],[10710,2],[10738,0],[10752,2],[10794,0],[10808,2],[10836,0],[10850,2],[10864,0],[10878,2],[10892,0],[10920,2],[10934,0],[10948,2],[10962,0],[11004,2],[11018,0],[11172,1],[11186,0],[11214,1],[11228,0],[11256,1],[11270,0],[11298,1],[11312,0],[11326,1],[11340,0],[11354,1],[11368,0],[11396,1],[11410,0],[11438,1],[11452,0],[11480,1],[11494,0],[11522,1],[11536,0],[11578,1],[11592,0],[11606,1],[11620,0],[11634,1],[11648,0],[11662,1],[11676,0],[11690,1],[11718,0],[11732,1],[11760,0],[11774,1],[11816,0],[11830,1],[11872,0],[11886,1],[11942,0],[11956,1],[11984,0],[11998,1],[12026,0],[12040,1],[12054,0],[12082,1],[12096,0],[12250,2],[12264,0],[12278,2],[12292,0],[12306,2],[12334,0],[12348,2],[12390,0],[12404,2],[12432,0],[12446,2],[12488,0],[12502,2],[12530,0],[12544,2],[12572,0],[12586,2],[12614,0],[12628,2],[12642,0],[12656,2],[12684,0],[12712,2],[12726,0],[12740,2],[12754,0],[12782,2],[12796,0],[12810,2],[12824,0],[12880,2],[12894,0],[12978,1],[12992,0],[13020,1],[13034,0],[13048,1],[13062,0],[13076,1],[13104,0],[13118,1],[13146,0],[13160,1],[13216,0],[13230,1],[13272,0],[13286,1],[13314,0],[13328,1],[13356,0],[13370,1],[13398,0],[13412,1],[13426,0],[13440,1],[13468,0],[13482,1],[13496,0],[13510,1],[13524,0],[13552,1],[13566,0],[13636,2],[13650,0],[13664,2],[13678,0],[13692,2],[13706,0],[13720,2],[13790,0],[13804,2],[13930,0],[13944,2],[14028,0],[14042,2],[14070,0],[14084,2],[14112,0],[14126,2],[14154,0],[14168,2],[14182,0],[14196,2],[14224,0],[14252,2],[14266,0],[14280,2],[14294,0],[14308,2],[14322,0],[14350,2],[14364,0],[14546,1],[14560,0],[14602,1],[14616,0],[14644,1],[14658,0],[14672,1],[14686,0],[14728,1],[14882,0],[14896,1],[14910,0],[14938,1],[14952,0],[14966,1],[14980,0],[14994,1],[15008,0],[15022,1],[15036,0],[15050,1],[15064,0],[15078,1],[15092,0],[15120,1],[15134,0],[15162,1],[15176,0],[15218,1],[15232,0],[15288,1],[15302,0],[15470,2],[15484,0],[15512,2],[15526,0],[15540,2],[15554,0],[15568,2],[15582,0],[15596,2],[15610,0],[15624,2],[15638,0],[15652,2],[15666,0],[15680,2],[15694,0],[15722,2],[15736,0],[15750,2],[15764,0],[15820,2],[15834,0],[15932,1],[15946,0],[16002,1],[16016,0],[16044,1],[16058,0],[16114,1],[16128,0],[16184,1],[16198,0],[16212,1],[16226,0],[16240,1],[16254,0],[16268,1],[16282,0],[16296,1],[16324,0],[16338,1],[16380,0],[16394,1],[16436,0],[16450,1],[16492,0],[16506,1],[16534,0],[16548,1],[16562,0],[16576,1],[16590,0],[16604,1],[16618,0],[16632,1],[16646,0],[16674,1],[16688,0],[16716,1],[16730,0],[16772,1],[16786,0],[16870,2],[16884,0],[16912,2],[16926,0],[16940,2],[16954,0],[16968,2],[16996,0],[17010,2],[17052,0],[17066,2],[17108,0],[17122,2],[17164,0],[17178,2],[17220,0],[17234,2],[17262,0],[17276,2],[17304,0],[17318,2],[17332,0],[17346,2],[17360,0],[17374,2],[17388,0],[17402,2],[17416,0],[17430,2],[17444,0],[17472,2],[17486,0],[17514,2],[17528,0],[17584,2],[17598,0],[17668,1],[17682,0],[17710,1],[17724,0],[17752,1],[17766,0],[17780,1],[17794,0],[17808,1],[17836,0],[17850,1],[17878,0],[17892,1],[17920,0],[17934,1],[17962,0],[17976,1],[17990,0],[18172,1],[18186,0],[18200,1],[18214,0],[18228,1],[18242,0],[18256,1],[18270,0],[18298,1],[18312,0],[18340,1],[18354,0],[18410,1],[18424,0],[18536,2],[18550,0],[18578,2],[18592,0],[18606,2],[18620,0],[18634,2],[18648,0],[18662,2],[18690,0],[18704,2],[18732,0],[18746,2],[18788,0],[18802,2],[18844,0],[18858,2],[18900,0],[18914,2],[18942,0],[18956,2],[18984,0],[18998,2],[19026,0],[19040,2],[19054,0],[19068,2],[19082,0],[19096,2],[19110,0],[19124,2],[19138,0],[19166,2],[19180,0],[19362,1],[19376,0],[19404,1],[19418,0],[19432,1],[19446,0],[19474,1],[19488,0],[19502,1],[19530,0],[19544,1],[19558,0],[19572,1],[19586,0],[19600,1],[19628,0],[19642,1],[19656,0],[19684,1],[19698,0],[19740,1],[19754,0],[19866,2],[19880,0],[19908,2],[19922,0],[19950,2],[19964,0],[19992,2],[20006,0],[20034,2],[20048,0],[20104,2],[20118,0],[20132,2],[20146,0],[20174,2],[20188,0],[20202,2],[20230,0],[20244,2],[20258,0],[20272,2],[20300,0],[20314,2],[20342,0],[20356,2],[20384,0],[20398,2],[20412,0],[20426,2],[20440,0],[20454,2],[20468,0],[20482,2],[20496,0],[20510,2],[20524,0],[20552,2],[20566,0],[20650,1],[20776,0],[20804,1],[20818,0],[20846,1],[20860,0],[20874,1],[20888,0],[20902,1],[20916,0],[20930,1],[20944,0],[20958,1],[20972,0],[20986,1],[21000,0],[21014,1],[21042,0],[21056,1],[21070,0],[21084,1],[21112,0],[21126,1],[21140,0],[21154,1],[21182,0],[21196,1],[21210,0],[21224,1],[21238,0],[21266,1],[21280,0],[21308,1],[21322,0],[21378,1],[21392,0],[21574,2],[21588,0],[21616,2],[21630,0],[21658,2],[21672,0],[21686,2],[21700,0],[21728,2],[21742,0],[21756,2],[21770,0],[21784,2],[21798,0],[21812,2],[21826,0],[21840,2],[21854,0],[21868,2],[21882,0],[21896,2],[21910,0],[21924,2],[21938,0],[21966,2],[21980,0],[22022,2],[22036,0],[22092,1],[22106,0],[22134,1],[22148,0],[22176,1],[22190,0],[22204,1],[22218,0],[22232,1],[22246,0],[22260,1],[22274,0],[22288,1],[22302,0],[22316,1],[22344,0],[22358,1],[22386,0],[22400,1],[22414,0],[22428,1],[22456,0],[22470,1],[22484,0],[22498,1],[22526,0],[22540,1],[22554,0],[22568,1],[22596,0],[22610,1],[22666,0],[22680,1],[22722,0],[22736,1],[22778,0],[22792,1],[22820,0],[22834,1],[22862,0],[22876,1],[22890,0],[22904,1],[22918,0],[22946,1],[22960,0],[23086,2],[23100,0],[23114,2],[23142,0],[23156,2],[23184,0],[23198,2],[23268,0],[23282,2],[23324,0],[23338,2],[23380,0],[23394,2],[23422,0],[23436,2],[23450,0],[23464,2],[23478,0],[23492,2],[23506,0],[23520,2],[23534,0],[23562,2],[23576,0],[23604,2],[23618,0],[23646,2],[23660,0],[23730,2],[23744,0],[23814,1],[23828,0],[23856,1],[23870,0],[23884,1],[23898,0],[23912,1],[23940,0],[23954,1],[24010,0],[24024,1],[24304,0],[24318,1],[24374,0],[24388,1],[24416,0],[24430,1],[24444,0],[24472,1],[24486,0],[24570,2],[24584,0],[24612,2],[24626,0],[24640,2],[24654,0],[24668,2],[24696,0],[24710,2],[24724,0],[24738,2],[24766,0],[24780,2],[24794,0],[24808,2],[24850,0],[24864,2],[24892,0],[24906,2],[24934,0],[24948,2],[24962,0],[24976,2],[25004,0],[25018,2],[25046,0],[25060,2],[25074,0],[25088,2],[25102,0],[25116,2],[25130,0],[25144,2],[25158,0],[25172,2],[25186,0],[25200,2],[25214,0],[25242,2],[25256,0],[25270,2],[25284,0],[25326,2],[25340,0],[25466,1],[25480,0],[25508,1],[25522,0],[25536,1],[25550,0],[25564,1],[25578,0],[25592,1],[25620,0],[25634,1],[25676,0],[25690,1],[25732,0],[25746,1],[25788,0],[25802,1],[25830,0],[25844,1],[25872,0],[25886,1],[25900,0],[25914,1],[25942,0],[25956,1],[25970,0],[25984,1],[25998,0],[26012,1],[26026,0],[26040,1],[26054,0],[26068,1],[26082,0],[26124,1],[26138,0],[26236,2],[26250,0],[26264,2],[26292,0],[26306,2],[26362,0],[26376,2],[26558,0],[26572,2],[26628,0],[26642,2],[26670,0],[26684,2],[26698,0],[26712,2],[26726,0],[26740,2],[26754,0],[26768,2],[26782,0],[26810,2],[26824,0],[26852,2],[26866,0],[27062,1],[27076,0],[27104,1],[27118,0],[27132,1],[27146,0],[27160,1],[27174,0],[27188,1],[27216,0],[27230,1],[27244,0],[27258,1],[27272,0],[27286,1],[27454,0],[27468,1],[27482,0],[27496,1],[27510,0],[27538,1],[27552,0],[27580,1],[27594,0],[27622,1],[27636,0],[27692,1],[27706,0],[27860,2],[27874,0],[27888,2],[27902,0],[27916,2],[27930,0],[27944,2],[27958,0],[27972,2],[28000,0],[28014,2],[28028,0],[28042,2],[28070,0],[28084,2],[28098,0],[28112,2],[28126,0],[28140,2],[28154,0],[28168,2],[28182,0],[28308,1],[28322,0],[28336,1],[28350,0],[28364,1],[28378,0],[28392,1],[28420,0],[28434,1],[28462,0],[28476,1],[28532,0],[28546,1],[28602,0],[28616,1],[28644,0],[28658,1],[28700,0],[28714,1],[28742,0],[28756,1],[28784,0],[28798,1],[28826,0],[28840,1],[28854,0],[28868,1],[28882,0],[28896,1],[28910,0],[28924,1],[28938,0],[28966,1],[28980,0],[29022,1],[29036,0],[29134,2],[29148,0],[29176,2],[29190,0],[29204,2],[29232,0],[29246,2],[29260,0],[29274,2],[29624,0],[29638,2],[29652,0],[29666,2],[29680,0],[29694,2],[29708,0],[29736,2],[29750,0],[29778,2],[29792,0],[29820,2],[29834,0],[30016,1],[30030,0],[30044,1],[30058,0],[30072,1],[30086,0],[30100,1],[30114,0],[30128,1],[30142,0],[30156,1],[30170,0],[30184,1],[30212,0],[30226,1],[30254,0],[30268,1],[30296,0],[30310,1],[30338,0],[30352,1],[30366,0],[30380,1],[30408,0],[30436,1],[30450,0],[30576,2],[30604,0],[30632,1],[30646,0],[30660,1],[30674,0],[30702,1],[30716,0],[30744,1],[30758,0],[30800,1],[30814,0],[31010,2],[31024,0],[31038,2],[31052,0],[31066,2],[31080,0],[31094,2],[31108,0],[31122,2],[31150,0],[31164,2],[31192,0],[31206,2],[31234,0],[31248,2],[31276,0],[31290,2],[31318,0],[31332,2],[31360,0],[31374,2],[31402,0],[31416,2],[31430,0],[31444,2],[31472,0],[31486,2],[31500,0],[31514,2],[31528,0],[31542,2],[31556,0],[31570,2],[31584,0],[31598,2],[31612,0],[31640,2],[31654,0],[31668,2],[31682,0],[31864,1],[31878,0],[31892,1],[31906,0],[31920,1],[31934,0],[31948,1],[31976,0],[31990,1],[32018,0],[32032,1],[32060,0],[32074,1],[32102,0],[32116,1],[32144,0],[32158,1],[32186,0],[32200,1],[32214,0],[32228,1],[32242,0],[32256,1],[32270,0],[32284,1],[32298,0],[32312,1],[32326,0],[32354,1],[32368,0],[32382,1],[32396,0],[32578,2],[32592,0],[32606,2],[32620,0],[32634,2],[32662,0],[32676,2],[32718,0],[32732,2],[32774,0],[32788,2],[32830,0],[32844,2],[32886,0],[32900,2],[32928,0],[32942,2],[32970,0],[32984,2],[32998,0],[33012,2],[33026,0],[33040,2],[33068,0],[33082,2],[33096,0],[33124,2],[33138,0],[33180,2],[33194,0],[33320,1],[33334,0],[33348,1],[33376,0],[33390,1],[33418,0],[33432,1],[33502,0],[33516,1],[33586,0],[33600,1],[33642,0],[33656,1],[33684,0],[33698,1],[33726,0],[33754,1],[33768,0],[33810,2],[34062,0],[34076,2],[34104,0],[34118,2],[34146,0],[34160,2],[34202,0],[34216,2],[34244,0],[34258,2],[34286,0],[34300,2],[34328,0],[34342,2],[34370,0],[34384,2],[34398,0],[34412,2],[34426,0],[34440,2],[34454,0],[34468,2],[34482,0],[34510,2],[34524,0],[34552,2],[34566,0],[34748,1],[34762,0],[34776,1],[34790,0],[34804,1],[34818,0],[34832,1],[34846,0],[34860,1],[34874,0],[34888,1],[34902,0],[34916,1],[35140,0],[35154,1],[35182,0],[35196,1],[35210,0],[35224,1],[35238,0],[35252,1],[35266,0],[35280,1],[35294,0],[35308,1],[35322,0],[35336,1],[35350,0],[35364,1],[35378,0],[35392,1],[35406,0],[35434,1],[35448,0],[35476,1],[35490,0],[35700,2],[35714,0],[35728,2],[35742,0],[35756,2],[35770,0],[35784,2],[35812,0],[35826,2],[35840,0],[35854,2],[35882,0],[35896,2],[35938,0],[35952,2],[35980,0],[35994,2],[36036,0],[36050,2],[36106,0],[36120,2],[36176,0],[36190,2],[36246,0],[36260,2],[36302,0],[36316,2],[36344,0],[36358,2],[36372,0],[36386,2],[36400,0],[36414,2],[36428,0],[36442,2],[36456,0],[36484,2],[36498,0],[36582,1],[36596,0],[36624,1],[36638,0],[36652,1],[36666,0],[36680,1],[36694,0],[36708,1],[36736,0],[36750,1],[36764,0],[36778,1],[36806,0],[36820,1],[36834,0],[36848,1],[36862,0],[36876,1],[36890,0],[36904,1],[36918,0],[36932,1],[36946,0],[36960,1],[36974,0],[36988,1],[37002,0],[37030,1],[37044,0],[37072,1],[37086,0],[37156,1],[37170,0],[37226,2],[37534,0],[37548,2],[37562,0],[37576,2],[37604,0],[37618,2],[37632,0],[37646,2],[37674,0],[37688,2],[37702,0],[37716,2],[37730,0],[37744,2],[37758,0],[37772,2],[37786,0],[37800,2],[37814,0],[37842,2],[37856,0],[37884,2],[37898,0],[37940,2],[37954,0],[38094,1],[38108,0],[38136,1],[38150,0],[38164,1],[38178,0],[38192,1],[38206,0],[38220,1],[38248,0],[38262,1],[38402,0],[38416,1],[38500,0],[38514,1],[38584,0],[38598,1],[38626,0],[38640,1],[38668,0],[38682,1],[38710,0],[38724,1],[38738,0],[38752,1],[38766,0],[38780,1],[38794,0],[38808,1],[38822,0],[38850,1],[38864,0],[38920,1],[38934,0],[39102,2],[39116,0],[39130,2],[39144,0],[39158,2],[39172,0],[39186,2],[39200,0],[39214,2],[39242,0],[39256,2],[39284,0],[39298,2],[39340,0],[39354,2],[39410,0],[39424,2],[39466,0],[39480,2],[39508,0],[39522,2],[39550,0],[39564,2],[39592,0],[39606,2],[39620,0],[39634,2],[39648,0],[39676,2],[39690,0],[39718,2],[39732,0],[39816,1],[39830,0],[39858,1],[39872,0],[39886,1],[39928,0],[39942,1],[40222,0],[40236,1],[40264,0],[40278,1],[40292,0],[40306,1],[40320,0],[40334,1],[40348,0],[40390,1],[40404,0],[40544,2],[40558,0],[40586,2],[40600,0],[40628,2],[40642,0],[40670,2],[40684,0],[40726,2],[40740,0],[40810,2],[40824,0],[40936,2],[40950,0],[41048,2],[41062,0],[41132,2],[41146,0],[41174,2],[41188,0],[41202,2],[41216,0],[41244,2],[41258,0],[41272,2],[41286,0],[41300,2],[41314,0],[41342,2],[41356,0],[41370,2],[41384,0],[41412,2],[41426,0],[41552,1],[41566,0],[41580,1],[41594,0],[41608,1],[41636,0],[41650,1],[41678,0],[41692,1],[41734,0],[41748,1],[41776,0],[41790,1],[41818,0],[41832,1],[41860,0],[41874,1],[41902,0],[41916,1],[41930,0],[41944,1],[41958,0],[41986,1],[42000,0],[42014,1],[42028,0],[42056,1],[42070,0],[42098,1],[42112,0],[42308,2],[42322,0],[42336,2],[42350,0],[42378,2],[42392,0],[42406,2],[42434,0],[42448,2],[42462,0],[42476,2],[42504,0],[42518,2],[42546,0],[42560,2],[42574,0],[42588,2],[42602,0],[42616,2],[42644,0],[42658,2],[42672,0],[42686,2],[42714,0],[42742,2],[42756,0],[42770,2],[42784,0],[42798,2],[42812,0],[42840,2],[42854,0],[42868,2],[42882,0],[42910,2],[42924,0],[42966,2],[42980,0],[43008,2],[43022,0],[43302,1],[43316,0],[43428,1],[43442,0],[43526,1],[43540,0],[43610,1],[43624,0],[43680,1],[43694,0],[43764,1],[43778,0],[43834,1],[43848,0],[43904,1],[43918,0],[43974,1],[43988,0],[44058,1],[44072,0],[44394,1],[44408,0],[45010,1],[45024,0]]}],[{"v":2,"trail":6,"kit":0,"skis":true,"keys":[[532,2],[546,0],[574,2],[588,0],[602,2],[630,0],[644,2],[658,0],[672,2],[714,0],[728,2],[756,0],[770,2],[812,0],[826,2],[854,0],[868,2],[910,0],[924,2],[938,0],[952,2],[980,0],[994,2],[1008,0],[1022,2],[1036,0],[1050,2],[1064,0],[1106,2],[1120,0],[1218,1],[1232,0],[1246,1],[1260,0],[1274,1],[1302,0],[1316,1],[1372,0],[1386,1],[1400,0],[1414,1],[1512,0],[1526,1],[1568,0],[1582,1],[1596,0],[1610,1],[1638,0],[1652,1],[1666,0],[1680,1],[1694,0],[1722,1],[1736,0],[1876,2],[1890,0],[1918,2],[1946,0],[1960,2],[1974,0],[1988,2],[2016,0],[2030,2],[2072,0],[2086,2],[2142,0],[2156,2],[2184,0],[2198,2],[2226,0],[2240,2],[2268,0],[2282,2],[2296,0],[2310,2],[2324,0],[2338,2],[2352,0],[2366,2],[2380,0],[2408,2],[2422,0],[2590,1],[2604,0],[2632,1],[2646,0],[2674,1],[2688,0],[2702,1],[2730,0],[2744,1],[2758,0],[2772,1],[2800,0],[2814,1],[2842,0],[2856,1],[2912,0],[2926,1],[2996,0],[3010,1],[3094,0],[3108,1],[3150,0],[3164,1],[3192,0],[3206,1],[3234,0],[3248,1],[3262,0],[3276,1],[3290,0],[3304,1],[3318,0],[3388,1],[3402,0],[3472,2],[3486,0],[3528,2],[3542,0],[3570,2],[3584,0],[3598,2],[3612,0],[3626,2],[3640,0],[3654,2],[3668,0],[3682,2],[3696,0],[3710,2],[3738,0],[3752,2],[3766,0],[3780,2],[3794,0],[3808,2],[3822,0],[3836,2],[3850,0],[3878,2],[3892,0],[3906,2],[3920,0],[3990,2],[4004,0],[4060,1],[4074,0],[4102,1],[4116,0],[4144,1],[4158,0],[4172,1],[4186,0],[4200,1],[4228,0],[4270,1],[4382,0],[4396,1],[4410,0],[4424,1],[4438,0],[4452,1],[4466,0],[4494,1],[4508,0],[4522,1],[4536,0],[4578,1],[4592,0],[4760,2],[4774,0],[4788,2],[4802,0],[4816,2],[4844,0],[4858,2],[4900,0],[4914,2],[5012,0],[5026,2],[5082,0],[5096,2],[5138,0],[5152,2],[5180,0],[5194,2],[5208,0],[5222,2],[5236,0],[5250,2],[5278,0],[5292,2],[5306,0],[5334,2],[5348,0],[5376,2],[5390,0],[5446,2],[5460,0],[5642,1],[5656,0],[5670,1],[5684,0],[5698,1],[5712,0],[5726,1],[5740,0],[5754,1],[5768,0],[5782,1],[5810,0],[5824,1],[5852,0],[5866,1],[5894,0],[5908,1],[5950,0],[5964,1],[5992,0],[6006,1],[6034,0],[6048,1],[6062,0],[6174,2],[6244,0],[6300,1],[6314,0],[6342,1],[6356,0],[6426,1],[6440,0],[6552,2],[6566,0],[6594,2],[6608,0],[6622,2],[6636,0],[6650,2],[6664,0],[6678,2],[6944,0],[6958,2],[6972,0],[6986,2],[7000,0],[7014,2],[7028,0],[7042,2],[7056,0],[7070,2],[7084,0],[7098,2],[7112,0],[7126,2],[7140,0],[7154,2],[7168,0],[7196,2],[7210,0],[7252,2],[7266,0],[7448,1],[7462,0],[7476,1],[7490,0],[7504,1],[7518,0],[7532,1],[7560,0],[7574,1],[7616,0],[7630,1],[7686,0],[7700,1],[7756,0],[7770,1],[7840,0],[7854,1],[7896,0],[7910,1],[7924,0],[7938,1],[7952,0],[7966,1],[7980,0],[7994,1],[8008,0],[8036,1],[8050,0],[8162,2],[8176,0],[8190,2],[8204,0],[8218,2],[8232,0],[8246,2],[8260,0],[8274,2],[8302,0],[8316,2],[8344,0],[8358,2],[8372,0],[8386,2],[8414,0],[8442,2],[8456,0],[8470,2],[8484,0],[8512,2],[8526,0],[8540,2],[8554,0],[8610,2],[8624,0],[8848,1],[8862,0],[8876,1],[8890,0],[8904,1],[8918,0],[8932,1],[8946,0],[8960,1],[8974,0],[8988,1],[9016,0],[9030,1],[9058,0],[9072,1],[9114,0],[9128,1],[9184,0],[9198,1],[9254,0],[9268,1],[9310,0],[9324,1],[9366,0],[9380,1],[9408,0],[9422,1],[9436,0],[9450,1],[9464,0],[9478,1],[9492,0],[9506,1],[9520,0],[9688,2],[9702,0],[9716,2],[9730,0],[9744,2],[9758,0],[9772,2],[9786,0],[9800,2],[9828,0],[9842,2],[9856,0],[9870,2],[9898,0],[9912,2],[9940,0],[9954,2],[9968,0],[9982,2],[9996,0],[10010,2],[10024,0],[10052,2],[10066,0],[10108,2],[10122,0],[10248,1],[10262,0],[10290,1],[10304,0],[10318,1],[10332,0],[10346,1],[10360,0],[10374,1],[10402,0],[10416,1],[10430,0],[10444,1],[10458,0],[10472,1],[10486,0],[10500,1],[10514,0],[10528,1],[10542,0],[10556,1],[10570,0],[10584,1],[10598,0],[10612,1],[10626,0],[10640,1],[10668,0],[10682,1],[10696,0],[10710,1],[10724,0],[10738,1],[10752,0],[10766,1],[10780,0],[10794,1],[10822,0],[10836,1],[10850,0],[10864,1],[10892,0],[10906,1],[10920,0],[10934,1],[10948,0],[10962,1],[10976,0],[11004,1],[11018,0],[11046,1],[11060,0],[11172,2],[11186,0],[11200,2],[11214,0],[11228,2],[11242,0],[11256,2],[11284,0],[11298,2],[11326,0],[11340,2],[11368,0],[11382,2],[11410,0],[11424,2],[11466,0],[11480,2],[11522,0],[11536,2],[11550,0],[11564,2],[11592,0],[11606,2],[11634,0],[11662,2],[11676,0],[11690,2],[11704,0],[11732,2],[11746,0],[11774,2],[11788,0],[11900,1],[11914,0],[11928,1],[11942,0],[11956,1],[11970,0],[11984,1],[11998,0],[12012,1],[12040,0],[12054,1],[12082,0],[12096,1],[12138,0],[12152,1],[12180,0],[12194,1],[12222,0],[12236,1],[12264,0],[12278,1],[12292,0],[12306,1],[12334,0],[12348,1],[12362,0],[12376,1],[12390,0],[12404,1],[12432,0],[12446,1],[12460,0],[12474,1],[12488,0],[12502,1],[12516,0],[12530,1],[12544,0],[12558,1],[12572,0],[12586,1],[12600,0],[12614,1],[12628,0],[12656,1],[12670,0],[12698,1],[12712,0],[12894,2],[12908,0],[12922,2],[12936,0],[12950,2],[12964,0],[12978,2],[13006,0],[13020,2],[13034,0],[13048,2],[13062,0],[13076,2],[13090,0],[13104,2],[13118,0],[13132,2],[13146,0],[13160,2],[13174,0],[13188,2],[13202,0],[13230,2],[13244,0],[13272,2],[13286,0],[13482,1],[13496,0],[13538,1],[13552,0],[13566,1],[13580,0],[13594,1],[13608,0],[13622,1],[13636,0],[13650,1],[13664,0],[13678,1],[13692,0],[13706,1],[13720,0],[13734,1],[13748,0],[13762,1],[13790,0],[13804,1],[13818,0],[13832,1],[13860,0],[13874,1],[13888,0],[13902,1],[13916,0],[13930,1],[13944,0],[13958,1],[13972,0],[13986,1],[14042,0],[14196,1],[14210,0],[14238,1],[14252,0],[14294,1],[14308,0],[14378,1],[14392,0],[14532,2],[14546,0],[14574,2],[14588,0],[14616,2],[14630,0],[14644,2],[14658,0],[14672,2],[14700,0],[14714,2],[14728,0],[14742,2],[14784,0],[14798,2],[14826,0],[14840,2],[14882,0],[14896,2],[14938,0],[14952,2],[14994,0],[15008,2],[15036,0],[15050,2],[15078,0],[15092,2],[15120,0],[15134,2],[15148,0],[15162,2],[15176,0],[15190,2],[15204,0],[15218,2],[15232,0],[15246,2],[15260,0],[15288,2],[15302,0],[15330,2],[15344,0],[15442,1],[15456,0],[15484,1],[15498,0],[15512,1],[15526,0],[15540,1],[15568,0],[15582,1],[15610,0],[15624,1],[15652,0],[15666,1],[15708,0],[15722,1],[15750,0],[15764,1],[15778,0],[15792,1],[15806,0],[15820,1],[15834,0],[15848,1],[15862,0],[15876,1],[15890,0],[15918,1],[15932,0],[16072,2],[16086,0],[16100,2],[16114,0],[16128,2],[16142,0],[16156,2],[16184,0],[16198,2],[16226,0],[16240,2],[16268,0],[16282,2],[16324,0],[16338,2],[16366,0],[16380,2],[16394,0],[16408,2],[16436,0],[16450,2],[16464,0],[16478,2],[16492,0],[16520,2],[16534,0],[16548,2],[16562,0],[16590,2],[16604,0],[16744,1],[16758,0],[16786,1],[16800,0],[16814,1],[16828,0],[16842,1],[16856,0],[16870,1],[16898,0],[16912,1],[16940,0],[16954,1],[16982,0],[16996,1],[17024,0],[17038,1],[17066,0],[17080,1],[17094,0],[17108,1],[17122,0],[17136,1],[17150,0],[17164,1],[17178,0],[17206,1],[17220,0],[17234,1],[17248,0],[17290,1],[17304,0],[17346,2],[17640,0],[17654,2],[17668,0],[17682,2],[17696,0],[17710,2],[17724,0],[17738,2],[17752,0],[17766,2],[17794,0],[17808,2],[17822,0],[17836,2],[17850,0],[17864,2],[17878,0],[17892,2],[17920,0],[17948,2],[17962,0],[17976,2],[17990,0],[18004,2],[18018,0],[18046,2],[18060,0],[18088,2],[18102,0],[18130,2],[18144,0],[18354,1],[18368,0],[18396,1],[18410,0],[18424,1],[18438,0],[18452,1],[18466,0],[18480,1],[18494,0],[18508,1],[18522,0],[18536,1],[18550,0],[18564,1],[18592,0],[18606,1],[18620,0],[18634,1],[18662,0],[18676,1],[18704,0],[18718,1],[18732,0],[18746,1],[18760,0],[18774,1],[18788,0],[18802,1],[18816,0],[18830,1],[18844,0],[18858,1],[18872,0],[18900,1],[18914,0],[18928,1],[18942,0],[18970,1],[18984,0],[19012,1],[19026,0],[19320,2],[19334,0],[19390,2],[19404,0],[19446,2],[19460,0],[19488,2],[19502,0],[19530,2],[19544,0],[19558,2],[19572,0],[19600,2],[19614,0],[19628,2],[19642,0],[19684,2],[19698,0],[19866,1],[19880,0],[19908,1],[19922,0],[19950,1],[19964,0],[19978,1],[19992,0],[20020,1],[20034,0],[20048,1],[20062,0],[20090,1],[20104,0],[20118,1],[20132,0],[20160,1],[20174,0],[20188,1],[20202,0],[20230,1],[20244,0],[20286,1],[20300,0],[20356,1],[20370,0],[20594,2],[20790,0],[20804,2],[20818,0],[20846,2],[20860,0],[20874,2],[20888,0],[20916,2],[20930,0],[20944,2],[20958,0],[20986,2],[21000,0],[21014,2],[21028,0],[21056,2],[21070,0],[21084,2],[21098,0],[21126,2],[21140,0],[21168,2],[21182,0],[21210,2],[21224,0],[21252,2],[21266,0],[21280,2],[21294,0],[21322,2],[21336,0],[21364,2],[21378,0],[21406,2],[21420,0],[21448,2],[21462,0],[21518,2],[21532,0],[21658,1],[21672,0],[21700,1],[21714,0],[21728,1],[21742,0],[21756,1],[21770,0],[21784,1],[21798,0],[21812,1],[21840,0],[21854,1],[21868,0],[21882,1],[21896,0],[21910,1],[21924,0],[21938,1],[21952,0],[21966,1],[21980,0],[21994,1],[22008,0],[22036,1],[22050,0],[22064,1],[22078,0],[22106,1],[22120,0],[22148,1],[22162,0],[22330,2],[22344,0],[22358,2],[22372,0],[22386,2],[22400,0],[22414,2],[22442,0],[22456,2],[22470,0],[22498,2],[22512,0],[22526,2],[22554,0],[22568,2],[22596,0],[22610,2],[22638,0],[22652,2],[22666,0],[22680,2],[22708,0],[22722,2],[22736,0],[22750,2],[22778,0],[22806,2],[22820,0],[22834,2],[22848,0],[22862,2],[22876,0],[22904,2],[22918,0],[22974,2],[22988,0],[23100,1],[23114,0],[23142,1],[23156,0],[23184,1],[23198,0],[23212,1],[23226,0],[23240,1],[23254,0],[23268,1],[23296,0],[23310,1],[23338,0],[23352,1],[23366,0],[23380,1],[23394,0],[23436,1],[23450,0],[23464,1],[23478,0],[23562,1],[23576,0],[23590,1],[23604,0],[23632,1],[23646,0],[23674,1],[23688,0],[23716,1],[23730,0],[23772,1],[23786,0],[23926,2],[23940,0],[23968,2],[23982,0],[23996,2],[24010,0],[24024,2],[24038,0],[24052,2],[24066,0],[24080,2],[24108,0],[24122,2],[24150,0],[24164,2],[24192,0],[24206,2],[24220,0],[24234,2],[24262,0],[24276,2],[24304,0],[24318,2],[24346,0],[24360,2],[24374,0],[24388,2],[24402,0],[24416,2],[24430,0],[24444,2],[24458,0],[24472,2],[24486,0],[24500,2],[24514,0],[24570,2],[24584,0],[24654,1],[24668,0],[24696,1],[24710,0],[24724,1],[24752,0],[24766,1],[24808,0],[24822,1],[24920,0],[24934,1],[25004,0],[25018,1],[25046,0],[25060,1],[25102,0],[25116,1],[25158,0],[25172,1],[25200,0],[25214,1],[25242,0],[25256,1],[25284,0],[25298,1],[25312,0],[25340,1],[25354,0],[25382,1],[25396,0],[25480,2],[25494,0],[25508,2],[25522,0],[25536,2],[25550,0],[25564,2],[25578,0],[25592,2],[25620,0],[25634,2],[25676,0],[25690,2],[25746,0],[25760,2],[25802,0],[25816,2],[25858,0],[25872,2],[25900,0],[25914,2],[25942,0],[25956,2],[25970,0],[25984,2],[25998,0],[26040,2],[26054,0],[26124,1],[26138,0],[26152,1],[26166,0],[26180,1],[26642,0],[26656,1],[26670,0],[26684,1],[26698,0],[26712,1],[26726,0],[26754,1],[26768,0],[26810,1],[26824,0],[26992,2],[27006,0],[27062,2],[27076,0],[27118,2],[27132,0],[27174,2],[27188,0],[27230,2],[27244,0],[27342,2],[27356,0],[27454,2],[27468,0],[27566,2],[27580,0],[27636,2],[27650,0],[27706,2],[27720,0],[27804,1],[27818,0],[27846,1],[27860,0],[27874,1],[27888,0],[27902,1],[27930,0],[27944,1],[27986,0],[28000,1],[28098,0],[28112,1],[28196,0],[28210,1],[28266,0],[28280,1],[28308,0],[28322,1],[28336,0],[28364,1],[28378,0],[28406,1],[28420,0],[28518,2],[28532,0],[28560,2],[28574,0],[28588,2],[28602,0],[28616,2],[28644,0],[28658,2],[28672,0],[28686,2],[28714,0],[28728,2],[28756,0],[28770,2],[28812,0],[28826,2],[28840,0],[28854,2],[28868,0],[28882,2],[28910,0],[28924,2],[28938,0],[28952,2],[28966,0],[28994,2],[29008,0],[29022,2],[29036,0],[29064,2],[29078,0],[29218,1],[29232,0],[29260,1],[29274,0],[29288,1],[29302,0],[29316,1],[29330,0],[29344,1],[29372,0],[29386,1],[29400,0],[29414,1],[29442,0],[29456,1],[29484,0],[29498,1],[29512,0],[29526,1],[29554,0],[29568,1],[29582,0],[29596,1],[29624,0],[29638,1],[29652,0],[29666,1],[29694,0],[29708,1],[29722,0],[29736,1],[29750,0],[29764,1],[29778,0],[29792,1],[29806,0],[29820,1],[29834,0],[29862,1],[29876,0],[29918,1],[29932,0],[30100,2],[30114,0],[30128,2],[30142,0],[30156,2],[30170,0],[30184,2],[30226,0],[30240,2],[30282,0],[30296,2],[30338,0],[30352,2],[30394,0],[30408,2],[30436,0],[30450,2],[30464,0],[30478,2],[30506,0],[30520,2],[30534,0],[30548,2],[30562,0],[30576,2],[30590,0],[30618,2],[30632,0],[30758,1],[30772,0],[30786,1],[30828,0],[30842,1],[30912,0],[30926,1],[31010,0],[31024,1],[31080,0],[31094,1],[31122,0],[31136,1],[31150,0],[31164,1],[31178,0],[31192,1],[31206,0],[31220,1],[31234,0],[31248,1],[31262,0],[31304,1],[31318,0],[31514,2],[31528,0],[31542,2],[31556,0],[31584,2],[31598,0],[31612,2],[31640,0],[31654,2],[31668,0],[31682,2],[31696,0],[31710,2],[31724,0],[31738,2],[31752,0],[31766,2],[31780,0],[31794,2],[31822,0],[31836,2],[31850,0],[31878,2],[31892,0],[31920,2],[31934,0],[31976,2],[31990,0],[32102,1],[32186,0],[32214,1],[32228,0],[32242,1],[32256,0],[32284,1],[32298,0],[32312,1],[32326,0],[32340,1],[32354,0],[32368,1],[32382,0],[32396,1],[32410,0],[32424,1],[32452,0],[32466,1],[32480,0],[32494,1],[32508,0],[32522,1],[32536,0],[32550,1],[32564,0],[32578,1],[32592,0],[32606,1],[32620,0],[32648,1],[32662,0],[32774,2],[32788,0],[32802,2],[32816,0],[32830,2],[32858,0],[32872,2],[32956,0],[32970,2],[33054,0],[33068,2],[33124,0],[33138,2],[33166,0],[33180,2],[33208,0],[33222,2],[33250,0],[33264,2],[33278,0],[33292,2],[33306,0],[33320,2],[33334,0],[33348,2],[33362,0],[33376,2],[33390,0],[33404,2],[33418,0],[33432,2],[33446,0],[33474,2],[33488,0],[33544,2],[33558,0],[33670,1],[33684,0],[33712,1],[33726,0],[33754,1],[33768,0],[33782,1],[34062,0],[34076,1],[34090,0],[34104,1],[34132,0],[34146,1],[34160,0],[34174,1],[34188,0],[34202,1],[34216,0],[34244,1],[34258,0],[34272,1],[34286,0],[34300,1],[34314,0],[34328,1],[34342,0],[34356,1],[34370,0],[34398,1],[34412,0],[34510,2],[34608,0],[34664,2],[34678,0],[34706,2],[34720,0],[34748,2],[34762,0],[34776,2],[34790,0],[34804,2],[34818,0],[34832,2],[34846,0],[34860,2],[34874,0],[34888,2],[34916,0],[34930,2],[34958,0],[34972,2],[35000,0],[35014,2],[35028,0],[35042,2],[35056,0],[35070,2],[35084,0],[35098,2],[35126,0],[35154,2],[35168,0],[35182,2],[35196,0],[35224,2],[35238,0],[35266,2],[35280,0],[35308,2],[35322,0],[35476,1],[35490,0],[35518,1],[35546,0],[35560,1],[35574,0],[35588,1],[35686,0],[35700,1],[35826,0],[35840,1],[35896,0],[35910,1],[35924,0],[35938,1],[35966,0],[35994,1],[36008,0],[36022,1],[36036,0],[36050,1],[36064,0],[36092,1],[36106,0],[36148,1],[36162,0],[36288,2],[36302,0],[36330,2],[36344,0],[36358,2],[36372,0],[36386,2],[36400,0],[36414,2],[36428,0],[36442,2],[36470,0],[36484,2],[36498,0],[36512,2],[36540,0],[36554,2],[36568,0],[36582,2],[36596,0],[36610,2],[36638,0],[36652,2],[36666,0],[36680,2],[36694,0],[36708,2],[36736,0],[36750,2],[36764,0],[36778,2],[36792,0],[36806,2],[36820,0],[36834,2],[36848,0],[36876,2],[36890,0],[37030,1],[37044,0],[37058,1],[37072,0],[37086,1],[37100,0],[37114,1],[37156,0],[37170,1],[37618,0],[37632,1],[37660,0],[37688,1],[37702,0],[37842,2],[37856,0],[37870,2],[37884,0],[37898,2],[37940,0],[37954,2],[37982,0],[37996,2],[38038,0],[38052,2],[38080,0],[38094,2],[38122,0],[38136,2],[38150,0],[38164,2],[38178,0],[38192,2],[38206,0],[38234,2],[38248,0],[38276,2],[38290,0],[38360,2],[38374,0],[38612,1],[38626,0],[38710,1],[38724,0],[38766,1],[38780,0],[38808,1],[38822,0],[38836,1],[38850,0],[38864,1],[38892,0],[38906,1],[38920,0],[38934,1],[38962,0],[38976,1],[39004,0],[39018,1],[39032,0],[39046,1],[39074,0],[39088,1],[39102,0],[39130,1],[39144,0],[39158,1],[39172,0],[39200,1],[39214,0],[39256,1],[39270,0],[39382,2],[39396,0],[39424,2],[39438,0],[39452,2],[39466,0],[39480,2],[39494,0],[39508,2],[39522,0],[39536,2],[39564,0],[39578,2],[39606,0],[39620,2],[39634,0],[39648,2],[39676,0],[39690,2],[39704,0],[39718,2],[39746,0],[39760,2],[39774,0],[39788,2],[39802,0],[39816,2],[39830,0],[39858,2],[39872,0],[39886,2],[39900,0],[39928,2],[39942,0],[40152,1],[40166,0],[40180,1],[40194,0],[40208,1],[40222,0],[40236,1],[40250,0],[40264,1],[40292,0],[40306,1],[40320,0],[40334,1],[40376,0],[40390,1],[40418,0],[40432,1],[40446,0],[40460,1],[40488,0],[40502,1],[40516,0],[40544,1],[40558,0],[40572,1],[40586,0],[40600,1],[40628,0],[40642,1],[40656,0],[40684,1],[40698,0],[40712,1],[40726,0],[40740,1],[40754,0],[40782,1],[40796,0],[40880,1],[40894,0],[40950,2],[40964,0],[40992,2],[41006,0],[41020,2],[41034,0],[41048,2],[41062,0],[41076,2],[41090,0],[41104,2],[41118,0],[41132,2],[41146,0],[41160,2],[41174,0],[41188,2],[41202,0],[41216,2],[41230,0],[41244,2],[41258,0],[41272,2],[41286,0],[41328,2],[41342,0],[41384,2],[41398,0],[41566,1],[41580,0],[41608,1],[41622,0],[41664,1],[41678,0],[41706,1],[41720,0],[41748,1],[41762,0],[41776,1],[41790,0],[41818,1],[41832,0],[41846,1],[41860,0],[41888,1],[41902,0],[41916,1],[41930,0],[41958,1],[41972,0],[42000,1],[42014,0],[42042,1],[42056,0],[42084,1],[42098,0],[42350,1],[42364,0],[42546,2],[42560,0],[42588,2],[42602,0],[42630,2],[42644,0],[42658,2],[42672,0],[42686,2],[42700,0],[42714,2],[42728,0],[42742,2],[42770,0],[42784,2],[42840,0],[42854,2],[42896,0],[42910,2],[42938,0],[42952,2],[42980,0],[42994,2],[43022,0],[43036,2],[43050,0],[43064,2],[43078,0],[43106,2],[43120,0],[43218,1],[43232,0],[43246,1],[43260,0],[43274,1],[43302,0],[43316,1],[43372,0],[43386,1],[43428,0],[43442,1],[43470,0],[43484,1],[43512,0],[43526,1],[43554,0],[43568,1],[43582,0],[43610,1],[43624,0],[43638,1],[43652,0],[43708,1],[43722,0],[43792,2],[43806,0],[43834,2],[43848,0],[43862,2],[43890,0],[43904,2],[43918,0],[43932,2],[43974,0],[43988,2],[44030,0],[44044,2],[44072,0],[44086,2],[44114,0],[44128,2],[44156,0],[44170,2],[44198,0],[44212,2],[44226,0],[44240,2],[44254,0],[44268,2],[44282,0],[44310,2],[44324,0],[44352,2],[44366,0],[44422,2],[44436,0],[44464,1],[44772,0],[44786,1],[44800,0],[44814,1],[44842,0],[44856,1],[44870,0],[44884,1],[44898,0],[44912,1],[44926,0],[44940,1],[44954,0],[44968,1],[44982,0],[44996,1],[45024,0],[45038,1],[45066,0],[45080,1],[45094,0],[45108,1],[45122,0],[45136,1],[45150,0],[45164,1],[45178,0],[45192,1],[45206,0],[45220,1],[45234,0],[45248,1],[45262,0],[45276,1],[45290,0],[45318,1],[45332,0],[45360,1],[45374,0],[45402,1],[45416,0],[45486,1],[45500,0],[45598,2],[45612,0],[45654,2],[45668,0],[45696,2],[45710,0],[45724,2],[45738,0],[45766,2],[45780,0],[45794,2],[45822,0],[45836,2],[45864,0],[45878,2],[45892,0],[45906,2],[45934,0],[45948,2],[45962,0],[45976,2],[45990,0],[46004,2],[46018,0],[46032,2],[46060,0],[46074,2],[46088,0],[46102,2],[46116,0],[46144,2],[46158,0],[46172,2],[46186,0],[46214,2],[46228,0],[46256,2],[46270,0],[46312,2],[46326,0],[46466,1],[46480,0],[46508,1],[46522,0],[46536,1],[46550,0],[46564,1],[46592,0],[46606,1],[46858,0],[46872,1],[46886,0],[46900,1],[46914,0],[46928,1],[46942,0],[46956,1],[46970,0],[46984,1],[46998,0],[47012,1],[47026,0],[47040,1],[47054,0],[47068,1],[47082,0],[47110,1],[47124,0],[47138,1],[47152,0],[47194,1],[47208,0],[47264,1],[47278,0],[47460,2],[47474,0],[47544,2],[47558,0],[47600,2],[47614,0],[47656,2],[47670,0],[47712,2],[47726,0],[47754,2],[47768,0],[47810,2],[47824,0],[47852,2],[47866,0],[47894,2],[47908,0],[47922,2],[47936,0],[47964,2],[47978,0],[47992,2],[48006,0],[48034,2],[48048,0],[48062,2],[48076,0],[48090,2],[48118,0],[48132,2],[48146,0],[48160,2],[48174,0],[48202,2],[48216,0],[48244,2],[48258,0],[48300,2],[48314,0],[48370,2],[48384,0],[48440,2],[48454,0]]},{"v":2,"trail":6,"kit":0,"skis":false,"keys":[[532,2],[546,0],[574,2],[602,0],[616,2],[630,0],[644,2],[686,0],[700,2],[742,0],[756,2],[798,0],[812,2],[854,0],[868,2],[910,0],[924,2],[952,0],[966,2],[980,0],[994,2],[1008,0],[1022,2],[1036,0],[1050,2],[1064,0],[1078,2],[1092,0],[1246,1],[1260,0],[1274,1],[1344,0],[1358,1],[1386,0],[1400,1],[1498,0],[1512,1],[1568,0],[1582,1],[1610,0],[1624,1],[1638,0],[1652,1],[1680,0],[1708,1],[1722,0],[1750,1],[1764,0],[1862,2],[1876,0],[1904,2],[1918,0],[1932,2],[1960,0],[1974,2],[2002,0],[2016,2],[2058,0],[2072,2],[2142,0],[2156,2],[2198,0],[2212,2],[2240,0],[2254,2],[2282,0],[2296,2],[2310,0],[2324,2],[2338,0],[2352,2],[2366,0],[2380,2],[2394,0],[2422,2],[2436,0],[2604,1],[2618,0],[2632,1],[2646,0],[2674,1],[2688,0],[2702,1],[2730,0],[2744,1],[2758,0],[2772,1],[2800,0],[2814,1],[2828,0],[2842,1],[2856,0],[2870,1],[2884,0],[2898,1],[2912,0],[2940,1],[2954,0],[2996,1],[3010,0],[3374,2],[3388,0],[3430,2],[3444,0],[3472,2],[3486,0],[3500,2],[3528,0],[3542,2],[3570,0],[3584,2],[3612,0],[3626,2],[3640,0],[3654,2],[3682,0],[3696,2],[3710,0],[3724,2],[3752,0],[3766,2],[3780,0],[3794,2],[3808,0],[3822,2],[3836,0],[3920,1],[4144,0],[4158,1],[4172,0],[4186,1],[4214,0],[4228,1],[4242,0],[4256,1],[4270,0],[4284,1],[4312,0],[4326,1],[4340,0],[4354,1],[4382,0],[4396,1],[4410,0],[4424,1],[4438,0],[4466,1],[4480,0],[4494,1],[4508,0],[4564,1],[4578,0],[4690,2],[4704,0],[4774,2],[4788,0],[4830,2],[4844,0],[4872,2],[4886,0],[4914,2],[4928,0],[4942,2],[4956,0],[4984,2],[4998,0],[5012,2],[5026,0],[5054,2],[5068,0],[5082,2],[5096,0],[5110,2],[5124,0],[5138,2],[5152,0],[5194,2],[5208,0],[5376,1],[5390,0],[5404,1],[5418,0],[5432,1],[5446,0],[5460,1],[5488,0],[5502,1],[5544,0],[5558,1],[5600,0],[5614,1],[5670,0],[5684,1],[5726,0],[5740,1],[5768,0],[5880,2],[5964,0],[6006,1],[6020,0],[6062,1],[6076,0],[6272,2],[6286,0],[6314,2],[6328,0],[6342,2],[6622,0],[6636,2],[6650,0],[6664,2],[6692,0],[6706,2],[6720,0],[6734,2],[6748,0],[6762,2],[6776,0],[6790,2],[6804,0],[6818,2],[6832,0],[6846,2],[6860,0],[6874,2],[6888,0],[6930,2],[6944,0],[6986,2],[7000,0],[7126,1],[7140,0],[7154,1],[7168,0],[7182,1],[7196,0],[7210,1],[7238,0],[7252,1],[7294,0],[7308,1],[7378,0],[7392,1],[7490,0],[7504,1],[7574,0],[7588,1],[7616,0],[7630,1],[7644,0],[7658,1],[7672,0],[7686,1],[7700,0],[7728,1],[7742,0],[7868,2],[7882,0],[7896,2],[7910,0],[7924,2],[7952,0],[7966,2],[7980,0],[7994,2],[8036,0],[8050,2],[8064,0],[8078,2],[8106,0],[8120,2],[8134,0],[8148,2],[8162,0],[8190,2],[8204,0],[8218,2],[8232,0],[8260,2],[8274,0],[8330,2],[8344,0],[8526,1],[8540,0],[8554,1],[8568,0],[8582,1],[8596,0],[8610,1],[8624,0],[8638,1],[8652,0],[8666,1],[8694,0],[8708,1],[8736,0],[8750,1],[8792,0],[8806,1],[8876,0],[8890,1],[8960,0],[8974,1],[9030,0],[9044,1],[9086,0],[9100,1],[9128,0],[9142,1],[9170,0],[9198,1],[9212,0],[9226,1],[9240,0],[9366,2],[9380,0],[9408,2],[9422,0],[9436,2],[9450,0],[9464,2],[9478,0],[9492,2],[9520,0],[9534,2],[9562,0],[9576,2],[9604,0],[9618,2],[9646,0],[9660,2],[9674,0],[9688,2],[9702,0],[9716,2],[9730,0],[9744,2],[9758,0],[9786,2],[9800,0],[9968,1],[9982,0],[10010,1],[10024,0],[10038,1],[10066,0],[10080,1],[10094,0],[10108,1],[10136,0],[10150,1],[10164,0],[10178,1],[10192,0],[10206,1],[10220,0],[10234,1],[10262,0],[10276,1],[10290,0],[10304,1],[10318,0],[10332,1],[10346,0],[10360,1],[10388,0],[10402,1],[10416,0],[10430,1],[10458,0],[10472,1],[10486,0],[10500,1],[10514,0],[10528,1],[10556,0],[10570,1],[10598,0],[10612,1],[10626,0],[10640,1],[10654,0],[10668,1],[10682,0],[10696,1],[10710,0],[10738,1],[10752,0],[10892,2],[10906,0],[10920,2],[10934,0],[10948,2],[10976,0],[10990,2],[11032,0],[11046,2],[11088,0],[11102,2],[11144,0],[11158,2],[11200,0],[11214,2],[11242,0],[11256,2],[11284,0],[11298,2],[11326,0],[11340,2],[11354,0],[11368,2],[11382,0],[11396,2],[11410,0],[11438,2],[11452,0],[11480,2],[11494,0],[11606,1],[11620,0],[11634,1],[11648,0],[11662,1],[11676,0],[11690,1],[11704,0],[11718,1],[11746,0],[11760,1],[11802,0],[11816,1],[11872,0],[11886,1],[11914,0],[11928,1],[11956,0],[11970,1],[11998,0],[12012,1],[12040,0],[12054,1],[12068,0],[12082,1],[12096,0],[12110,1],[12124,0],[12166,1],[12180,0],[12250,2],[12264,0],[12292,2],[12320,0],[12334,2],[12376,0],[12390,2],[12446,0],[12460,2],[12530,0],[12544,2],[12600,0],[12614,2],[12642,0],[12656,2],[12684,0],[12698,2],[12726,0],[12740,2],[12768,0],[12782,2],[12796,0],[12810,2],[12838,0],[12852,2],[12866,0],[12880,2],[12894,0],[12922,2],[12936,0],[12964,2],[12978,0],[13020,2],[13034,0],[13160,1],[13174,0],[13188,1],[13202,0],[13216,1],[13230,0],[13244,1],[13258,0],[13272,1],[13286,0],[13314,1],[13482,0],[13496,1],[13524,0],[13538,1],[13552,0],[13566,1],[13580,0],[13594,1],[13608,0],[13622,1],[13650,0],[13664,1],[13678,0],[13692,1],[13720,0],[13734,1],[13748,0],[13762,1],[13776,0],[13790,1],[13804,0],[13818,1],[13832,0],[13860,1],[13874,0],[13902,1],[13916,0],[13972,1],[13986,0],[14098,2],[14112,0],[14126,2],[14140,0],[14154,2],[14168,0],[14182,2],[14210,0],[14224,2],[14266,0],[14280,2],[14322,0],[14336,2],[14378,0],[14392,2],[14406,0],[14420,2],[14434,0],[14448,2],[14462,0],[14490,2],[14504,0],[14546,2],[14560,0],[14714,1],[14728,0],[14756,1],[14770,0],[14798,1],[14812,0],[14840,1],[14854,0],[14868,1],[14882,0],[14896,1],[14924,0],[14938,1],[14980,0],[14994,1],[15050,0],[15064,1],[15106,0],[15120,1],[15148,0],[15162,1],[15176,0],[15190,1],[15204,0],[15218,1],[15232,0],[15246,1],[15260,0],[15288,1],[15302,0],[15428,2],[15442,0],[15456,2],[15470,0],[15484,2],[15498,0],[15512,2],[15554,0],[15568,2],[15610,0],[15624,2],[15666,0],[15680,2],[15708,0],[15722,2],[15750,0],[15764,2],[15792,0],[15806,2],[15820,0],[15834,2],[15848,0],[15862,2],[15876,0],[15904,2],[15918,0],[15932,2],[15946,0],[16128,1],[16142,0],[16156,1],[16184,0],[16198,1],[16212,0],[16226,1],[16254,0],[16268,1],[16296,0],[16310,1],[16352,0],[16366,1],[16394,0],[16408,1],[16436,0],[16450,1],[16464,0],[16478,1],[16492,0],[16506,1],[16520,0],[16534,1],[16548,0],[16562,1],[16576,0],[16604,1],[16618,0],[16730,2],[16954,0],[16968,2],[16982,0],[16996,2],[17010,0],[17024,2],[17052,0],[17066,2],[17080,0],[17094,2],[17122,0],[17136,2],[17164,0],[17178,2],[17192,0],[17206,2],[17220,0],[17234,2],[17262,0],[17276,2],[17290,0],[17304,2],[17318,0],[17346,2],[17360,0],[17374,2],[17388,0],[17402,2],[17416,0],[17458,2],[17472,0],[17528,2],[17542,0],[17654,1],[17668,0],[17710,1],[17724,0],[17738,1],[17752,0],[17766,1],[17780,0],[17794,1],[17808,0],[17822,1],[17836,0],[17850,1],[17864,0],[17878,1],[17906,0],[17920,1],[17948,0],[17962,1],[17990,0],[18004,1],[18032,0],[18046,1],[18060,0],[18074,1],[18102,0],[18116,1],[18130,0],[18144,1],[18158,0],[18172,1],[18186,0],[18214,1],[18228,0],[18242,1],[18256,0],[18270,1],[18284,0],[18312,1],[18326,0],[18354,1],[18368,0],[18508,2],[18522,0],[18536,2],[18550,0],[18564,2],[18634,0],[18648,2],[18760,0],[18774,2],[18844,0],[18858,2],[18886,0],[18900,2],[18928,0],[18942,2],[18956,0],[18970,2],[18984,0],[18998,2],[19012,0],[19040,2],[19054,0],[19096,2],[19110,0],[19264,1],[19278,0],[19320,1],[19334,0],[19362,1],[19376,0],[19404,1],[19418,0],[19446,1],[19460,0],[19474,1],[19488,0],[19502,1],[19516,0],[19544,1],[19558,0],[19572,1],[19586,0],[19600,1],[19614,0],[19726,2],[19768,0],[20034,2],[20048,0],[20076,2],[20090,0],[20118,2],[20132,0],[20146,2],[20160,0],[20174,2],[20188,0],[20202,2],[20216,0],[20230,2],[20244,0],[20258,2],[20286,0],[20300,2],[20314,0],[20328,2],[20342,0],[20356,2],[20370,0],[20384,2],[20398,0],[20412,2],[20426,0],[20440,2],[20454,0],[20468,2],[20482,0],[20496,2],[20510,0],[20650,1],[20664,0],[20678,1],[20692,0],[20706,1],[20720,0],[20734,1],[20762,0],[20776,1],[20818,0],[20832,1],[20860,0],[20874,1],[20916,0],[20930,1],[20958,0],[20972,1],[21000,0],[21014,1],[21042,0],[21056,1],[21070,0],[21084,1],[21112,0],[21126,1],[21140,0],[21154,1],[21168,0],[21182,1],[21196,0],[21224,1],[21238,0],[21252,1],[21266,0],[21280,1],[21294,0],[21308,1],[21322,0],[21336,1],[21350,0],[21392,1],[21406,0],[21574,2],[21588,0],[21602,2],[21616,0],[21630,2],[21644,0],[21658,2],[21686,0],[21700,2],[21714,0],[21742,2],[21756,0],[21770,2],[21798,0],[21812,2],[21840,0],[21854,2],[21882,0],[21896,2],[21924,0],[21938,2],[21966,0],[21980,2],[21994,0],[22008,2],[22036,0],[22050,2],[22064,0],[22092,2],[22106,0],[22120,2],[22134,0],[22162,2],[22176,0],[22218,2],[22232,0],[22358,1],[22372,0],[22400,1],[22414,0],[22428,1],[22442,0],[22456,1],[22470,0],[22484,1],[22498,0],[22512,1],[22540,0],[22554,1],[22582,0],[22596,1],[22624,0],[22638,1],[22652,0],[22708,1],[22736,0],[22750,1],[22764,0],[22778,1],[22792,0],[22806,1],[22820,0],[22848,1],[22862,0],[22876,1],[22890,0],[22918,1],[22932,0],[22960,1],[22974,0],[23030,1],[23044,0],[23142,2],[23156,0],[23184,2],[23198,0],[23212,2],[23226,0],[23240,2],[23254,0],[23268,2],[23296,0],[23310,2],[23338,0],[23352,2],[23380,0],[23394,2],[23422,0],[23436,2],[23464,0],[23478,2],[23520,0],[23534,2],[23562,0],[23576,2],[23590,0],[23604,2],[23632,0],[23646,2],[23660,0],[23674,2],[23688,0],[23702,2],[23716,0],[23744,2],[23758,0],[23898,1],[23912,0],[23926,1],[23940,0],[23954,1],[23996,0],[24010,1],[24122,0],[24136,1],[24248,0],[24262,1],[24304,0],[24318,1],[24360,0],[24374,1],[24416,0],[24430,1],[24458,0],[24472,1],[24500,0],[24514,1],[24528,0],[24542,1],[24556,0],[24570,1],[24584,0],[24710,2],[24724,0],[24738,2],[24752,0],[24766,2],[24794,0],[24808,2],[24836,0],[24850,2],[24892,0],[24906,2],[24976,0],[24990,2],[25046,0],[25060,2],[25102,0],[25116,2],[25144,0],[25158,2],[25172,0],[25186,2],[25200,0],[25214,2],[25228,0],[25256,2],[25270,0],[25354,1],[25382,0],[25396,1],[25914,0],[25928,1],[25942,0],[25956,1],[25970,0],[26012,1],[26026,0],[26236,2],[26250,0],[26292,2],[26306,0],[26348,2],[26362,0],[26404,2],[26418,0],[26460,2],[26474,0],[26572,2],[26586,0],[26684,2],[26698,0],[26782,2],[26796,0],[26852,2],[26866,0],[26908,2],[26922,0],[27034,1],[27048,0],[27076,1],[27090,0],[27104,1],[27132,0],[27146,1],[27188,0],[27202,1],[27356,0],[27370,1],[27468,0],[27482,1],[27524,0],[27538,1],[27552,0],[27566,1],[27580,0],[27594,1],[27608,0],[27776,2],[27790,0],[27804,2],[27818,0],[27832,2],[27860,0],[27874,2],[27902,0],[27916,2],[27944,0],[27958,2],[28000,0],[28014,2],[28042,0],[28056,2],[28084,0],[28098,2],[28112,0],[28126,2],[28154,0],[28168,2],[28182,0],[28196,2],[28210,0],[28238,2],[28252,0],[28266,2],[28280,0],[28322,2],[28336,0],[28420,1],[28434,0],[28462,1],[28476,0],[28490,1],[28504,0],[28518,1],[28532,0],[28546,1],[28560,0],[28574,1],[28602,0],[28616,1],[28644,0],[28658,1],[28686,0],[28700,1],[28728,0],[28742,1],[28770,0],[28784,1],[28812,0],[28826,1],[28840,0],[28854,1],[28882,0],[28896,1],[28924,0],[28938,1],[28952,0],[28966,1],[28980,0],[28994,1],[29008,0],[29022,1],[29036,0],[29050,1],[29064,0],[29092,1],[29106,0],[29134,1],[29148,0],[29218,1],[29232,0],[29302,2],[29316,0],[29344,2],[29358,0],[29372,2],[29400,0],[29414,2],[29456,0],[29470,2],[29512,0],[29526,2],[29582,0],[29596,2],[29638,0],[29652,2],[29680,0],[29694,2],[29722,0],[29736,2],[29750,0],[29764,2],[29792,0],[29806,2],[29820,0],[29848,2],[29862,0],[29876,2],[29890,0],[29918,2],[29932,0],[29946,2],[29960,0],[29988,2],[30002,0],[30044,2],[30058,0],[30114,2],[30128,0],[30268,1],[30282,0],[30310,1],[30324,0],[30338,1],[30352,0],[30366,1],[30394,0],[30408,1],[30422,0],[30436,1],[30450,0],[30464,1],[30478,0],[30506,1],[30520,0],[30548,1],[30562,0],[30688,2],[30702,0],[30730,2],[30744,0],[30758,2],[30772,0],[30786,2],[30800,0],[30814,2],[30842,0],[30856,2],[30870,0],[30884,2],[31066,0],[31080,2],[31094,0],[31122,2],[31136,0],[31150,2],[31164,0],[31192,2],[31206,0],[31374,1],[31388,0],[31402,1],[31416,0],[31430,1],[31444,0],[31458,1],[31486,0],[31500,1],[31542,0],[31556,1],[31584,0],[31598,1],[31640,0],[31654,1],[31668,0],[31682,1],[31696,0],[31710,1],[31724,0],[31738,1],[31752,0],[31766,1],[31780,0],[31794,1],[31808,0],[31822,1],[31836,0],[31864,1],[31878,0],[31892,1],[31906,0],[31948,1],[31962,0],[32046,2],[32060,0],[32074,2],[32102,0],[32116,2],[32144,0],[32158,2],[32214,0],[32228,2],[32270,0],[32284,2],[32326,0],[32340,2],[32354,0],[32368,2],[32382,0],[32396,2],[32410,0],[32424,2],[32438,0],[32452,2],[32466,0],[32480,2],[32494,0],[32550,2],[32564,0],[32662,1],[32676,0],[32704,1],[32718,0],[32746,1],[32760,0],[32774,1],[33082,0],[33096,1],[33124,0],[33138,1],[33152,0],[33166,1],[33180,0],[33194,1],[33208,0],[33222,1],[33236,0],[33250,1],[33264,0],[33278,1],[33292,0],[33306,1],[33320,0],[33334,1],[33348,0],[33376,1],[33390,0],[33502,2],[33586,0],[33642,2],[33656,0],[33684,2],[33698,0],[33726,2],[33740,0],[33754,2],[33768,0],[33782,2],[33810,0],[33824,2],[33838,0],[33852,2],[33880,0],[33894,2],[33922,0],[33936,2],[33964,0],[33978,2],[34006,0],[34020,2],[34034,0],[34048,2],[34062,0],[34076,2],[34104,0],[34118,2],[34132,0],[34160,2],[34174,0],[34188,2],[34202,0],[34230,2],[34244,0],[34272,2],[34286,0],[34342,2],[34356,0],[34426,1],[34440,0],[34468,1],[34482,0],[34496,1],[34510,0],[34524,1],[34552,0],[34566,1],[34762,0],[34776,1],[34874,0],[34888,1],[34916,0],[34930,1],[34944,0],[34958,1],[34972,0],[34986,1],[35000,0],[35014,1],[35028,0],[35042,1],[35056,0],[35084,1],[35098,0],[35154,1],[35168,0],[35252,2],[35266,0],[35294,2],[35308,0],[35336,2],[35350,0],[35364,2],[35378,0],[35392,2],[35420,0],[35434,2],[35462,0],[35476,2],[35490,0],[35504,2],[35532,0],[35546,2],[35560,0],[35574,2],[35602,0],[35616,2],[35644,0],[35658,2],[35672,0],[35686,2],[35714,0],[35728,2],[35742,0],[35756,2],[35770,0],[35784,2],[35798,0],[35812,2],[35826,0],[35840,2],[35854,0],[35882,2],[35896,0],[35994,1],[36008,0],[36036,1],[36050,0],[36064,1],[36092,0],[36106,1],[36162,0],[36176,1],[36680,0],[36708,1],[36722,0],[36806,2],[36820,0],[36848,2],[36876,0],[36890,2],[36932,0],[36946,2],[36988,0],[37002,2],[37044,0],[37058,2],[37086,0],[37100,2],[37128,0],[37142,2],[37156,0],[37170,2],[37184,0],[37198,2],[37212,0],[37240,2],[37254,0],[37282,2],[37296,0],[37702,1],[37716,0],[37758,1],[37772,0],[37786,1],[37800,0],[37828,1],[37856,0],[37870,1],[37898,0],[37912,1],[37940,0],[37954,1],[37982,0],[37996,1],[38024,0],[38038,1],[38052,0],[38066,1],[38080,0],[38094,1],[38108,0],[38122,1],[38136,0],[38150,1],[38164,0],[38192,1],[38206,0],[38234,1],[38248,0],[38388,2],[38402,0],[38430,2],[38444,0],[38458,2],[38472,0],[38486,2],[38514,0],[38528,2],[38556,0],[38570,2],[38598,0],[38612,2],[38640,0],[38654,2],[38682,0],[38696,2],[38710,0],[38724,2],[38752,0],[38766,2],[38780,0],[38794,2],[38808,0],[38822,2],[38836,0],[38850,2],[38864,0],[38892,2],[38906,0],[38934,2],[38948,0],[39144,1],[39158,0],[39172,1],[39186,0],[39200,1],[39214,0],[39228,1],[39256,0],[39270,1],[39284,0],[39298,1],[39340,0],[39354,1],[39382,0],[39396,1],[39424,0],[39438,1],[39466,0],[39480,1],[39494,0],[39508,1],[39522,0],[39536,1],[39550,0],[39592,1],[39606,0],[39704,2],[39718,0],[39732,2],[39746,0],[39760,2],[39774,0],[39788,2],[39802,0],[39816,2],[39858,0],[39872,2],[39900,0],[39914,2],[39956,0],[39970,2],[39998,0],[40012,2],[40026,0],[40040,2],[40054,0],[40068,2],[40096,0],[40110,2],[40124,0],[40138,2],[40152,0],[40166,2],[40180,0],[40194,2],[40208,0],[40222,2],[40236,0],[40250,2],[40264,0],[40292,2],[40306,0],[40320,2],[40334,0],[40376,2],[40390,0],[40558,1],[40572,0],[40628,1],[40642,0],[40670,1],[40852,0],[40894,1],[40908,0],[40922,1],[40936,0],[40964,1],[40978,0],[40992,1],[41006,0],[41034,1],[41048,0],[41062,1],[41076,0],[41104,1],[41118,0],[41146,1],[41160,0],[41188,1],[41202,0],[41244,1],[41258,0],[41440,2],[41454,0],[41468,2],[41482,0],[41496,2],[41510,0],[41524,2],[41538,0],[41552,2],[41566,0],[41580,2],[41594,0],[41608,2],[41622,0],[41650,2],[41664,0],[41720,2],[41734,0],[41832,1],[41846,0],[41902,1],[41916,0],[41972,1],[41986,0],[42000,1],[42014,0],[42028,1],[42070,0],[42084,1],[42168,0],[42182,1],[42238,0],[42252,1],[42280,0],[42294,1],[42322,0],[42336,1],[42350,0],[42364,1],[42378,0],[42406,1],[42420,0],[42574,2],[42602,0],[42616,2],[42630,0],[42644,2],[42686,0],[42700,2],[42756,0],[42770,2],[42812,0],[42826,2],[42868,0],[42882,2],[42910,0],[42924,2],[42938,0],[42952,2],[42980,0],[42994,2],[43008,0],[43022,2],[43036,0],[43064,2],[43078,0],[43106,2],[43120,0],[43176,2],[43190,0],[43232,1],[43512,0],[43526,1],[43540,0],[43554,1],[43582,0],[43596,1],[43610,0],[43624,1],[43638,0],[43652,1],[43666,0],[43680,1],[43708,0],[43722,1],[43750,0],[43764,1],[43792,0],[43806,1],[43820,0],[43834,1],[43862,0],[43876,1],[43890,0],[43904,1],[43918,0],[43932,1],[43946,0],[43960,1],[43974,0],[43988,1],[44002,0],[44016,1],[44030,0],[44058,1],[44072,0],[44100,1],[44114,0],[44142,1],[44156,0],[44212,1],[44226,0],[44338,2],[44352,0],[44394,2],[44408,0],[44422,2],[44436,0],[44464,2],[44478,0],[44492,2],[44506,0],[44520,2],[44548,0],[44562,2],[44590,0],[44604,2],[44632,0],[44646,2],[44660,0],[44674,2],[44702,0],[44716,2],[44730,0],[44744,2],[44772,0],[44786,2],[44800,0],[44814,2],[44828,0],[44842,2],[44856,0],[44870,2],[44884,0],[44898,2],[44912,0],[44940,2],[44954,0],[44982,2],[44996,0],[45024,2],[45038,0],[45206,1],[45220,0],[45248,1],[45262,0],[45276,1],[45304,0],[45318,1],[45584,0],[45598,1],[45612,0],[45626,1],[45640,0],[45654,1],[45668,0],[45682,1],[45696,0],[45710,1],[45724,0],[45738,1],[45766,0],[45780,1],[45794,0],[45808,1],[45822,0],[45850,1],[45864,0],[45878,1],[45892,0],[45934,1],[45948,0],[46004,1],[46018,0],[46186,2],[46200,0],[46270,2],[46284,0],[46326,2],[46340,0],[46368,2],[46382,0],[46424,2],[46438,0],[46466,2],[46480,0],[46522,2],[46536,0],[46564,2],[46578,0],[46592,2],[46606,0],[46634,2],[46648,0],[46662,2],[46676,0],[46704,2],[46718,0],[46732,2],[46746,0],[46774,2],[46802,0],[46816,2],[46844,0],[46858,2],[46872,0],[46886,2],[46900,0],[46928,2],[46942,0],[46970,2],[46984,0],[47012,2],[47026,0],[47068,2],[47082,0],[47138,2],[47152,0],[47222,2],[47236,0]]}]][trailNo][i]}]))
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
function photo(url){let t=loader.load(url);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const panorama=photo('snow.2e1e1cd623ee.jpg'),timber=photo('snow.9debaa5db842.jpg')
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
function dog(skis=false,delivery=false,style=skis?7:0){
 let anchor=group(scene),spin=group(anchor),feet=group(spin),hips=group(spin),torso=group(hips),head=group(torso,0,.574,-.022)
 const skiLegs=skis?skiPair(feet,spin):null
 if(!skis)board(feet)
 const animal=Math.floor(style/6),rabbit=animal===1,bear=animal===2,fox=animal===3
 const [name,jc,pc,trim,cap]=suits[style%6]
 const jacket=fabric(jc),pants=fabric(pc),sleeves=fabric(style%6<2?jc:trim)
 ball(hips,pants,0,.007,.02,.219,.161,.172)
 mesh(torso,loft([[-.077,.02,.02],[-.06,.239,.18],[-.027,.26,.20],[.005,.244,.178],[.04,.26,.196],[.086,.246,.19],[.125,.221,.164],[.17,.237,.185],[.245,.235,.185],[.35,.267,.187],[.419,.286,.16],[.484,.186,.125],[.49,.01,.01]],32,.024),jacket)
 ball(torso,trim,0,.453,.087,.288,.137,.171)
 for(let i=0;i<3;i++)ball(torso,brass,0,.467+i*.034,-.036,.209-i*.01,.058,.172)
 const pack=group(torso,0,.246,.194)
 for(let side of [-1,1]){
    bar(torso,leather,V(side*.175,.486,.109),V(side*.185,.374,-.144),.039)
    bar(torso,leather,V(side*.185,.374,-.144),V(side*.224,.079,.071),.03)
    box(torso,brass,side*.21,.264,-.094,.073,.041,.045)
 }
 mesh(pack,loft([[-.215,.005,.005],[-.204,.195,.098],[-.169,.221,.117],[.113,.214,.121],[.148,.196,.1],[.15,0,0]]),bag)
 box(pack,leather,0,.055,.106,.388,.13,.044)
 for(let side of [-1,1]){
    box(pack,0x522719,side*.129,-.03,.127,.039,.302,.019)
    box(pack,brass,side*.129,.01,.142,.063,.046,.014)
    box(pack,leather,side*.129,.01,.15,.043,.022,.009)
    if(!delivery)continue
    cyl(pack,0xcc8447,side*.095,.175,.009,.076,.163,.056)
    cyl(pack,cream,side*.095,.258,.009,.081,.025)
    cyl(pack,cream,side*.095,.277,.009,.071,.018)
 }
 box(pack,leather,0,-.119,.13,.145,.082,.016)
 box(pack,brass,0,-.119,.145,.068,.012,.01)
 const load=delivery?basket(pack):null
 // Muzzle, goggles, hard shell and flexible ears
 ball(head,fox?0xe7692a:bear?0x9f582c:cream,0,.068,-.039,.203,.208,.205)
 ball(head,cream,0,.004,-.194,.139,.104,rabbit?.108:bear?.13:.17)
 ball(head,rabbit?0xff8374:rubber,0,.043,rabbit?-.29:bear?-.31:-.34,rabbit?.038:.072,rabbit?.027:.052,.045)
 ball(head,0x3e2928,0,-.042,-.232,.124,.031,.092)
 ball(head,cream,0,-.06,-.215,.126,.038,.11)
 ball(head,cap,0,.183,.006,.256,.21,.26)
 ball(head,jc,0,.194,.006,.086,.214,.266)
 ball(head,rubber,0,.123,.002,.26,.067,.273)
 ball(head,rubber,0,.117,-.172,.239,.107,.123)

 ball(head,visor,0,.114,-.185,.23,.091,.121)
 
 for(let j=-1;j<=1;j+=2){
    const part=group(pack,j*.178,.024,.122)
    for(let i=0;i<12;i++)box(part,0xe09c54,0,.104-i*.024,0,.004,.012,.005)
    bar(torso,trim,V(j*.205,.016,-.078),V(j*.118,.056,-.154),.009)
    cyl(head,brass,j*.19,.248,-.085,.013,.038)
 }
 for(let n=0;n<3;n++)box(pack,cream,-.018+n*.018,-.111,.157,.009,.035,.006).rotation.z=-.34
 const ears=[],limbs=[]
 for(let k of [-1,1]){
    ball(head,rubber,k*.219,.048,.012,.056,.105,.097)
    ball(head,brass,k*.266,.11,.032,.012,.028,.028)
    let e=group(head,k*.153,.092,.159);ears.push(e)
    let flap=mesh(e,loft([[0,.043,.035],[.134,.055,.03],[.267,.09,.045],[.389,.085,.045],[.46,.039,.026],[.492,.003,.003]],18,.039),fur)
    if(bear||fox){
       flap.visible=false
       e.position.set(k*.176,.327,.047)
       if(bear){
          ball(e,0x753518,0,.033,0,.092,.091,.056)
          ball(e,0xe5a288,0,.038,-.034,.065,.062,.027)
       }else{
          mesh(e,loft([[-.04,.096,.068],[.027,.099,.061],[.13,.061,.04],[.185,.024,.022],[.201,.006,.007]],12),0xd84417)
          ball(e,0x361e26,0,.172,0,.033,.043,.029)
          ball(e,cream,0,.05,-.047,.055,.091,.017)
       }
    }else if(rabbit){
       flap.material=mat(cream)
       e.position.set(k*.118,.316,.084)
       ball(e,0xf8a4a1,0,.258,-.026,.048,.169,.023)
    }else flap.rotation.x=PI/2
    let mitt=group(spin)
    ball(mitt,brass,0,0,0,.072,.087,.063)
    ball(mitt,leather,0,-.037,-.033,.068,.054,.037)
    ball(mitt,brass,-k*.053,.015,-.028,.035,.054,.036)
    function segment(m,r){
       return mesh(spin,loft([[-.58,0,0],[-.54,r*.8,r*.8],[-.41,r*1.04,r],[-.29,r*.97,r],[-.23,r*1.05,r],[-.15,r*.96,r*.89],[.08,r*1.07,r],[.27,r*.99,r],[.38,r*.98,r],[.49,r*.8,r*.8],[.56,0,0]],18,.035),m)
    }
    limbs.push({k,mitt,thigh:segment(pants,.134),shin:segment(pants,.115),arm:segment(jacket,.105),sleeve:segment(sleeves,.087),
       knee:ball(spin,pants,0,0,0,.123,.121,.123),elbow:ball(spin,jacket,0,0,0,.091,.093,.091),
       cuff:cyl(spin,trim,0,0,0,.084,.064),band:cyl(spin,brass,0,0,0,.09,.017)})
 }
 function ik(a,b,pole,len){
    let axis=b.clone().sub(a),l=axis.length();axis.normalize()
    pole.addScaledVector(axis,-axis.dot(pole)).normalize()
    return a.clone().lerp(b,.5).addScaledVector(pole,sqrt(Math.max(.002,len*len-l*l*.25)))
 }
 function pose(p,time,opening){
    let wall=smooth(.34,1.01,abs(p.roll))
    let move=opening?.66:1,flight=smooth(0,.15,p.air),grab=p.grab
    const rail=p.rail?sin(abs(p.slide)):0,f=sin(abs(p.flip)*.5)
    // The replay and remote rider receive the same pose and blend weight.
    const stunt=p.poseId>=3?p.poseId:0,styleMix=stunt?p.poseLevel:0
    const cant=styleMix*([0,0,0,.09,-.22,.24,-.54,.12,-.23,.64][stunt]||0)
    let fall=sin(PI*p.stun/1.18),turn=p.lean,hand=p.hand
    const crouch=clamp(.17+p.crouch*.47+.45*abs(hand)+p.knee*.76+flight*.29+grab*.26+.28*f+.47*rail+.39*wall,.05,1)
    let tilt=-turn*.62*(1-flight)*(1-rail)*(1-smooth(.24,.78,abs(p.roll))),sign=cos(p.stance)
    let lift=0
    let surfaceTilt=p.roll, surfacePitch=p.pitch
    if(!p.rail&&!p.air){
       // Local tangent plane: Y normal proportional to (-dh/dx, 1, dh/ds).
       surfaceTilt=mix(p.roll,Math.atan(gx(p.s,p.x)),.83)
       surfacePitch=mix(p.pitch,Math.atan(gs(p.s,p.x)*cos(surfaceTilt)),.78)
    }
    anchor.rotation.set(surfacePitch,0,surfaceTilt,'ZXY')
    spin.rotation.set(p.flip,p.heading+p.stance+p.rotation+p.slide,fall*1.39*p.slam+cant,'XYZ')
    spin.position.set(.74*sin(cant),.86*(1-cos(p.flip))+.74*(1-cos(cant)),.86*sin(p.flip))
    feet.rotation.set(grab*.22,0,tilt*sign+grab*.38)
    if(skis){
       feet.rotation.set(0,0,0)
       skiLegs.place(p,tilt,flight)
    }
    if(!p.rail&&!p.air){
       // Support the running edges on the curved surface, even in a cross-slope carve.
       const q=anchor.quaternion.clone().multiply(spin.quaternion).multiply(feet.quaternion)
       const point=V()
       for(let z of [-.74,-.32,0,.32,.74])for(let x of (skis?[-.24,.24]:[-.143,.143])){
          point.set(x,.004+1.86*Math.max(0,abs(z)-.678)**2,z).applyQuaternion(q)
          lift=Math.max(lift,snow(p.s-point.z,p.x+point.x)-point.y-p.y)
       }
    }
    anchor.position.set(p.x,p.y+.009+Math.min(lift,.44),-p.s)
    if(stunt&&!skis){
       feet.rotation.x+=styleMix*(stunt===4?-.63:stunt===3?.3:stunt===8?-.34:.08)
       feet.rotation.y+=styleMix*(stunt===6?.59:stunt===5?-.37:0)
    }
    const weight=((turn*.28+hand*.34)*(1-wall)+.22*p.roll*wall)*(1-flight)*(1-rail)*sign
    hips.position.set(weight-.067-.088*crouch+grab*.096,.94-.36*crouch-.156*abs(hand)-.26*fall+.012*sin(time*6)*move,-.078*sign+.083*p.balance)
    torso.rotation.set(-.23-.61*crouch-.26*grab+.17*wall,-1.04+.11*turn-1.02*rail+.095*sin(time*2.8)*move,
       -weight*.39+.21*p.balance+.1*flight,'YXZ')
    head.rotation.set(.21+.48*crouch,opening?-.07:.59-.32*turn-1.17*rail+.11*sin(time*2),weight*.27)
    if(skis){
       hips.position.set(weight*1.23,.916-.34*crouch-.28*fall+.017*sin(time*6),.043+.155*crouch)
       torso.rotation.set(-.24-.66*crouch,.18*turn-.71*p.slide,-weight*.53+.1*p.balance,'YXZ')
       head.rotation.set(.19+.57*crouch,-.31*turn-.29*p.slide,weight*.36)
    }
    if(p.poseId===2){torso.rotation.y+=p.poseLevel*.75;head.rotation.y-=p.poseLevel*.52}
    if(stunt){
       torso.rotation.x+=styleMix*([0,0,0,-.28,.21,.16,-.14,-.37,.49,.08][stunt]||0)
       torso.rotation.y+=styleMix*([0,0,0,.43,-.49,-.66,.72,.19,-.19,-.73][stunt]||0)
       head.rotation.y-=.5*styleMix*(stunt===5||stunt===9?-1:1)
       hips.position.y+=styleMix*(stunt===3?.09:stunt===7?-.08:0)
    }
    head.position.z=-.035-.068*rail
    torso.rotateOnWorldAxis(V(0,0,1),-.54*p.roll*wall*sign)
    head.rotateOnWorldAxis(V(0,0,1),-.19*p.roll*wall*sign)
    pack.rotation.x=-.07-.15*p.knee+.043*sin(time*9)
    if(load)load(p)
    for(let [i,e] of ears.entries()){
       e.rotation.set(.33-.027*p.v*move+.121*sin(time*12+i)-p.knee*.6-.53*rail,(i?1:-1)*.37+turn*.4-.53*rail+.08*sin(time*7),0,'YXZ')
       if(fox||bear)e.rotation.set(.12+.05*sin(time*11+i),0,(i?-.26:.26)+turn*.12);else if(rabbit)e.rotation.set(.34+.012*p.v+.076*sin(time*11+i)-.2*p.knee,0,(i?-.22:.22)+turn*.22)
    }
    torso.updateMatrix();feet.updateMatrix()
    for(let l of limbs){
       const k=l.k
       const hip=hips.position.clone().add(skis?V(k*.125,0,0):V(0,0,k*.146))
       const ankle=skis?skiLegs.ankle(k):V(-.031,.242,k*.319).applyMatrix4(feet.matrix)
       let knee=ik(hip,ankle,skis?V(turn*.55,0,-1):V(1,0,k*.3),.389)
       l.knee.position.copy(knee)
       connect(l.thigh,hip,knee);connect(l.shin,knee,ankle)
       let shoulder=V(k*.224,.39,0).applyMatrix4(torso.matrix).add(hips.position)
       let reach=rail*.265+flight*.18+.13*abs(turn)+.25*wall,wave=.05*sin(time*5+k)+.14*p.knee
       let wrist=shoulder.clone().add(V(.105-turn*.11+wave,-.407+reach*1.32+wave-k*p.balance*.23-k*rail*.104,k*(.393+reach)))
       if(!skis&&p.poseId===1&&p.poseLevel){
          const wide=V(.24,.15,k*.59)
          wrist.lerp(shoulder.clone().add(wide),p.poseLevel)
       }
       if(skis){
          wrist=shoulder.clone().add(V(k*(.216+.18*flight+.14*abs(turn)+.16*rail),wave-.326+reach,-.335+.28*flight+p.push*sin(time*9)*.38+k*.22*rail))
          if(p.poseId===1)wrist.lerp(shoulder.clone().add(V(k*.64,.12,-.08)),p.poseLevel)
          if(p.poseId===2&&k===-1)wrist.lerp(shoulder.clone().add(V(-.4,.42,.23)),p.poseLevel)
          if(k===1)wrist.lerp(ankle,grab)

       }else if(k===(p.frontGrab?-1:1))wrist.lerp(V(.152,.061,.14*k).applyMatrix4(feet.matrix),grab)
       if(!skis&&p.poseId===2&&k!==(p.frontGrab?-1:1))wrist.lerp(shoulder.clone().add(V(-.36,.44,k*.31)),p.poseLevel)
       if(stunt){
          // Reach towards a binding or extend a free arm along the line of flight.
          const longArm=skis?V(k*.56,.22,-.22):V(.12,.23,k*.56)
          const target=stunt===3?V(.19*k,k<0?.31:-.24,k*.53):
             stunt===4?V(-.22,.46,-.35):stunt===5?longArm:
             stunt===6?V(.38,.48,.16):stunt===7?V(k*.22,-.21,-.26):
             stunt===8?V(k*.29,.38,.38):V(k*.38,k*.4,-.29)
          if(k===1&&(stunt===4||stunt===6)){
             wrist.lerp(skis?ankle:V(.14,.06,stunt===4?.48:.07).applyMatrix4(feet.matrix),styleMix)
          }else if(k<0||grab<.4)wrist.lerp(shoulder.clone().add(target),styleMix)
       }
       if(skis)skiLegs.plant(k,wrist,p,flight)
       if(hand*k*sign>0){
          let localX=Math.sign(hand)*sign*.968,localZ=k*.39
          let yaw=p.heading+p.rotation+p.stance
          let dx=localX*cos(yaw)+localZ*sin(yaw),ds=localX*sin(yaw)-localZ*cos(yaw)
          let surface=snow(p.s+ds,p.x+dx)-p.y-sin(p.pitch)*ds-sin(p.roll)*dx
          wrist.lerp(V(localX,clamp(surface,-.14,.25)+.054-lift,localZ),abs(hand))
       }
       else wrist.y+=abs(hand)*.45
       if(fall)wrist.y-=.15*fall
       const elbow=ik(shoulder,wrist,skis?V(k*.36,-.46,1):V(-.62,-.65,k*.32),.35)
       l.elbow.position.copy(elbow);l.mitt.position.copy(wrist)
       connect(l.arm,shoulder,elbow);connect(l.sleeve,elbow,wrist)
       for(let m of [l.cuff,l.band]){m.position.copy(elbow).lerp(wrist,m===l.band?.71:.88);m.quaternion.copy(l.sleeve.quaternion)}
       l.mitt.quaternion.copy(l.sleeve.quaternion)
    }
 }
 pose.root=anchor;pose.style=style;pose.fabrics=[jacket,pants,sleeves]
 return pose
}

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
 }
 
 const tracks=new T.MeshBasicMaterial({color:0x6086ac,opacity:.24,transparent:true,depthWrite:false,side:T.DoubleSide})
 const pos=new T.BufferAttribute(new Float32Array(360*6*3),3)
 let g=new T.BufferGeometry();g.setAttribute('position',pos)
 let ribbon=mesh(scene,g,tracks);ribbon.frustumCulled=false;ribbon.castShadow=false
 let idx=0,k=0,last=null
 return function spray(p,delta,reset){
    if(reset){for(let t of pool)t.life=0;pos.array.fill(0);pos.needsUpdate=true;last=null}
    let h=snow(p.s,p.x),gap=Math.max(0,p.y-h)
    shadow.position.set(p.x,h+.048,-p.s)
    shadow.rotation.set(-PI/2+Math.atan(gs(p.s,p.x)),p.heading,Math.atan(gx(p.s,p.x)),'ZXY')
    shadow.scale.set(1.33+gap*.28,2.75+gap*.1,1)
    shadow.material.opacity=.61/(1+gap*1.8)
    if(p.air||p.rail)last=null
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
    if(!reset&&!p.air&&delta>0)for(let i=0;i<(p.rail?.05:force)*130*delta;i++){
       let t=pool[idx++%pool.length],v=t.v,side=(p.lean>.3?-1:p.lean<-.3?1:Math.sign(rand()-.5))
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
       t.m.scale.setScalar(t.size*(2.2-t.life/t.original))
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
const halfGrid=[]
for(let x=.3125;x<=25;x+=.3125)halfGrid.push(x)
for(let x=25.625;x<=50;x+=.625)halfGrid.push(x)
for(let x=51.5;x<=86;x+=1.5)halfGrid.push(x)
for(let x=89;x<=152;x+=3)halfGrid.push(x)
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
     const v=(s+96+d*24/39)*.5,j=Math.floor(v),k=j*W+i+(d>>1)
     if(!filled[j])fill(j)
     if(!filled[j+1])fill(j+1)
     const h=mix(mix(field[k],field[k+1],a),mix(field[k+W],field[k+W+1],a),v-j)
     slope=Math.max(slope,(h-y-.18)/d)
   }
   return smooth(.57,.78,slope)
 }
}
function* surface(a,b,shade){
 const N=grid.length,step=.5,rows=Math.round((b-a)/step)+1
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
   const tracks=smooth(62,90,s)*(1-.86*row.drift)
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
     if(lip&&(abs(abs(grid[k]-lip.offset)-lip.w*.69)<.18||s>=lip.s-.5&&abs(grid[k]-lip.offset)<lip.w*.69))tint.setHex(0x258a97)
     if(ice(s)>0){tint.r*=1-.34*ice(s);tint.g*=1-.065*ice(s)}
     if(lake(s)>0){tint.r*=1-lake(s)*.18;tint.b*=1+.09*lake(s)}
     rgb[3*q]=tint.r;rgb[3*q+1]=tint.g;rgb[3*q+2]=tint.b
     // Snow settles on benches. Wind exposes dipping rock beds and gullies.
     stone[q]=outside*clamp((.882-ny)*3.65+.29*scoured+.21*noise2(x*.68,s*.38),0,1.36)*(1-.74*ice(s))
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
 const geo=new T.PlaneGeometry(710,end+600,94,680)
 geo.rotateX(-PI/2)
 const v=geo.attributes.position,col=[]
 for(let j=0;j<v.count;j++){
    const x=v.getX(j),s=-v.getZ(j)+end*.5
    const n=sin(x*.076+sin(s*.21))*.44+.36*cos(s*.15-x*.055)+.2*cos(x*.26+s*.4)
    v.setY(j,base(s)-56+cloud(s)*39+8*n)
    col.push(.56+n*.14,.632+n*.16,.789+n*.14)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
 const sea=mesh(scene,geo,new T.MeshBasicMaterial({vertexColors:true}),0,0,-end*.5)
 sea.castShadow=false

}
function buildValley(){
 valleyMist()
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
 const warnings=trailNo?[]:[[-1,25],[1,31],[-1,59],[1,83],[1,126],
    [1,181],[1,211],[1,245],[1,277],[1,306],[-1,334],[1,356]]
 const b=a+24,g=group(scene),has=s=>s>=a&&s<b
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
   const count=extended?treeCover(a):polar?0:temple?(cloud(a)>.43||plain(a)>.12?4:16):a>4000?2:a>=1200&&a<1800?0:a>=560&&a<=1140?22:12
   for(let j=0;j<count;j++){
     const s=a+rand()*24,[l,,,r]=banks(s)
     const dist=j<4?rand()*6:5+rand()*39
     const x=(k<0?l:r)+k*dist
     if(!trailNo&&k>0&&(s>1810&&s<2250||s>3450&&s<3920))continue
     if(noise2(x*.074,s*.047)<-.16||abs(gx(s,x))>.91||abs(gs(s,x))>.82)continue
     if(s>130&&s<314&&k>0&&dist<13)continue
     if(x<0&&s<22&&s>2&&dist<6)continue
     plant(g,x,s,canada?6.4+rand()*12:3.6+rand()*6.9)
   }
   if(!trailNo&&((a===-24||a===0)&&(!league||k>0)||a>=4032&&a<end+40)){
      const s=a+12
      chalet(g,k,s,10,7.35,a>0&&a%72===0?3:2,a===0?8.62:a>0?12.1:10,-Math.atan(tangent(s)))
   }
 }
 for(let {x,s} of forest)if(has(s)){
    const clearance=Math.min(abs(x-road(s)+14),abs(x-trackings(s,-1)))
    plant(g,x,s,Math.min(6.5+rand()*7,4.6+1.18*clearance))
 }
 for(let o of stones)if(has(o.s)){
    let r=group(g);r.position.copy(place(o.x,o.s))
    r.rotation.x=Math.atan(gs(o.s,o.x))
    const m=mesh(r,boulder,0x514951,0,o.h*.26,0);m.scale.set(o.w*.58,o.h*.84,o.d*.58)
    const cap=mesh(r,boulder,snowWhite,0,o.h*.76,0);cap.scale.set(o.w*.5,o.h*.365,o.d*.54)
    for(let k of [-1,1])flag(g,o.x+k*o.w*.5,o.s,-k,1.19,0xe64325)
 }
 for(let s of trailNo?trail.passes.flatMap(([start])=>[start-40,start]):[115,154,3484,3525])if(has(s)){
   let m=group(g);m.position.copy(place(road(s)+1,s))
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
 regionProps(g,a)
 return bake(g)
}

// Maintain a short rolling window of real meshes. Generate upcoming
// terrain a few rows per frame. A replay cut can preload a second window.
const shadeTerrain=terrainLight()
const queued=new Map()
function streamValley(s,upcoming){
 const horizon=low?144:192,needed=new Set(),prefetch=new Set()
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
function cutSheep(){
 const geom=new T.SphereGeometry(1,10,8),m=new T.InstancedMesh(geom,new T.MeshStandardMaterial({roughness:.93}),26*24)
 m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;scene.add(m)
 const pivot=new T.Object3D(),part=new T.Object3D(),color=new T.Color()
 let idx=0
 function wool(x,y,z,w,h,d,c,ang=0){
    part.position.set(x,y,z);part.scale.set(w,h,d);part.rotation.set(ang,0,0)
    part.updateMatrix();m.setMatrixAt(idx,part.matrix.premultiply(pivot.matrix))
    m.setColorAt(idx++,color.setHex(c))
 }
 return p=>{
   m.visible=p.s<105
   if(!m.visible)return
   idx=0
   for(let [n,a] of p.herd.entries()){
     const phase=p.t*(abs(a.speed)>1?14:4)+a.phase
     const cream=n%3===0?0xf0dbc1:0xffefce,ink=0x3f302c
     pivot.position.copy(place(a.x,a.s,-.027+.012*abs(a.speed*sin(phase))))
     pivot.rotation.set(Math.atan(gs(a.s,a.x)),(a.side||Math.sign(a.x)||1)*1.36,Math.atan(gx(a.s,a.x)),'ZXY')
     pivot.scale.setScalar(.88+.19*sin(n*17))
     pivot.updateMatrix()
     for(let k of [-1,1])for(let t of [-1,1]){
        const swing=k*t*sin(phase)*(.05+abs(a.speed)*.08)
        wool(k*.2,.29,t*.338+swing*.15,.069,.30,.071,ink,swing)
        wool(k*.2,.042+Math.max(0,swing*.18),t*.338+swing*.42,.066,.06,.088,ink)
     }
     wool(0,.77,0,.414,.454,.669,cream)
     for(let k of [-1,1]){
        for(let i=-1;i<=1;i++)wool(k*.213,.852,.315*i,.236,.334,.296,cream)
        wool(k*.215,1.043,.69,.146,.061,.062,ink)
        wool(k*.168,.97,.85,.031,.034,.03,0xfffdec)
     }
     wool(0,.87,-.61,.129,.142,.149,cream)
     wool(0,.91,.708,.212,.25,.25,ink)
     wool(0,1.102,.641,.266,.172,.239,cream)
     wool(0,.676,.666,.207,.067,.216,0xc3441d)
     wool(0,.549,.819,.086,.089,.086,0xffb423)
   }
   m.count=idx;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true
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
 sky.material.needsUpdate=true
 return (p,z)=>{
    const s=p.s,late=extended?smooth(end-1450,end,s)*.43:temple?.27+.72*smooth(860,4230,s):polar?.77:smooth(3810,4320,s),frozen=ice(s)+lake(s)*.58
    dusk.value=late;cold.value=frozen
    scene.fog.color.copy(fair).lerp(blue,frozen*.52).lerp(alpenglow,cloud(s)).lerp(twilight,late).lerp(mist,z)
    scene.fog.density=.0063+.068*z*z+.003*ice(s)+.003*late
    veil.value=smooth(.01,.78,z)
    sun.intensity=4.47-z*2.93-late*3.22
    sun.color.copy(tint).lerp(golden,forestValley(s)).lerp(mist,frozen).lerp(last,late).lerp(mist,z)
    ambient.intensity=1.44-.68*late
    if(trailNo)z=courseLight(p,z,late,ambient)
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
 const core=group(g,x,snow(s,x)-3.9,-s)
 core.rotation.z=side*(rand()*.39-.22)
 core.rotation.x=(rand()-.5)*.44
 const n=8,profile=[]
 const yaw=rand()*PI
 for(let i=0;i<n;i++){
   const a=i*PI*2/n+yaw,f=.73+.39*rand()
   profile.push([r*f*cos(a),h*(.75+.25*rand()),r*f*sin(a)])
 }
 let prev
 for(let j=0;j<=5;j++){
    const ring=profile.map(([x,y,z])=>{
       const w=[1.17,1.05,1,.86,.8,.012][j]*(.92+.15*rand())
       return [x*w,y*[0,.47,.76,.971,1,1.04][j],z*w]
    })
    if(prev){
      const pts=[]
      for(let k=0;k<n;k++){
        const l=(k+1)%n
        pts.push(...prev[k],...ring[k],...prev[l],...prev[l],...ring[k],...ring[l])
      }
      facets(core,pts,j===5?snowWhite:iceColors[j-1+Math.floor(rand()*2)])
    }
    prev=ring
 }
}
function iceArch(g,s){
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
 const g=group(scene)
 fishingBoats(g,start,y)
 for(let i=0;i<205;i++){
    const s=start+rand()*(stop-start),x=banks(s)[3]+7+rand()*67
    if(snow(s,x)>y-.3||x-banks(s)[3]<36)continue
    const size=1+rand()**2*5
    const floe=cyl(g,0xbcf3ef,x,y-.14,-s,size*.95,.66,size,6)
    floe.rotation.y=rand()*PI;floe.scale.z=.31+rand()*.62
 }
 for(let i=0;i<17;i++){
   const s=start+rand()*(stop-start),x=banks(s)[3]+36+rand()*85
   const size=7+rand()*15
   for(let n=0;n<6;n++){
     const u=x+rand()*size,t=s+rand()*size
     const peak=cyl(g,0x29516a,u,y-1,-t,size*.27,size+rand()*14,size*.56,6)
     peak.rotation.z=.11+rand()*.38
     const snowcap=cyl(g,snowWhite,u,y-.32,-t,size*.265,peak.geometry.parameters.height,size*.53,6)
     snowcap.rotation.copy(peak.rotation)
   }
 }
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
function courseSky(){
 if(extended)return expansionSky()
 sky.rotation.y=polar?.78:-.41
 if(league)sky.rotation.y+=temple?1.05:.35
 const original=sky.material.onBeforeCompile
 sky.material.onBeforeCompile=shader=>{
   original(shader)
   shader.uniforms.skyClock=movingSky
   const code=polar?`
    vec2 skyUV=vMapUv;
    float sx=skyUV.x, sy=skyUV.y;
    float edgeFade=smoothstep(.607,.76,sy);
    vec3 night=outgoingLight*vec3(.094,.216,.38)+vec3(.009,.022,.063);
    night=mix(night,vec3(.007,.022,.072),edgeFade*.91);
    vec2 cell=vec2(sx*496.,sy*186.);
    float starSeed=fract(sin(dot(floor(cell),vec2(38.8,75.8)))*1346.93);
    night+=smoothstep(.967,1.,starSeed)*(1.-smoothstep(.015,.19,length(fract(cell)-.5)))*edgeFade;
    for(int i=0;i<3;i++){
       float k=float(i);
       float u=sx*27.+skyClock*.041+.59*k;
       float phase=sin(u*.82)*.72+.25*sin(2.41*u)+.08*cos(5.41*u+skyClock*.12);
       float z=sy-.732-.093*phase-.045*k;
       float glow=smoothstep(-.027,.009,z)*exp(-abs(z)*14.);
       float rays=.81+.106*sin(92.*u)+.072*sin(237.*u+.9)+.04*cos(581.*u);
       vec3 aurora=mix(vec3(.017,.88,.49),vec3(.24,.096,.66),smoothstep(.004,.173,z+.018*k));
       night+=aurora*rays*glow*(.44+.15*sin(u*2.88))*(1.-k*.23);
    }
    outgoingLight=mix(night,vec3(.36,.459,.6),blizzard);
   `:`
    float sunFade=1.-smoothstep(.54,1.18,vMapUv.y);
    outgoingLight=outgoingLight*vec3(1.22,.76,.85)+vec3(.28,.06,.032)*sunFade*(1.-blizzard);
   `
   shader.fragmentShader='uniform float skyClock;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',code+'\n#include <opaque_fragment>')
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
const destinations=extended?[
 ['WHISTLER','PEAK 2 PEAK','BLACKCOMB'],['TOFANA','OLIMPIA','CORTINA'],['RENDEZVOUS','CORBET’S','TETON VILLAGE'],['AIGUILLE DU MIDI','VALLÉE BLANCHE','CHAMONIX']
][trailNo-3]:trailNo===0?['GORNERGRAT','RIFFELBERG','ZERMATT']:temple?
 ['YAMABIKO','SKYLINE','NAGASAKA']:['NARVIKFJELLET','OFOTFJORD','NARVIK']
const resortSigns=destinations.map(name=>banner(name,temple?'#163e36':polar?'#124c75':'#b82223'))
function observatory(){
 const q=group(scene,-30,base(38)-3,-38)
 q.rotation.y=.51
 box(q,0x9d806b,0,-4,0,34,26,13)
 box(q,0xeae0d6,0,9,0,34.8,.57,13.8)
 for(let x=-11;x<=11;x+=2.3)for(let y=0;y<9;y+=2.45){
    box(q,0x39313a,x,y,6.54,1.12,1.77,.17)
    box(q,y<1?bulb:0x6e8da9,x,y,6.65,.83,1.27,.14)
    box(q,snowWhite,x,y-.75,6.69,1.4,.14,.46)
 }
 for(let k of [-1,1]){
   const t=group(q,k*15,0,0)
   cyl(t,0x957b61,0,1,0,5.39,23,5.62,14)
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
       fir(g,x,t,5+rand()*6)
    }
    return
 }
 if(s<0||s>end)return
 if(s<4300){
    for(let j=0;j<7;j++){
       const t=a+rand()*24,[l,,,r]=banks(t),x=j%2?l-2-rand()*9:r+2+rand()*9
       if(abs(gx(t,x))<.85)snowBeech(g,x,t,6+rand()*6)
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
 if(wyoming)return s<1800||s>3670&&s<4280?1:10
 return forestValley(s)>.3?9:s<1400?0:3
}
function expansionSky(){
 sky.rotation.y=canada?1.79:italy?-.72:wyoming?2.68:.63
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
 scene.fog.density=(canada?.0082:italy?.0051:wyoming?.0059:.0065)+.003*cloud(p.s)+.065*z*z
 sun.color.setHex(canada?0xfbe5bd:italy?0xffb480:wyoming?0xffd69b:0xf0faff).lerp(driftHaze,z)
 sun.intensity=(canada?3.65:italy?4.42:wyoming?4.72:4.06)-2.51*z-late*2.5
 ambient.intensity=(france?1.59:italy?1.29:1.48)-.48*late
 return Math.max(z,canada?.18:france?.112:0)
}
// Each ring shares its irregular ridge line with the one beneath it.
// Sloping strata and snow collecting over ledges break up the silhouette.
function bakeSpire(bg,a){
 // Feed the same world-space rock shader as the skiable mountain.
 const tex=[],mask=[],color=bg.attributes.color
 for(let j=0;j<a.p.length;j+=3){
    const x=a.p[j],y=a.p[j+1],z=a.p[j+2],ny=a.n[j+1]
    tex.push((x+.61*y)/8,(z-.48*y)/8)
    const steep=1-smooth(.33,.93,ny)
    const windward=noise2(x*.12+z*.034,y*.17)
    const frost=sat(.12+.72*steep+.37*windward)
    mask.push(frost)
    if(italy)color.setXYZ(j/3,1+.91*frost,1-.17*frost,1-.46*frost)
    if(wyoming)color.setXYZ(j/3,.98+.12*frost,.97,.99-.11*frost)
 }
 bg.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
 bg.setAttribute('exposure',new T.Float32BufferAttribute(mask,1))
}
function ridgeSpire(g,x,s,w,h,k){
 const core=group(g,x,base(s)-h*.74,-s)
 const count=23,outline=[]
 const steep=italy?.56:france?.18:.38,skew=rand()*.5-.24
 for(let j=0;j<count;j++){
    const a=j*2*PI/count,r=.64+rand()*.49
    outline.push([cos(a)*r,sin(a)*r,(.885+.046*sin(3*a)+.137*rand())])
 }
 let prior
 for(let b=0;b<=10;b++){
    const t=b/10
    const ring=outline.map(([dx,dz,tilt])=>{
      const r=(b===10?.009:mix(1.56,steep,t)+(b%2?-.077:.062))*(.84+rand()*.27)
      const dzWorld=(dz*r*(italy?1.48:1.27)+skew*t)*w
      const edge=banks(s-dzWorld)[k<0?0:3],across=(x-edge)*k+(dx*k*r+.42*t)*w
      // Taper back outside the playable lip, also where the trail divides.
      const setback=2.4+Math.log1p(Math.exp((across-2.4)*.47))/.47
      return [edge-x+k*setback,(t*1.74*tilt+dx*.12*t)*h,dzWorld]
    })
    if(prior){
       const pts=[]
       for(let j=0;j<count;j++){
         const m=(j+1)%count
         pts.push(...prior[j],...ring[j],...prior[m],...prior[m],...ring[j],...ring[m])
       }
       facets(core,pts,snowMat)
    }
    prior=ring
 }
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
 const x=-26,s=45
 ridgeSpire(g,x,s,14,32,-1)
 const q=group(g,x,base(s)+26,-s)
 q.rotation.y=.59
 cyl(q,0x70635f,0,-15,0,4.15,30,5.2,9)
 box(q,0x4a5860,0,.43,0,14,3.3,9)
 box(q,snowWhite,0,2.24,0,14.3,.39,9.4)
 for(let i=-5;i<=5;i++)box(q,bulb,i*1.12,.66,4.52,.87,1.45,.16)
 cyl(q,0x757373,0,4,0,2.45,5.72,2.56)
 cyl(q,slate,0,7,0,2.91,.37)
 for(let i=0;i<7;i++)cyl(q,i%2?0xd43a2e:snowWhite,0,8.52+i*2.55,0,.33-i*.036,2.6,.4-i*.036)
 ball(q,bulb,0,25,0,.32,.34,.32)
 bar(g,iron,V(x,base(s)+26,-s),V(57,base(166)+8,-166),.061)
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
    for(const s of [984,2134,3150,4683,6060])iceArch(g,s)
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
 const [l,,,r]=banks(s)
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
 if(canada)return
 for(const k of [-1,1]){
   const x=k<0?l:r
   if(france&&s<6140){
     for(let j=0;j<(lake(s)>.1?5:2);j++){
       const t=s+rand()*16-8,edge=banks(t)[k<0?0:3]
       serac(g,edge+k*(7.6+rand()*8),t,6+rand()*(lake(s)>.1?15:8),1.6+rand()*2.1,k)
     }
   }
   const gate=italy&&s>285&&s<1350||wyoming&&(s<1210||s>3570&&s<4830)
   if(gate||s<90&&!france||rand()<(france?.18:italy?.43:.22)){
      const w=gate?11+rand()*6:14+rand()*11
      const y=italy?33:france?42:23
      ridgeSpire(g,x+k*(w+(gate?3.46:6+rand()*8)),s,w,y*(.54+rand()*.94),k)
      if(gate&&rand()<.52)ridgeSpire(g,x+k*(w+16),s+8,w*1.26,y*(1.1+rand()*.68),k)
   }
 }
}

const $=id=>document.getElementById(id)
const pad=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
const renderView=optics()
// A single synthesised environment bus feeds the speakers and the action
// camera. Only game sound enters the encoder, never a microphone.
function slopeSound(){
 let ac,out,record,air,edge
 function wake(){
    if(ac){ac.resume();return}
    ac=new AudioContext();out=ac.createGain();out.gain.value=.71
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
const shelf=(league?'snow.pass.replays.1':'snow.ridge.v2')+(trailNo?'.'+trailNo:'')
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
function getData(q){return {v:2,trail:trailNo,kit:q.kit,keys:q.inputs,skis:q.skis,style:q.style,lane:q.lane}}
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
 else if(s<72)hint='慢一点，羊群会让路'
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
    if(p.poseId>=3)hint=powerMoves[p.poseId][0]+(p.air/p.flightT>.52?'　·　松手落地':'')
    else if(!p.poseId&&p.s<310)hint=pad?'按住跳抓板　·　左右转体　·　上下划跳键空翻':'A / D 转体　·　W / S 空翻　·　长按空格抓板'
 }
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
 if(!trailNo&&p.s>44&&p.s<83&&p.t-lastBell>.31){
    const a=p.herd[Math.floor(p.t*9)%p.herd.length];bell(a.x-p.x,.026,665+sin(a.phase)*98);lastBell=p.t
 }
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
 state('run');p=new Journey(contacts,skis,react,league?activeEntry.kit:0);finished=null;other=false
 if(league){p.style=wardrobe;startGhost();if(activeEntry.live)stageStart()}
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
   addRecord(p,getData(p),false);playClip(p,false)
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
 let best=bestTrick(q),focus=best[0]
 const segments=q.moments.map((t,i)=>[t-1.18,t+1.14,[0,3,5,6,7,8,4,9,10][i]])
 segments.push([q.t-2.12,q.t,2])
 if(focus>q.moments[0]+2&&focus<q.t-2.14){
    for(let i=segments.length-2;i>0;i--)if(focus>segments[i][0]-.36&&focus<segments[i][1]+2.14)segments.splice(i,1)
    segments.push([focus-2.11,focus+.39,1]);segments.sort((a,b)=>a[0]-b[0])
 }
 cut={segments:short?highlights.shortCuts(q):segments,no:-1}
 nextCut();if(!short)capture()
}
function seekPoint(q,t){
 return q.seeks[Math.min(q.seeks.length-1,Math.max(0,Math.floor(t/2)))]
}
function nextCut(){
 const segments=cut.segments,no=cut.no+1
 if(no>=segments.length){stopClip(true);return}
 const [a,b,cam]=segments[no]
 const seek=seekPoint(finished,a)
 cut={segments,no,index:seek.index,mask:seek.state.prev,until:b,cam,
    preload:segments[no+1]?seekPoint(finished,segments[no+1][0]).state.s:null}
 p=Object.assign(new Journey(contacts,finished.skis),seek.state,{replaying:true})
 if(seek.herd)p.herd=seek.herd.map(v=>({...v}))
 while(p.t<a&&p.status==='go')tickClip()
 $('watch').textContent='●　精彩回放　 /　'+(trailNo||league?(cam===1?bestTrick(finished)[1]:regions[regionAt(p.s)][1]):['穿过羊群',bestTrick(finished)[1],'山脚冲线',finished.branch,'风雪寻灯','金松林海','蓝冰峡谷','月镜湖畔','飞虹铁道','云端天脊','暮雪灯村'][cam])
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
 }catch{$('note').textContent='请选 4.56 公里长线完赛后的 .ridge 文件。'}
}
$('begin').onclick=start;$('home').onclick=preview;$('cut').onclick=()=>stopClip()
$('save').onclick=()=>{if(film)download(film,trail.name+'-高光.'+(film.type.startsWith('video/mp4')?'mp4':'webm'))}
$('share').onclick=()=>download(new Blob([JSON.stringify(getData(finished))],{type:'application/json'}),trail.name+'-'+finished.score+'.ridge')
$('again').onclick=()=>mode==='pause'?pause():start()
$('reel').onclick=()=>playClip(finished,other)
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
   }
 }else if(mode==='fall'&&p.status==='cliff'){
   const cx=x-p.slam*(3.4+elapsed*3.6)
   camera.position.set(cx,Math.max(y+5.3+elapsed*1.9,snow(s-6.2,cx)+2.5),-s+6.2)
   camera.lookAt(x,y+.72,-s-1.2);fov=62
 }else if(mode==='film'&&cut.cam===3&&x>0){
   const pass=smooth(206,247,s)
   camera.position.set(x-6.4-pass*2.3,y+5.6-pass*2.1,-s+8.4-pass*2)
   camera.lookAt(x,y+.7,-s-1.95);fov=compact?59:46
 }else if(mode==='film'&&cut.cam===11){
   const side=margin(s,x)<3?Math.sign(x)||1:1
   camera.position.set(x+side*5.3,y+1.16,-s+2.4)
   camera.lookAt(x,y+.53,-s-.16);fov=compact?54:50
 }else if(mode==='film'&&cut.cam===1){
   const u=margin(s,x)<3?Math.sign(x)||1:1
   camera.position.set(x+u*5.65,y+1.73,-s+.84)
   camera.lookAt(x,y+1.13,-s-.87);fov=compact?64:40
 }else if(mode==='film'&&cut.cam===2){
   camera.position.set(x-1.56,y+.93,-s-4.76)
   camera.lookAt(x,y+.92,-s);fov=compact?61:40
 }else{
   const left=mode==='film'
   const formation=league&&liveRunning()?1-smooth(2,38,s):0
   const follow=(compact?6.61:5.21)+p.v*.047+(left?2.25:0)+(polar?1.1*lake(s):0)+(league&&liveRunning()?.76:0)
   const back=formation?mix(follow,Math.max(follow,compact?live.members.length*3.85:6.5+live.members.length*.54),formation):follow
   const turn=clamp(.64*tangent(s+6)+.36*p.vx/Math.max(8,p.v),-.91,.91)
   const shore=lake(s),cx=(x+(p.skis?.31:1.19)-turn*back-2.95*shore)*(1-formation)
   camera.position.set(cx,Math.max(snow(s-back,cx)+1.49,base(s)+3.16+.77*high+1.39*smooth(300,440,s)+.6*abs(turn)+1.82*shore+(left?1.7:0)+span(s,100,150,198,232)*1.43+.98*fork(s)), -s+back)
   camera.lookAt(x*(1-formation)+turn*5.6+2.48*shore,base(s)+.92+high*.84-1.22+(polar?.82*shore:0),-s-5.6)
   fov=(compact?65:51)+3*p.drive+smooth(12,23,p.v)*9+smooth(0,.54,p.air)*2
   rollTo=p.lean*.064-p.roll*.092+.073*turn
 }
 roll=reset?rollTo:damp(roll,rollTo,8,h)
 camera.rotateZ(roll+(p.warmth<24?.004*sin(t*75):0))
 camera.fov=reset?fov:damp(camera.fov,fov,8,h);camera.updateProjectionMatrix()
 sky.position.copy(camera.position);sky.position.y-=45
 locateSun(s);lanternsAt(s);markerLight(p)
}
function draw(h,reset=false){
 const intro=mode==='home'&&!(league&&trickLesson)
 streamValley(p.s,mode==='film'?cut.preload:null);moveLandmarks(p)
 const z=storm(p.s)
 if(league)wear(p.skis,p.style??wardrobe)
 rides.forEach((pose,i)=>{pose.root.visible=i===Number(p.skis);if(pose.root.visible)pose(p,intro?clock:p.t,intro)})
 hoof(p);blow(p,z);spray(p,intro?0:h,reset||intro)
 positionView(h,reset)
 if(league){drawGhost(p);drawPack(p,h)}
 $('frost').style.opacity=String(.14*z+.71*(1-smooth(0,51,p.warmth)))
 renderView(mode==='run'?smooth(11,25,p.v)*.71:0)
}
function frame(ms){
 const h=clamp((ms-lastMS)/1000,0,.097);lastMS=ms;clock+=h;elapsed+=h
 if(mode==='home'){if(league&&trickLesson)stepLesson(h);draw(h)}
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
    acc+=h*(cut.cam===1||cut.cam===11?.65:1)
    while(acc>=dt&&p.status==='go'&&p.t<cut.until){tickClip();acc-=dt}
    draw(h);if(league)highlights.draw();ring()
    if(!quiet)snd.update(p,true)
    if(p.t>=cut.until||p.status!=='go')nextCut()
 }
 requestAnimationFrame(frame)
}
async function init(){
 await RAPIER.init()
 await Promise.all([panorama,timber].map(m=>m.image?.decode?.()))
 resize()
 if(low)sun.shadow.mapSize.setScalar(1024)
 buildValley();streetLighting();alpineStone();streetProbe(0,low?128:256)
 rides=league?[dog(false,false,wardrobe),dog(true,false,wardrobe)]:[dog(false),dog(true)]
 spray=powder();hoof=trailNo?()=>{}:cutSheep();blow=weather()
 contacts=new Contacts(RAPIER)
 scene.traverse(m=>{if(m.material?.isMeshStandardMaterial&&m.material.envMapIntensity===1)m.material.envMapIntensity=.31})
 if(pad){
   $('keys').textContent='长按加速　·　上下划跳键空翻'
   $('controls').textContent='左右转向，按刹减速。加速按满 0.6 秒，松开后 0.4 秒内点跳可腾跃。长按跳抓板，空中按左右转体，起跳时上划跳键前翻、下划后翻。落地前松手。'
 }
 if(league){await loadPass();if(direct)loadDirect()}
 keep();preview();show('loading',false);show('touch',pad)
 lastMS=performance.now();requestAnimationFrame(frame)
}
init().catch(e=>{$('loadText').textContent='无法载入 · '+e.message;const retry=document.createElement('button');retry.textContent='重新连接';retry.onclick=()=>location.reload();$('loadText').append(retry);console.error(e)})

// Career UI and network adapter. Local files always keep their own save.
const params=new URLSearchParams(location.search)
skis=params.get('board')==='ski'
quiet=params.get('silent')==='1'
if(quiet)$('audio').textContent='声音 关'
const direct=!!document.querySelector('meta[name="snow-direct"]')
const online=location.protocol!=='file:'&&!direct
const hosted=!!document.querySelector('meta[name="cup-service"]')
const fragment=new URLSearchParams(location.hash.slice(1))
let circuit=direct&&/^[a-f0-9]{64}$/.test(fragment.get('room')||'')?fragment.get('room'):hosted&&/^[a-f0-9]{24}$/.test(params.get('cup')||'')?params.get('cup'):'world'
let isCreator=false
if(direct)try{isCreator=circuit!=='world'&&sessionStorage.getItem('snow.host')===circuit}catch{}
let device
const saveKey='snow.global-pass.1'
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
$('intro').innerHTML=trail.intro.join('<br>')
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
   $('begin').innerHTML=(circuit==='world'?(direct?'开始巡回赛':'参加公开赛'):'实时好友赛')+' <span>➜</span>'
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
   body.insertAdjacentHTML('beforeend','<p>'+(next<0?(stampCount()===trails.length?'环球打卡完成！重回各站，争取七站全冠。':'七站已开放，冲刺最后一枚雪场印章。'):
     '下一站 · '+trails[next].name+'　'+(!profile.visits[next-1]?'先完成'+trails[next-1].name+'站。':'')+(more?'还需 '+more+' 积分。':''))+'</p>')
 }else if(view==='skills'){
   body.innerHTML=balance
   for(const sk of league.skills){
     const row=document.createElement('div');row.className='skill'
     const owned=league.kit(profile)&sk.bit
     row.innerHTML='<span>'+sk.name+'<small>'+sk.detail+'</small></span>'
     if(owned||sk.need)row.insertAdjacentHTML('beforeend','<strong>'+(owned?'已激活':sk.need+' 积分')+'</strong>')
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
let wardrobe=skis?7:0
const suitKey='snow.outfit.1'
try{
 const item=JSON.parse(localStorage.getItem(suitKey))
 if(item){wardrobe=league.look(item.style,skis);if(!params.has('board'))skis=!!item.skis}
}catch{}
function discardRider(actor){
 if(!actor)return
 actor.root.removeFromParent()
 actor.root.traverse(o=>{
   if(o.geometry&&![cube,tube,orb].includes(o.geometry))o.geometry.dispose()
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
 try{localStorage.setItem(suitKey,JSON.stringify({style:wardrobe,skis}))}catch{}
}
function garmentName(style){return mascots[Math.floor(style/6)]+' · '+suits[style%6][0]}
function tint(style){return '#'+suits[style%6][1].toString(16).padStart(6,'0')}
$('board').textContent='单板';$('ski').textContent='双板'
$('riders').insertAdjacentHTML('beforeend','<button id="locker" aria-expanded="false"></button>')
$('riders').insertAdjacentHTML('afterend','<div id="kitOptions" hidden><div id="models"></div><div id="suits"></div><button id="dressDone">完成换装　✓</button></div>')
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
document.head.append(kitCSS)
function fitSuit(){
 $('locker').textContent=garmentName(wardrobe)+'  ›'
 $('locker').style.setProperty('--dye',tint(wardrobe))
 for(const [j,b] of [...$('models').children].entries())b.setAttribute('aria-pressed',String(j===Math.floor(wardrobe/6)))
 for(const [j,b] of [...$('suits').children].entries())b.setAttribute('aria-pressed',String(j===wardrobe%6))
}
function fitting(open){
 $('hero').classList.toggle('dressing',open)
 $('locker').setAttribute('aria-expanded',String(open));show('kitOptions',open)
}
for(const [j,name] of mascots.entries()){
 const b=document.createElement('button');b.textContent=name
 b.onclick=()=>{wardrobe=6*j+wardrobe%6;fitSuit();saveSuit();preview()}
 $('models').append(b)
}
for(const [j,[name,c,,t]] of suits.entries()){
 const b=document.createElement('button');b.title=name;b.setAttribute('aria-label',name)
 b.style.cssText='--j:'+tint(j)+';--t:#'+t.toString(16).padStart(6,'0')
 b.onclick=()=>{wardrobe=wardrobe-wardrobe%6+j;fitSuit();saveSuit();preview()}
 $('suits').append(b)
}
$('locker').onclick=()=>fitting($('kitOptions').hidden)
$('dressDone').onclick=()=>fitting(false)
for(const el of ['board','ski'])$(el).addEventListener('click',saveSuit)
fitSuit()

// A lesson is a private simulation at the actual starting gate, never a race.
let trickLesson=null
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
 $('tricks').focus({preventScroll:true})
}
function openLesson(index){
 const n=trickBook.length
 index=(index+n)%n
 const [name,hold,flip,desktop,mobile,bit]=trickBook[index]
 const group=index<7?0:index<11?1:2
 const locked=bit&&!(league.kit(profile)&bit)
 const label=locked?league.skills.find(x=>x.bit===bit).need+' 积分解锁　·　当前 '+profile.points:bit?'已解锁':'初始可用'
 $('menu').classList.add('teaching');show('lesson',true)
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)))
 $('moveMeta').textContent=(index-groups[group]+1)+' / '+((groups[group+1]||n)-groups[group])+'　·　'+label
 $('moveTitle').textContent=name
 $('lessonLead').textContent=group===0?(pad?'按「加速」0.6 秒，蓄满马上松开。':'按住 ↑ 0.6 秒，蓄满马上松开。'):''
 $('moveSteps').textContent=pad?mobile:desktop
 trickLesson={index,hold,flip,boost:group===0,locked}
 restartLesson()
}
function restartLesson(){
 p=new Journey(contacts,skis,()=>{},3)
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
const validMember=m=>m&&Number.isSafeInteger(m.id)&&m.id>0&&Number.isInteger(m.style)&&m.style>=0&&m.style<24&&typeof m.skis==='boolean'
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
 a.timer=setInterval(()=>relay(a),direct?240:255)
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
 mine.hidden=q.s>20
 const labels=[]
 function floatLabel(el,pos){
    const x=(pos.x+1)*innerWidth/2
    let y=(1-pos.y)*innerHeight/2
    if(x>innerWidth-130&&y<(90+30*a.members.length))return false
    while(labels.some(v=>abs(x-v.x)<68&&abs(y-v.y)<24))y-=24
    if(y<28)return false
    labels.push({x,y});el.style.left=x+'px';el.style.top=y+'px'
    return true
 }
 if(!mine.hidden)floatLabel(mine,V(q.x,q.y+2.15,-q.s).project(camera))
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
   if(dist< -4.5||dist>116||hypot(t.x-q.x,dist)<.82)continue
   t.y=snow(t.s,t.x)+(t.air?clamp(t.altitude||0,0,32):0)
   t.t=q.t
   r.actor.root.visible=true
   r.actor(t,q.t,false)
   const pos=V(t.x,t.y+2.1,-t.s).project(camera)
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
          Object.assign(m,{skis:!!b.skis,style:league.look(b.style,b.skis),kit:Number.isInteger(b.kit)?(b.kit&31):0,ready:b.ready===true,seen:now})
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
 const topic='snowcup/trial/'+hexBytes(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).slice(0,36)+'/'+trailNo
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
     const head=V(p.x,p.y+.88,-p.s).project(camera)
     const x=clamp((1+head.x)*cw/2-sw*.5,0,cw-sw)
     const y=clamp((1-head.y)*ch/2-sh*.49,0,ch-sh)
     g.drawImage(cvs,x,y,sw,sh,0,0,w,canvas.height)
     g.scale(w/720,w/720)
     const shade=g.createLinearGradient(0,0,0,1280)
     for(const [a,b] of [[0,.82],[.25,.01],[.55,0],[.8,.79],[1,.98]])shade.addColorStop(a,'rgba(3,25,48,'+b+')')
     g.fillStyle=shade;g.fillRect(0,0,720,1280)
     type('与雪飞舞   /   '+(q.skis?'双板':'单板'),44,75,29,'#ffe084')
     type(trail.name,40,158,70)
     type(trail.country+'   ·   '+trail.local,45,204,25)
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
 const key='snow.highlights.v1'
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
   const cuts=[[a,Math.min(q.t,a+2.66),11]]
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
 return {collect,shortCuts,after,draw:()=>frameOut?.(),home:()=>media.home?.(),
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