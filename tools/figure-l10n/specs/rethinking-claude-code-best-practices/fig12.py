# 主 session 给每个任务开 thread，没做完的退回，最后由你审查
ITEMS = [
    dict(ref=0, r=[21, 29, 717, 69], en='You tell the main session what needs to be done', t='你告诉主 session 要做哪些事', group='cap', weight=500, size=29),
    dict(ref=0, r=[54, 158, 224, 188], en='main session', t='主 session'),
    dict(ref=0, r=[80, 250, 326, 412], en='Move auth over, fix the flaky test, and update our deps and the docs.', t='迁移认证，修好\n不稳定的测试，\n再更新依赖\n和文档。', size=24, lh=1.75),
    dict(ref=84, r=[20, 30, 816, 70], en='It starts a thread for each task and keeps track of them', t='它给每个任务开一个 thread，并一路跟进', group='cap', weight=500, size=29),
    dict(ref=84, r=[54, 494, 312, 566], en="On it. I'll start a thread for each one.", t='收到，我给每件事\n各开一个 thread。', size=24, lh=1.6),
    dict(ref=108, r=[688, 176, 872, 210], en='auth migration', t='认证迁移'),
    dict(ref=114, r=[686, 304, 876, 340], en='flaky auth test', t='不稳定的认证测试'),
    dict(ref=114, r=[688, 438, 870, 470], en='dependencies', t='更新依赖'),
    dict(ref=120, r=[688, 570, 842, 600], en='docs sweep', t='整理文档'),
    dict(ref=228, r=[20, 27, 502, 75], en="If one isn't done yet, it goes back", t='哪个还没做完，就退回去', group='cap', weight=500, size=29),
    dict(ref=240, r=[52, 494, 298, 567], en="The auth migration isn't done yet.", t='认证迁移\n还没做完。', size=24, lh=1.6),
    dict(ref=312, r=[22, 30, 544, 70], en='Their PRs all go through the same CI', t='它们的 PR 都要过同一套 CI', group='cap', weight=500, size=29),
    dict(ref=396, r=[22, 30, 558, 70], en='and then you review what comes out', t='最后由你审查产出', group='cap', weight=500, size=29),
    dict(ref=402, r=[1224, 426, 1282, 458], en='you', t='你', anchor='middle'),
    dict(ref=408, r=[54, 494, 334, 569], en='All of them passed CI, ready for review.', t='全部通过了 CI，\n可以审查了。', size=24, lh=1.6),
]
