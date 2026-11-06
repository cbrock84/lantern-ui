import { useState, useEffect, useCallback } from "react";

const MOCK_BOOKS = [
  { type:"puzzle",   title:"Dinosaur Adventure Puzzle Book",           cover_url:"https://www.canva.com/design/DAHG9laTfNc", cover_skipped:false },
  { type:"activity", title:"Unicorn Dreams Coloring & Handwriting",    cover_url:"", cover_skipped:false },
  { type:"workbook", title:"Ocean Math Workbook — 3rd Grade",          cover_url:"", cover_skipped:false, grade:"3rd Grade", subject:"Math" },
  { type:"workbook", title:"Sight Words for Kindergarten — Homeschool",cover_url:"", cover_skipped:true,  grade:"Kindergarten", subject:"Reading & ELA" },
  { type:"workbook", title:"Space Science Workbook — 5th Grade",       cover_url:"", cover_skipped:false, grade:"5th Grade", subject:"Science" },
];
const SUBJECTS = ["All","Math","Reading & ELA","Writing","Science","Social Studies","Critical Thinking"];
const GRADES   = ["All","Pre-K","Kindergarten","1st Grade","2nd Grade","3rd Grade","4th Grade","5th Grade"];
const SCHEDULE_OPTIONS = [
  {label:"Daily at 2am",  cron:"0 2 * * *"},
  {label:"Weekly (Sun)",  cron:"0 2 * * 0"},
  {label:"Twice a week",  cron:"0 2 * * 0,3"},
  {label:"Every 3 days",  cron:"0 2 */3 * *"},
];
const TYPE_COLORS = {puzzle:"#3b82f6",activity:"#8b5cf6",workbook:"#f59e0b"};
const SUGGESTED = [
  {name:"Reading Rockets",       url:"https://www.readingrockets.org",         tag:"ELA"},
  {name:"Khan Academy",          url:"https://www.khanacademy.org",            tag:"Math"},
  {name:"NSTA (Science)",        url:"https://www.nsta.org",                   tag:"Science"},
  {name:"Edutopia",              url:"https://www.edutopia.org",               tag:"All"},
  {name:"Scholastic Teachers",   url:"https://www.scholastic.com/teachers",    tag:"All"},
  {name:"Education.com",         url:"https://www.education.com/worksheets",   tag:"All"},
  {name:"Teaching Channel",      url:"https://www.teachingchannel.com",        tag:"All"},
];

function uid() { return Math.random().toString(36).slice(2,9); }

function PulsingDot({color}) {
  return (
    <span style={{position:"relative",display:"inline-block",width:10,height:10}}>
      <span style={{position:"absolute",inset:0,borderRadius:"50%",background:color,opacity:0.4,animation:"ping 1.2s cubic-bezier(0,0,0.2,1) infinite"}}/>
      <span style={{position:"absolute",inset:0,borderRadius:"50%",background:color}}/>
    </span>
  );
}

function Ticker({value,label}) {
  const [d,setD]=useState(0);
  useEffect(()=>{let s=0,step=Math.ceil(value/40);const t=setInterval(()=>{s=Math.min(s+step,value);setD(s);if(s>=value)clearInterval(t);},30);return()=>clearInterval(t);},[value]);
  return (
    <div style={{textAlign:"center"}}>
      <div style={{fontFamily:"monospace",fontSize:36,fontWeight:900,color:"#f59e0b",lineHeight:1}}>{d}</div>
      <div style={{fontSize:11,color:"#9ca3af",letterSpacing:3,textTransform:"uppercase",marginTop:4}}>{label}</div>
    </div>
  );
}

function Toggle({active,onChange}) {
  return (
    <div onClick={onChange} style={{width:32,height:18,borderRadius:9,background:active?"#f59e0b":"#1f2937",cursor:"pointer",position:"relative",flexShrink:0,transition:"background 0.2s",border:`1px solid ${active?"#d97706":"#374151"}`}}>
      <div style={{position:"absolute",top:2,left:active?15:2,width:12,height:12,borderRadius:"50%",background:"white",transition:"left 0.2s",boxShadow:"0 1px 3px rgba(0,0,0,0.5)"}}/>
    </div>
  );
}

