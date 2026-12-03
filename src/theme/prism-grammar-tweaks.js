export default function refinePrismGrammars(Prism) {
  const py = Prism.languages.python;
  if (py) {
    py.keyword = /\b(?:_(?=\s*:)|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b/;
    py.builtin = /\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|buffer|callable|chr|cmp|coerce|compile|delattr|dir|divmod|enumerate|eval|execfile|file|filter|format|getattr|globals|hasattr|hash|help|hex|id|input|intern|isinstance|issubclass|iter|len|locals|long|map|max|min|next|oct|open|ord|pow|print|raw_input|reduce|reload|repr|reversed|round|setattr|sorted|sum|super|unichr|unicode|vars|xrange|zip)\b/;
    Prism.languages.insertBefore('python', 'keyword', {
      // 要排在 for-in 前面，否则 for 先被切走
      'async-flow': {
        pattern: /\basync(?=\s+(?:for|with)\b)/,
        alias: ['control-keyword', 'keyword'],
      },
      // 必须整段匹配：Prism 切出 for 之后，后面的文字成了单独一段，in 再也看不到前面的 for。
      // 里面的名字不能叫 control-keyword：rest 会把 Python 同名的规则合并进来，盖掉这一条
      'for-in': {
        pattern: /\bfor\b(?:(?!\b(?:for|in)\b)[^\n:])*?\bin\b/,
        inside: {
          'loop-keyword': { pattern: /^for\b|\bin$/, alias: ['control-keyword', 'keyword'] },
        },
      },
      'control-keyword': {
        // Prism 先切走了字符串，所以 case "go": 到这里只剩 case 和空格，行尾也算
        pattern: /\b(?:as|assert|await|break|continue|del|elif|else|except|finally|for|from|if|import|pass|raise|return|try|while|with|yield)\b|^[ \t]*(?:match|case)(?=[ \t]+[^\s=.,)\]:]|[ \t]*$)/m,
        alias: 'keyword',
      },
    });
    Prism.languages.python['for-in'].inside.rest = Prism.languages.python;
    Prism.languages.insertBefore('python', 'builtin', {
      'builtin-type': {
        pattern: /\b(?:bool|bytearray|bytes|classmethod|complex|dict|float|frozenset|int|list|memoryview|object|property|range|set|slice|staticmethod|str|tuple|type)\b/,
        alias: 'type',
      },
    });
    // 放在 keyword / builtin 之后，if( 和 len( 已被前面的规则消费，不会误伤
    Prism.languages.insertBefore('python', 'boolean', {
      'function-call': /\b[a-zA-Z_]\w*(?=\s*\()/,
      'self': /\bself\b/,
    });
  }

  // Markdown 引用：Prism 只切出行首的 >，还带 punctuation 别名，颜色被标点色盖掉。
  const md = Prism.languages.markdown;
  if (md) {
    md.blockquote = {
      pattern: /^>(?:[\t ]*>)*.*/m,
      inside: { 'quote-mark': /^>(?:[\t ]*>)*/ },
    };
  }

  // C / C++：Prism 给 directive 加了 keyword 别名，颜色会被 keyword 盖掉，去掉别名
  for (const lang of ['c', 'cpp']) {
    const g = Prism.languages[lang];
    const directive = g && g.macro && g.macro.inside && g.macro.inside.directive;
    if (directive) directive.alias = 'directive';
  }
}
