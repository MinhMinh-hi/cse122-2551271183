'use strict';

(function () {
  var exprEl = document.getElementById('phep-tinh');
  var resultEl = document.getElementById('ket-qua');
  var keypadEl = document.querySelector('.ban-phim');

  if (!exprEl || !resultEl || !keypadEl) {
    return;
  }

  var expression = '';
  var justEvaluated = false;

  function normalizeExpr(raw) {
    return raw
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
  }

  function tokenize(expr) {
    var tokens = [];
    var i = 0;
    while (i < expr.length) {
      var ch = expr[i];
      if (ch === ' ') {
        i += 1;
        continue;
      }
      if ((ch >= '0' && ch <= '9') || ch === '.') {
        var num = '';
        while (i < expr.length && ((expr[i] >= '0' && expr[i] <= '9') || expr[i] === '.')) {
          num += expr[i];
          i += 1;
        }
        if ((num.match(/\./g) || []).length > 1) {
          throw new Error('Invalid number');
        }
        tokens.push({ type: 'num', value: parseFloat(num) });
        continue;
      }
      if ('+-*/()'.indexOf(ch) !== -1) {
        tokens.push({ type: 'op', value: ch });
        i += 1;
        continue;
      }
      throw new Error('Unexpected token');
    }
    return tokens;
  }

  function evaluateTokens(tokens) {
    var pos = 0;

    function parseExpr() {
      var left = parseTerm();
      while (pos < tokens.length && (tokens[pos].value === '+' || tokens[pos].value === '-')) {
        var op = tokens[pos].value;
        pos += 1;
        var right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      var left = parseFactor();
      while (pos < tokens.length && (tokens[pos].value === '*' || tokens[pos].value === '/')) {
        var op = tokens[pos].value;
        pos += 1;
        var right = parseFactor();
        if (op === '/' && right === 0) {
          throw new Error('DIV_ZERO');
        }
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }

    function parseFactor() {
      if (pos < tokens.length && tokens[pos].value === '-') {
        pos += 1;
        return -parseFactor();
      }
      if (pos < tokens.length && tokens[pos].value === '+') {
        pos += 1;
        return parseFactor();
      }
      if (pos < tokens.length && tokens[pos].value === '(') {
        pos += 1;
        var val = parseExpr();
        if (pos >= tokens.length || tokens[pos].value !== ')') {
          throw new Error('Unclosed paren');
        }
        pos += 1;
        return val;
      }
      if (pos < tokens.length && tokens[pos].type === 'num') {
        var n = tokens[pos].value;
        pos += 1;
        return n;
      }
      throw new Error('Syntax error');
    }

    var out = parseExpr();
    if (pos !== tokens.length || !Number.isFinite(out)) {
      throw new Error('Syntax error');
    }
    return Math.round(out * 1e10) / 1e10;
  }

  function safeEvaluate(raw) {
    var norm = normalizeExpr(raw);
    return evaluateTokens(tokenize(norm));
  }

  window.__ex15Eval = safeEvaluate;
})();
