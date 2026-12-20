# 沙箱把 deny 规则交给操作系统，依赖碰不到 .env 和 ~/.ssh
ITEMS = [
    dict(ref=0, r=[24, 26, 584, 74], en='Your rules see one command, npm test', t='你的规则只看到一条命令：npm test', group='cap', weight=500, size=29),
    dict(ref=72, r=[24, 30, 938, 74], en='but that runs your dependencies, and those can reach all of this', t='可它会运行你的依赖，而依赖碰得到下面这些', group='cap', weight=500, size=29),
    dict(ref=180, r=[22, 30, 938, 70], en='The sandbox passes your deny rules on to the operating system', t='沙箱把你的 deny 规则交给操作系统去执行', group='cap', weight=500, size=29),
    dict(ref=276, r=[22, 28, 566, 70], en="so this gets blocked while it's running", t='所以这些访问在运行时就被拦下', group='cap', weight=500, size=29),
    dict(ref=348, r=[22, 30, 352, 72], en='and your tests still run', t='而你的测试照常运行', group='cap', weight=500, size=29),
    dict(ref=72, r=[274, 324, 512, 360], en='What npm test runs', t='npm test 会运行什么'),
    dict(ref=78, r=[740, 388, 1040, 420], en='the script in package.json', t='package.json 里的脚本', anchor='end'),
    dict(ref=84, r=[910, 445, 1040, 479], en='your tests', t='你的测试', anchor='end', size=23),
    dict(ref=96, r=[790, 500, 1040, 538], en="code you didn't write", t='不是你写的代码', anchor='end', size=23),
    dict(ref=192, r=[254, 262, 378, 292], en='sandbox', t='沙箱'),
    dict(ref=210, r=[298, 926, 1010, 962], en="Your rules deny .env and ~/.ssh, and that host isn't approved", t='你的规则禁止读取 .env 和 ~/.ssh，那台主机也没被放行', anchor='middle'),
]
