# testing-coding-agents 配图术语表

图里的叫法和正文、alt 一致。原图的标题、眉题、图注是衬线体，中文用思源宋体（`fonts/NotoSerifSC.ttf`）；副标题和小标签用默认的思源黑体。

## 保留英文

TLA+、Agent、lint、代码、函数名 applyDiscount()、金额（$101、$90.90）、`total ≥ 0`、`total = −1¢`、TypeScript 报错原文、@addyosmani。

## 译名

| 原文 | 译名 |
| ---- | ---- |
| Testing for coding agents | 面向编码 Agent 的测试（“测试”沿用原图“Testing”的陶土色） |
| types, lint, build | 类型检查、lint、构建 |
| unit / unit tests | 单元测试 |
| integration / integration tests | 集成测试 |
| end-to-end / end-to-end tests | 端到端测试 |
| property-based | 基于属性的测试 |
| Catches errors without running the code | 不运行代码就能发现错误 |
| Tests isolated parts with known inputs and outputs | 用已知的输入和输出测试单独的部分 |
| Tests that separate parts work correctly together | 测试各个独立部分能否正确协作 |
| Tests a complete user workflow in the running app | 在运行中的应用里测试一条完整的用户流程 |
| Checks that a rule holds for many generated inputs | 检查一条规则在大量生成的输入上是否都成立 |
| Checks every possible order of steps in a system's design | 检查系统设计里各个步骤每一种可能的执行顺序 |
| 0 lines run | 运行了 0 行 |
| The type checker finds the error before the code runs | 类型检查器在代码运行之前就找出了错误 |
| The test gives one function a known input and checks its output | 测试给一个函数已知的输入，再检查它的输出 |
| checked here / cart / payments / database | 在这里检查 / 购物车 / 支付 / 数据库 |
| The test checks how the cart and payment services exchange data | 测试检查购物车服务和支付服务之间怎样交换数据 |
| find a product / add to cart / pay / Order confirmed | 找到商品 / 加入购物车 / 付款 / 订单已确认 |
| The test follows a user from the first click to order confirmation | 测试跟着用户从第一次点击一直走到订单确认 |
| rule: total ≥ 0, for every cart | 规则：对每个购物车，total ≥ 0 |
| generated inputs | 生成的输入 |
| no items, 1¢ coupon | 没有商品，1¢ 优惠券 |
| The tool reduces a failing input to the simplest case that fails | 工具把失败的输入缩小成最简单的失败用例 |
| start / bad state | 起点 / 错误状态 |
| TLA+ explores every path and finds the one that reaches a bad state | TLA+ 走遍每一条路径，找出通往错误状态的那一条 |
