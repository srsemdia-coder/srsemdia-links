const ADMIN_HASH="4750c50f0561e129e582b7dc02b4ad98c9533d5f58497ffa16052da305ae3374";
async function sha256(text){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");}
export default {
  async fetch(request, env) {
    const url=new URL(request.url);
    if (url.pathname==="/admin/dados" && request.method==="POST") {
      const auth=request.headers.get("authorization")||"";
      const token=auth.replace(/^Bearer\s+/i,"");
      if (!token || await sha256(token)!==ADMIN_HASH) return new Response("unauthorized",{status:401});
      const body=await request.text();
      if (!body.includes("window.SRS_LINKS")) return new Response("invalid",{status:400});
      await env.LINKS_KV.put("dados.js", body);
      return new Response("ok",{status:200});
    }
    if (url.pathname==="/dados.js") {
      const dados=await env.LINKS_KV.get("dados.js");
      if (dados) return new Response(dados,{headers:{"content-type":"application/javascript; charset=utf-8","cache-control":"no-store"}});
    }
    return env.ASSETS.fetch(request);
  }
};
