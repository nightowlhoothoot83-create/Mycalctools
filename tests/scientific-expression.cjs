const {test}=require('node:test');const assert=require('node:assert/strict');const evaluate=require('../scientific-expression.js');
test('arithmetic precedence, powers and brackets',()=>{for(const [expression,result] of [['2+3*4',14],['(2+3)*4',20],['2**3**2',512],['-2**2',-4],['2**-2',0.25],['1e-7+2e-7',3e-7]])assert.equal(evaluate(expression),result)});
test('scientific buttons use radians and base-10 logs',()=>{assert.equal(evaluate('Math.sin(Math.PI/2)'),1);assert.equal(evaluate('Math.log10(1000)'),3);assert.equal(evaluate('Math.sqrt(81)'),9)});
test('malformed, non-real and executable expressions are rejected',()=>{for(const s of ['1/0','Math.sqrt(-1)','Math.sin(','alert(1)','globalThis','2;3',''])assert.throws(()=>evaluate(s))});
