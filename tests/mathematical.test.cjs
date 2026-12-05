'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const core=require('../docs/core.js');
const sample=require('../examples/demo.json');
const ROOT=path.join(__dirname,'..');
const codes=['INT','ABS','REC','ERR','EPI','CTX','ORC','XDT','MET','GOV','ADP','TER'];
const message=(id,role,text)=>({id,role,text});
const analyze=messages=>core.analyze({schema_version:'1.0',conversations:[{id:'qa',messages,annotations:[]}]});

test('v1.0 dimensions stay fixed, ordered, and all screen independently',()=>{
  assert.deepEqual(core.dimensions.map(d=>d.code),codes);
  const texts=['objective','taxonomy','revisit','incorrect','evidence','context','workflow','analogy','reasoning','constraints','adapt','accept'];
  const report=analyze(texts.map((text,i)=>message('u'+i,'user',text)));
  assert.deepEqual(report.dimensions.map(d=>d.code),codes);
  assert.deepEqual(report.dimensions.map(d=>d.human_candidate),Array(12).fill(1));
});

test('human and assistant marker counts remain separate',()=>{
  const report=analyze([message('u','user','Please verify this claim.'),message('a','assistant','I found evidence.')]);
  const epi=report.dimensions.find(d=>d.code==='EPI');
  assert.equal(epi.human_candidate,1);
  assert.equal(epi.assistant_candidate,1);
  assert.equal(report.human_turns,1);
  assert.equal(report.assistant_turns,1);
  assert.equal(report.sessions[0].evidence.find(e=>e.actor==='user').evidence,'verify');
  assert.equal(report.sessions[0].evidence.find(e=>e.actor==='assistant').evidence,'evidence');
});

test('intervention scopes retain their five documented meanings',()=>{
  assert.deepEqual(core.scopes,{A:'output',B:'method',C:'specification',D:'premise',E:'operating process'});
});

test('no human turns yields missing proxy values, not fabricated zeros',()=>{
  const report=analyze([message('a','assistant','evidence')]);
  const proxy=report.sessions[0].cbii_example_marker_proxy;
  assert.equal(proxy.U,0);
  assert.equal(proxy.D,0);
  assert.equal(proxy.R,0);
  assert.equal(proxy.IPF,null);
  assert.equal(proxy.CDR,null);
  assert.equal(proxy.SRS,null);
  assert.equal(proxy.weighted,null);
  assert.equal(proxy.equal,null);
});

test('founding sample reproduces the example-marker proxy arithmetic',()=>{
  const session=core.analyze(sample).sessions[0];
  const p=session.cbii_example_marker_proxy;
  assert.equal(session.human_turns,6);
  assert.equal(p.U,6);
  assert.equal(p.D,2);
  assert.equal(p.R,0);
  assert.ok(Math.abs(p.weighted-0.3566666667)<1e-10);
  assert.ok(Math.abs(p.equal-0.3111111111)<1e-10);
});

test('browser-loaded shared core and terminal CLI produce the same founding report',()=>{
  const context=vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(ROOT,'docs/core.js'),'utf8'),context);
  const browserReport=JSON.parse(JSON.stringify(context.HAOT.analyze(sample)));
  const cli=spawnSync(process.execPath,['haot.cjs','demo'],{cwd:ROOT,encoding:'utf8'});
  assert.equal(cli.status,0,cli.stderr);
  assert.deepEqual(JSON.parse(cli.stdout),browserReport);
});
