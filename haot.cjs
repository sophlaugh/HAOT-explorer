#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const core = require('./docs/core.js');
const args = process.argv.slice(2);
function help(){console.log('HAOT Explorer '+core.VERSION+'\nUsage: node haot.cjs analyze <input.json> [--out report.json]\n       node haot.cjs demo [--out report.json]\n       node haot.cjs --help\nNo package installation or API key required.');}
try {
  if (!args.length || args[0]==='--help' || args[0]==='-h') help();
  else {
    const [cmd,...rest]=args;
    if(!['demo','analyze'].includes(cmd))throw new Error('Unknown command; use --help.');
    const file=cmd==='demo'?require('node:path').join(__dirname,'examples','demo.json'):rest.shift();
    if(!file||file.startsWith('--'))throw new Error('Provide an input JSON file.');
    if(rest.length!==0&&!(rest.length===2&&rest[0]==='--out'&&rest[1]))throw new Error('Expected optional --out <path>.');
    if(fs.statSync(file).size>core.limit)throw new Error('Input file exceeds 20 MiB; split export.');
    const report=JSON.stringify(core.analyze(core.parse(fs.readFileSync(file,'utf8'))),null,2)+'\n';
    if(rest.length){if(require('node:path').resolve(file)===require('node:path').resolve(rest[1]))throw new Error('Output must not overwrite input.');fs.writeFileSync(rest[1],report,{flag:'wx'});console.log('Report saved: '+rest[1]);}
    else process.stdout.write(report);
  }
} catch(e){console.error('HAOT: '+e.message);process.exitCode=1;}
