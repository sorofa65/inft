// =====================================================================
// INFT Season 3 – লাকি ড্র: সব লজিক এই ফাইলে (স্পিন, ব্র্যাকেট, Telegram পাঠানো)
// ১) দলের নাম বদলাতে হলে নিচের INFT_DRAW.teams তালিকা বদলান (ঠিক ১৬টি নাম)।
// ২) ড্র সম্পূর্ণ র‍্যান্ডম – কোনো ফিক্সড ক্রম নেই।
// =====================================================================
// INFT Season 3 – লটারি ড্র-এর ডাটা (draw.html এই ফাইল থেকে সব নেয়)
// নিয়ম: teams-এ ঠিক ১৬টি নাম থাকতে হবে। নাম বদলাতে হলে শুধু এখানে বদলান।
// এখানকার ক্রমের সাথে ড্র-এর ফলাফলের কোনো সম্পর্ক নেই – এটা শুধু চাকায় নামগুলোর বসার জায়গা।
// ড্রয়ের ক্রম অনুযায়ী: প্রথম ৮ দল = গ্রুপ A, পরের ৮ দল = গ্রুপ B (draw.html নিজে ঠিক করে)।
window.INFT_DRAW = {
  name: "INFT Season 3",
  teams: [
      "চার বন্ধু ফুটবল একাদশ",
      "গণপদ্দী ফুটবল একাদশ",
      "সূর্যদী পৌনে তিনানি পাড়া সমাজকল্যাণ ক্লাব",
      "ভেক্সর এফ সি",
      "সূর্যদ্দী সেঞ্চুরি স্পোর্টিং ক্লাব",
      "কামারিয়া স্পোর্টিং ক্লাব",
      "তিন বন্ধু ফুটবল একাদশ",
      "কামারবাড়ি ইয়াংস্টার স্পোর্টিং ক্লাব",
      "শেরপুর জেলা প্রশিক্ষণ কেন্দ্র",
      "ইউনাইটেড অ্যাথলেটিক স্পোর্টিং ক্লাব",
      "ইমামবাড়ী চৌরাস্তা ফুটবল একাদশ",
      "ফরেন একাদশ",
      "ইমরান ফুটবল একাদশ",
      "পাকুরিয়া বাধাভেদারিয়া ফুটবল একাদশ",
      "কানাশখোলা ভিক্টোরিয়া ক্লাব",
      "বিশ্ব বাজার সমাজ কল্যাণ ক্লাব"
  ]
};

