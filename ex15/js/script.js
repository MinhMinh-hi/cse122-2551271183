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

  function updateDisplay(displayExpr, displayResult) {
    exprEl.textContent = displayExpr;
    resultEl.textContent = displayResult;
  }

  function insertParen() {
    var openCount = (expression.match(/\(/g) || []).length;
    var closeCount = (expression.match(/\)/g) || []).length;
    var last = expression.slice(-1);
    if (openCount > closeCount && /[0-9)%]$/.test(last)) {
      expression += ')';
    } else {
      expression += '(';
    }
  }

  function handleAction(action, value) {
    if (action === 'clear') {
      expression = '';
      justEvaluated = false;
      updateDisplay('', '0');
      return;
    }

    if (action === 'paren') {
      if (justEvaluated) {
        expression = '';
        justEvaluated = false;
      }
      insertParen();
      updateDisplay(expression, resultEl.textContent);
      return;
    }

    if (action === 'equals') {
      if (!expression.trim()) {
        return;
      }
      try {
        var val = evaluateTokens(tokenize(normalizeExpr(expression)));
        updateDisplay(expression, String(val));
        expression = String(val);
        justEvaluated = true;
      } catch (err) {
        updateDisplay(expression, err.message === 'DIV_ZERO' ? 'Không thể chia 0' : 'Lỗi');
        expression = '';
        justEvaluated = true;
      }
      return;
    }

    if (value) {
      var isOperator = ['+', '−', '×', '÷', '%'].indexOf(value) !== -1;
      if (justEvaluated && !isOperator) {
        expression = '';
      }
      justEvaluated = false;
      expression += value;
      updateDisplay(expression, resultEl.textContent);
    }
  }

  keypadEl.addEventListener('click', function (event) {
    var btn = event.target.closest('button.nut');
    if (!btn) {
      return;
    }
    handleAction(btn.dataset.action || '', btn.dataset.value || '');
  });

  document.addEventListener('keydown', function (event) {
    var k = event.key;
    if (/^[0-9.%]$/.test(k)) {
      handleAction('', k);
    } else if (k === '+') {
      handleAction('', '+');
    } else if (k === '-') {
      handleAction('', '−');
    } else if (k === '*') {
      handleAction('', '×');
    } else if (k === '/') {
      event.preventDefault();
      handleAction('', '÷');
    } else if (k === 'Enter' || k === '=') {
      event.preventDefault();
      handleAction('equals', '');
    } else if (k === 'Escape') {
      handleAction('clear', '');
    } else if (k === 'Backspace') {
      expression = expression.slice(0, -1);
      updateDisplay(expression, expression ? resultEl.textContent : '0');
    }
  });
})();
