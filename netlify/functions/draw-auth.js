// Netlify Edge Function: /draw.html-e sundor login page + session cookie (12 ghonta).
// Username/password code-e lekha nei. Netlify -> Environment variables: DRAW_USER, DRAW_PASS
const U=()=>Netlify.env.get('DRAW_USER'),P=()=>Netlify.env.get('DRAW_PASS');
const enc=new TextEncoder();
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const same=(a,b)=>{if(a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0};
async function sign(msg){
  const k=await crypto.subtle.importKey('raw',enc.encode('inft-draw|'+U()+'|'+P()),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  return hex(await crypto.subtle.sign('HMAC',k,enc.encode(msg)));
}
async function valid(req){
  const c=(req.headers.get('cookie')||'').match(/(?:^|;\s*)inft_draw=(\d+)\.([0-9a-f]+)/);
  if(!c||+c[1]<Date.now())return false;
  return same(c[2],await sign(c[1]));
}
const HTML=err=>`<!doctype html><html lang="bn"><head><meta charset="utf-8"><title>লগইন – INFT Season 3</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<link rel="stylesheet" href="/assets/fonts.css">
<style>
*{box-sizing:border-box;margin:0}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;font-family:'Hind Siliguri',Poppins,sans-serif;color:#fff;
background:linear-gradient(160deg,#061a3de6,#071a45cc 50%,#040d26f2),url(/assets/banner.jpg) center/cover fixed #071a45}
.card{width:100%;max-width:410px;background:#ffffff14;border:1px solid #ffffff38;border-radius:26px;padding:34px 28px 28px;text-align:center;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 20px 60px #000a}
.lg{width:112px;height:112px;margin:-78px auto 10px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;border:5px solid #f4d000;box-shadow:0 8px 24px #0009}
.lg img{width:78px}
h1{font:800 30px Poppins,sans-serif;letter-spacing:1px;margin-top:8px}h1 span{color:#f4d000}
.sub{color:#cfe0ff;font-size:16px;margin:2px 0 22px}
label{display:block;text-align:left;font-weight:700;font-size:15px;margin:0 0 5px 4px;color:#ffe680}
.f{position:relative;margin-bottom:16px}
input{width:100%;padding:14px 16px;border-radius:14px;border:2px solid transparent;background:#fff;color:#111;font:500 18px 'Hind Siliguri',sans-serif;outline:0}
input:focus{border-color:#f4d000;box-shadow:0 0 0 4px #f4d00044}
.eye{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;font-size:20px;cursor:pointer;padding:6px 8px}
.btn{width:100%;margin-top:6px;padding:14px;border:0;border-radius:40px;cursor:pointer;font:800 21px 'Hind Siliguri',sans-serif;color:#3a2400;background:linear-gradient(135deg,#f4d000,#ff9d00);box-shadow:0 6px 18px #0008}
.btn:active{transform:scale(.98)}
.er{background:#e5242133;border:1px solid #ff6b68;color:#ffd0ce;border-radius:12px;padding:9px 12px;margin-bottom:16px;font-weight:600}
.ft{margin-top:18px;font-size:13px;color:#9fb6e6}
</style></head><body>
<form class="card" method="post" action="/draw.html" autocomplete="on">
<div class="lg"><img src="/assets/logo_color.png" alt="INFT"></div>
<h1>INFT <span>SEASON 3</span></h1>
<p class="sub">🎡 লাকি ড্র – শুধু অ্যাডমিনের জন্য</p>
${err?'<div class="er">❌ ইউজারনেম বা পাসওয়ার্ড ভুল হয়েছে</div>':''}
<div class="f"><label for="u">ইউজারনেম</label><input id="u" name="u" required autofocus autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Username"></div>
<div class="f"><label for="p">পাসওয়ার্ড</label><input id="p" name="p" type="password" required autocomplete="current-password" placeholder="••••••••"><button type="button" class="eye" id="e" aria-label="পাসওয়ার্ড দেখান">👁️</button></div>
<button class="btn" type="submit">🔓 লগইন করুন</button>
<div class="ft">Imambari Night Football Tournament 2026</div>
</form>
<script>var p=document.getElementById('p');document.getElementById('e').onclick=function(){p.type=p.type=='password'?'text':'password'}</script>
</body></html>`;
const page=err=>new Response(HTML(err),{status:err?401:200,headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});
export default async(req,ctx)=>{
  if(!U()||!P())return new Response('DRAW_USER / DRAW_PASS Netlify-te set kora nei',{status:500});
  if(req.method==='POST'){
    const f=await req.formData();
    if(same(String(f.get('u')||'').trim().toLowerCase(),U().toLowerCase())&&same(String(f.get('p')||''),P())){
      const exp=Date.now()+12*3600e3;
      return new Response(null,{status:303,headers:{Location:'/draw.html','Set-Cookie':`inft_draw=${exp}.${await sign(String(exp))}; Path=/; Max-Age=43200; HttpOnly; Secure; SameSite=Lax`,'Cache-Control':'no-store'}});
    }
    await new Promise(r=>setTimeout(r,900));
    return page(true);
  }
  if(new URL(req.url).searchParams.has('logout'))
    return new Response(HTML(false),{status:200,headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','Set-Cookie':'inft_draw=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax'}});
  if(await valid(req)){const r=await ctx.next();try{r.headers.set('Cache-Control','private, no-store')}catch(e){}return r}
  return page(false);
};
export const config={path:['/draw','/draw.html']};