const T=INFT_DRAW.teams;
const COL=["#1e90ff","#ff8a00","#00c6a2","#e52421","#a8147a","#f4b400","#0e4fa3","#2e9e3e"];
const cv=document.getElementById('c'),x=cv.getContext('2d'),S=800,R=380;
let rem=T.map((t,i)=>i),done=[],ang=0,busy=false;
const rnd=n=>{const a=new Uint32Array(1);const lim=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a)}while(a[0]>=lim);return a[0]%n};
function draw(){
 x.clearRect(0,0,S,S);const n=rem.length,s=2*Math.PI/n;
 if(!n){x.fillStyle='#fff';x.font='700 40px Hind Siliguri';x.textAlign='center';x.fillText('ড্র সম্পন্ন!',S/2,S/2);return}
 x.save();x.translate(S/2,S/2);x.rotate(ang);
 rem.forEach((id,i)=>{
  x.beginPath();x.moveTo(0,0);x.arc(0,0,R,i*s,(i+1)*s);x.closePath();
  x.fillStyle=COL[id%COL.length];x.fill();x.lineWidth=4;x.strokeStyle='#fff';x.stroke();
  x.save();x.rotate(i*s+s/2);x.fillStyle='#fff';x.textAlign='right';x.textBaseline='middle';
  let fs=Math.min(26,Math.max(15,s*R*.3));x.font='700 '+fs+'px Hind Siliguri';
  let t=T[id];while(x.measureText(t).width>R-95&&fs>11){fs--;x.font='700 '+fs+'px Hind Siliguri'}
  if(x.measureText(t).width>R-95){while(x.measureText(t+'…').width>R-95)t=t.slice(0,-1);t+='…'}
  x.shadowColor='#0008';x.shadowBlur=4;x.fillText(t,R-22,0);x.restore()});
 x.restore();
 x.beginPath();x.arc(S/2,S/2,R+8,0,7);x.lineWidth=16;x.strokeStyle='#f4d000';x.stroke();
 x.beginPath();x.arc(S/2,S/2,48,0,7);x.fillStyle='#071a45';x.fill();x.lineWidth=6;x.strokeStyle='#f4d000';x.stroke();
 x.fillStyle='#f4d000';x.font='800 24px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('INFT',S/2,S/2)}
function list(){
 document.getElementById('n').textContent=done.length;
 document.getElementById('l').innerHTML=T.map((_,k)=>{const g=k<8?'a':'b',h=(k==0||k==8)?`<li class="gh ${g}">গ্রুপ ${g.toUpperCase()}</li>`:'';return h+(done[k]!==undefined?`<li class="${g}"><i>${k+1}</i>${T[done[k]]}</li>`:`<li class="e"><i>${k+1}</i>—</li>`)}).join('');
 document.getElementById('sp').disabled=busy||!rem.length;renderBr()}
function spin(){
 if(busy||!rem.length)return;busy=true;list();
 const n=rem.length,s=2*Math.PI/n,w=rnd(n);
 const jit=(rnd(1000)/1000-.5)*s*.7;
 const target=-Math.PI/2-(w*s+s/2+jit);
 const cur=((ang%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
 let d=((target-cur)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);
 d+=2*Math.PI*(5+rnd(3));
 const a0=ang,t0=performance.now(),dur=5200+rnd(1500);
 (function f(t){const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);ang=a0+d*e;draw();
  if(p<1)requestAnimationFrame(f);else{const id=rem[w];rem.splice(w,1);done.push(id);busy=false;list();draw();show(id);autoSend()}})(t0)}
function show(id){document.getElementById('k').innerHTML='ড্র নম্বর '+done.length+'<br><span class="gt">গ্রুপ '+(done.length<=8?'A':'B')+'</span>';document.getElementById('w').textContent=T[id];document.getElementById('m').classList.add('on')}
document.getElementById('ok').onclick=()=>document.getElementById('m').classList.remove('on');
document.getElementById('sp').onclick=spin;
document.getElementById('rs').onclick=()=>{if(busy)return;const full=done.length==16;
if(full&&sending){alert('Telegram-এ ছবি যাচ্ছে, কয়েক সেকেন্ড অপেক্ষা করে আবার চাপুন।');return}
if(done.length&&!confirm(full?'ড্র সম্পন্ন হয়েছে। রিসেট করলে আপনি লগআউট হয়ে যাবেন। চালিয়ে যাবেন?':'সব ড্র মুছে নতুন করে শুরু করবেন?'))return;
if(full){location.href='/draw.html?logout';return}
rem=T.map((t,i)=>i);done=[];ang=0;draw();list()};
const LG='assets/logo_color.png';
function fitBr(){const w=document.getElementById('bw'),b=document.getElementById('br');b.style.zoom=Math.max(.42,Math.min(1,(w.clientWidth-20)/1800))}
addEventListener('resize',fitBr);
function renderBr(){
 const W=1800,Y0=130,DY=100,tx=30,tw=310,s2=385,s3=525,s4=665,sw=92;
 let ln='',o='';
 const L=(a,b,c,d,k)=>{ln+=`<line x1='${a}' y1='${b}' x2='${c}' y2='${d}' stroke='${k}' stroke-width='5' stroke-linecap='round'/>`};
 function side(off,left,cls,k,pre){
  const m=v=>left?v:W-v,bx=(v,w)=>left?v:W-v-w;
  const ys=[0,1,2,3,4,5,6,7].map(i=>Y0+i*DY);
  ys.forEach((y,i)=>{const di=off+i,id=done[di],f=id!==undefined;
   o+=`<div class='bt ${cls}${i%2?' alt':''}${f?'':' em'}${f&&di==done.length-1?' nw':''}' style='left:${bx(tx,tw)}px;top:${y-31}px'><u>${di+1}</u>${f?T[id]:'ড্র বাকি'}</div>`});
  const r2=[];
  for(let p=0;p<4;p++){const a=ys[2*p],b=ys[2*p+1],y=(a+b)/2;r2.push(y);
   const xe=m(tx+tw),xv=m(s2-22),xs=m(s2);
   L(xe,a,xv,a,k);L(xe,b,xv,b,k);L(xv,a,xv,b,k);L(xv,y,xs,y,k);
   o+=`<div class='bsl' style='left:${bx(s2,sw)}px;top:${y-22}px'>?</div><div class='bm' style='left:${bx(s2,sw)}px;top:${y+24}px'>ম্যাচ ${pre}${p+1}</div>`}
  const r3=[];
  for(let q=0;q<2;q++){const a=r2[2*q],b=r2[2*q+1],y=(a+b)/2;r3.push(y);
   const xe=m(s2+sw),xv=m(s3-22),xs=m(s3);
   L(xe,a,xv,a,k);L(xe,b,xv,b,k);L(xv,a,xv,b,k);L(xv,y,xs,y,k);
   o+=`<div class='bsl' style='left:${bx(s3,sw)}px;top:${y-22}px'>?</div><div class='bm' style='left:${bx(s3,sw)}px;top:${y+24}px'>সেমি ${pre}${q+1}</div>`}
  const a=r3[0],b=r3[1],y=(a+b)/2,xe=m(s3+sw),xv=m(s4-22),xs=m(s4);
  L(xe,a,xv,a,k);L(xe,b,xv,b,k);L(xv,a,xv,b,k);L(xv,y,xs,y,k);
  o+=`<div class='bsl w' style='left:${bx(s4,104)}px;top:${y-26}px'>★</div><div class='bm' style='left:${bx(s4,104)}px;top:${y+30}px;width:104px;color:#f4d000'>গ্রুপ ${pre} চ্যাম্প</div>`;
  return{y,edge:m(s4+104)}}
 const A=side(0,true,'A','#4db8ff','A'),B=side(8,false,'B','#ffa04d','B');
 L(A.edge,A.y,810,A.y,'#f4d000');L(B.edge,B.y,990,B.y,'#f4d000');
 const HT=`<svg width='1800' height='880'>${ln}</svg>${o}<div class='rb a' style='left:30px;top:20px'>গ্রুপ A</div><div class='rb b' style='left:1440px;top:20px'>গ্রুপ B</div><img class='bl' src='${LG}'><div class='bf t' style='top:${A.y-92}px'>🏆 ফাইনাল</div><div class='bf x' style='top:${A.y-40}px'>A ⚔ B</div><div class='bf c' style='top:${A.y+60}px'>🏆<small>চ্যাম্পিয়ন</small></div>`;
 document.getElementById('br').innerHTML=HT;document.getElementById('cb').innerHTML=HT;fitBr()}
const $=id=>document.getElementById(id);
try{$('pw').value=sessionStorage.getItem('inftpw')||''}catch(e){}
$('pw').oninput=()=>{try{sessionStorage.setItem('inftpw',$('pw').value)}catch(e){}};
function capt(fin){
 if(fin){let s='🏆 '+INFT_DRAW.name+' – ড্র সম্পন্ন!\n';['A','B'].forEach((g,k)=>{s+=`\n📌 গ্রুপ ${g}\n`;for(let i=0;i<8;i++){const id=done[k*8+i];if(id!==undefined)s+=`${i+1}. ${T[id]}\n`}});return s}
 const n=done.length;return `🎡 ${INFT_DRAW.name} – ড্র #${n}\n✅ ${T[done[n-1]]}\n➡️ গ্রুপ ${n<=8?'A':'B'}`}
let sending=0;async function send(f){sending++;try{await send0(f)}finally{sending--}}
async function send0(fin){
 const st=$('tgs'),pw=$('pw').value;
 if(!done.length){st.textContent='আগে অন্তত একবার স্পিন করুন।';return}
 if(!pw){st.textContent='🔑 Admin পাসওয়ার্ড দিন, তবেই Telegram-এ যাবে।';return}
 st.textContent='⏳ ছবি তৈরি হচ্ছে…';
 try{
  await document.fonts.ready;
  const c=await html2canvas($('cap'),{scale:1,backgroundColor:'#071a45',useCORS:true,logging:false});
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));
  const f=new FormData();f.set('pw',pw);f.set('caption',capt(fin));if(fin)f.set('doc','1');f.set('image',blob,'inft-draw.jpg');
  st.textContent='📤 Telegram-এ পাঠানো হচ্ছে…';
  const r=await fetch('/api/draw',{method:'POST',body:f}),j=await r.json().catch(()=>({}));
  st.textContent=r.ok&&j.ok?'✅ Telegram-এ গেছে':'❌ '+(r.status==401?'পাসওয়ার্ড ভুল':(j.error||'পাঠানো যায়নি'));
 }catch(e){st.textContent='❌ সমস্যা: '+e.message}}
function autoSend(){if(done.length==16)send(true);else if($('auto').checked)send(false)}
$('tgb').onclick=()=>send(done.length==16);
Promise.all([document.fonts.load('700 20px "Hind Siliguri"'),document.fonts.load('800 20px Poppins')]).catch(()=>{}).then(()=>{draw();list()});
