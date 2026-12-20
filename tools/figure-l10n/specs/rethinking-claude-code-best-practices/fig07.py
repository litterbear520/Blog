# 沙箱只管 Bash 命令；云端 session 整台机器都是新的，没有你的密钥
ITEMS = [
    dict(ref=0, r=[22, 30, 850, 70], en='The sandbox only covers the commands that Claude runs', t='沙箱只管 Claude 运行的命令', group='cap', weight=500, size=29),
    dict(ref=0, r=[74, 120, 266, 152], en='Your machine', t='你的电脑'),
    dict(ref=0, r=[72, 204, 304, 238], en='In the sandbox', t='在沙箱里'),
    dict(ref=0, r=[682, 204, 972, 238], en='Not in the sandbox', t='不在沙箱里'),
    dict(ref=0, r=[704, 382, 885, 421], en='MCP servers', t='MCP 服务器', size=26, weight=500),
    dict(ref=0, r=[704, 483, 800, 519], en='Hooks', t='hook', size=26, weight=500),
    dict(ref=0, r=[125, 415, 435, 462], en='and its child processes', t='以及它启动的子进程', size=26, weight=500),
    dict(ref=72, r=[21, 29, 678, 69], en='A cloud session is a whole machine of its own', t='云端 session 独占一整台机器', group='cap', weight=500, size=29),
    dict(ref=84, r=[116, 194, 302, 226], en='cloud session', t='云端 session'),
    dict(ref=90, r=[138, 358, 456, 394], en='a fresh copy of your repo', t='全新克隆的仓库'),
    dict(ref=168, r=[22, 30, 542, 70], en="and your keys and token aren't on it", t='你的密钥和 token 都不在上面', group='cap', weight=500, size=29),
    dict(ref=174, r=[138, 497, 258, 529], en='Not on it', t='机器上没有'),
    dict(ref=174, r=[436, 499, 562, 531], en='SSH keys', t='SSH 密钥', size=24, weight=500),
    dict(ref=270, r=[20, 30, 572, 72], en='It keeps going with your laptop closed', t='合上笔记本，它照样在跑', group='cap', weight=500, size=29),
]
