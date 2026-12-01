// Disposable source extract from AgentField 1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea.
// schema.ts lines 45-55, 73-78, 142-212; runner.ts lines 191-225.
// No provider is launched. Only helper and runner semantics are tested.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { test } from 'node:test';
import assert from 'node:assert/strict';
type JsonSchemaRecord = Record<string, unknown>;
type ParseSchema = { parse: (data: unknown) => unknown };
function isRecord(value: unknown): value is JsonSchemaRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function hasParse(value: unknown): value is ParseSchema {
  return isRecord(value) && typeof value.parse === 'function';
}
function validateAgainstSchema(data: unknown, schema: unknown): unknown {
  if (hasParse(schema)) {
    return schema.parse(data);
  }
  return data;
}
export function cosmeticRepair(raw: string): string {
  let text = raw.trim();

  const fenceMatch = text.match(/^```(?:json)?\s*\n([\s\S]*?)```\s*$/);
  if (fenceMatch) {
    text = fenceMatch[1].trim();
  }

  if (text.length > 0 && text[0] !== '{' && text[0] !== '[') {
    const firstJsonCharIndex = [...text].findIndex((char) => char === '{' || char === '[');
    if (firstJsonCharIndex >= 0) {
      text = text.slice(firstJsonCharIndex);
    }
  }

  text = text.replace(/,\s*([}\]])/g, '$1');

  const openBraces = (text.match(/{/g)?.length ?? 0) - (text.match(/}/g)?.length ?? 0);
  const openBrackets = (text.match(/\[/g)?.length ?? 0) - (text.match(/\]/g)?.length ?? 0);

  if (openBraces > 0 || openBrackets > 0) {
    text += ']'.repeat(openBrackets) + '}'.repeat(openBraces);
  }

  return text;
}

export function readAndParse(filePath: string): unknown | null {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    if (content.trim().length === 0) {
      return null;
    }
    return JSON.parse(content);
  } catch {
    return null;
  }
}

export function readRepairAndParse(filePath: string): unknown | null {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    if (content.trim().length === 0) {
      return null;
    }
    return JSON.parse(cosmeticRepair(content));
  } catch {
    return null;
  }
}

export function parseAndValidate(filePath: string, schema: unknown): unknown | null {
  const parsed = readAndParse(filePath);
  if (parsed !== null) {
    try {
      return validateAgainstSchema(parsed, schema);
    } catch {
    }
  }

  const repaired = readRepairAndParse(filePath);
  if (repaired !== null) {
    try {
      return validateAgainstSchema(repaired, schema);
    } catch {
      return null;
    }
  }

  return null;
}
// Stand-ins for runner dependencies; output file path and result fields only.
function getOutputPath(cwd: string) { return path.join(cwd, '.agentfield_output.json'); }
function createHarnessResult<T>(x: T) { return x; }
function tokenMetrics(_raw: RawResult) { return {}; }
type RawResult = { result: string; isError: boolean; failureType?: string; returnCode?: number; metrics: Record<string, unknown>; messages: unknown[] };
class HarnessRunner {
  public handleSchemaOutput(raw: RawResult, schema: unknown, cwd: string, startTime: number) {
    const outputPath = getOutputPath(cwd);
    const parsed = parseAndValidate(outputPath, schema);

    if (parsed !== null) {
      return createHarnessResult({
        result: raw.result,
        parsed,
        isError: false,
        failureType: raw.failureType,
        returnCode: raw.returnCode,
        costUsd: raw.metrics.totalCostUsd,
        numTurns: raw.metrics.numTurns,
        durationMs: Date.now() - startTime,
        sessionId: raw.metrics.sessionId,
        messages: raw.messages,
        ...tokenMetrics(raw),
      });
    }

    return createHarnessResult({
      result: raw.result,
      isError: true,
      errorMessage: 'Schema validation failed after parse and cosmetic repair attempts.',
      failureType: 'schema',
      returnCode: raw.returnCode,
      costUsd: raw.metrics.totalCostUsd,
      numTurns: raw.metrics.numTurns,
      durationMs: Date.now() - startTime,
      sessionId: raw.metrics.sessionId,
      messages: raw.messages,
      ...tokenMetrics(raw),
    });
  }
}
const schema = {type:'object', properties:{status:{type:'string', enum:['ok']}}, required:['status'], additionalProperties:false};
const strictParser = {parse(value: unknown) {
  if (!isRecord(value) || value.status !== 'ok' || Object.keys(value).length !== 1) throw Error('invalid');
  return value;
}};
function withOutput(raw: string, check: (cwd: string, file: string) => void) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'agentfield-schema-extract-'));
  try { const file = getOutputPath(cwd); fs.writeFileSync(file, raw); check(cwd,file); }
  finally { fs.rmSync(cwd,{recursive:true,force:true}); }
}
function status(cwd: string, s: unknown, rawError: boolean) {
  return new HarnessRunner().handleSchemaOutput({result:'synthetic',isError:rawError,failureType:rawError?'crash':undefined,returnCode:rawError?1:0,metrics:{},messages:[]},s,cwd,Date.now());
}
test('plain JSON schema does not reject a missing required field', () => withOutput('{}', (_,file) => assert.deepEqual(parseAndValidate(file,schema),{})));
test('plain JSON schema does not reject enum and extra-field violations', () => withOutput('{"status":"bad","extra":1}', (_,file) => assert.deepEqual(parseAndValidate(file,schema),{status:'bad',extra:1})));
test('parse-method validator rejects the same invalid output', () => withOutput('{"status":"bad"}', (_,file) => assert.equal(parseAndValidate(file,strictParser),null)));
test('valid direct JSON retains quoted comma and brace', () => withOutput('{"text":"x,}"}', (_,file) => assert.deepEqual(parseAndValidate(file,{}),{text:'x,}'})));
test('repair of trailing comma changes quoted string contents', () => withOutput('{"text":"x,}",}', (_,file) => assert.deepEqual(parseAndValidate(file,{}),{text:'x}'})));
test('valid output plus provider error takes success branch', () => withOutput('{"status":"ok"}', (cwd) => {const result=status(cwd,strictParser,true); assert.equal(result.isError,false);assert.equal(result.failureType,'crash');assert.equal(result.returnCode,1);}));
test('truncated output can be repaired into success despite provider error', () => withOutput('{"status":"ok"', (cwd) => {const result=status(cwd,strictParser,true);assert.equal(result.isError,false);assert.deepEqual('parsed' in result ? result.parsed : null,{status:'ok'});}));
test('invalid strict output takes schema error branch', () => withOutput('{"status":"bad"}', (cwd) => {const result=status(cwd,strictParser,false);assert.equal(result.isError,true);assert.equal(result.failureType,'schema');}));
