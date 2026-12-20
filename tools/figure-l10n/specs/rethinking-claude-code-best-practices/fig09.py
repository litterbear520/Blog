# Stop hook 里测试失败：exit 1 照样收工，exit 2 退回继续改
ITEMS = [
    dict(ref=0, r=[24, 26, 576, 76], en="Claude thinks it's done, but a test fails", t='Claude 以为做完了，但有个测试没过', group='cap', weight=500, size=29),
    dict(ref=0, r=[508, 122, 820, 154], en='your tests, in a Stop hook', t='你的测试，放在 Stop hook 里', anchor='middle'),
    dict(ref=0, r=[1070, 122, 1144, 150], en='done', t='完成', anchor='middle'),
    dict(ref=90, r=[26, 30, 720, 74], en='With exit 1, it just carries on and finishes anyway', t='exit 1 时，它照样往下走，直接收工', group='cap', weight=500, size=29),
    dict(ref=138, r=[1037, 284, 1177, 325], en='still failing', t='仍然失败', anchor='middle'),
    dict(ref=168, r=[26, 30, 664, 72], en='With exit 2, it gets the output and goes back', t='exit 2 时，它拿到输出，回头接着改', group='cap', weight=500, size=29),
    dict(ref=192, r=[260, 598, 774, 632], en='Claude gets the output and keeps working', t='Claude 拿到输出，继续干活', anchor='middle'),
    dict(ref=258, r=[22, 30, 588, 70], en='and it only finishes once the tests pass', t='直到测试通过，它才收工', group='cap', weight=500, size=29),
]
