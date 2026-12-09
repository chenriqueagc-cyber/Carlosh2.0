import test from 'node:test';
import assert from 'node:assert/strict';
import { extract, decodeEntities } from './parity.mjs';

test('normaliza espaços, entidades e ignora o formulário removido', () => {
  const out = extract('<p>Ol&aacute; &amp; tchau</p><form><label>Nome</label></form>');
  assert.deepEqual(out, ['Olá & tchau']);
});

test('ignora script, style e svg', () => {
  const out = extract(
    '<div>Texto real</div><script>var x = 1</script><style>.a{}</style><svg><text>não</text></svg>',
  );
  assert.deepEqual(out, ['Texto real']);
});

test('decodifica entidades numéricas', () => {
  assert.equal(decodeEntities('caf&#233; &#x2014; fim'), 'café — fim');
});

test('quebra em blocos e remove duplicatas', () => {
  const out = extract('<h2>Título</h2><p>Parágrafo</p><p>Parágrafo</p><span>texto</span>');
  assert.deepEqual(out, ['Título', 'Parágrafo', 'texto']);
});
