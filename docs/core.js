/* HAOT Explorer 0.1.0 — deterministic, dependency-free screening engine. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HAOT = api;
})(typeof globalThis === 'object' ? globalThis : this, function() {
  'use strict';
  const VERSION = '0.1.0', TAXONOMY = '1.0';
  const dimensions = [
    ['INT','Intent formation','Formulate or revise objectives','goal|objective|deliverable|requirements|intention|aim to|want to'],
    ['ABS','Abstraction','Move between concrete and conceptual representations','taxonomy|framework|concept|abstraction|classif(?:y|ication)|generaliz(?:e|ation)'],
    ['REC','Recursion','Revisit or modify a prior state','revisit|iterate|iteration|recursive|recursion|previous answer|last (?:answer|message)|revise'],
    ['ERR','Error correction','Identify, attribute or repair an error','error|incorrect|wrong|fix|correct|contradiction|mistake|placat(?:e|ing)'],
    ['EPI','Epistemic verification','Request or test evidence and provenance','evidence|verif(?:y|ied|ication)|sources?|research|cite|statistic(?:s|al)?|falsif(?:y|ication)|percent(?:age)?'],
    ['CTX','Context engineering','Establish, preserve or change working context','context|corpus|transcript|prior discussion|conversation history|above answer|preserve'],
    ['ORC','Orchestration','Coordinate tools, agents or workflows','workflow|agents?|tools?|orchestrat(?:e|ion)|pipeline|delegate|terminal|github'],
    ['XDT','Cross-domain transfer','Map structure across domains','cross[- ]domain|analogy|analogous|transfer|compare contrast|reconcile'],
    ['MET','Metacognition','Examine reasoning or operating processes','metacode|metacognition|operating habits|operating process|algorithm|reasoning|bias|placat(?:e|ing)'],
    ['GOV','Governance','Specify authority, constraints or acceptance criteria','lock in|must|only|no paywalls|permissions|constraints|criteria|governance'],
    ['ADP','Adaptation','Adjust behavior in response to changed conditions','adapt|adjust|in response to|change approach|changed conditions|switch strategy'],
    ['TER','Termination','Accept, reject, suspend or stop work','stop|finish|finalize|accept|reject|suspend|abandon|done']
  ].map(([code,name,definition,pattern])=>({code,name,definition,pattern}));
  const scopes = {A:'output',B:'method',C:'specification',D:'premise',E:'operating process'};
  const codes = new Set(dimensions.map(d=>d.code));
  const roles = new Set(['user','assistant','system','developer','tool','unknown']);
  const limit = 20*1024*1024;
  function fail(message){throw new Error(message);}
  // Count UTF-8 bytes without allocating a second copy of potentially large input.
  // Match TextEncoder/Buffer for surrogate pairs and lone surrogate replacement.
  function exceedsUtf8Limit(text) {
    if (text.length > limit) return true;
    let bytes = 0;
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      if (c < 0x80) bytes += 1;
      else if (c < 0x800) bytes += 2;
      else if (c >= 0xD800 && c <= 0xDBFF &&
               i + 1 < text.length &&
               text.charCodeAt(i + 1) >= 0xDC00 && text.charCodeAt(i + 1) <= 0xDFFF) {
        bytes += 4;
        i++;
      } else bytes += 3;
      if (bytes > limit) return true;
    }
    return false;
  }
  function parse(text) {
    if (typeof text !== 'string') fail('Input must be JSON text.');
    if (exceedsUtf8Limit(text)) fail('Input exceeds 20 MiB (UTF-8 bytes). Split larger exports into smaller files.');
    try {return JSON.parse(text.replace(/^\uFEFF/,''));} catch(e) {fail('Invalid JSON: '+e.message);}
  }
  function normalize(raw) {
    const warnings=[];
    let list, importType='haot';
    if(Array.isArray(raw) && raw.length && raw.every(x=>x && x.mapping)) {
      importType='chatgpt-active-branch';
      list=raw.map((c,i)=>{
        if(!c.current_node || !c.mapping[c.current_node]) fail('ChatGPT conversation '+(i+1)+' has no valid current_node; branch selection cannot be inferred.');
        const msgs=[], seen=new Set(); let id=c.current_node;
        while(id!==null && id!==undefined) {
          if(seen.has(id)||!Object.prototype.hasOwnProperty.call(c.mapping,id)) fail('Broken or cyclic conversation branch '+(i+1));
          seen.add(id); const n=c.mapping[id], m=n.message;
          if(m) {
            const p=m.content?.parts;
            const t=Array.isArray(p)?p.filter(x=>typeof x==='string').join('\n'):'';
            if(t.trim()) msgs.push({id:String(m.id||id),role:roles.has(m.author?.role)?m.author.role:'unknown',text:t});
            if(!Array.isArray(p)||p.some(x=>typeof x!=='string')) warnings.push('Non-text/unsupported content omitted: '+String(m.id||id));
          }
          id=n.parent;
        }
        return {id:String(c.id||'conversation-'+(i+1)),messages:msgs.reverse()};
      });
      warnings.push('Imported active branch only; inactive alternatives and non-text content are not measured.');
    } else if(raw && !Array.isArray(raw) && Array.isArray(raw.conversations)) {
      if(raw.schema_version!=='1.0') fail('HAOT input schema_version must be "1.0".');
      list=raw.conversations;
    } else fail('Expected HAOT schema 1.0 or ChatGPT conversations.json array.');
    if(!list.length) fail('No conversations found.');
    const cids=new Set(), conversations=list.map((c,i)=>{
      if(!c||typeof c.id!=='string'||!c.id.trim()||cids.has(c.id)||!Array.isArray(c.messages)) fail('Missing or duplicate conversation ID, or invalid messages at conversation '+(i+1));
      cids.add(c.id); const mids=new Set();
      const messages=c.messages.map((m,j)=>{
        if(!m||typeof m.id!=='string'||!m.id.trim()||mids.has(m.id)||!roles.has(m.role)||typeof m.text!=='string') fail('Invalid/duplicate message at '+c.id+' #'+(j+1));
        mids.add(m.id);return {id:m.id,role:m.role,text:m.text};
      });
      if(c.annotations!==undefined&&!Array.isArray(c.annotations)) fail('annotations must be an array in '+c.id);
      const annotations=(c.annotations||[]).map(a=>{
        const m=messages.find(m=>m.id===a?.message_id);
        if(!m||!codes.has(a.dimension)||!['candidate','accepted','rejected'].includes(a.status)||!Object.hasOwn(scopes,a.scope)||typeof a.evidence!=='string'||!a.evidence.trim()||!m.text.includes(a.evidence)) fail('Invalid annotation or evidence not found verbatim in '+c.id);
        if(a.status!=='candidate'&&(typeof a.reviewer!=='string'||!a.reviewer.trim())) fail('Reviewed annotations require reviewer ID.');
        return {message_id:m.id,dimension:a.dimension,scope:a.scope,status:a.status,evidence:a.evidence,reviewer:a.reviewer||null};
      });
      const keys=new Set();
      for(const a of annotations){const k=JSON.stringify([a.message_id,a.dimension]);if(keys.has(k))fail('Duplicate annotation for message/dimension in '+c.id);keys.add(k);}
      return {id:c.id,messages,annotations};
    });
    return {schema_version:'1.0',import_type:importType,warnings,conversations};
  }
  const delegation=/\b(?:write|generate|create|solve|analyze|summarize|translate|explain|give me)\b/i;
  const refinement=/\b(?:improve|better|change|modify|rewrite|expand|shorten|fix|correct|adjust)\b/i;
  function proxy(messages) {
    const human=messages.filter(m=>m.role==='user'), U=human.length,D=human.filter(m=>delegation.test(m.text)).length,R=human.filter(m=>refinement.test(m.text)).length;
    const ipf=U?Math.min(U/10,1):null,cdr=U?D/U:null,srs=U?R/U:null;
    return {U,D,R,IPF:ipf,CDR:cdr,SRS:srs,weighted:U?.4*ipf+.35*cdr+.25*srs:null,equal:U?(ipf+cdr+srs)/3:null};
  }
  function analyze(raw) {
    const n=normalize(raw);
    const sessions=n.conversations.map(c=>{
      const candidates=[];
      const manual=new Map(c.annotations.map(a=>[JSON.stringify([a.message_id,a.dimension]),a]));
      for(const m of c.messages.filter(m=>m.role==='user'||m.role==='assistant')) for(const d of dimensions) {
        const key=JSON.stringify([m.id,d.code]), annotation=manual.get(key);
        if(annotation){candidates.push({...annotation,actor:m.role,source:'imported_annotation'});manual.delete(key);continue;}
        const match=m.text.match(new RegExp('\\b(?:'+d.pattern+')\\b','i'));
        if(match)candidates.push({message_id:m.id,actor:m.role,dimension:d.code,evidence:match[0],offset_utf16:match.index,scope:null,status:'candidate',reviewer:null,source:'lexical_screen'});
      }
      for(const a of manual.values()){candidates.push({...a,actor:c.messages.find(m=>m.id===a.message_id).role,source:'imported_annotation'});}
      return {id:c.id,human_turns:c.messages.filter(m=>m.role==='user').length,assistant_turns:c.messages.filter(m=>m.role==='assistant').length,cbii_example_marker_proxy:proxy(c.messages),evidence:candidates};
    });
    const total=sessions.reduce((sum,s)=>sum+s.human_turns,0), assistantTotal=sessions.reduce((sum,s)=>sum+s.assistant_turns,0), evidence=sessions.flatMap(s=>s.evidence);
    const summary=dimensions.map(d=>{
      const count=(actor,status)=>evidence.filter(e=>e.dimension===d.code&&e.actor===actor&&e.status===status).length;
      const candidate=count('user','candidate'),accepted=count('user','accepted'),rejected=count('user','rejected');
      return {code:d.code,name:d.name,human_candidate:candidate,human_accepted:accepted,human_rejected:rejected,assistant_candidate:count('assistant','candidate'),assistant_accepted:count('assistant','accepted'),assistant_rejected:count('assistant','rejected'),human_candidate_per_100_turns:total?100*candidate/total:null,opportunity_adjusted_rate:null};
    });
    return {report_version:VERSION,taxonomy_version:TAXONOMY,import_type:n.import_type,warnings:n.warnings,limitations:['English lexical screening, not semantic classification; quoted text, negation and ordinary language can trigger false positives.','Candidate counts are not validated behavior or operator traits; missing markers do not imply absence.','Accepted/rejected labels are investigator-supplied reviews, not independently verified ground truth.','Opportunity denominators and population reference distributions are unavailable; no percentile or competence score.','CBII example-marker proxy uses a small published-example vocabulary, not the authors’ full dictionary. Not directly comparable to paper corpus estimates.'],conversation_count:sessions.length,human_turns:total,assistant_turns:assistantTotal,dimensions:summary,sessions};
  }
  return {VERSION,TAXONOMY,dimensions,scopes,parse,normalize,analyze,limit};
});