function Tag({text,color}) {
  return <span style={{fontSize:11,padding:"2px 6px",borderRadius:3,background:color+"22",color,letterSpacing:0.5,whiteSpace:"nowrap"}}>{text}</span>;
}

function SourceRow({source,onToggle,onDelete}) {
  const statusColors={ok:"#10b981",error:"#ef4444",pending:"#4b5563"};
  return (
    <div style={{display:"flex",alignItems:"flex-start",gap:10,padding:"10px 14px",borderRadius:7,background:source.active?"rgba(245,158,11,0.04)":"transparent",border:`1px solid ${source.active?"rgba(245,158,11,0.12)":"#1a2030"}`,marginBottom:6,transition:"all 0.15s"}}>
      <div style={{marginTop:2}}><Toggle active={source.active} onChange={()=>onToggle(source.id)}/></div>
      <div style={{width:7,height:7,borderRadius:"50%",background:statusColors[source.status]||"#4b5563",marginTop:5,flexShrink:0}}/>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:12,color:source.active?"#e5e7eb":"#4b5563",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginBottom:4}}>{source.label}</div>
        <div style={{fontSize:11,color:"#9ca3af",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginBottom:5}}>{source.url}</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
          {source.subjects.map(s=><Tag key={s} text={s} color="#f59e0b"/>)}
          {source.grades.map(g=><Tag key={g} text={g} color="#818cf8"/>)}
          {!source.subjects.length&&!source.grades.length&&<Tag text="All subjects / grades" color="#4b5563"/>}
        </div>
      </div>
      <button onClick={()=>onDelete(source.id)} style={{background:"none",border:"none",color:"#9ca3af",cursor:"pointer",fontSize:16,padding:"0 2px",lineHeight:1,flexShrink:0,marginTop:-2}}>&times;</button>
    </div>
  );
}

function AddModal({onAdd,onClose}) {
  const [url,setUrl]=useState("");
  const [label,setLabel]=useState("");
  const [selSubj,setSelSubj]=useState([]);
  const [selGrd,setSelGrd]=useState([]);
  const [testing,setTesting]=useState(false);
  const [testMsg,setTestMsg]=useState("");

  const toggle=(arr,set,v)=>set(arr.includes(v)?arr.filter(x=>x!==v):[...arr,v]);
  const test=async()=>{
    if(!url)return;
    setTesting(true);setTestMsg("Checking...");
    await new Promise(r=>setTimeout(r,900));
    setTestMsg(url.startsWith("http")?"✅ URL looks valid — will be fetched at runtime":"❌ URL must start with https://");
    setTesting(false);
  };
  const submit=()=>{
    if(!url)return;
    onAdd({id:uid(),url,label:label||url,subjects:selSubj,grades:selGrd,active:true,status:"pending"});
    onClose();
  };

  const inp={width:"100%",background:"#060a0f",border:"1px solid #1f2937",borderRadius:5,padding:"8px 10px",color:"#e5e7eb",fontSize:12,outline:"none",fontFamily:"'Courier New',monospace"};
  const chip=(v,arr,set,col)=>(
    <span key={v} onClick={()=>toggle(arr,set,v)} style={{fontSize:12,padding:"4px 8px",borderRadius:4,border:`1px solid ${arr.includes(v)?col:"#1f2937"}`,background:arr.includes(v)?col+"22":"transparent",color:arr.includes(v)?col:"#4b5563",cursor:"pointer",transition:"all 0.12s"}}>
      {v}
    </span>
  );

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.75)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16}}>
      <div style={{background:"#0d1117",border:"1px solid #374151",borderRadius:12,padding:24,width:"100%",maxWidth:480,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 25px 50px rgba(0,0,0,0.8)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div style={{fontSize:12,fontWeight:700,color:"#f59e0b",letterSpacing:2}}>ADD EDUCATIONAL SOURCE</div>
          <button onClick={onClose} style={{background:"none",border:"none",color:"#6b7280",cursor:"pointer",fontSize:20,lineHeight:1}}>&times;</button>
        </div>

        <div style={{marginBottom:14}}>
          <div style={{fontSize:11,color:"#9ca3af",letterSpacing:2,marginBottom:5}}>URL *</div>
          <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://www.example.com/teaching-resources" style={inp}/>
        </div>
        <div style={{marginBottom:16}}>
          <div style={{fontSize:11,color:"#9ca3af",letterSpacing:2,marginBottom:5}}>DISPLAY NAME <span style={{color:"#9ca3af"}}>(optional)</span></div>
          <input value={label} onChange={e=>setLabel(e.target.value)} placeholder="e.g. Khan Academy Math" style={inp}/>
        </div>

        <div style={{marginBottom:14}}>
          <div style={{fontSize:11,color:"#9ca3af",letterSpacing:2,marginBottom:8}}>USE FOR SUBJECTS <span style={{color:"#9ca3af"}}>(blank = all)</span></div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{SUBJECTS.filter(s=>s!=="All").map(s=>chip(s,selSubj,setSelSubj,"#f59e0b"))}</div>
        </div>
        <div style={{marginBottom:20}}>
          <div style={{fontSize:11,color:"#9ca3af",letterSpacing:2,marginBottom:8}}>USE FOR GRADES <span style={{color:"#9ca3af"}}>(blank = all)</span></div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{GRADES.filter(g=>g!=="All").map(g=>chip(g,selGrd,setSelGrd,"#818cf8"))}</div>
        </div>

        {testMsg&&<div style={{marginBottom:12,fontSize:12,padding:"6px 10px",borderRadius:5,background:testMsg.startsWith("✅")?"rgba(16,185,129,0.1)":"rgba(239,68,68,0.1)",color:testMsg.startsWith("✅")?"#10b981":"#ef4444"}}>{testMsg}</div>}

        <div style={{display:"flex",gap:8}}>
          <button onClick={test} disabled={testing} style={{flex:1,padding:"9px",borderRadius:6,border:"1px solid #1f2937",background:"transparent",color:"#9ca3af",fontSize:12,cursor:"pointer",fontFamily:"inherit",letterSpacing:1}}>
            {testing?"CHECKING...":"🔗 TEST URL"}
          </button>
          <button onClick={submit} disabled={!url} style={{flex:2,padding:"9px",borderRadius:6,border:"none",background:url?"#f59e0b":"#1f2937",color:url?"#000":"#4b5563",fontSize:12,fontWeight:700,cursor:url?"pointer":"not-allowed",fontFamily:"inherit",letterSpacing:1}}>
            + ADD SOURCE
          </button>
        </div>
      </div>
    </div>
  );
}

