#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditSecretRotationRunbookDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-secret-rotation-runbook-doctor

Audit secret-rotation runbooks for inventory, triggers, prechecks, dual-secret rollout, rotation steps, verification, rollback, revocation, audit evidence, monitoring, communication, automation, and ownership.

Usage:\n  api-secret-rotation-runbook-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditSecretRotationRunbookDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-secret-rotation-runbook-doctor: ${e.message}`);process.exit(2)}
