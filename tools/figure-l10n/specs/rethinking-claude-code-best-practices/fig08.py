# 同一个提示词走向不同结果；验收测试、全套测试、类型检查三道关
ITEMS = [
    dict(ref=0, r=[22, 28, 794, 70], en='The same prompt can end up in a few different places', t='同一句提示词，可能跑出好几种结果', group='cap', weight=500, size=29),
    dict(ref=0, r=[876, 130, 1258, 160], en='Move auth over to the new API', t='把认证迁到新 API', anchor='middle'),
    dict(ref=54, r=[854, 234, 1112, 262], en='leaves the old API in', t='旧 API 还留着'),
    dict(ref=72, r=[918, 318, 1204, 352], en='only moves new logins', t='只迁了新登录'),
    dict(ref=84, r=[882, 552, 1110, 590], en='logs everyone out', t='把所有人踢下线'),
    dict(ref=240, r=[280, 336, 512, 378], en='logs everyone out', t='把所有人踢下线', anchor='middle'),
    dict(ref=120, r=[22, 30, 626, 70], en='so we give Claude checks that pass or fail', t='所以我们给 Claude 设几道非过即挂的检查', group='cap', weight=500, size=29),
    dict(ref=138, r=[285, 459, 505, 498], en='acceptance tests', t='验收测试', anchor='middle'),
    dict(ref=144, r=[606, 462, 722, 492], en='full suite', t='全套测试', anchor='middle'),
    dict(ref=150, r=[862, 462, 1008, 496], en='typecheck', t='类型检查', anchor='middle'),
    dict(ref=186, r=[20, 27, 872, 74], en="If it would log everyone out, it doesn't get past the first one", t='要是会把所有人踢下线，第一关就过不去', group='cap', weight=500, size=29),
    dict(ref=282, r=[22, 30, 686, 70], en='and it has to pass all of them to get to the goal', t='关关都过，才能到达终点', group='cap', weight=500, size=29),
    dict(ref=306, r=[280, 336, 510, 374], en='finds another way', t='换一条路', anchor='middle'),
]
