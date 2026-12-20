# 全新的 Claude 先审查，再按风险决定几个人看
ITEMS = [
    dict(ref=0, r=[24, 30, 392, 70], en='CI is green on all of these', t='这几个 PR 的 CI 全绿', group='cap', weight=500, size=29),
    dict(ref=0, r=[88, 196, 242, 228], en='docs sweep', t='整理文档'),
    dict(ref=0, r=[88, 312, 276, 348], en='flaky auth test', t='不稳定的认证测试'),
    dict(ref=0, r=[84, 434, 272, 468], en='auth migration', t='认证迁移'),
    dict(ref=72, r=[24, 30, 938, 72], en='A fresh Claude reviews them, and finds what no check covered', t='一个全新的 Claude 来审查，找出检查都没覆盖到的问题', group='cap', weight=500, size=29),
    dict(ref=78, r=[564, 122, 766, 150], en='Claude reviews', t='Claude 审查', anchor='middle'),
    dict(ref=126, r=[428, 606, 872, 642], en='This still calls v1, and no test covers it', t='这里还在调用 v1，而且没有测试覆盖'),
    dict(ref=126, r=[948, 560, 1082, 594], en='Important', t='重要', anchor='end', group='sev'),
    dict(ref=210, r=[1002, 562, 1078, 590], en='Fixed', t='已修复', anchor='end', group='sev'),
    dict(ref=174, r=[22, 30, 664, 70], en='That goes back to the session and gets fixed', t='问题退回原 session 修好', group='cap', weight=500, size=29),
    dict(ref=258, r=[22, 30, 780, 70], en='Then how many people look at it depends on the risk', t='接下来要几个人看，取决于风险大小', group='cap', weight=500, size=29),
    dict(ref=264, r=[942, 122, 1040, 154], en='people', t='人审', anchor='middle'),
    dict(ref=264, r=[1184, 123, 1290, 154], en='merged', t='已合并', anchor='middle'),
    dict(ref=282, r=[936, 194, 1044, 226], en='low risk', t='低风险', anchor='middle'),
]
