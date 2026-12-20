# CLAUDE.md 里过时的一行把 Claude 带偏，/doctor prompt-audit 提出删改
ITEMS = [
    dict(ref=0, r=[0, 26, 656, 71], en='Say we still have this line in our CLAUDE.md', t='假设我们的 CLAUDE.md 里还留着这一行', group='cap', weight=500, size=29),
    dict(ref=78, r=[24, 30, 868, 71], en="then Claude uses the helper in files where we don't want it", t='结果 Claude 在不该用的文件里也用上了这个 helper', group='cap', weight=500, size=29),
    dict(ref=198, r=[20, 30, 864, 70], en='/doctor prompt-audit proposes what to take out or reword', t='/doctor prompt-audit 提出哪些该删、哪些该改写', group='cap', weight=500, size=29),
    dict(ref=282, r=[20, 30, 690, 74], en='and if you apply that, Claude stays on the task', t='照它改完，Claude 就不再跑偏', group='cap', weight=500, size=29),
]
