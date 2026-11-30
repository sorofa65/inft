// Netlify Function: /api/draw -> Telegram (lottery bracket image). env: ADMIN_PASSWORD, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID (optional TELEGRAM_DRAW_CHAT_ID)
export const config={path:'/api/draw'};
export default async(req)=>{
  if(req.method!=='POST')return new Response('no',{status:405});
  const e=process.env,f=await req.formData();
  if(!e.ADMIN_PASSWORD||f.get('pw')!==e.ADMIN_PASSWORD)return Response.json({ok:false,error:'wrong password'},{status:401});
  const img=f.get('image');if(!img||!img.size)return Response.json({ok:false,error:'no image'},{status:400});
  const chat=e.TELEGRAM_DRAW_CHAT_ID||e.TELEGRAM_CHAT_ID;
  const send=async(m,key,name,cap)=>{const b=new FormData();b.set('chat_id',chat);if(cap)b.set('caption',cap.slice(0,1000));b.set(key,img,name);
    const r=await fetch(`https://api.telegram.org/bot${e.TELEGRAM_BOT_TOKEN}/${m}`,{method:'POST',body:b});return r.json().catch(()=>({ok:false,description:'bad response'}))};
  const a=await send('sendPhoto','photo','inft-draw.jpg',String(f.get('caption')||''));
  if(!a.ok)return Response.json({ok:false,error:a.description},{status:502});
  if(f.get('doc'))await send('sendDocument','document','inft-bracket-hd.jpg','📎 HD ফাইল (সেভ করার জন্য)');
  return Response.json({ok:true});
};