function TabBtn({label,active,badge,onClick}) {
  return (
    <button onClick={onClick} style={{padding:"8px 14px",borderRadius:6,border:"none",background:active?"rgba(245,158,11,0.15)":"transparent",color:active?"#f59e0b":"#4b5563",fontSize:12,fontWeight:700,letterSpacing:1,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:6,transition:"all 0.15s",whiteSpace:"nowrap"}}>
      {label}{badge!=null&&<span style={{fontSize:11,padding:"1px 5px",borderRadius:8,background:active?"#f59e0b":"#1f2937",color:active?"#000":"#4b5563",transition:"all 0.15s"}}>{badge}</span>}
    </button>
  );
}

const DEFAULT_SOURCES = [
  {id:"a",url:"https://www.readingrockets.org",        label:"Reading Rockets",        subjects:["Reading & ELA"],       grades:["Kindergarten","1st Grade","2nd Grade"],active:true, status:"ok"},
  {id:"b",url:"https://www.khanacademy.org/math",      label:"Khan Academy — Math",    subjects:["Math"],                grades:["3rd Grade","4th Grade","5th Grade"],   active:true, status:"ok"},
  {id:"c",url:"https://www.education.com/worksheets",  label:"Education.com Sheets",   subjects:["Math","Writing"],      grades:["Pre-K","Kindergarten","1st Grade"],    active:true, status:"ok"},
  {id:"d",url:"https://www.teacherspayteachers.com",   label:"Teachers Pay Teachers",  subjects:[],                      grades:[],                                      active:false,status:"pending"},
  {id:"e",url:"https://www.edutopia.org",              label:"Edutopia",               subjects:[],                      grades:[],                                      active:true, status:"ok"},
];

