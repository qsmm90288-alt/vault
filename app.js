const saved=localStorage.getItem("chatData");
if(saved)Object.assign(d,JSON.parse(saved));
const oldSend=send;
send=function(){oldSend();localStorage.setItem("chatData",JSON.stringify(d));};
function clr(){d[ch]=[];localStorage.setItem("chatData",JSON.stringify(d));render()}
const st={};
function setSt(s){st[u]=s;renderSt()}
function renderSt(){const el=document.getElementById("stList");if(!el)return;const k=Object.keys(st);el.innerHTML=k.length?k.map(x=>`<div>${x}: <b>${st[x]}</b></div>`).join(""):"<span>لا توجد حالات مسجلة بعد.</span>"}
