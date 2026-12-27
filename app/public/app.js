// Journey, topics, review and log pages. Topic page and library are in study.js
const R=window.ROADMAP,$=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STEPS=[['Understand','Explain the concept and the problem it solves.'],['Apply','Use it in a practical architecture or engineering exercise.'],['Defend','Compare alternatives and explain trade-offs.'],['Troubleshoot','Diagnose behavior under overload, partial failure, and changing requirements.']];
const LEVELS=['Beginner','Intermediate','Advanced'],chip=t=>`<span class="chip ${t.level.toLowerCase()}">${t.level}</span>`;
const GAPS=[1,3,7,14,30];
const T=R.flatMap(p=>p.sections.flatMap(s=>s.topics.map(t=>Object.assign(t,{p,s}))));
const byId=new Map(T.map(t=>[t.id,t]));
const day=(n=0,d=new Date())=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const nice=s=>{if(s===day())return'Today';if(s===day(-1))return'Yesterday';const[y,m,d]=s.split('-');return new Date(y,m-1,d).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})};
const demo=new URLSearchParams(location.search).has('sample');
const blank=()=>({topics:{},log:[]});
let S=blank();
if(demo){
  T.slice(0,34).forEach((t,i)=>{const ago=27-Math.floor(i/1.25);S.topics[t.id]={m:[true,true,true,true],due:day(i%8?1+i%9:0),r:1};S.log.push({d:day(-ago),id:t.id,done:true})});
  S.log.push({d:day(),text:'Estimated storage for 2 TB a day. I forgot replication the first time.'});
}
// Topics you added yourself are kept with your notes: S.mine = [{id, t, level, s: section id}]
function placeMine(){
  const secs=R.flatMap(p=>p.sections);
  secs.forEach(s=>{s.topics=s.topics.filter(t=>!t.mine)});
  (S.mine||[]).forEach(x=>{const s=secs.find(s=>s.id===x.s)||secs.find(s=>s.id.split('.')[0]===x.s.split('.')[0])||secs[0];s.topics.push({id:x.id,t:x.t,level:x.level,covers:[],mine:true})});
  secs.forEach(s=>s.topics.sort((a,b)=>LEVELS.indexOf(a.level)-LEVELS.indexOf(b.level)));
  T.splice(0,T.length,...R.flatMap(p=>p.sections.flatMap(s=>s.topics.map(t=>Object.assign(t,{p,s})))));
  byId.clear();T.forEach(t=>byId.set(t.id,t));
}
let adding='',editT='',lastLevel='Beginner';
const topicForm=(x,sid)=>`<form class="addt" data-sec="${esc(sid)}" data-id="${esc(x?.id||'')}"><input id="tname" aria-label="Topic name" placeholder="Topic name" maxlength="120" required autocomplete="off" value="${esc(x?.t||'')}"><select id="tlevel" aria-label="Level">${LEVELS.map(l=>`<option${l===(x?.level||lastLevel)?' selected':''}>${l}</option>`).join('')}</select><button class="btn go">${x?'Save':'Add'}</button><button class="sm" type="button" data-tcancel>Cancel</button><p class="err" id="terr" role="alert"></p></form>`;
const redrawTopics=focus=>{keep(render);if(focus)document.querySelector(focus)?.focus()};
function saveTopic(form){
  const name=$('#tname').value.trim().replace(/\s+/g,' '),level=$('#tlevel').value,id=form.dataset.id;if(!name)return;
  const same=T.find(t=>t.id!==id&&t.t.toLowerCase()===name.toLowerCase());
  if(same){$('#terr').textContent=`You already have this topic in ${same.p.short}, ${same.s.title}.`;return}
  if(id)Object.assign(S.mine.find(x=>x.id===id),{t:name,level});
  else{(S.mine||=[]).push({id:'my-'+uid(),t:name,level,s:form.dataset.sec});lastLevel=level;if(lv!=='all'&&lv!==level)lv='all';if(f==='Done')f='all'}
  const sec=form.dataset.sec;adding=editT='';save();redrawTopics(id?'[data-tedit]':`[data-addt="${sec}"]`);toast(id?'Topic saved':'Topic added');
}
function deleteTopic(id){
  const i=S.mine.findIndex(x=>x.id===id),x=S.mine[i],t=byId.get(id),notes=S.topics[id],n=savedCount(t);
  if(n&&!confirm(`Delete "${x.t}" and its ${n} saved item${n===1?'':'s'}?`))return;
  S.mine.splice(i,1);delete S.topics[id];save();location.hash='#/topics/'+t.p.id;
  toast('Topic deleted',()=>{S.mine.splice(Math.min(i,S.mine.length),0,x);if(notes)S.topics[id]=notes;save();keep(render)});
}
const steps=t=>(S.topics[t.id]?.m||[]).filter(Boolean).length;
const list=p=>p.sections.flatMap(s=>s.topics);
const mastered=a=>a.filter(t=>steps(t)===4).length;
const share=a=>a.length?mastered(a)/a.length*100:0;
const isDone=t=>steps(t)===4;
const next=()=>T.find(t=>!isDone(t));
const due=()=>T.filter(t=>S.topics[t.id]?.due&&S.topics[t.id].due<=day());
const item=(t,where)=>`<li><button class="t" data-t="${esc(t.id)}"><span class="tick${isDone(t)?' on':''}" role="img" aria-label="${isDone(t)?'Done':'Not done'}"></span><span>${esc(t.t)}${where?`<br><small>${esc(t.p.short)}, ${esc(t.s.title)}</small>`:''}</span><small class="end">${savedCount(t)?savedCount(t)+' saved':''}${chip(t)}</small></button></li>`;

