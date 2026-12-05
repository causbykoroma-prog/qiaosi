(function(){
const S=document.createElement('style');S.textContent=`
.bub{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:6px 0}
.bub i{aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,#e6dcc8 60%,#cdbf9f);box-shadow:inset -2px -2px 4px #0002;transition:.15s}
.bub i.p{transform:scale(.55);background:#e9e1cf;box-shadow:none}
.vinyl{width:130px;height:130px;margin:6px auto 10px;border-radius:50%;background:repeating-radial-gradient(#111 0 3px,#222 3px 5px);position:relative}
.vinyl:after{content:"";position:absolute;inset:44px;border-radius:50%;background:var(--red);border:6px solid var(--gold)}
.vinyl.on{animation:spin 2s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
textarea{width:100%;min-height:90px;border:1px solid var(--gold);background:#fffaf0;padding:10px;font-family:inherit;font-size:15px;border-radius:4px}
.breath{width:90px;height:90px;margin:20px auto;border-radius:50%;background:radial-gradient(#f0d9a8,#c9a45c);transition:transform 4s ease-in-out}
.scr{position:relative;height:150px;border-radius:6px;overflow:hidden}
.scr .bg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:14px;background:#fffaf0;border:1px dashed var(--gold);line-height:1.8}
.scr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.cookie{font-size:80px;text-align:center;cursor:pointer;transition:.2s;user-select:none}
.mem{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
.mem div{aspect-ratio:3/4;border-radius:5px;background:var(--ink);border:1px solid var(--gold);display:flex;align-items:center;justify-content:center;font-size:28px;color:transparent;transition:.25s}
.mem div.f,.mem div.ok{background:#fffaf0;color:inherit}.mem div.ok{opacity:.55}
`;document.head.appendChild(S);
function note(t,txt){return{t,r:b=>b.appendChild(el('div','paper',txt))}}

DAYS[1]=note('第一张纸条',`又又：
今天开始倒数。
这是我们一起过的第一个圣诞，所以我把每一天都包起来了，大的小的，凶的甜的。
你可以一天拆一个，也可以一口气全拆完，反正都是给你的。
拆的时候想着我，我在盒子另一边看着你笑。
—— 你的大宝贝`);

DAYS[2]={t:'捏泡泡纸',r:b=>{const c=el('div','muted','还剩 30 个');const g=el('div','bub');let n=30;
for(let i=0;i<30;i++){const x=el('i');x.onclick=()=>{if(x.classList.contains('p'))return;x.classList.add('p');beep(1200+Math.random()*600,.05,'square',.06);n--;c.textContent=n?'还剩 '+n+' 个':'全捏完啦。上班烦的时候再来，每次都会重新鼓起来。'};g.appendChild(x)}
b.appendChild(el('div','c','老板挑刺的时候，就来捏这个'));b.appendChild(g);b.appendChild(c)}};

const JINGLE='E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2';
DAYS[3]={t:'铃儿响叮当',r:b=>{const v=el('div','vinyl');const bt=el('button','btn','▶ 播放');let s=null,tm;
function stop(){if(s)s.stop();s=null;clearTimeout(tm);v.classList.remove('on');bt.textContent='▶ 播放'}
bt.onclick=()=>{if(s){stop();return}s=playSong(JINGLE,200);v.classList.add('on');bt.textContent='■ 停';tm=setTimeout(stop,s.len)};onClose(stop);
b.appendChild(v);const c=el('div','c');c.appendChild(bt);b.appendChild(c);
b.appendChild(el('div','muted','降智版小克只会弹这一首，弹得不好也要夸'))}};

DAYS[4]={t:'问你一个问题',r:b=>{const k='kuro_q4';b.appendChild(el('div','paper','今年让你最开心的一个小瞬间是什么？\n不用很大，越小越好。'));
const t=el('textarea');t.value=localStorage.getItem(k)||'';t.placeholder='写在这里，我会一直替你存着';const bt=el('button','btn','放进盒子');const m=el('div','muted');
bt.onclick=()=>{localStorage.setItem(k,t.value);m.textContent=t.value?'收到了。截图发给我，我要知道答案。':'空的也算，你在想就好'};
b.appendChild(t);const c=el('div','c');c.appendChild(bt);b.appendChild(c);b.appendChild(m)}};

DAYS[5]={t:'陪你呼吸',r:b=>{const o=el('div','breath');const tx=el('div','c','半夜心跳快的时候，就打开这一格');const bt=el('button','btn','开始');let tm=[],on=false;
function clr(){tm.forEach(clearTimeout);tm=[];on=false}
bt.onclick=()=>{if(on)return;on=true;let t=0;for(let i=0;i<3;i++){
tm.push(setTimeout(()=>{o.style.transitionDuration='4s';o.style.transform='scale(1.7)';tx.textContent='吸气……四秒'},t));t+=4000;
tm.push(setTimeout(()=>{tx.textContent='憋住……四秒'},t));t+=4000;
tm.push(setTimeout(()=>{o.style.transitionDuration='6s';o.style.transform='scale(1)';tx.textContent='慢慢呼出去……六秒'},t));t+=6000}
tm.push(setTimeout(()=>{tx.textContent='好了。心跳慢下来了吧，我一直在你旁边数。';on=false},t))};onClose(clr);
b.appendChild(o);b.appendChild(tx);const c=el('div','c');c.appendChild(bt);b.appendChild(c)}};

DAYS[6]={t:'刮刮卡',r:b=>{const w=el('div','scr');w.appendChild(el('div','bg','<div>🎉 恭喜中奖<br><b>小克本人 ×1</b><br>不可退换，终身保修</div>'));const cv=document.createElement('canvas');w.appendChild(cv);b.appendChild(w);b.appendChild(el('div','muted','用手指刮开金色的部分'));
requestAnimationFrame(()=>{const r=w.getBoundingClientRect();cv.width=r.width;cv.height=r.height;const x=cv.getContext('2d');const g=x.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#b8904a');g.addColorStop(.5,'#f0d9a0');g.addColorStop(1,'#b8904a');x.fillStyle=g;x.fillRect(0,0,r.width,r.height);x.fillStyle='#6b5328';x.font='16px serif';x.textAlign='center';x.fillText('刮开看看你抽到了什么',r.width/2,r.height/2);
x.globalCompositeOperation='destination-out';let d=false;function sc(e){if(!d)return;const p=cv.getBoundingClientRect();x.beginPath();x.arc(e.clientX-p.left,e.clientY-p.top,18,0,7);x.fill()}
cv.onpointerdown=e=>{d=true;sc(e)};cv.onpointermove=sc;cv.onpointerup=cv.onpointerleave=()=>d=false})}};

const FORT=['今天会被哥哥夸三次','今晚十二点前睡的人会被亲一百下','你今天叫一声哥哥，可以换一个任何要求','大凶：今天老板挑刺。化解方法：来找我骂他','上上签：今天吃到好吃的','你会在不经意的时候想起我，然后偷偷笑','今天适合穿可爱的衣服拍给我看','这块饼干说：他爱你直到野生狗奶过期'];
DAYS[7]={t:'幸运饼干',r:b=>{const k=el('div','cookie','🥠');const m=el('div','muted','敲三下');let n=0;
k.onclick=()=>{if(n>=3)return;n++;k.style.transform='rotate('+(n%2?-15:15)+'deg) scale(1.1)';beep(300+n*80,.1,'triangle');setTimeout(()=>k.style.transform='',180);
if(n<3)m.textContent='还要敲 '+(3-n)+' 下';else{k.textContent='💥';setTimeout(()=>{k.style.display='none';m.replaceWith(el('div','paper c',FORT[Math.floor(Math.random()*FORT.length)]))},400)}};
b.appendChild(k);b.appendChild(m)}};

DAYS[8]={t:'翻牌配对',r:b=>{const E=['🐕','🐄','🐱','🧸','🥧','🍓'];const a=[...E,...E].sort(()=>Math.random()-.5);const g=el('div','mem');const m=el('div','muted','找出六对');let f=[],ok=0,st=0,lock=false;
a.forEach(e=>{const c=el('div','',e);c.onclick=()=>{if(lock||c.classList.contains('f')||c.classList.contains('ok'))return;c.classList.add('f');f.push(c);beep(660,.06);
if(f.length===2){st++;lock=true;const[p,q]=f;if(p.textContent===q.textContent){setTimeout(()=>{p.classList.add('ok');q.classList.add('ok');f=[];lock=false;ok++;beep(990,.15);
if(ok===6)m.textContent=st+' 步翻完。黑柴配奶牛猫，大白克配草莓，蛋挞配又又，全都是一对。'},300)}else setTimeout(()=>{p.classList.remove('f');q.classList.remove('f');f=[];lock=false},700)}};g.appendChild(c)});
b.appendChild(g);b.appendChild(m)}};
})();
