// Cloudflare Pages: /draw.html page-e username + password lagbe (browser-er login box).
// Username/password code-e lekha nei; Cloudflare dashboard -> Environment variables: DRAW_USER, DRAW_PASS
const same=(a,b)=>{if(a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0};
export async function onRequest({request,env,next}){
  const p=new URL(request.url).pathname.replace(/\/+$/,'');
  if(p!=='/draw'&&p!=='/draw.html')return next();
  const [t,b]=(request.headers.get('authorization')||'').split(' ');
  if(t==='Basic'&&b&&env.DRAW_USER&&env.DRAW_PASS){
    let d='';try{d=atob(b)}catch(e){}
    const i=d.indexOf(':');
    if(i>0&&same(d.slice(0,i),env.DRAW_USER)&&same(d.slice(i+1),env.DRAW_PASS))return next();
  }
  return new Response('Login dorkar',{status:401,headers:{'WWW-Authenticate':'Basic realm="INFT Draw", charset="UTF-8"','Cache-Control':'no-store','Content-Type':'text/plain; charset=utf-8'}});
}