function loadSources(imprintId) {
  try {
    const raw = localStorage.getItem(`kdp-sources:${imprintId}`);
    return raw ? JSON.parse(raw) : DEFAULT_SOURCES;
  } catch { return DEFAULT_SOURCES; }
}
function saveSources(imprintId, sources) {
  try { localStorage.setItem(`kdp-sources:${imprintId}`, JSON.stringify(sources)); } catch {}
}
function loadBooksCount(imprintId) {
  try {
    const raw = localStorage.getItem(`kdp-books:${imprintId}`);
    const books = raw ? JSON.parse(raw) : [];
    const now = new Date();
    const thisMonth = books.filter(b => {
      if (!b.created) return false;
      const d = new Date(b.created);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;
    return { total: books.length, thisMonth };
  } catch { return { total: 0, thisMonth: 0 }; }
}

export default function KdpDashboard({ imprint }) {
  const imprintId = imprint?.id || "foxfern";
  const [tab,setTab]           = useState("pipeline");
  const [running,setRunning]   = useState(false);
  const [schedule,setSchedule] = useState(1);
  const [serverUrl,setServerUrl]=useState("https://your-server.com");
  const [secret,setSecret]     = useState("");
  const [trigMsg,setTrigMsg]   = useState("");
  const [showAdd,setShowAdd]   = useState(false);
  const [activeStep,setActiveStep]=useState(-1);
  const [fSubj,setFSubj]       = useState("All");
  const [fGrd,setFGrd]         = useState("All");
  const [sources,setSources]   = useState(() => loadSources(imprintId));
  const [bookCounts, setBookCounts] = useState(() => loadBooksCount(imprintId));

  // Reload imprint-scoped state when imprint changes.
  useEffect(() => {
    setSources(loadSources(imprintId));
    setBookCounts(loadBooksCount(imprintId));
    setTab("pipeline");
    setFSubj("All");
    setFGrd("All");
  }, [imprintId]);

  // Persist sources whenever they change.
  useEffect(() => { saveSources(imprintId, sources); }, [imprintId, sources]);

  useEffect(()=>{
    if(!running){setActiveStep(-1);return;}
    let s=0;const t=setInterval(()=>{setActiveStep(s%5);s++;},1400);return()=>clearInterval(t);
  },[running]);

  const toggleSrc=useCallback(id=>setSources(ss=>ss.map(s=>s.id===id?{...s,active:!s.active}:s)),[]);
  const deleteSrc=useCallback(id=>setSources(ss=>ss.filter(s=>s.id!==id)),[]);
  const addSrc   =useCallback(src=>setSources(ss=>[src,...ss]),[]);
  const quickAdd =useCallback(sugg=>{
    setSources(ss => ss.find(s=>s.url===sugg.url) ? ss : [{id:uid(),url:sugg.url,label:sugg.name,subjects:[],grades:[],active:true,status:"pending"},...ss]);
  },[]);

  const handleRun=async()=>{
    setRunning(true);setTrigMsg("Triggering pipeline...");
    const payload={niches_per_type:5,sources:sources.filter(s=>s.active).map(s=>({url:s.url,label:s.label,subjects:s.subjects,grades:s.grades}))};
    await new Promise(r=>setTimeout(r,900));
    setTrigMsg(`✅ Started — ${payload.sources.length} source${payload.sources.length!==1?"s":""} active`);
    setTimeout(()=>{setRunning(false);setTrigMsg("");},7000);
  };

  const activeSrcs   = sources.filter(s=>s.active);
  const filteredSrcs = sources.filter(s=>{
    const sOk=(fSubj==="All"||s.subjects.includes(fSubj)||!s.subjects.length);
    const gOk=(fGrd==="All"||s.grades.includes(fGrd)||!s.grades.length);
    return sOk&&gOk;
  });

  const steps=["Fetch Sources","Niche Select","Content Gen","Build PDF","Canva Cover"];
  const stepSubs=["web_fetch","Claude API","Claude + Sources","Python","Canva MCP"];

  const filterChip=(v,cur,set,col)=>(
    <span key={v} onClick={()=>set(v)} style={{fontSize:11,padding:"3px 7px",borderRadius:4,border:`1px solid ${cur===v?col:"#1f2937"}`,background:cur===v?col+"22":"transparent",color:cur===v?col:"#4b5563",cursor:"pointer",transition:"all 0.12s",whiteSpace:"nowrap"}}>
      {v}
    </span>
  );

  const inp={width:"100%",background:"#060a0f",border:"1px solid #1f2937",borderRadius:5,padding:"7px 10px",color:"#9ca3af",fontSize:12,outline:"none",fontFamily:"inherit",marginBottom:8};

  return (
    <div style={{minHeight:"100vh",background:"#090c10",fontFamily:"'Courier New',monospace",color:"#e5e7eb",padding:"24px 18px"}}>
      <style>{`
        @keyframes ping{75%,100%{transform:scale(2);opacity:0}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#0d1117}::-webkit-scrollbar-thumb{background:#1f2937;border-radius:2px}
        button:focus,input:focus{outline:none}
      `}</style>

      {showAdd&&<AddModal onAdd={addSrc} onClose={()=>setShowAdd(false)}/>}

      <div style={{maxWidth:980,margin:"0 auto"}}>

        {/* Header */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:22}}>
          <div>
            <div style={{fontSize:11,letterSpacing:4,color:"#9ca3af",marginBottom:4,display:"flex",alignItems:"center",gap:8}}>
              <span>KDP AUTOMATION SYSTEM</span>
              {imprint && (
                <span style={{fontSize:11,fontWeight:700,letterSpacing:1,padding:"2px 8px",borderRadius:10,background:"rgba(245,158,11,0.12)",color:"#f59e0b",border:"1px solid rgba(245,158,11,0.3)"}}>
                  {imprint.icon} {imprint.label.toUpperCase()}
                </span>
              )}
            </div>
            <h1 style={{margin:0,fontSize:24,fontWeight:900,letterSpacing:-1}}>Pipeline<span style={{color:"#f59e0b"}}>.</span>Control</h1>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8,padding:"7px 12px",borderRadius:6,background:running?"rgba(245,158,11,0.1)":"rgba(16,185,129,0.08)",border:`1px solid ${running?"rgba(245,158,11,0.25)":"rgba(16,185,129,0.2)"}`}}>
            <PulsingDot color={running?"#f59e0b":"#10b981"}/>
            <span style={{fontSize:11,fontWeight:700,letterSpacing:2,color:running?"#f59e0b":"#10b981"}}>{running?"RUNNING":"IDLE"}</span>
          </div>
        </div>

        {/* Stats */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:18}}>
          {[{v:bookCounts.total,l:"Total Books"},{v:bookCounts.thisMonth,l:"This Month"},{v:activeSrcs.length,l:"Active Sources"},{v:MOCK_BOOKS.length,l:"Last Run"}].map((s,i)=>(
            <div key={i} style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:8,padding:"14px 10px"}}>
              <Ticker value={s.v} label={s.l}/>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{display:"flex",gap:3,marginBottom:14,background:"#0d1117",padding:4,borderRadius:8,border:"1px solid #1f2937",overflowX:"auto"}}>
          <TabBtn label="PIPELINE"  active={tab==="pipeline"}  onClick={()=>setTab("pipeline")}/>
          <TabBtn label="SOURCES"   active={tab==="sources"}   badge={activeSrcs.length} onClick={()=>setTab("sources")}/>
          <TabBtn label="SCHEDULE"  active={tab==="schedule"}  onClick={()=>setTab("schedule")}/>
          <TabBtn label="CHECKLIST" active={tab==="checklist"} onClick={()=>setTab("checklist")}/>
        </div>

        {/* ── PIPELINE ── */}
        {tab==="pipeline"&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 290px",gap:14,animation:"fadeIn 0.2s"}}>
            <div>
              <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,padding:18,marginBottom:14}}>
                <div style={{fontSize:11,letterSpacing:3,color:"#9ca3af",marginBottom:16}}>PIPELINE STAGES</div>
                <div style={{display:"flex"}}>
                  {steps.map((s,i)=>(
                    <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center"}}>
                      <div style={{display:"flex",alignItems:"center",width:"100%"}}>
                        {i>0&&<div style={{flex:1,height:2,background:running&&activeStep>i?"#f59e0b":"#1f2937",transition:"background 0.4s"}}/>}
                        <div style={{width:30,height:30,borderRadius:"50%",flexShrink:0,border:`2px solid ${running&&activeStep>=i?"#f59e0b":"#1f2937"}`,background:running&&activeStep===i?"rgba(245,158,11,0.15)":"#111",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:running&&activeStep===i?"0 0 14px rgba(245,158,11,0.4)":"none",transition:"all 0.4s"}}>
                          <span style={{width:7,height:7,borderRadius:"50%",background:running&&activeStep>=i?"#f59e0b":"#374151",transition:"background 0.4s"}}/>
                        </div>
                        {i<4&&<div style={{flex:1,height:2,background:running&&activeStep>i?"#f59e0b":"#1f2937",transition:"background 0.4s"}}/>}
                      </div>
                      <div style={{marginTop:5,textAlign:"center"}}>
                        <div style={{fontSize:11,fontWeight:700,color:running&&activeStep>=i?"#e5e7eb":"#4b5563"}}>{s}</div>
                        <div style={{fontSize:11,color:running&&activeStep===i?"#f59e0b":"#374151"}}>{stepSubs[i]}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {activeSrcs.length>0&&(
                  <div style={{marginTop:14,padding:"8px 12px",background:"rgba(245,158,11,0.06)",borderRadius:6,border:"1px solid rgba(245,158,11,0.15)",fontSize:12,color:"#d97706",display:"flex",alignItems:"center",gap:8}}>
                    <span>⚡</span>
                    <span>{activeSrcs.length} source{activeSrcs.length!==1?"s":""} will be fetched and injected into content generation prompts</span>
                  </div>
                )}
              </div>
              <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,overflow:"hidden"}}>
                <div style={{padding:"10px 14px",borderBottom:"1px solid #1a2030",fontSize:11,letterSpacing:3,color:"#9ca3af"}}>LAST RUN — BOOKS PRODUCED</div>
                <div style={{padding:"4px 0"}}>
                  {MOCK_BOOKS.map((b,i)=>(
                    <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 14px",animation:`slideIn 0.25s ease ${i*40}ms both`}}>
                      <span style={{fontSize:11,color:"#9ca3af",width:14,flexShrink:0}}>{String(i+1).padStart(2,"0")}</span>
                      <span style={{fontSize:11,fontWeight:700,letterSpacing:1,padding:"2px 5px",borderRadius:3,background:TYPE_COLORS[b.type]+"22",color:TYPE_COLORS[b.type],flexShrink:0}}>{b.type.toUpperCase()}</span>
                      <span style={{flex:1,fontSize:12,color:"#d1d5db",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.title}</span>
                      {b.grade&&<span style={{fontSize:11,color:"#6366f1",flexShrink:0}}>{b.grade}</span>}
                      {b.cover_url?<a href={b.cover_url} target="_blank" rel="noreferrer" style={{fontSize:11,color:"#f59e0b",textDecoration:"none",fontWeight:700,flexShrink:0}}>CANVA ↗</a>:<span style={{fontSize:11,color:"#9ca3af",flexShrink:0}}>{b.cover_skipped?"MANUAL":"—"}</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,padding:16}}>
                <div style={{fontSize:11,letterSpacing:3,color:"#9ca3af",marginBottom:12}}>MANUAL TRIGGER</div>
                <input value={serverUrl} onChange={e=>setServerUrl(e.target.value)} placeholder="https://your-server.com" style={inp}/>
                <input type="password" value={secret} onChange={e=>setSecret(e.target.value)} placeholder="Webhook secret" style={{...inp,marginBottom:12}}/>
                <button onClick={handleRun} disabled={running} style={{width:"100%",padding:"9px",borderRadius:6,border:"none",background:running?"#1f2937":"#f59e0b",color:running?"#4b5563":"#000",fontSize:12,fontWeight:900,letterSpacing:2,cursor:running?"not-allowed":"pointer",fontFamily:"inherit",transition:"all 0.2s"}}>
                  {running?"RUNNING...":"▶ RUN NOW"}
                </button>
                {trigMsg&&<div style={{marginTop:8,fontSize:12,color:"#f59e0b",textAlign:"center",animation:"fadeIn 0.3s"}}>{trigMsg}</div>}
              </div>
              <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,padding:16,flex:1}}>
                <div style={{fontSize:11,letterSpacing:3,color:"#9ca3af",marginBottom:10}}>ACTIVE SOURCES</div>
                {activeSrcs.length===0
                  ? <div style={{fontSize:12,color:"#9ca3af",textAlign:"center",padding:"20px 0"}}>No active sources.<br/>Add some in Sources tab.</div>
                  : activeSrcs.map(s=>(
                    <div key={s.id} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid #0d1117"}}>
                      <div style={{width:6,height:6,borderRadius:"50%",background:"#10b981",flexShrink:0}}/>
                      <span style={{fontSize:11,color:"#9ca3af",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",flex:1}}>{s.label}</span>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        )}

        {/* ── SOURCES ── */}
        {tab==="sources"&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 270px",gap:14,animation:"fadeIn 0.2s"}}>
            <div>
              <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,overflow:"hidden"}}>
                <div style={{padding:"12px 16px",borderBottom:"1px solid #1a2030",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:11,letterSpacing:3,color:"#9ca3af"}}>EDUCATIONAL SOURCES ({sources.length})</span>
                  <button onClick={()=>setShowAdd(true)} style={{padding:"6px 12px",borderRadius:5,border:"1px solid rgba(245,158,11,0.35)",background:"rgba(245,158,11,0.1)",color:"#f59e0b",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit",letterSpacing:1,transition:"all 0.15s"}}>
                    + ADD SOURCE
                  </button>
                </div>
                <div style={{padding:"10px 14px",borderBottom:"1px solid #0f1520",display:"flex",flexDirection:"column",gap:8}}>
                  <div>
                    <div style={{fontSize:11,letterSpacing:2,color:"#9ca3af",marginBottom:5}}>SUBJECT FILTER</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:4}}>{SUBJECTS.map(s=>filterChip(s,fSubj,setFSubj,"#f59e0b"))}</div>
                  </div>
                  <div>
                    <div style={{fontSize:11,letterSpacing:2,color:"#9ca3af",marginBottom:5}}>GRADE FILTER</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:4}}>{GRADES.map(g=>filterChip(g,fGrd,setFGrd,"#818cf8"))}</div>
                  </div>
                </div>
                <div style={{padding:12}}>
                  {filteredSrcs.length===0
                    ? <div style={{textAlign:"center",padding:"30px 0",fontSize:12,color:"#9ca3af"}}>No sources match this filter.</div>
                    : filteredSrcs.map(s=><SourceRow key={s.id} source={s} onToggle={toggleSrc} onDelete={deleteSrc} onQuickAdd={quickAdd}/>)
                  }
                </div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,padding:16}}>
                <div style={{fontSize:11,letterSpacing:3,color:"#9ca3af",marginBottom:14}}>HOW IT WORKS</div>
                {[
                  {n:"1",t:"Fetch",    d:"Active sources are fetched via web_fetch before each pipeline run"},
                  {n:"2",t:"Extract",  d:"Key content is extracted and summarised by grade/subject"},
                  {n:"3",t:"Ground",   d:"Claude uses the content as context when generating exercises"},
                  {n:"4",t:"Quality",  d:"Output reflects real teaching methods & curriculum standards"},
                ].map(s=>(
                  <div key={s.n} style={{display:"flex",gap:10,marginBottom:12}}>
                    <div style={{width:18,height:18,borderRadius:"50%",background:"rgba(245,158,11,0.2)",border:"1px solid rgba(245,158,11,0.3)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:11,color:"#f59e0b",fontWeight:700}}>{s.n}</div>
                    <div><div style={{fontSize:12,fontWeight:700,color:"#e5e7eb",marginBottom:2}}>{s.t}</div><div style={{fontSize:11,color:"#9ca3af",lineHeight:1.5}}>{s.d}</div></div>
                  </div>
                ))}
              </div>
              <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,padding:16}}>
                <div style={{fontSize:11,letterSpacing:3,color:"#9ca3af",marginBottom:12}}>QUICK ADD</div>
                {SUGGESTED.map((s,i)=>{
                  const already=sources.find(x=>x.url===s.url);
                  return (
                    <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:"1px solid #0f1520"}}>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:12,color:already?"#4b5563":"#9ca3af"}}>{s.name}</div>
                        <span style={{fontSize:11,padding:"1px 5px",borderRadius:3,background:"rgba(245,158,11,0.1)",color:"#f59e0b"}}>{s.tag}</span>
                      </div>
                      <button onClick={()=>quickAdd(s)} disabled={!!already} style={{fontSize:11,padding:"4px 8px",borderRadius:4,border:`1px solid ${already?"#1f2937":"rgba(245,158,11,0.3)"}`,background:"transparent",color:already?"#374151":"#f59e0b",cursor:already?"default":"pointer",fontFamily:"inherit",flexShrink:0,marginLeft:8}}>
                        {already?"✓ Added":"+ Add"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── SCHEDULE ── */}
        {tab==="schedule"&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,animation:"fadeIn 0.2s"}}>
            <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,padding:20}}>
              <div style={{fontSize:11,letterSpacing:3,color:"#9ca3af",marginBottom:16}}>CRON SCHEDULE</div>
              {SCHEDULE_OPTIONS.map((opt,i)=>(
                <div key={i} onClick={()=>setSchedule(i)} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:6,cursor:"pointer",marginBottom:6,background:schedule===i?"rgba(245,158,11,0.1)":"transparent",border:`1px solid ${schedule===i?"rgba(245,158,11,0.3)":"transparent"}`,transition:"all 0.15s"}}>
                  <div style={{width:8,height:8,borderRadius:"50%",background:schedule===i?"#f59e0b":"#1f2937",transition:"background 0.15s",flexShrink:0}}/>
                  <span style={{fontSize:12,color:schedule===i?"#e5e7eb":"#4b5563",flex:1}}>{opt.label}</span>
                  <code style={{fontSize:11,color:"#9ca3af",background:"#060a0f",padding:"2px 7px",borderRadius:3}}>{opt.cron}</code>
                </div>
              ))}
            </div>
            <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,padding:20}}>
              <div style={{fontSize:11,letterSpacing:3,color:"#9ca3af",marginBottom:16}}>MAKE.COM SETUP</div>
              {["Import make_blueprint.json into Make.com","Replace YOUR_SERVER_URL placeholder","Replace YOUR_WEBHOOK_SECRET placeholder","Add your Gmail connection","Add your notification email","Set cron from selected schedule","Activate the scenario"].map((s,i)=>(
                <div key={i} style={{display:"flex",gap:10,padding:"8px 0",borderBottom:"1px solid #0f1520",alignItems:"flex-start"}}>
                  <span style={{fontSize:11,color:"#9ca3af",width:14,flexShrink:0}}>{i+1}.</span>
                  <span style={{fontSize:12,color:"#9ca3af"}}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CHECKLIST ── */}
        {tab==="checklist"&&(
          <div style={{background:"#0d1117",border:"1px solid #1f2937",borderRadius:10,padding:20,animation:"fadeIn 0.2s"}}>
            <div style={{fontSize:11,letterSpacing:3,color:"#9ca3af",marginBottom:16}}>SETUP CHECKLIST</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8}}>
              {[
                {t:"Deploy webhook server (Railway/Render)",       done:true},
                {t:"Set ANTHROPIC_API_KEY env var",                done:true},
                {t:"Set WEBHOOK_SECRET env var",                   done:true},
                {t:"Set CANVA_MCP_TOKEN env var",                  done:false},
                {t:"Import Make blueprint",                        done:false},
                {t:"Configure Make schedule cron",                 done:false},
                {t:"Connect Gmail in Make",                        done:false},
                {t:"Add notification email",                       done:false},
                {t:"Add 3+ active educational sources",            done:activeSrcs.length>=3},
                {t:"Tag sources by subject and grade",             done:sources.some(s=>s.subjects.length>0)},
                {t:"Test pipeline with 1 niche",                   done:false},
                {t:"Review first workbook PDF quality",            done:false},
              ].map((item,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 10px",borderRadius:6,background:item.done?"rgba(16,185,129,0.05)":"transparent",border:`1px solid ${item.done?"rgba(16,185,129,0.12)":"#1a2030"}`}}>
                  <span style={{fontSize:13,color:item.done?"#10b981":"#374151",flexShrink:0}}>{item.done?"✓":"○"}</span>
                  <span style={{fontSize:12,color:item.done?"#6b7280":"#9ca3af",textDecoration:item.done?"line-through":"none"}}>{item.t}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{marginTop:14,textAlign:"center",fontSize:11,color:"#1f2937",letterSpacing:2}}>KDP AUTOMATION — CLAUDE API + CANVA MCP + MAKE.COM</div>
      </div>
    </div>
  );
}

