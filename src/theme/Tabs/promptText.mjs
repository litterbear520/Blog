// Docusaurus 每行渲染成一个 .token-line，行尾还有一个 <br>；直接读 innerText 会把两层换行都算进去，
// 每处换行变成两个。
// 空行渲染成只含 "\n" 的一段。
export function promptText(code) {
  return [...code.querySelectorAll('.token-line')]
    .map((line) => line.textContent.replace(/\n$/, ''))
    .join('\n');
}
