# 开头：年初的 session，一路批准或拒绝每次编辑和命令
ITEMS = [
    dict(ref=0, r=[24, 30, 708, 70], en="Early 2026: we'd give Claude a pretty small task", t='2026 年初：我们只交给 Claude 一个很小的任务', group='cap', weight=500, size=29),
    dict(ref=84, r=[22, 30, 830, 70], en='and allow or deny its edits and commands along the way', t='一路上，还要逐个批准或拒绝它的编辑和命令', group='cap', weight=500, size=29),
    dict(ref=0, r=[776, 130, 1212, 164], en='auth.test.ts is failing, can you fix it?', t='auth.test.ts 没通过，你能修一下吗？', anchor='middle'),
    dict(ref=102, r=[342, 568, 710, 598], en='Allow Claude to edit auth.ts?', t='允许 Claude 编辑 auth.ts？', group='dlg', weight=500),
    dict(ref=150, r=[342, 570, 790, 598], en='Allow Claude to run this command?', t='允许 Claude 运行这条命令？', group='dlg', weight=500),
    dict(ref=96, r=[365, 702, 441, 730], en='Deny', t='拒绝', anchor='middle', inv=True),
    dict(ref=96, r=[596, 700, 760, 733], en='Always allow', t='始终允许', anchor='middle', inv=True),
    dict(ref=96, r=[804, 700, 948, 728], en='Allow once', t='允许一次', anchor='middle', inv=True),
]
