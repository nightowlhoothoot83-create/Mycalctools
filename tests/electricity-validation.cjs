const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('electricity estimates reject invalid inputs and clear prior results', () => {
  const html = fs.readFileSync('electricity-calculator.html', 'utf8');
  const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .find(([, source]) => source.includes('function calcElec'))[1];
  const nodes = new Map();
  const getElementById = id => {
    if (!nodes.has(id)) nodes.set(id, { value: '' });
    return nodes.get(id);
  };
  const context = vm.createContext({ document: { getElementById } });
  vm.runInContext(script, context);
  for (const [id, value] of Object.entries({ elW: '2000', elH: '3', elD: '7', elR: '30' })) {
    getElementById(id).value = value;
  }
  context.calcElec();
  assert.equal(nodes.get('elResVal').textContent, '$1.80');
  assert.match(nodes.get('elResGrid').innerHTML, /\$12\.60/);
  for (const [id, value] of [['elW', ''], ['elH', '25'], ['elD', '8'], ['elR', '-1']]) {
    const previous = nodes.get(id).value;
    nodes.get(id).value = value;
    context.calcElec();
    assert.equal(nodes.get('elResVal').textContent, 'Check your inputs', id);
    assert.equal(nodes.get('elResGrid').innerHTML, '', id);
    nodes.get(id).value = previous;
  }
  nodes.get('elH').value = '24';
  nodes.get('elD').value = '0';
  context.calcElec();
  assert.equal(nodes.get('elResVal').textContent, '$0.00');
});
