# 每个 PR 跑同一套 CI，auto-fix 退回没过的
ITEMS = [
    dict(ref=0, r=[24, 30, 476, 70], en='All of these sessions open a PR', t='这些 session 最后都会开一个 PR', group='cap', weight=500, size=29),
    dict(ref=0, r=[168, 193, 324, 229], en='docs sweep', t='整理文档'),
    dict(ref=0, r=[168, 312, 342, 351], en='settings copy', t='设置页文案'),
    dict(ref=0, r=[172, 429, 358, 469], en='flaky auth test', t='不稳定的认证测试'),
    dict(ref=0, r=[168, 554, 364, 584], en='cold start crash', t='冷启动崩溃'),
    dict(ref=0, r=[168, 670, 354, 706], en='auth migration', t='认证迁移'),
    dict(ref=0, r=[166, 787, 320, 828], en='billing retry', t='计费重试'),
    dict(ref=114, r=[22, 30, 870, 74], en='Your CI runs the same checks, and auto-fix sends one back', t='CI 对每个 PR 跑同样的检查，auto-fix 退回没过的那个', group='cap', weight=500, size=29),
    dict(ref=174, r=[1004, 554, 1274, 582], en='auto-fix sends it back', t='auto-fix 把它退回'),
    dict(ref=204, r=[22, 28, 524, 72], en="and nothing merges until it's green", t='哪个 PR 没全绿，就合并不了', group='cap', weight=500, size=29),
]
