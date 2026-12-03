const INK = '#D6D6DD';
const FG = '#F0F0F0';

const theme = {
    plain: {
        color: INK,
        backgroundColor: '#181818',
    },
    styles: [
        {
            types: ['comment', 'prolog', 'doctype', 'cdata'],
            style: { color: '#F0F0F099', fontStyle: 'italic' },
        },
        {
            types: ['punctuation', 'operator', 'variable', 'regex', 'entity', 'symbol', 'url', 'deleted'],
            style: { color: INK },
        },
        {
            types: ['string', 'char', 'attr-value', 'template-string', 'template-punctuation', 'inserted'],
            style: { color: '#E394DC' },
        },
        {
            types: ['number', 'unit', 'hexcode', 'color'],
            style: { color: '#EBC88D' },
        },
        {
            types: ['boolean'],
            style: { color: FG },
        },
        {
            types: ['constant'],
            style: { color: '#AAA0FA' },
        },
        {
            types: ['keyword', 'atrule', 'storage', 'interpolation-punctuation'],
            style: { color: '#82D2CE' },
        },
        {
            types: ['function', 'function-variable'],
            style: { color: '#EFB080' },
        },
        {
            types: ['function', 'function-variable'],
            languages: ['js', 'javascript', 'jsx'],
            style: { color: '#EBC88D' },
        },
        {
            types: ['class-name', 'builtin', 'tag', 'maybe-class-name'],
            style: { color: '#87C3FF' },
        },
        {
            types: ['builtin'],
            languages: ['python', 'py'],
            style: { color: '#EFB080' },
        },
        {
            types: ['function-call'],
            languages: ['python', 'py'],
            style: { color: '#AAA0FA' },
        },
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
        {
            types: ['boolean', 'null', 'keyword'],
            languages: ['json', 'json5'],
            style: { color: INK },
        },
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
        {
            types: ['key', 'atrule'],
            languages: ['yaml', 'yml'],
            style: { color: '#82D2CE' },
        },
        {
            types: ['builtin'],
            languages: ['typescript', 'ts', 'tsx'],
            style: { color: '#82D2CE' },
        },
        {
            types: ['property'],
            style: { color: INK },
        },
        {
            types: ['property'],
            languages: ['json', 'json5'],
            style: { color: '#82D2CE' },
        },
        {
            types: ['property'],
            languages: ['css', 'scss', 'less'],
            style: { color: '#87C3FF' },
        },
        {
            types: ['property-access'],
            style: { color: '#AAA0FA' },
        },
        {
            types: ['attr-name'],
            style: { color: '#AAA0FA' },
        },
        {
            types: ['attr-name'],
            languages: ['jsx', 'tsx'],
            style: { fontStyle: 'italic' },
        },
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
        {
            types: ['decorator', 'annotation'],
            style: { color: '#A8CC7C' },
        },
        {
            types: ['annotation'],
            languages: ['java'],
            style: { color: '#EFB080' },
        },
        {
            types: ['control-keyword'],
            languages: ['python', 'py'],
            style: { fontStyle: 'italic' },
        },
        {
            types: ['parameter'],
            style: { color: INK, fontStyle: 'italic' },
        },
        {
            types: ['parameter'],
            languages: ['python', 'py'],
            style: { color: '#F8C762' },
        },
        {
            types: ['type', 'type-annotation'],
            style: { color: '#82D2CE' },
        },
        {
            types: ['this', 'language-variable', 'self'],
            style: { color: '#CC7C8A' },
        },
        {
            types: ['imports', 'exports'],
            style: { color: '#87C3FF' },
        },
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
