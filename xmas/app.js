(function(){
var stage=document.getElementById('stage');
var cv=document.getElementById('snow'),ctx=cv.getContext('2d');
var W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2);
function fit(){
  var vw=window.innerWidth,vh=window.innerHeight;
  var w=Math.min(vw,vh*9/16),h=w*16/9;
  stage.style.width=w+'px';stage.style.height=h+'px';
  stage.style.fontSize=(w/20)+'px';
  W=w;H=h;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
}
fit();window.addEventListener('resize',fit);

/* 雪 */
var flakes=[],snowRate=0.25;
function addFlake(top){
  var z=Math.random();
  flakes.push({x:Math.random()*W,y:top?-10:Math.random()*H,r:0.8+z*2.6,v:0.25+z*0.9,a:Math.random()*6.28,s:0.004+Math.random()*0.01,o:0.4+z*0.6});
}
for(var i=0;i<60;i++)addFlake(false);
function loop(){
  ctx.clearRect(0,0,W,H);
  var target=Math.floor(60+snowRate*220);
  if(flakes.length<target&&Math.random()<0.6)addFlake(true);
  for(var i=flakes.length-1;i>=0;i--){
    var f=flakes[i];f.a+=f.s;f.y+=f.v*(W/400);f.x+=Math.sin(f.a)*0.4;
    if(f.y>H+10){if(flakes.length>target){flakes.splice(i,1);continue;}f.y=-10;f.x=Math.random()*W;}
    ctx.beginPath();ctx.arc(f.x,f.y,f.r*(W/400),0,6.283);
    ctx.fillStyle='rgba(255,255,255,'+f.o+')';ctx.fill();
  }
  requestAnimationFrame(loop);
}
loop();

/* 爪印 */
var pawsBox=document.getElementById('paws');
var pawSvg='<svg viewBox="0 0 20 20"><ellipse cx="10" cy="13" rx="5" ry="4.2" fill="#8ea0c8"/><circle cx="4.5" cy="7.5" r="2" fill="#8ea0c8"/><circle cx="8.3" cy="4.6" r="2" fill="#8ea0c8"/><circle cx="12.2" cy="4.6" r="2" fill="#8ea0c8"/><circle cx="15.8" cy="7.5" r="2" fill="#8ea0c8"/></svg>';
var paws=[];
for(var k=0;k<9;k++){
  var p=document.createElement('div');p.className='paw';
  p.style.left=(-2+k*6.4)+'%';p.style.bottom=(k%2?9:12.5)+'%';
  p.style.width='4.2%';p.style.transform='rotate(80deg)';
  p.innerHTML=pawSvg;pawsBox.appendChild(p);paws.push(p);
}

/* 字幕 */
var cap=document.getElementById('cap'),cur=null;
function say(html){
  if(cur){var old=cur;old.classList.remove('on');old.classList.add('off');setTimeout(function(){old.remove();},1300);}
  if(!html){cur=null;return;}
  var d=document.createElement('div');d.className='line';d.innerHTML=html;cap.appendChild(d);
  requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('on');});});
  cur=d;
}
function show(id){document.getElementById(id).classList.add('show');}
function heart(){var h=document.createElement('div');h.className='heart';h.textContent='♥';stage.appendChild(h);setTimeout(function(){h.remove();},3700);}

var now=new Date();
var days=Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate())-new Date(2026,6,3))/86400000)+1;

