/**
 * 让 Prism 的切分更接近 Cursor（TextMate 语法）的粒度。
 * 由 prism-include-languages.js 在加载完 additionalLanguages 之后调用；只改语法，颜色在 prism-cursor-theme.js。
 */
export default function refinePrismGrammars(Prism) {
  const py = Prism.languages.python;
  if (py) {
    // print 在 Prism 里是 py2 关键字，Cursor 把它当内置函数（橙色）；match / case 是软关键字，由下面的 control-keyword 只在行首认
    py.keyword = /\b(?:_(?=\s*:)|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b/;
    py.builtin = /\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|buffer|callable|chr|cmp|coerce|compile|delattr|dir|divmod|enumerate|eval|execfile|file|filter|format|getattr|globals|hasattr|hash|help|hex|id|input|intern|isinstance|issubclass|iter|len|locals|long|map|max|min|next|oct|open|ord|pow|print|raw_input|reduce|reload|repr|reversed|round|setattr|sorted|sum|super|unichr|unicode|vars|xrange|zip)\b/;
    // Cursor Dark 给 keyword.control.flow.python 和 keyword.control.import.python 加斜体（if / for / return / import ...）。
    // 照 VS Code 的 MagicPython 语法：def / class / lambda、async def 的 async、and / or / not、成员判断的 in / is、
    // global / nonlocal 不在其中；for 循环和推导式里 for … in 的 in 在其中；match / case 只在行首、后面跟着内容时算。
    // 单独切成 control-keyword，别名仍是 keyword，颜色不变，主题只给它加斜体。
    Prism.languages.insertBefore('python', 'keyword', {
      // async for / async with 的 async；async def 的 async 是函数声明，不算。要排在 for-in 前面，否则 for 先被切走
      'async-flow': {
        pattern: /\basync(?=\s+(?:for|with)\b)/,
        alias: ['control-keyword', 'keyword'],
      },
      // for 目标 in：整段切出来，首尾的 for / in 是关键字，中间的循环变量照常切分。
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
    // for … in 中间的循环变量照常按 Python 切分
    Prism.languages.python['for-in'].inside.rest = Prism.languages.python;
    // Cursor 把 int / str / list 这类内置类型标成 support.type（青色），和内置函数分开
    Prism.languages.insertBefore('python', 'builtin', {
      'builtin-type': {
        pattern: /\b(?:bool|bytearray|bytes|classmethod|complex|dict|float|frozenset|int|list|memoryview|object|property|range|set|slice|staticmethod|str|tuple|type)\b/,
        alias: 'type',
      },
    });
    // 调用：Cursor 的 meta.function-call 是紫色。放在 keyword / builtin 之后，if( 和 len( 已被前面的规则消费，不会误伤
    Prism.languages.insertBefore('python', 'boolean', {
      'function-call': /\b[a-zA-Z_]\w*(?=\s*\()/,
      'self': /\bself\b/,
    });
  }

  // Markdown 引用：Prism 只切出行首的 >，还带 punctuation 别名，颜色被标点色盖掉。Cursor 是整行 markup.quote.markdown，
  // 所以整行切成 blockquote，> 换成不带 punctuation 的 quote-mark，跟着整行的引用色
  const md = Prism.languages.markdown;
  if (md) {
    md.blockquote = {
      pattern: /^>(?:[\t ]*>)*.*/m,
      inside: { 'quote-mark': /^>(?:[\t ]*>)*/ },
    };
  }

  // C / C++：#include 这类预处理指令在 Cursor 里是绿色。Prism 给 directive 加了 keyword 别名，颜色会被 keyword 盖掉，去掉别名
  for (const lang of ['c', 'cpp']) {
    const g = Prism.languages[lang];
    const directive = g && g.macro && g.macro.inside && g.macro.inside.directive;
    if (directive) directive.alias = 'directive';
  }
}
