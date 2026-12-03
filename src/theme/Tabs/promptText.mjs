// 从提示词卡片当前面板的 <code> 里取出原文，供复制按钮使用。
// Docusaurus 每行渲染成一个 .token-line，行尾还有一个 <br>；直接读 innerText 会把两层换行都算进去，
// 每处换行变成两个。这里逐行读 textContent（不含 <br>），用单个换行拼起来。
// 空行渲染成只含 "\n" 的一段，先去掉行尾的 "\n"，空行才不会多出一行。
export function promptText(code) {
  return [...code.querySelectorAll('.token-line')]
    .map((line) => line.textContent.replace(/\n$/, ''))
    .join('\n');
}
