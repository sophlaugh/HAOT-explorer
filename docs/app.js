'use strict';
const $=id=>document.getElementById(id), core=window.HAOT;
let inputData=null, report=null;
const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;};
const clear=node=>node.replaceChildren();
const status=(msg,error=false)=>{$('status').textContent=msg;$('status').className=error?'error':'';};
function table(head,rows,container){const t=el('table'),thead=el('thead'),tr=el('tr');head.forEach(s=>tr.append(el('th',s)));thead.append(tr);t.append(thead);const body=el('tbody');for(const row of rows){const r=el('tr');for(const v of row){const c=el('td');if(v instanceof Node)c.append(v);else c.textContent=v??'—';r.append(c);}body.append(r);}t.append(body);container.replaceChildren(t);}
function download(name,data){const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}));const a=el('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);}
const fmt=n=>n===null?'—':n.toFixed(4);
function render(){
  $('results').hidden=false;
  clear($('stats'));
  for(const [n,label] of [[report.conversation_count,'Conversations'],[report.human_turns,'Human turns'],[report.assistant_turns,'AI turns'],[report.dimensions.reduce((s,d)=>s+d.human_candidate,0),'Unreviewed human markers']]){const b=el('div',undefined,'stat');b.append(el('strong',n),el('span',label));$('stats').append(b);}
  clear($('bars'));
  for(const d of report.dimensions){const row=el('div',undefined,'barrow'),track=el('div',undefined,'track'),fill=el('div',undefined,'fill');fill.style.width=(d.human_candidate_per_100_turns??0)+'%';track.append(fill);row.append(el('span',d.code+' · '+d.name),track,el('span','C '+d.human_candidate+' / A '+d.human_accepted+' / R '+d.human_rejected,'numbers'));$('bars').append(row);}
  table(['Conversation','U','D','R','IPF','CDR','SRS','Weighted','Equal'],report.sessions.map(s=>{const p=s.cbii_example_marker_proxy;return [s.id,p.U,p.D,p.R,fmt(p.IPF),fmt(p.CDR),fmt(p.SRS),fmt(p.weighted),fmt(p.equal)];}),$('proxy'));
  renderLedger();
  $('limitations').replaceChildren(...[...report.limitations,...report.warnings].map(s=>el('li',s)));
}
function renderLedger(){const filter=$('actor').value, rows=[];let displayed=0, total=0;
  for(const s of report.sessions)for(const a of s.evidence){if(filter!=='all'&&a.actor!==filter)continue;total++;if(displayed>=500)continue;displayed++;
    const scope=el('select');scope.setAttribute('aria-label','Intervention scope for '+a.message_id+' '+a.dimension);for(const [k,v] of [['','Select scope'],...Object.entries(core.scopes)]){const opt=el('option',k?k+' · '+v:v);opt.value=k;scope.append(opt);}scope.value=a.scope||'';
    const control=el('div');for(const [label,state] of [['Accept','accepted'],['Reject','rejected']]){const b=el('button',label);b.addEventListener('click',()=>{try{const reviewer=$('reviewer').value.trim();if(!reviewer||!scope.value)throw Error('Provide reviewer ID and select a scope first.');const c=inputData.conversations.find(c=>c.id===s.id);c.annotations=c.annotations.filter(x=>!(x.message_id===a.message_id&&x.dimension===a.dimension));c.annotations.push({message_id:a.message_id,dimension:a.dimension,scope:scope.value,status:state,evidence:a.evidence,reviewer});const originType=report.import_type, originWarnings=report.warnings;report=core.analyze(inputData);report.import_type=originType;report.warnings=originWarnings;render();$('reviewstatus').textContent='Review saved locally in memory. Download annotated input to persist it.';}catch(e){$('reviewstatus').textContent=e.message;}});control.append(b);}
    rows.push([s.id,a.message_id,a.actor,a.dimension,a.evidence,a.status,a.reviewer,scope,control]);
  }
  table(['Conversation','Message','Actor','Dimension','Exact marker / evidence','Status','Reviewer','Scope','Review'],rows,$('ledger'));if(total>500)$('ledger').prepend(el('p','Showing first 500 of '+total+' evidence rows; complete ledger is in the report.'));
}
function run(){try{const raw=core.parse($('input').value);inputData=core.normalize(raw);report=core.analyze(raw);render();$('reviewstatus').textContent='';status('Analysis complete. Review candidate evidence or download the report.');}catch(e){inputData=null;report=null;$('results').hidden=true;status(e.message,true);}}
$('run').addEventListener('click',run);
$('demo').addEventListener('click',()=>{$('input').value=JSON.stringify(window.HAOT_DEMO,null,2);run();});
$('clear').addEventListener('click',()=>{$('input').value='';$('file').value='';$('reviewer').value='';inputData=null;report=null;$('results').hidden=true;for(const id of ['stats','bars','proxy','ledger','limitations'])clear($(id));$('reviewstatus').textContent='';status('Cleared.');});
$('file').addEventListener('change',async()=>{const f=$('file').files[0];if(!f)return;try{if(f.size>core.limit)throw Error('File exceeds 20 MiB; split into smaller exports.');$('input').value=await f.text();run();}catch(e){status(e.message,true);}});
$('actor').addEventListener('change',()=>{if(report)renderLedger();});
$('download').addEventListener('click',()=>{if(report)download('haot-report.json',report);});
$('annotated').addEventListener('click',()=>{if(inputData)download('haot-annotated-input.json',{schema_version:'1.0',conversations:inputData.conversations});});
for(const d of core.dimensions){const a=el('article');a.append(el('span',d.code,'code'),el('h3',d.name),el('p',d.definition));$('dimensions').append(a);}
