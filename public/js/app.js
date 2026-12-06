const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),inr=n=>'₹'+Number(n).toLocaleString('en-IN'),today=()=>new Date().toISOString().slice(0,10);
async function api(p,m,b){const r=await fetch('/api/'+p,{method:m||'GET',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(localStorage.t||'')},body:b?JSON.stringify(b):undefined});
 const d=await r.json().catch(()=>({}));if(r.status===401&&localStorage.t)logout();if(!r.ok)throw new Error(d.error||'Something went wrong');return d}
function logout(){localStorage.clear();location='/'}
function toast(m,e){const t=document.createElement('div');t.className='toast'+(e?' err':'');t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2800)}
function shell(page){if(!localStorage.t){location='/';return}
 const L=[['dashboard','📊 Dashboard'],['workers','👷 Workers'],['attendance','🗓️ Attendance'],['wages','🧮 Wages'],['payments','💸 Payments']];if(localStorage.r==='admin')L.push(['admin','🛡️ Admin']);
 $('#nav').innerHTML='<span class=brand>🏗️ LabourTrack</span>'+L.map(([p,t])=>`<a href=${p}.html class="${p===page?'on':''}">${t}</a>`).join('')+'<button onclick=logout()>Logout</button>'}
function count(){document.querySelectorAll('b[data-v]').forEach(e=>{const v=+e.dataset.v,m=e.dataset.m==='1';let i=0;const t=setInterval(()=>{i++;const x=Math.round(v*i/25);e.textContent=m?inr(x):x;if(i>=25)clearInterval(t)},25)})}
async function run(f){try{await f()}catch(e){toast(e.message,1)}}
