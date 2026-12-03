/**
 * Cursor Dark 代码高亮主题（prism-react-renderer 格式）
 *
 * 颜色取自 Cursor 内置 "Cursor Dark" 主题的 tokenColors / editor.* 值，按 Prism token 就近映射；
 * 有语言差异的项用 languages 字段单独指定（Cursor 里 JS 函数名是黄色、Python 参数是黄色等）。
 * 暗色代码块的全部配色只在这里定义，custom.css 不再覆盖 .token。
 */

const INK = '#D6D6DD'; // variable / punctuation / operator 的正文色
const FG = '#F0F0F0'; // editor.foreground

const theme = {
    plain: {
        color: INK,
        backgroundColor: '#181818', // editor.background
    },
    styles: [
        // comment
        {
            types: ['comment', 'prolog', 'doctype', 'cdata'],
            style: { color: '#F0F0F099', fontStyle: 'italic' },
        },
        // variable / punctuation / keyword.operator / string.regexp / constant.character.entity
        {
            types: ['punctuation', 'operator', 'variable', 'regex', 'entity', 'symbol', 'url', 'deleted'],
            style: { color: INK },
        },
        // string（含引号、模板串反引号）/ markup.inserted.diff
        {
            types: ['string', 'char', 'attr-value', 'template-string', 'template-punctuation', 'inserted'],
            style: { color: '#E394DC' },
        },
        // constant.numeric / keyword.other.unit / constant.other.color
        {
            types: ['number', 'unit', 'hexcode', 'color'],
            style: { color: '#EBC88D' },
        },
        // constant.language（true/false/None）没有专门规则，跟 editor.foreground
        {
            types: ['boolean'],
            style: { color: FG },
        },
        // variable.other.constant（全大写常量）
        {
            types: ['constant'],
            style: { color: '#AAA0FA' },
        },
        // keyword / storage / 模板串的 ${ }
        {
            types: ['keyword', 'atrule', 'storage', 'interpolation-punctuation'],
            style: { color: '#82D2CE' },
        },
        // entity.name.function / support.function
        {
            types: ['function', 'function-variable'],
            style: { color: '#EFB080' },
        },
        // entity.name.function.js 单独是黄色
        {
            types: ['function', 'function-variable'],
            languages: ['js', 'javascript', 'jsx'],
            style: { color: '#EBC88D' },
        },
        // support.class / entity.name.type.class / entity.name.tag.html / variable.other.readwrite（大写标识符）
        {
            types: ['class-name', 'builtin', 'tag', 'maybe-class-name'],
            style: { color: '#87C3FF' },
        },
        // support.function.builtin.python（print / len ...）
        {
            types: ['builtin'],
            languages: ['python', 'py'],
            style: { color: '#EFB080' },
        },
        // meta.function-call.generic.python：调用是紫色（token 由 prism-grammar-tweaks.js 提供）
        {
            types: ['function-call'],
            languages: ['python', 'py'],
            style: { color: '#AAA0FA' },
        },
        // bash：内置命令（cd / echo / export）是 support.function.builtin.shell 橙色；-m 这类选项无规则、正体
        {
            types: ['builtin', 'class-name'],
            languages: ['bash', 'sh', 'shell', 'zsh'],
            style: { color: '#EFB080' },
        },
        {
            types: ['parameter', 'variable'],
            languages: ['bash', 'sh', 'shell', 'zsh'],
            style: { color: INK, fontStyle: 'normal' },
        },
        // JSON：constant.language.json（true / false / null）跟正文色
        {
            types: ['boolean', 'null', 'keyword'],
            languages: ['json', 'json5'],
            style: { color: INK },
        },
        // C / C++：keyword.control.directive（#include / #define）绿色；运算符 keyword.operator.*.c 青色；C++ 的 true/false 青色
        {
            types: ['directive', 'directive-hash'],
            languages: ['c', 'cpp'],
            style: { color: '#A8CC7C' },
        },
        {
            types: ['operator'],
            languages: ['c', 'cpp'],
            style: { color: '#82D2CE' },
        },
        {
            types: ['boolean'],
            languages: ['cpp'],
            style: { color: '#82D2CE' },
        },
        // Rust：宏 println! 是 entity.name.function.macro 橙色（Prism 给 macro 加了 property 别名）；生命周期 'a 橙色
        {
            types: ['macro', 'property', 'symbol'],
            languages: ['rust'],
            style: { color: '#EFB080' },
        },
        // YAML：键是 entity.name.tag.yaml（青色）；true / false / null 见下面 important 之后那条
        {
            types: ['key', 'atrule'],
            languages: ['yaml', 'yml'],
            style: { color: '#82D2CE' },
        },
        // support.type.primitive.ts（string / number / boolean 类型）
        {
            types: ['builtin'],
            languages: ['typescript', 'ts', 'tsx'],
            style: { color: '#82D2CE' },
        },
        // meta.object-literal.key（对象字面量的 key 跟正文色）
        {
            types: ['property'],
            style: { color: INK },
        },
        // support.type.property-name.json
        {
            types: ['property'],
            languages: ['json', 'json5'],
            style: { color: '#82D2CE' },
        },
        // meta.property-name.css
        {
            types: ['property'],
            languages: ['css', 'scss', 'less'],
            style: { color: '#87C3FF' },
        },
        // variable.other.property（obj.prop 访问）
        {
            types: ['property-access'],
            style: { color: '#AAA0FA' },
        },
        // entity.other.attribute-name；JSX 属性名斜体
        {
            types: ['attr-name'],
            style: { color: '#AAA0FA' },
        },
        {
            types: ['attr-name'],
            languages: ['jsx', 'tsx'],
            style: { fontStyle: 'italic' },
        },
        // meta.selector；.class 黄 / #id 紫 / 伪类跟正文色
        {
            types: ['selector'],
            style: { color: '#82D2CE' },
        },
        {
            types: ['class'],
            languages: ['css', 'scss', 'less'],
            style: { color: '#F8C762' },
        },
        {
            types: ['id'],
            languages: ['css', 'scss', 'less'],
            style: { color: '#AAA0FA' },
        },
        {
            types: ['pseudo-class', 'pseudo-element'],
            style: { color: INK },
        },
        // meta.function.decorator.python；Java 注解跟 storage.type.annotation.java
        {
            types: ['decorator', 'annotation'],
            style: { color: '#A8CC7C' },
        },
        {
            types: ['annotation'],
            languages: ['java'],
            style: { color: '#EFB080' },
        },
        // keyword.control.flow.python / keyword.control.import.python：斜体（token 由 prism-grammar-tweaks.js 提供）
        {
            types: ['control-keyword'],
            languages: ['python', 'py'],
            style: { fontStyle: 'italic' },
        },
        // variable.parameter：斜体、跟正文色；Python 参数黄色
        {
            types: ['parameter'],
            style: { color: INK, fontStyle: 'italic' },
        },
        {
            types: ['parameter'],
            languages: ['python', 'py'],
            style: { color: '#F8C762' },
        },
        // 类型注解
        {
            types: ['type', 'type-annotation'],
            style: { color: '#82D2CE' },
        },
        // variable.language（this / super / Python 的 self）；self 作参数时 TextMate 是橙色，
        // 但 Cursor 开着语义高亮，selfParameter 也是 #cc7c8a，所以 self 一律用这个色
        {
            types: ['this', 'language-variable', 'self'],
            style: { color: '#CC7C8A' },
        },
        // import { a, b } 里的名字：variable.other.readwrite.alias
        {
            types: ['imports', 'exports'],
            style: { color: '#87C3FF' },
        },
        // entity.name.namespace
        {
            types: ['namespace'],
            style: { color: '#CCCCCC' },
        },
        {
            types: ['important', 'bold'],
            style: { fontWeight: 'bold' },
        },
        {
            types: ['italic'],
            style: { fontStyle: 'italic' },
        },
        // YAML 的 true / false / null 是 constant.language.*.yaml：跟前景色、不加粗。Prism 给它们加了 important 别名，
        // 同一类型的样式按定义顺序合并，所以这条要排在 important 的粗体后面
        {
            types: ['boolean', 'null', 'important'],
            languages: ['yaml', 'yml'],
            style: { color: FG, fontWeight: 'normal' },
        },
        // Markdown
        {
            types: ['title'],
            languages: ['markdown', 'md'],
            style: { color: '#88C0D0' },
        },
        {
            types: ['bold'],
            languages: ['markdown', 'md'],
            style: { color: '#F8C762' },
        },
        {
            types: ['italic', 'url'],
            languages: ['markdown', 'md'],
            style: { color: '#82D2CE' },
        },
        {
            types: ['code'],
            languages: ['markdown', 'md'],
            style: { color: '#E394DC' },
        },
        // markup.quote.markdown
        {
            types: ['blockquote'],
            languages: ['markdown', 'md'],
            style: { color: '#F0F0F099' },
        },
        {
            types: ['inserted'],
            languages: ['diff'],
            style: { color: 'var(--th-code-added-bar)' },
        },
        {
            types: ['deleted'],
            languages: ['diff'],
            style: { color: 'var(--th-code-removed-bar)' },
        },
    ],
};

export default theme;
