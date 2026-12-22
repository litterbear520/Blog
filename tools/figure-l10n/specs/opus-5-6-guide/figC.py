# 港口：大数字下的标签（左右各一处）、右下角的模拟时钟标签、开头几秒的顶部字幕条
CRF = 23
ITEMS = [
    dict(ref=0, r=[30, 744, 284, 773], en='containers unloaded', t='已卸集装箱', multi=True, search=[0, 700, 1440, 800], fill='inpaint', mask=0.12, grow=9, size=24, weight=500),
    dict(ref=0, r=[1157, 763, 1302, 792], en='Simulated port', t='模拟港口', anchor='end', search=[1100, 740, 1440, 810], fill='inpaint', mask=0.12, grow=9, size=21),
    dict(ref=15, r=[320, 44, 1126, 88], en='Each model wrote the software that runs its cranes', t='两个模型各自编写了控制起重机的软件', anchor='middle', weight=500, size=31, pill=[302, 33, 1137, 97], pill_r=12),
]
