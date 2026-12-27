/* 轻量 Markdown + 本地 KaTeX 渲染器。内容由项目作者撰写，不渲染用户输入的 HTML。 */
(function () {
  'use strict';

  var TOKEN_PREFIX = 'MATHPLACEHOLDER';
  var TOKEN_SUFFIX = 'END';
  var TOKEN_PATTERN = /MATHPLACEHOLDER(\d+)END/g;

  // 让作者可以使用常见、无歧义的简写；仍以标准 LaTeX 为主。
  var macros = {
    '\\R': '\\mathbb{R}',
    '\\N': '\\mathbb{N}',
    '\\Z': '\\mathbb{Z}',
    '\\Q': '\\mathbb{Q}',
    '\\C': '\\mathbb{C}',
    '\\E': '\\mathbb{E}',
    '\\dd': '\\mathrm{d}',
    '\\abs': '\\left|#1\\right|',
    '\\norm': '\\left\\|#1\\right\\|',
    '\\inner': '\\left\\langle #1,#2\\right\\rangle',
    '\\set': '\\left\\{#1\\right\\}',
    '\\rank': '\\operatorname{rank}',
    '\\im': '\\operatorname{im}',
    '\\Gal': '\\operatorname{Gal}',
    '\\Aut': '\\operatorname{Aut}',
    '\\Hom': '\\operatorname{Hom}',
    '\\Tr': '\\operatorname{Tr}',
    '\\supp': '\\operatorname{supp}',
    '\\sgn': '\\operatorname{sgn}',
    '\\id': '\\operatorname{id}',
    '\\Span': '\\operatorname{span}',
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      }[char];
    });
  }

  function renderMath(tex, displayMode) {
    var source = String(tex == null ? '' : tex).trim();
    try {
      return window.katex.renderToString(source, {
        displayMode: Boolean(displayMode),
        throwOnError: false,
        strict: 'ignore',
        trust: false,
        output: 'htmlAndMathml',
        errorColor: '#b42318',
        macros: macros,
      });
    } catch (error) {
      return '<code class="math-fallback">' + escapeHtml(source) + '</code>';
    }
  }

  function protectMath(source) {
    var text = String(source == null ? '' : source).replace(/\r\n?/g, '\n');
    var tokens = [];
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, function (match, tex) {
      tokens.push({ tex: tex, display: true });
      return TOKEN_PREFIX + (tokens.length - 1) + TOKEN_SUFFIX;
    });
    text = text.replace(/(?<!\\)\$([^$\n]+?)\$/g, function (match, tex) {
      tokens.push({ tex: tex, display: false });
      return TOKEN_PREFIX + (tokens.length - 1) + TOKEN_SUFFIX;
    });
    return { text: text, tokens: tokens };
  }

  function restoreMath(html, tokens) {
    var out = String(html == null ? '' : html);

    // 让独占一段的展示公式直接成为块级元素，避免 <p> 内嵌块级 KaTeX 造成额外间距。
    out = out.replace(
      new RegExp('<p>\\s*' + TOKEN_PREFIX + '(\\d+)' + TOKEN_SUFFIX + '\\s*</p>', 'g'),
      function (match, index) {
        var token = tokens[Number(index)];
        return token && token.display ? TOKEN_PREFIX + index + TOKEN_SUFFIX : match;
      },
    );

    out = out.replace(TOKEN_PATTERN, function (match, index) {
      var token = tokens[Number(index)];
      return token ? renderMath(token.tex, token.display) : match;
    });

    out = out.replace(/<table>([\s\S]*?)<\/table>/g, '<div class="table-scroll"><table>$1</table></div>');
    return out;
  }

  function renderMarkdown(source) {
    var protectedSource = protectMath(source);
    var html = window.marked.parse(protectedSource.text, {
      gfm: true,
      breaks: false,
      async: false,
    });
    return restoreMath(html, protectedSource.tokens);
  }

  function renderInline(source) {
    var protectedSource = protectMath(source);
    var html;
    if (typeof window.marked.parseInline === 'function') {
      html = window.marked.parseInline(protectedSource.text, { gfm: true, breaks: false });
    } else {
      html = window.marked.parse(protectedSource.text, { gfm: true, breaks: false, async: false });
      if (html.indexOf('<p>') === 0 && /<\/p>\s*$/.test(html)) {
        html = html.replace(/^<p>/, '').replace(/<\/p>\s*$/, '');
      }
    }
    return restoreMath(html, protectedSource.tokens);
  }

  window.MathRender = Object.freeze({
    renderMarkdown: renderMarkdown,
    renderInline: renderInline,
    escapeHtml: escapeHtml,
  });
})();
