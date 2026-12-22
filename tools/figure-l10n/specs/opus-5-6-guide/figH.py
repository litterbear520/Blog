# Claude Motion 录屏：底部“已加速”字幕条；左边两组衬线体大字。界面本身（Claude Motion）保留英文
CRF = 23
ITEMS = [
    dict(ref=60, r=[744, 1023, 1179, 1059], en='This demo has been accelerated.', t='此演示已加速。', anchor='middle', size=26, pill=[732, 1014, 1188, 1061]),
    dict(ref=300, r=[90, 360, 466, 422], en='Opus 5.6 builds it,', t='Opus 5.6 动手做，', font='NotoSerifSC.ttf', group='l1', size=46),
    dict(ref=330, r=[86, 414, 400, 479], en='scene by scene', t='一幕接一幕', font='NotoSerifSC.ttf', group='l2', size=46),
    dict(ref=1290, r=[90, 363, 503, 418], en='Made with Opus 5.6', t='用 Opus 5.6', font='NotoSerifSC.ttf', group='l1', size=46),
    dict(ref=1290, r=[86, 416, 453, 477], en='in Claude Motion', t='在 Claude Motion 中制作', font='NotoSerifSC.ttf', group='l2', size=46),
]
