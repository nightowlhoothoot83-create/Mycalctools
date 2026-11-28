/* Restricted scientific-expression parser. No dynamic code evaluation. */
(function (root) {
  'use strict';
  function evaluateScientificExpression(source) {
    var tokens = String(source).match(/Math\.(?:sin|cos|tan|log10|sqrt|PI)|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|\*\*|[()+*/-]|\s+|./gi) || [];
    tokens = tokens.filter(function (t) { return !/^\s+$/.test(t); });
    if (tokens.length > 500) throw new Error('Expression too long');
    var i = 0;
    function primary() {
      var t = tokens[i++], result;
      if (t === '(') { result = sum(); if (tokens[i++] !== ')') throw new Error('Close brackets'); return result; }
      if (t === 'Math.PI') return Math.PI;
      var funcs = {'Math.sin':Math.sin,'Math.cos':Math.cos,'Math.tan':Math.tan,'Math.log10':Math.log10,'Math.sqrt':Math.sqrt};
      if (Object.prototype.hasOwnProperty.call(funcs, t)) {
        if (tokens[i++] !== '(') throw new Error('Expected bracket');
        result = sum(); if (tokens[i++] !== ')') throw new Error('Close brackets'); return funcs[t](result);
      }
      if (!t || !/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t)) throw new Error('Invalid expression');
      return Number(t);
    }
    function power() { var left = primary(); if (tokens[i] === '**') { i++; return Math.pow(left, unary()); } return left; }
    function unary() { if (tokens[i] === '+') { i++; return unary(); } if (tokens[i] === '-') { i++; return -unary(); } return power(); }
    function product() { var value=unary(); while(tokens[i]==='*'||tokens[i]==='/') { var op=tokens[i++], next=unary(); value=op==='*'?value*next:value/next; } return value; }
    function sum() { var value=product(); while(tokens[i]==='+'||tokens[i]==='-') { var op=tokens[i++], next=product(); value=op==='+'?value+next:value-next; } return value; }
    var result=sum(); if(i!==tokens.length||!Number.isFinite(result)) throw new Error('Undefined result'); return result;
  }
  root.evaluateScientificExpression = evaluateScientificExpression;
  if (typeof module !== 'undefined' && module.exports) module.exports = evaluateScientificExpression;
})(typeof globalThis !== 'undefined' ? globalThis : this);
