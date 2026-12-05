'use strict';
// Independent fixed-input acceptance checks for frozen release candidate.
const {test}=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const core=require('../../docs/core.js');
const wrap=(...conversations)=>({schema_version:'1.0',conversations});
const msg=(id,role,text)=>({id,role,text});
const conv=(id,messages,annotations=[])=>({id,messages,annotations});
const approx=(a,b)=>assert.ok(Math.abs(a-b)<1e-12, String(a)+' != '+String(b));
const dim=(r,code)=>r.dimensions.find(d=>d.code===code);
test('multi-session totals and turn-weighted candidate rate',()=>{
 const r=core.analyze(wrap(conv('s1',[msg('u','user','evidence evidence'),msg('a','assistant','evidence')]),conv('s2',[msg('u','user','hello'),msg('v','user','evidence'),msg('w','user','hello')])));
 assert.equal(r.human_turns,4);assert.equal(r.assistant_turns,1);assert.equal(dim(r,'EPI').human_candidate,2);assert.equal(dim(r,'EPI').assistant_candidate,1);approx(dim(r,'EPI').human_candidate_per_100_turns,50);
});
test('persistence saturates at 10; overlapping delegation/refinement counted independently',()=>{
 const r=core.analyze(wrap(conv('s',Array.from({length:12},(_,i)=>msg('m'+i,'user',i<3?'write and fix':i<6?'write':'hello'))))).sessions[0].cbii_example_marker_proxy;
 assert.deepEqual([r.U,r.D,r.R],[12,6,3]);approx(r.IPF,1);approx(r.CDR,.5);approx(r.SRS,.25);approx(r.weighted,.6375);approx(r.equal,1.75/3);
});
test('assistant and system markers do not raise human proxy',()=>{
 const p=core.analyze(wrap(conv('s',[msg('u','user','hello'),msg('a','assistant','write fix'),msg('s','system','write fix')]))).sessions[0].cbii_example_marker_proxy;
 assert.deepEqual([p.U,p.D,p.R],[1,0,0]);approx(p.weighted,.04);
});
test('exact evidence with UTF-16 offset, including emoji and case',()=>{
 const s='🧪 Before EVIDENCE after';const r=core.analyze(wrap(conv('s',[msg('u','user',s)])));const e=r.sessions[0].evidence.find(x=>x.dimension==='EPI');assert.equal(e.evidence,'EVIDENCE');assert.equal(s.slice(e.offset_utf16,e.offset_utf16+e.evidence.length),e.evidence);
});
test('manual status replaces candidate, per observed turn denominator stays unchanged',()=>{
 const m=[msg('u','user','evidence'),msg('v','user','evidence')];const a={message_id:'u',dimension:'EPI',scope:'D',status:'accepted',evidence:'evidence',reviewer:'blind-rater'};
 const r=core.analyze(wrap(conv('s',m,[a])));const d=dim(r,'EPI');assert.deepEqual([d.human_candidate,d.human_accepted,d.human_rejected],[1,1,0]);approx(d.human_candidate_per_100_turns,50);assert.equal(d.opportunity_adjusted_rate,null);
});
test('reject fabricated quoted evidence',()=>{
 const a={message_id:'u',dimension:'EPI',scope:'D',status:'accepted',evidence:'invented',reviewer:'r'};assert.throws(()=>core.analyze(wrap(conv('s',[msg('u','user','evidence')],[a]))),/evidence/);
});
test('no human turns yields null rates rather than zero',()=>{
 const r=core.analyze(wrap(conv('s',[msg('a','assistant','evidence')])));assert.equal(dim(r,'EPI').human_candidate_per_100_turns,null);assert.equal(r.sessions[0].cbii_example_marker_proxy.weighted,null);
});
test('deliberate semantic counterexamples expose lexical limitation',()=>{
 const r=core.analyze(wrap(conv('s',[msg('a','user','I do not request evidence.'),msg('b','user','Show me the original published study.')])));const ids=r.sessions[0].evidence.filter(e=>e.dimension==='EPI').map(e=>e.message_id);assert.deepEqual(ids,['a']);
});
test('all twelve exact canonical codes and no composite HAOT trait rank',()=>{
 const r=core.analyze(wrap(conv('s',[msg('u','user','hello')])));assert.deepEqual(r.dimensions.map(d=>d.code),['INT','ABS','REC','ERR','EPI','CTX','ORC','XDT','MET','GOV','ADP','TER']);assert.ok(!('operator_percentile' in r));assert.ok(r.dimensions.every(x=>x.opportunity_adjusted_rate===null));
});
test('CLI idempotent output and exact founding arithmetic',()=>{
 const root=path.resolve(__dirname,'../..'),run=()=>spawnSync(process.execPath,['haot.cjs','demo'],{cwd:root,encoding:'utf8'});const a=run(),b=run();assert.equal(a.status,0);assert.equal(a.stdout,b.stdout);const p=JSON.parse(a.stdout).sessions[0].cbii_example_marker_proxy;approx(p.weighted,107/300);approx(p.equal,14/45);
});
test('parser cap is UTF-16 code units, distinct from UTF-8 bytes',()=>{
 const input=' "'+'é'.repeat(Math.floor(core.limit/2)+100)+'"';assert.ok(input.length<core.limit);assert.ok(Buffer.byteLength(input)>core.limit);assert.equal(typeof core.parse(input),'string');
 assert.throws(()=>core.parse(' '.repeat(core.limit+1)),/20 Mi characters/);
});
test('manual system-role annotation remains ledger-only, not counted as human or AI',()=>{
 const r=core.analyze(wrap(conv('s',[msg('s','system','evidence')],[{message_id:'s',dimension:'EPI',scope:'A',status:'accepted',evidence:'evidence',reviewer:'qa'}])));assert.equal(r.sessions[0].evidence.length,1);assert.equal(dim(r,'EPI').human_accepted,0);assert.equal(dim(r,'EPI').assistant_accepted,0);
});
test('exclusive output creation protects existing destination and symlink target',()=>{
 const os=require('node:os'),dir=fs.mkdtempSync(path.join(os.tmpdir(),'haot-independent-'));
 try{
  const input=path.join(dir,'input.json'),existing=path.join(dir,'existing.json'),alias=path.join(dir,'alias.json');fs.writeFileSync(input,JSON.stringify(wrap(conv('s',[msg('u','user','evidence')]))));fs.writeFileSync(existing,'original');
  fs.symlinkSync(existing,alias);const root=path.resolve(__dirname,'../..');
  for(const out of [input,existing,alias]){const c=spawnSync(process.execPath,['haot.cjs','analyze',input,'--out',out],{cwd:root,encoding:'utf8'});assert.notEqual(c.status,0);}
  assert.equal(fs.readFileSync(existing,'utf8'),'original');assert.equal(fs.readFileSync(alias,'utf8'),'original');assert.equal(core.parse(fs.readFileSync(input,'utf8')).schema_version,'1.0');
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
test('manual markup evidence is retained verbatim as data (engine only)',()=>{
 const text='<img src=x onerror="window.__haot_probe=true"> evidence';const a={message_id:'u',dimension:'EPI',scope:'A',status:'candidate',evidence:text};const r=core.analyze(wrap(conv('s',[msg('u','user',text)],[a])));assert.equal(r.sessions[0].evidence.find(x=>x.dimension==='EPI').evidence,text);assert.equal(globalThis.__haot_probe,undefined);
});
