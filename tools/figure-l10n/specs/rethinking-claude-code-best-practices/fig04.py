# auto mode：读写直接放行，分类器放行 npm test、拦下 git reset --hard
ITEMS = [
    dict(ref=0, r=[20, 30, 888, 72], en='In auto mode, reads and edits in your project usually just run', t='在 auto mode 下，项目里的读取和编辑一般直接执行', group='cap', weight=500, size=29),
    dict(ref=102, r=[24, 30, 840, 72], en='A classifier looks at most other calls, and npm test is fine', t='其他调用大多要过分类器这一关，npm test 没问题', group='cap', weight=500, size=29),
    dict(ref=192, r=[24, 30, 720, 70], en='A git reset --hard nobody asked for gets blocked', t='你没要求过的 git reset --hard 会被拦下', group='cap', weight=500, size=29),
    dict(ref=120, r=[438, 150, 568, 178], en='classifier', t='分类器', anchor='end'),
]
