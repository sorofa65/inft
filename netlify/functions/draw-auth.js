// Netlify Edge Function: /draw.html page-e username + password lagbe.
// Username/password code-e lekha nei; Netlify -> Site configuration -> Environment variables: DRAW_USER, DRAW_PASS
const same=(a,b)=>{if(a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0};
export default async (request, context) => {
  const U=Netlify.env.get('DRAW_USER'),P=Netlify.env.get('DRAW_PASS');
  const [t,b]=(request.headers.get('authorization')||'').split(' ');
  if(t==='Basic'&&b&&U&&P){
    let d='';try{d=atob(b)}catch(e){}
    const i=d.indexOf(':');
    if(i>0&&same(d.slice(0,i),U)&&same(d.slice(i+1),P))return context.next();
  }
  return new Response('Login dorkar',{status:401,headers:{'WWW-Authenticate':'Basic realm="INFT Draw", charset="UTF-8"','Cache-Control':'no-store','Content-Type':'text/plain; charset=utf-8'}});
};
export const config={path:['/draw','/draw.html']};
