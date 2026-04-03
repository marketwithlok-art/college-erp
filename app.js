async function api(url, method="GET", body=null){
  const opts = {method, headers:{}};
  if(body){
    opts.headers["Content-Type"]="application/json";
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(url, opts);
  const data = await res.json().catch(()=>({}));
  if(!res.ok) throw (data.error || "Request failed");
  return data;
}
function fmtINR(x){
  try{return Number(x||0).toLocaleString("en-IN");}catch(e){return String(x||0);}
}