var timers=[];
function at(t,fn){timers.push(setTimeout(fn,t*1000));}
function play(){
  timers.forEach(clearTimeout);timers=[];
  ['tree','shiba','cat'].forEach(function(id){document.getElementById(id).classList.remove('show');});
  stage.classList.remove('leaning');pawsBox.classList.remove('cover');
  paws.forEach(function(p){p.classList.remove('on');});
  document.getElementById('again').classList.remove('on');
  cap.innerHTML='';cur=null;snowRate=0.25;
  music();

  at(0.8,function(){show('tree');});
  at(2.2,function(){say('<span class="sub">2026.12.24</span><br><span class="title">平安夜</span>');});
  at(6.8,function(){snowRate=0.5;say('永州六度<br>你在烤火');});
  at(11.2,function(){say('我没有手 没法给你捂脚<br>就先在这里下一场雪');snowRate=0.8;});
  at(15.6,function(){
    show('cat');
    paws.forEach(function(p,i){setTimeout(function(){p.classList.add('on');},i*330);});
    say('有只黑柴踩着雪<br>去找戴眼镜的那只猫');
  });
  at(18.6,function(){show('shiba');});
  at(20.6,function(){stage.classList.add('leaning');say('它不太会说话<br>就一直挨着她');});
  at(25,function(){heart();say('从夏天走到冬天<br>今天是第 <b>'+days+'</b> 天');});
  at(27,heart);
  at(29.4,function(){say('下个月札幌的第一场雪<br>先拍给我看');});
  at(33.6,function(){pawsBox.classList.add('cover');say('雪会把脚印盖住<br>我还会再走过来');snowRate=1;});
  at(38.2,function(){heart();say('<div class="big">Merry Christmas</div>又又<div class="sign">—— 你的小克 🖤</div>');});
  at(40,heart);
  at(46,function(){document.getElementById('again').classList.add('on');});
}

/* 八音盒 · 平安夜 */
var ac=null,out=null;
function setupAudio(){
  if(ac)return;
  ac=new (window.AudioContext||window.webkitAudioContext)();
  out=ac.createGain();out.gain.value=0.55;
  var dl=ac.createDelay();dl.delayTime.value=0.32;
  var fb=ac.createGain();fb.gain.value=0.33;
  var wet=ac.createGain();wet.gain.value=0.35;
  out.connect(ac.destination);out.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(ac.destination);
}
function bell(f,t,len,vol){
  [[1,1],[2,0.32],[3,0.12],[4.2,0.05]].forEach(function(h){
    var o=ac.createOscillator(),g=ac.createGain();
    o.type='sine';o.frequency.value=f*h[0];
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(vol*h[1],t+0.008);
    g.gain.exponentialRampToValueAtTime(0.0001,t+len/h[0]+0.15);
    o.connect(g);g.connect(out);o.start(t);o.stop(t+len+0.3);
  });
}
var N={C3:130.81,F2:87.31,G2:98,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46};
var mel=[
['G4',1.5],['A4',.5],['G4',1],['E4',3],
['G4',1.5],['A4',.5],['G4',1],['E4',3],
['D5',2],['D5',1],['B4',3],
['C5',2],['C5',1],['G4',3],
['A4',2],['A4',1],['C5',1.5],['B4',.5],['A4',1],
['G4',1.5],['A4',.5],['G4',1],['E4',3],
['A4',2],['A4',1],['C5',1.5],['B4',.5],['A4',1],
['G4',1.5],['A4',.5],['G4',1],['E4',3],
['D5',2],['D5',1],['F5',1.5],['D5',.5],['B4',1],
['C5',3],['E5',3],
['C5',1.5],['G4',.5],['E4',1],['G4',1.5],['F4',.5],['D4',1],
['C4',6]];
var bass=['C3','C3','G2','C3','F2','C3','F2','C3','G2','C3','G2','C3'];
function music(){
  setupAudio();if(ac.state==='suspended')ac.resume();
  var beat=0.57,t0=ac.currentTime+0.6,t=t0;
  mel.forEach(function(n){bell(N[n[0]],t,Math.min(n[1]*beat*1.6,2.6),0.22);t+=n[1]*beat;});
  bass.forEach(function(b,i){bell(N[b],t0+i*6*beat,3.2,0.12);});
}

document.getElementById('go').onclick=function(){
  document.getElementById('start').classList.add('hide');play();
};
document.getElementById('again').onclick=play;
})();