function journey(){
  const n=next(),sec=n?.s,mainline=R.filter(p=>+p.id),d=due().length;
  return `<div class="band"><div class="in"><div class="lead">${n?`<div><p class="soft">Up next in ${esc(n.p.short)}</p><h1>${esc(n.t)}</h1></div><div class="row">${d?`<a class="btn" href="#/review">Review ${d}</a>`:''}<button class="btn go" data-t="${esc(n.id)}">Open topic</button></div>`:'<h1>You have finished every topic</h1><a class="btn go" href="#/review">Go to review</a>'}</div>
  <div class="map" id="map"><svg aria-hidden="true"></svg>${mainline.map(p=>`<button class="st${n?.p===p?' now':''}" data-go="${p.id}" style="--p:${share(list(p))}%"><i><span>${p.id}</span></i><b>${esc(p.short)}</b><small>${mastered(list(p))} of ${list(p).length}</small></button>`).join('')}</div>
  <div class="two"><div>${sec?`<h2>${esc(sec.title)}</h2><ul class="list">${sec.topics.map(t=>item(t)).join('')}</ul>`:''}</div>
  <div><h2>Progress</h2>${LEVELS.map(l=>{const a=T.filter(t=>t.level===l);return`<div class="lv"><div><b>${l}</b><span class="soft">${mastered(a)} of ${a.length}</span></div><div class="bar"><i style="width:${share(a)}%"></i></div></div>`}).join('')}</div></div></div></div>`;
}
function drawMap(){
  const m=$('#map');if(!m)return;
  const W=m.clientWidth,C=W>1000?6:W>600?4:2,w=W/C,H=138,top=28,st=[...m.querySelectorAll('.st')];
  m.style.height=Math.ceil(st.length/C)*H+16+'px';
  const pos=st.map((e,i)=>{const r=Math.floor(i/C),k=i%C,c=r%2?C-1-k:k;return{x:w*(c+.5),y:top+r*H,r}});
  st.forEach((e,i)=>{e.style.left=pos[i].x+'px';e.style.top=pos[i].y-22+'px';e.style.width=w-46+'px'});
  m.querySelector('svg').innerHTML=pos.slice(1).map((b,i)=>{const a=pos[i],q=a.r%2?-1:1,e=a.x+q*(w/2-10),g=16*q;
    const d=a.r===b.r?`M${a.x} ${a.y}H${b.x}`:`M${a.x} ${a.y}H${e-g}Q${e} ${a.y} ${e} ${a.y+16}V${b.y-16}Q${e} ${b.y} ${e-g} ${b.y}H${b.x}`;
    return`<path d="${d}" fill="none" stroke="var(--line)" stroke-width="3"/>`}).join('');
}
let q='',f='all',lv='all';
const match=t=>(lv==='all'||t.level===lv)&&(f==='all'||(f==='Done')===isDone(t))&&(!q||(t.t+' '+t.s.title+' '+t.covers.join(' ')).toLowerCase().includes(q.toLowerCase()));
function results(id){
  if(q){const a=T.filter(match);return`<h2>${a.length} matching topic${a.length===1?'':'s'}</h2>${a.length?`<ul class="list">${a.slice(0,200).map(t=>item(t,1)).join('')}</ul>${a.length>200?'<p class="soft">Showing the first 200. Type more to narrow it down.</p>':''}`:'<p class="empty">Try a shorter word, or set the filter to all topics.</p>'}`}
  const p=R.find(p=>p.id===id);let g='';
  const secs=p.sections.map(s=>{const a=s.topics.filter(match);if(!a.length)return'';const h=s.group&&s.group!==g?`<h2 style="margin-top:36px">${esc(g=s.group)}</h2>`:'';
    return h+`<section class="s"><header><h3>${s.id==='F'?'':esc(s.id.replace('11-','Problem '))+' '}${esc(s.title)}</h3><span class="soft">${mastered(s.topics)} of ${s.topics.length}</span></header><ul class="list">${a.map(t=>item(t)).join('')}</ul>${q?'':adding===s.id?topicForm(null,s.id):`<button class="sm add plusadd" data-addt="${esc(s.id)}"><svg class="lg ln" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Add topic</button>`}</section>`}).join('');
  return`<h1 style="margin-bottom:6px">${esc(p.title)}</h1><p class="soft">Priority: ${esc(p.priority)}${p.prerequisites?`. Before this: ${esc(p.prerequisites)}`:''}</p>
  ${p.extras.length?`<div style="margin-top:18px">${p.extras.map(e=>`<details><summary>${esc(e.title)}</summary><ul>${e.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></details>`).join('')}</div>`:''}${secs||'<p class="empty">No topics in this phase match the filter.</p>'}`;
}
function topics(id){
  return`<div class="band"><div class="in top"><div class="tools"><input id="q" type="search" aria-label="Search all topics" placeholder="Search all ${T.length} topics" value="${esc(q)}"><select id="f" aria-label="Filter by status">${[['all','All topics'],['Not done','Not done'],['Done','Done']].map(([v,l])=>`<option value="${v}"${v===f?' selected':''}>${l}</option>`).join('')}</select><select id="lv" aria-label="Filter by level"><option value="all">All levels</option>${LEVELS.map(l=>`<option${l===lv?' selected':''}>${l}</option>`).join('')}</select></div>
  <div class="cols"><nav class="ph" aria-label="Phases">${R.map(p=>`<a href="#/topics/${p.id}"${p.id===id?' aria-current="page"':''}><span>${esc(p.short)}</span><span>${mastered(list(p))}/${list(p).length}</span></a>`).join('')}</nav>
  <select id="pick" aria-label="Phase">${R.map(p=>`<option value="${p.id}"${p.id===id?' selected':''}>${+p.id?p.id+'. ':''}${esc(p.short)}</option>`).join('')}</select><div id="res">${results(id)}</div></div></div></div>`;
}
function review(){
  const a=due(),up=T.filter(t=>S.topics[t.id]?.due>day()).sort((x,y)=>S.topics[x.id].due<S.topics[y.id].due?-1:1).slice(0,10);
  return`<div class="band"><div class="page"><h1>${a.length?`${a.length} topic${a.length===1?'':'s'} to review today`:'Nothing to review today'}</h1><p class="soft" style="margin-top:8px">Try to explain each topic from memory first. If you remember it, it comes back after a longer gap: ${GAPS.join(', ')} days. If not, it comes back tomorrow.</p><div style="margin-top:20px">${a.length?`<ul class="list">${a.map(t=>`<li class="row" style="justify-content:space-between;padding:12px 0"><span style="flex:1 1 300px"><b>${esc(t.t)}</b><br><a href="#/topic/${esc(t.id)}">Open my notes</a></span><span class="row"><button class="btn" data-rev="0" data-id="${esc(t.id)}">Forgot</button><button class="btn go" data-rev="1" data-id="${esc(t.id)}">Remembered</button></span></li>`).join('')}</ul>`:up.length?'':'<p class="empty">Topics appear here the day after you mark them as done.</p>'}
  ${up.length?`<h2 style="margin-top:36px">Coming up</h2><ul class="list">${up.map(t=>`<li class="row" style="justify-content:space-between;padding:12px 0"><span>${esc(t.t)}</span><span class="soft">${nice(S.topics[t.id].due)}</span></li>`).join('')}</ul>`:''}</div></div>`;
}
function log(){
  const days=[...new Set(S.log.map(e=>e.d))].sort().reverse(),cnt=d=>S.log.filter(e=>e.d===d&&e.id).length,span=[...Array(28)].map((_,i)=>day(i-27)),max=Math.max(1,...span.map(cnt));
  return`<div class="band"><div class="page"><h1>${days.length?`${days.length} day${days.length===1?'':'s'} on the road`:'Your log starts today'}</h1>
  ${days.length?`<p class="soft" style="margin-top:20px">Topics done or reviewed each day, last 4 weeks. Most in a day: ${Math.max(...span.map(cnt))}.</p><div class="wk" role="img" aria-label="Topics done or reviewed each day over the last 4 weeks">${span.map(d=>`<i title="${nice(d)}: ${cnt(d)}" style="height:${cnt(d)/max*100}%"></i>`).join('')}</div><div class="row soft" style="justify-content:space-between"><span>${nice(span[0])}</span><span>Today</span></div>`:''}
  <form id="add" style="margin:28px 0"><label for="entry" style="font-weight:600">What did you learn today?</label><textarea id="entry" rows="3" required style="margin:8px 0 12px"></textarea><button class="btn go">Add to log</button></form>
  ${days.map(d=>`<div class="day"><h3>${nice(d)}</h3><div>${S.log.filter(e=>e.d===d&&e.text).map(e=>`<p style="white-space:pre-wrap;margin-bottom:8px">${esc(e.text)} <button class="btn" style="min-height:44px;padding:2px 12px;border-width:1px" data-del="${S.log.indexOf(e)}">Delete</button></p>`).join('')}<ul>${[...new Set(S.log.filter(e=>e.d===d&&byId.has(e.id)).map(e=>e.id))].map(id=>`<li>${esc(byId.get(id).t)}: ${S.log.filter(e=>e.d===d&&e.id===id).map(e=>e.done?'done':e.step==null?'reviewed':STEPS[e.step][0].toLowerCase()).join(', ')}</li>`).join('')}</ul></div></div>`).join('')}
  <h2 style="margin-top:36px">Backup</h2><p class="soft" style="margin:6px 0 14px">${online?'Everything is saved in your private online storage, with a dated copy for each day you study.':"Everything is saved on this Mac in the project's data folder, with a dated copy for each day you study. To back up images and recordings too, copy that whole folder."} The download below has your text and progress only.</p><div class="row"><button class="btn" id="exp">Download backup</button><button class="btn" id="imp">Restore backup</button><input type="file" id="file" accept=".json" hidden></div><p id="msg" role="status" style="margin-top:10px"></p></div></div>`;
}
const route=()=>{const h=decodeURIComponent(location.hash);if(h.startsWith('#/topic/')&&byId.has(h.slice(8)))return{v:'topic',id:h.slice(8)};const[,v='journey',id]=h.split('/');return{v:['topics','library','review','log'].includes(v)?v:'journey',id:R.some(p=>p.id===id)?id:(next()||T[0]).p.id}};
function render(){
  placeMine();
  const{v,id}=route(),d=due().length;
  $('#nav').innerHTML=[['journey','Journey'],['topics','Topics'],['library','Library'],['review','Review'+(d?` (${d})`:'')],['log','Log']].map(([k,l])=>`<a href="#/${k}"${k===v||(k==='topics'&&v==='topic')?' aria-current="page"':''}>${l}</a>`).join('');
  $('#main').innerHTML={journey,topics:()=>topics(id),topic:()=>topicPage(id),library,review,log}[v]();drawMap();if(v==='topic')afterTopic();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if(D.addt){adding=D.addt;redrawTopics('#tname')}
  else if('tcancel'in D){const s=adding;adding=editT='';redrawTopics(s?`[data-addt="${s}"]`:'[data-tedit]')}
  else if(D.tedit){editT=D.tedit;redrawTopics('#tname')}
  else if(D.tdel)deleteTopic(D.tdel);
  else if(D.t)location.hash='#/topic/'+D.t;
  else if(D.go)location.hash='#/topics/'+D.go;
  else if(D.rev){const x=S.topics[D.id];if(+D.rev)x.r=Math.min(GAPS.length-1,(x.r||0)+1);else x.r=0;x.due=day(GAPS[x.r]);S.log.push({d:day(),id:D.id});save();render()}
  else if(D.del){S.log.splice(+D.del,1);save();render()}
  else if(b.id==='exp'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download='system-design-journey-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
  else if(b.id==='imp')$('#file').click();
});
document.addEventListener('change',async e=>{const x=e.target;
  if(x.id==='pick')location.hash='#/topics/'+x.value;
  else if(x.id==='lv'){lv=x.value;$('#res').innerHTML=results(route().id)}
  else if(x.id==='f'){f=x.value;$('#res').innerHTML=results(route().id)}
  else if(x.id==='file'&&x.files[0]){try{const j=JSON.parse(await x.files[0].text());if(!j||typeof j.topics!=='object'||!j.topics||!Array.isArray(j.log))throw 0;
    if(confirm('Replace your current progress with this backup?')){S=migrate(j);save();render();$('#msg').textContent='Backup restored.'}}catch{$('#msg').textContent='That file is not a backup from this tracker. Your progress is unchanged.'}x.value=''}
});
document.addEventListener('input',e=>{const x=e.target;
  if(x.id==='q'){q=x.value.trim();$('#res').innerHTML=results(route().id)}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.matches('.addt'))return saveTopic(e.target);if(e.target.id!=='add')return;const v=$('#entry').value.trim();if(v){S.log.push({d:day(),text:v});save();render()}});
